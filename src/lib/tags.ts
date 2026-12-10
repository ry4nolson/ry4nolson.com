/** the shelves. order here is the order everywhere. */
export const TAGS = [
  { slug: "guitars", label: "guitars", tile: "bg-ink text-cream", kicker: "text-o" },
  { slug: "kitchen", label: "kitchen", tile: "bg-o text-ink", kicker: "text-ink/70" },
  { slug: "pond", label: "pond", tile: "bg-o-pale text-ink", kicker: "text-o-dark" },
  { slug: "printing", label: "printing", tile: "bg-cream text-ink ring-2 ring-inset ring-o", kicker: "text-o-dark" },
  { slug: "workshop", label: "workshop", tile: "bg-o-light text-ink", kicker: "text-ink/70" },
  { slug: "records", label: "records", tile: "bg-ink text-cream", kicker: "text-o-light" },
  { slug: "code", label: "code", tile: "bg-o-dark text-cream", kicker: "text-o-pale" },
] as const;

export type TagSlug = (typeof TAGS)[number]["slug"];

export function isTag(value: string | null | undefined): value is TagSlug {
  return !!value && TAGS.some((t) => t.slug === value);
}

export function tagInfo(slug: string) {
  return TAGS.find((t) => t.slug === slug) ?? { slug, label: slug, tile: "bg-cream text-ink", kicker: "text-o-dark" };
}
