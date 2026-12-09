import { Link, useLoaderData } from "react-router";
import { ProjectCard } from "~/components/ProjectCard";
import { PostList } from "~/components/PostList";
import { activeProjects } from "~/lib/projects";
import { listPosts } from "~/lib/posts.server";

export function loader() {
  return { posts: listPosts().slice(0, 3) };
}

export function meta() {
  return [
    { title: "Ryan Olson · ry4nolson" },
    {
      name: "description",
      content: "Ryan Olson builds small, sharp software. Mac apps, web tools, and the occasional guitar.",
    },
  ];
}

const things = [
  "menu bar apps",
  "pdf viewers",
  "guitar CAD",
  "link routers",
  "NAS sync",
  "web apps",
  "side projects",
  "things that work",
];

export default function Home() {
  const { posts } = useLoaderData<typeof loader>();

  return (
    <>
      <section className="mx-auto max-w-5xl px-4 pb-16 pt-16 sm:px-6 sm:pt-24">
        <p className="kicker animate-rise-in">Ryan Olson · ry4nolson LLC</p>
        <h1 className="mt-5 animate-rise-in font-display text-5xl font-extrabold leading-[0.95] tracking-tight [animation-delay:80ms] sm:text-7xl md:text-8xl">
          I build small,{" "}
          <span className="relative inline-block">
            <span className="relative z-10">sharp</span>
            <span className="absolute inset-x-[-4px] bottom-1 z-0 h-4 -rotate-1 bg-brand-primary/80 sm:h-6" aria-hidden />
          </span>{" "}
          software.
        </h1>
        <p className="mt-8 max-w-2xl animate-rise-in text-xl leading-relaxed text-neutral-700 [animation-delay:160ms]">
          Mac apps, web tools, and the odd thing nobody asked for but I wanted anyway. Most of it is free.
          Some of it is even finished.
        </p>
        <div className="mt-10 flex animate-rise-in flex-wrap gap-4 [animation-delay:240ms]">
          <Link to="/projects" className="btn-primary">
            See the stuff →
          </Link>
          <Link to="/blog" className="btn-plain">
            Read the blog
          </Link>
        </div>
      </section>

      <div className="overflow-hidden border-y-2 border-ink bg-brand-primary py-3 text-white" aria-hidden>
        <div className="flex w-max animate-marquee gap-8 whitespace-nowrap font-display text-2xl font-extrabold uppercase tracking-tight">
          {[...things, ...things].map((t, i) => (
            <span key={i} className="flex items-center gap-8">
              {t}
              <span className="text-ink">✺</span>
            </span>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-5xl px-4 pt-20 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="kicker">Currently shipping</p>
            <h2 className="mt-2 font-display text-4xl font-extrabold tracking-tight">Projects</h2>
          </div>
          <Link to="/projects" className="font-display text-sm font-bold text-brand-primary-dark hover:underline">
            All of them →
          </Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {activeProjects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 pt-20 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="kicker">Words</p>
            <h2 className="mt-2 font-display text-4xl font-extrabold tracking-tight">From the blog</h2>
          </div>
          {posts.length > 0 && (
            <Link to="/blog" className="font-display text-sm font-bold text-brand-primary-dark hover:underline">
              Everything →
            </Link>
          )}
        </div>
        {posts.length > 0 ? (
          <div className="card mt-8 px-6">
            <PostList posts={posts} />
          </div>
        ) : (
          <div className="card mt-8 p-8 text-neutral-700">
            Nothing yet. I'm told blogs work better when you write in them.
          </div>
        )}
      </section>
    </>
  );
}
