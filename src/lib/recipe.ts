// shared by the server (parsing frontmatter) and the browser (the interactive card).
// keep it free of node-only imports.

/** one way to make the recipe: a pan setup, a mold, a batch size */
export interface RecipeBatch {
  label: string;
  detail?: string;
  /** how many pieces the dough gets split into */
  pieces?: number;
  /** target weight per piece, in grams */
  each?: number;
  /** about how much dough the batch makes, in grams */
  total?: number;
  untested?: boolean;
}

/** amounts are one string per batch, already rounded by hand */
export interface RecipeIngredient {
  item: string;
  weight: string[];
  volume: string[];
  note?: string;
  /** heading it sits under, like "for the pans" or "dry, in the bowl" */
  group?: string;
  /** the cook can skip it */
  optional?: boolean;
}

export interface RecipeOven {
  label: string;
  temp: string;
  rack?: string;
  /** one per batch, like "15-19 min" */
  time: string[];
}

export interface RecipeTimer {
  label: string;
  /** when the alarm goes off */
  minutes: number;
  hint?: string;
  /** use the selected oven's bake time instead of `minutes` */
  bake?: boolean;
}

export interface RecipeStep {
  title?: string;
  do: string;
  /** "move on when" */
  done?: string;
  timer?: RecipeTimer;
  /** little per-batch numbers next to the step, like mixer time or batter weight */
  facts?: { label: string; value: string[] }[];
}

export interface Recipe {
  version?: string;
  yield?: string;
  time?: string;
  batches: RecipeBatch[];
  ingredients: RecipeIngredient[];
  ovens: RecipeOven[];
  steps: RecipeStep[];
}

/* ---------- parsing (server side, but pure) ---------- */

type Raw = Record<string, unknown>;

const str = (v: unknown): string | undefined =>
  v === undefined || v === null || v === "" ? undefined : String(v);

const num = (v: unknown): number | undefined => {
  const n = typeof v === "number" ? v : parseFloat(String(v ?? ""));
  return Number.isFinite(n) ? n : undefined;
};

/** a scalar applies to every batch, a list is one value per batch */
function perBatch(v: unknown, n: number): string[] {
  if (Array.isArray(v)) {
    const list = v.map((x) => str(x) ?? "");
    return Array.from({ length: n }, (_, i) => list[i] ?? list[list.length - 1] ?? "");
  }
  const s = str(v) ?? "";
  return Array.from({ length: n }, () => s);
}

function parseTimer(v: unknown): RecipeTimer | undefined {
  if (v === undefined || v === null || v === false) return undefined;
  if (v === "bake") return { label: "bake", minutes: 0, bake: true };
  if (typeof v === "number") return { label: "timer", minutes: v };
  if (typeof v === "object") {
    const t = v as Raw;
    if (t.bake === true) return { label: str(t.label) ?? "bake", minutes: 0, bake: true, hint: str(t.hint) };
    const minutes = num(t.minutes);
    if (minutes === undefined) return undefined;
    return { label: str(t.label) ?? "timer", minutes, hint: str(t.hint) };
  }
  return undefined;
}

export function parseRecipe(data: Raw): Recipe {
  const rawBatches = Array.isArray(data.batches) ? (data.batches as Raw[]) : [];
  const batches: RecipeBatch[] = rawBatches.length
    ? rawBatches.map((b) => ({
        label: str(b.label) ?? "batch",
        detail: str(b.detail),
        pieces: num(b.pieces),
        each: num(b.each),
        total: num(b.total),
        untested: b.untested === true,
      }))
    : [{ label: str(data.yield) ?? "one batch" }];
  const n = batches.length;

  const rawIngredients = Array.isArray(data.ingredients) ? data.ingredients : [];
  const ingredients: RecipeIngredient[] = rawIngredients.map((ing) => {
    // old format: plain strings like "500g bread flour"
    if (typeof ing !== "object" || ing === null) {
      return { item: String(ing), weight: perBatch("", n), volume: perBatch("", n) };
    }
    const i = ing as Raw;
    return {
      item: str(i.item) ?? "",
      weight: perBatch(i.weight, n),
      volume: perBatch(i.volume, n),
      note: str(i.note),
      group: str(i.group),
      optional: i.optional === true,
    };
  });

  const ovens: RecipeOven[] = (Array.isArray(data.ovens) ? (data.ovens as Raw[]) : []).map((o) => ({
    label: str(o.label) ?? "oven",
    temp: str(o.temp) ?? "",
    rack: str(o.rack),
    time: perBatch(o.time, n),
  }));

  const steps: RecipeStep[] = (Array.isArray(data.steps) ? data.steps : []).map((s) => {
    if (typeof s !== "object" || s === null) return { do: String(s) };
    const st = s as Raw;
    const facts = Array.isArray(st.facts)
      ? (st.facts as Raw[]).map((f) => ({ label: str(f.label) ?? "", value: perBatch(f.value, n) }))
      : undefined;
    return { title: str(st.title), do: str(st.do) ?? "", done: str(st.done), timer: parseTimer(st.timer), facts };
  });

  return {
    version: str(data.version),
    yield: str(data.yield),
    time: str(data.time),
    batches,
    ingredients,
    ovens,
    steps,
  };
}

/* ---------- helpers for the card ---------- */

/** "15-19 min" -> [15, 19], "18 min" -> [18, 18] */
export function minutesRange(text: string): [number, number] | null {
  const m = text.match(/(\d+(?:\.\d+)?)(?:\s*(?:-|to|–)\s*(\d+(?:\.\d+)?))?/);
  if (!m) return null;
  const lo = parseFloat(m[1]);
  return [lo, m[2] ? parseFloat(m[2]) : lo];
}

/** swap {tokens} in step text for the selected batch and oven */
export function fillTokens(text: string, recipe: Recipe, batch: number, oven: number): string {
  const b = recipe.batches[batch];
  const o = recipe.ovens[oven];
  const values: Record<string, string | undefined> = {
    batch: b?.label,
    pieces: b?.pieces?.toString(),
    each: b?.each ? `${b.each} g` : undefined,
    total: b?.total ? `${b.total} g` : undefined,
    oven: o?.label.toLowerCase(),
    temp: o?.temp,
    bake: o?.time[batch],
    rack: o?.rack,
  };
  return text.replace(/\{(\w+)\}/g, (whole, key: string) => values[key] ?? whole);
}
