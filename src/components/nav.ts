import { TAGS } from "~/lib/tags";

export const tagLinks = TAGS.map((t) => ({ to: `/?t=${t.slug}`, label: t.label, tag: t.slug }));

export const pageLinks = [
  { to: "/blog", label: "writing" },
  { to: "/about", label: "about" },
];
