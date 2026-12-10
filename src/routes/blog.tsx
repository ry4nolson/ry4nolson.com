import { seo, ogKey } from "~/lib/seo";
import { useLoaderData } from "react-router";
import { PostList } from "~/components/PostList";
import { listPosts } from "~/lib/posts.server";

export function loader() {
  return { posts: listPosts() };
}

export function meta() {
  return seo({
    title: "Writing · Ryan Olson",
    cardTitle: "Writing",
    description: "Build logs, recipes, pond updates, and notes on software. All of it, newest first.",
    image: ogKey.blog,
  });
}

export default function Blog() {
  const { posts } = useLoaderData<typeof loader>();
  return (
    <div className="mx-auto max-w-[1280px] px-5 pt-4 sm:px-10">
      <h1 className="wall text-6xl sm:text-[92px]">
        everything I've <span className="text-o">written down.</span>
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-ink/75">
        Build logs, recipes, pond updates, notes on software. Newest first.{" "}
        <a href="/rss.xml" className="font-mono text-sm text-o-dark underline underline-offset-2">rss</a>
      </p>
      <div className="mt-12 border-t border-ink/15">
        {posts.length > 0 ? (
          <PostList posts={posts} />
        ) : (
          <p className="py-10 text-2xl font-extrabold tracking-tight">Nothing yet. The first post is coming. Probably.</p>
        )}
      </div>
    </div>
  );
}
