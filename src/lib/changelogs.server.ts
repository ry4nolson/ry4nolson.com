import { parseMarkdownFile, renderMarkdown, slugFromPath } from "./markdown.server";

// bundled at build time so it works inside the netlify function too
const files = import.meta.glob("/content/changelogs/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const changelogs = new Map(
  Object.entries(files).map(([filePath, raw]) => [slugFromPath(filePath), raw])
);

export function listChangelogSlugs(): string[] {
  return [...changelogs.keys()];
}

export function hasChangelog(slug: string): boolean {
  return changelogs.has(slug);
}

export function loadChangelog(slug: string): { title: string; html: string } | null {
  const raw = changelogs.get(slug);
  if (!raw) return null;
  const { data, content } = parseMarkdownFile(raw);
  return {
    title: (data.title as string | undefined) ?? `${slug} changelog`,
    html: renderMarkdown(content),
  };
}
