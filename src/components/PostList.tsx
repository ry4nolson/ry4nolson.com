import { Link } from "react-router";

export interface PostListItem {
  slug: string;
  title: string;
  date: string;
  description: string;
  draft: boolean;
  readingMinutes: number;
}

export function formatDate(date: string): string {
  // date is YYYY-MM-DD; build it in UTC so it doesn't drift a day
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, (m ?? 1) - 1, d ?? 1)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function PostList({ posts }: { posts: PostListItem[] }) {
  return (
    <ul className="divide-y-2 divide-ink/10">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link to={`/blog/${post.slug}`} className="group grid gap-1 py-6 sm:grid-cols-[9rem_1fr] sm:gap-6">
            <span className="font-mono text-sm text-neutral-500">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </span>
            <span>
              <span className="font-display text-2xl font-extrabold tracking-tight decoration-brand-primary decoration-wavy decoration-2 underline-offset-[6px] group-hover:underline">
                {post.title}
              </span>
              {post.draft && <span className="chip ml-2 align-middle !bg-yellow-200">draft</span>}
              {post.description && <span className="mt-1 block text-neutral-700">{post.description}</span>}
              <span className="mt-2 block font-mono text-xs text-neutral-500">{post.readingMinutes} min read</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
