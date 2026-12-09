import matter from "gray-matter";
import { marked } from "marked";

marked.setOptions({ gfm: true, breaks: false });

export function renderMarkdown(markdown: string): string {
  const result = marked.parse(markdown);
  if (typeof result === "string") return result;
  throw new Error("Unexpected async markdown rendering");
}

export function parseMarkdownFile(raw: string) {
  const { data, content } = matter(raw);
  return { data: data as Record<string, unknown>, content: content.trim() };
}

/** "content/posts/hello-world.md" -> "hello-world" */
export function slugFromPath(filePath: string): string {
  return filePath.split("/").pop()!.replace(/\.md$/, "");
}
