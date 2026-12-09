import { parseMarkdownFile, renderMarkdown, slugFromPath } from "./markdown.server";

// every .md in content/posts except README.md and files starting with "_"
const files = import.meta.glob(
  ["/content/posts/*.md", "!/content/posts/README.md", "!/content/posts/_*.md"],
  { query: "?raw", import: "default", eager: true }
) as Record<string, string>;

export interface PostMeta {
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD
  description: string;
  tags: string[];
  draft: boolean;
  readingMinutes: number;
}

export interface Post extends PostMeta {
  html: string;
}

function toDateString(value: unknown): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  if (typeof value === "string") return value.slice(0, 10);
  return "1970-01-01";
}

function firstParagraph(markdown: string): string {
  const para = markdown
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .find((p) => p && !p.startsWith("#") && !p.startsWith("```") && !p.startsWith("!["));
  if (!para) return "";
  const plain = para.replace(/[*_`>#\[\]]/g, "").replace(/\((https?:[^)]+)\)/g, "");
  return plain.length > 180 ? `${plain.slice(0, 177).trimEnd()}...` : plain;
}

const allPosts: Post[] = Object.entries(files)
  .map(([filePath, raw]) => {
    const { data, content } = parseMarkdownFile(raw);
    const slug = (data.slug as string | undefined) ?? slugFromPath(filePath);
    const words = content.split(/\s+/).filter(Boolean).length;
    return {
      slug,
      title: (data.title as string | undefined) ?? slug,
      date: toDateString(data.date),
      description: (data.description as string | undefined) ?? firstParagraph(content),
      tags: Array.isArray(data.tags) ? (data.tags as string[]) : [],
      draft: data.draft === true,
      readingMinutes: Math.max(1, Math.round(words / 230)),
      html: renderMarkdown(content),
    };
  })
  .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

/** drafts only show up in `npm run dev` */
function visible(post: Post): boolean {
  return import.meta.env.DEV || !post.draft;
}

export function listPosts(): PostMeta[] {
  return allPosts.filter(visible).map(({ html: _html, ...meta }) => meta);
}

export function getPost(slug: string): Post | null {
  const post = allPosts.find((p) => p.slug === slug);
  return post && visible(post) ? post : null;
}
