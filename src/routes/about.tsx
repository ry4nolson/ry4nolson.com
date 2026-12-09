import { Link } from "react-router";
import { accentClasses, activeProjects } from "~/lib/projects";

export function meta() {
  return [
    { title: "About · Ryan Olson" },
    { name: "description", content: "Who I am, what I build, and how to say hi." },
  ];
}

const facts = [
  { k: "based in", v: "the US" },
  { k: "runs", v: "ry4nolson LLC" },
  { k: "shipping since", v: "2010" },
  { k: "stack", v: "TypeScript, Swift, a little Rust" },
  { k: "builds with", v: "Claude and Windsurf" },
  { k: "ships to", v: "the web, macOS, sometimes Windows and Linux" },
];

export default function About() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
      <p className="kicker">Hi</p>
      <h1 className="mt-3 font-display text-5xl font-extrabold tracking-tight sm:text-6xl">
        I'm Ryan. I make <span className="squiggle">things</span>.
      </h1>

      <div className="mt-12 grid gap-12 md:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6 text-lg leading-8 text-neutral-800">
          <p>
            I build software and run <strong>ry4nolson LLC</strong> so I can keep doing it. Some of it is client work.
            A lot of it is me getting annoyed at a tool and writing a smaller, faster one.
          </p>
          <p>
            I'd rather ship something useful than polish the perfect thing forever. That's how you end up with a PDF
            viewer, a link router, a NAS sync app, and a guitar designer all on the same shelf.
          </p>
          <p>
            I've been writing software professionally since 2010, and for most of that I typed every line myself.
            These days I build with AI and I'm not shy about it. Claude and Windsurf write a lot of the code now.
            Fifteen-plus years of doing it by hand is how I know what to ask for, what's wrong with what comes back,
            and what's good enough to ship. That's how one person keeps a shelf this full without it all rotting.
          </p>
          <p>
            Most of what I put out is free and open source. If something I made saves you an afternoon, that's the
            whole point.
          </p>
        </div>

        <aside className="card h-fit p-6">
          <dl className="space-y-4">
            {facts.map(({ k, v }) => (
              <div key={k}>
                <dt className="kicker">{k}</dt>
                <dd className="mt-1 font-display text-lg font-bold">{v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      <section className="mt-20">
        <h2 className="font-display text-3xl font-extrabold tracking-tight">What I'm working on</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {activeProjects.map((p) => (
            <li key={p.slug}>
              <Link to={`/projects/${p.slug}`} className="card card-hover flex items-start gap-4 p-4">
                <span className={`mt-1.5 h-4 w-4 shrink-0 rounded-full border-2 border-ink ${accentClasses[p.accent].bg}`} aria-hidden />
                <span>
                  <span className="font-display text-lg font-extrabold">{p.title}</span>
                  <span className="block text-neutral-700">{p.tagline}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="card mt-20 bg-brand-primary p-8 text-white sm:p-10">
        <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Say hi</h2>
        <p className="mt-3 max-w-xl text-lg text-white/90">
          Work, collabs, bug reports, or just to tell me my PDF viewer is good. I usually reply within a few days.
        </p>
        <a href="mailto:hello@ry4nolson.com" className="btn mt-6 bg-white text-ink">
          hello@ry4nolson.com
        </a>
      </section>
    </div>
  );
}
