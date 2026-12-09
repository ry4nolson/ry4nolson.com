import { useLoaderData } from "react-router";
import { PostList } from "~/components/PostList";
import { listPosts } from "~/lib/posts.server";

export function loader() {
  return { posts: listPosts() };
}

export function meta() {
  return [
    { title: "Blog · Ryan Olson" },
    { name: "description", content: "Notes on building software, shipping side projects, and whatever else." },
  ];
}

export default function Blog() {
  const { posts } = useLoaderData<typeof loader>();

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
      <p className="kicker">Words, occasionally</p>
      <h1 className="mt-3 font-display text-5xl font-extrabold tracking-tight sm:text-6xl">Blog</h1>
      <p className="mt-5 text-lg text-neutral-700">
        Notes on building things, shipping side projects, and whatever else is rattling around.{" "}
        <a href="/rss.xml" className="font-semibold text-brand-primary-dark underline decoration-2 underline-offset-4">
          RSS
        </a>{" "}
        if you're into that.
      </p>

      {posts.length > 0 ? (
        <div className="mt-10">
          <PostList posts={posts} />
        </div>
      ) : (
        <div className="card mt-12 p-8">
          <p className="font-display text-2xl font-extrabold">Nothing here yet.</p>
          <p className="mt-2 text-neutral-700">The first post is coming. Probably. Check back.</p>
        </div>
      )}
    </div>
  );
}
