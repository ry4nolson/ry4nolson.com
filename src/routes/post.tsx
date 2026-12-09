import { data, Link, useLoaderData } from "react-router";
import type { Route } from "./+types/post";
import { formatDate } from "~/components/PostList";
import { getPost } from "~/lib/posts.server";

export function loader({ params }: Route.LoaderArgs) {
  const post = getPost(params.postSlug);
  if (!post) throw data("Not found", { status: 404 });
  return { post };
}

export function meta({ loaderData }: Route.MetaArgs) {
  if (!loaderData) return [{ title: "Post not found · Ryan Olson" }];
  const { post } = loaderData;
  return [
    { title: `${post.title} · Ryan Olson` },
    { name: "description", content: post.description },
    { property: "og:title", content: post.title },
    { property: "og:description", content: post.description },
    { property: "og:type", content: "article" },
  ];
}

export default function PostPage() {
  const { post } = useLoaderData<typeof loader>();

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="font-mono text-sm text-neutral-500">
        <Link to="/blog" className="font-semibold text-brand-primary-dark hover:underline">
          blog
        </Link>
        <span className="mx-2">/</span>
        <span>{post.slug}</span>
      </p>

      <header className="mt-8">
        <div className="flex flex-wrap items-center gap-2 font-mono text-sm text-neutral-600">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span aria-hidden>·</span>
          <span>{post.readingMinutes} min read</span>
          {post.draft && <span className="chip !bg-yellow-200">draft, only visible in dev</span>}
        </div>
        <h1 className="mt-4 font-display text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl">
          {post.title}
        </h1>
        {post.tags.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <span key={tag} className="chip">
                {tag}
              </span>
            ))}
          </div>
        )}
      </header>

      <div className="prose-site mt-12" dangerouslySetInnerHTML={{ __html: post.html }} />

      <footer className="mt-16 border-t-2 border-ink/10 pt-8">
        <Link to="/blog" className="btn-plain">
          ← More posts
        </Link>
      </footer>
    </article>
  );
}
