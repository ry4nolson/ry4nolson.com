import { Link } from "react-router";
import { tagInfo } from "~/lib/tags";

export interface PostListItem {
  slug: string;
  title: string;
  date: string;
  description: string;
  tags: string[];
  type: string;
  draft: boolean;
  featured: boolean;
  readingMinutes: number;
}

export function formatDate(date: string): string {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, (m ?? 1) - 1, d ?? 1))
    .toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })
    .toLowerCase();
}

/** the dense index: bigger things get bigger type */
export function PostList({ posts }: { posts: PostListItem[] }) {
  return (
    <ul>
      {posts.map((post) => {
        const tag = post.tags[0];
        return (
          <li key={post.slug} className="border-b border-ink/15">
            <Link
              to={`/blog/${post.slug}`}
              className="group grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[110px_110px_1fr_auto] sm:items-baseline"
            >
              <span className="font-mono text-xs text-ink/50">{formatDate(post.date)}</span>
              <span>
                {tag && <span className={`kicker rounded-sm px-1.5 py-0.5 ${tagInfo(tag).tile}`}>{tag}</span>}
              </span>
              <span
                className={`font-extrabold tracking-tight transition group-hover:text-o ${
                  post.featured ? "text-3xl sm:text-4xl" : "text-xl sm:text-2xl"
                }`}
              >
                {post.title}
                {post.draft && <span className="kicker ml-2 align-middle text-o-dark">draft</span>}
              </span>
              <span className="font-mono text-xs text-ink/50 sm:text-right">
                {post.type === "recipe" ? "recipe" : post.type === "log" ? "log" : `${post.readingMinutes} min`}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
