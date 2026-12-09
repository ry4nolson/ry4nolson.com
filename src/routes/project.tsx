import { data, Link, useLoaderData } from "react-router";
import type { Route } from "./+types/project";
import { ScreenshotGallery } from "~/components/Lightbox";
import { accentClasses, getProject, projects } from "~/lib/projects";
import { hasChangelog } from "~/lib/changelogs.server";

export function loader({ params }: Route.LoaderArgs) {
  const project = getProject(params.projectSlug);
  if (!project) throw data("Not found", { status: 404 });
  return { slug: project.slug, hasChangelog: hasChangelog(project.slug) };
}

export function meta({ loaderData }: Route.MetaArgs) {
  const project = loaderData ? getProject(loaderData.slug) : undefined;
  if (!project) return [{ title: "Project not found · Ryan Olson" }];
  return [
    { title: `${project.title} · Ryan Olson` },
    { name: "description", content: project.tagline },
  ];
}

export default function ProjectPage() {
  const { slug, hasChangelog } = useLoaderData<typeof loader>();
  const project = getProject(slug)!;
  const accent = accentClasses[project.accent];
  const deprecated = project.status === "deprecated";

  const others = projects.filter((p) => p.slug !== slug && p.status === "active").slice(0, 3);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="font-mono text-sm text-neutral-500">
        <Link to="/projects" className="font-semibold text-brand-primary-dark hover:underline">
          projects
        </Link>
        <span className="mx-2">/</span>
        <span>{project.slug}</span>
      </p>

      <header className="mt-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className={`h-5 w-5 rounded-full border-2 border-ink ${accent.bg}`} aria-hidden />
          {deprecated ? (
            <span className="chip !border-red-700 !text-red-700">deprecated</span>
          ) : (
            project.sticker && <span className={`chip ${accent.soft}`}>{project.sticker}</span>
          )}
          {project.platforms.map((p) => (
            <span key={p} className="chip">
              {p}
            </span>
          ))}
        </div>
        <h1
          className={`mt-5 font-display text-6xl font-extrabold tracking-tight sm:text-8xl ${
            deprecated ? "text-neutral-500" : ""
          }`}
        >
          {project.title}
        </h1>
        <p className="mt-5 max-w-3xl text-2xl leading-snug text-neutral-800">{project.tagline}</p>
      </header>

      {deprecated && project.statusNote && (
        <div className="mt-10 rounded-2xl border-2 border-dashed border-red-700 bg-red-50 p-6 text-red-900">
          <p className="font-display text-lg font-extrabold">Heads up: this one's retired.</p>
          <p className="mt-1">{project.statusNote}</p>
        </div>
      )}

      {(project.links.length > 0 || hasChangelog) && (
        <div className="mt-10 flex flex-wrap gap-4">
          {project.links.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={i === 0 ? "btn-primary" : "btn-plain"}
            >
              {link.label} ↗
            </a>
          ))}
          {hasChangelog && (
            <Link to={`/projects/${project.slug}/changelog`} className="btn-plain">
              Changelog
            </Link>
          )}
        </div>
      )}

      <div className="mt-14 grid gap-10 md:grid-cols-[1.1fr_1fr]">
        <section>
          <h2 className="kicker">What it is</h2>
          <p className="mt-4 text-lg leading-8 text-neutral-800">{project.description}</p>
          <div className="mt-6 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span key={tag} className="font-mono text-xs text-neutral-500">
                #{tag.toLowerCase().replace(/\s+/g, "-")}
              </span>
            ))}
          </div>
        </section>
        <section className={`card p-6 ${deprecated ? "bg-paper-dark" : accent.soft}`}>
          <h2 className="kicker !text-ink">{deprecated ? "What it did" : "What it does"}</h2>
          <ul className="mt-4 space-y-3">
            {project.features.map((f) => (
              <li key={f} className="flex gap-3">
                <span className={`mt-2 h-2.5 w-2.5 shrink-0 rounded-sm border-2 border-ink ${accent.bg}`} aria-hidden />
                <span className="text-neutral-800">{f}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {project.screenshots && project.screenshots.length > 0 && (
        <section className="mt-16">
          <h2 className="kicker">Screenshots</h2>
          <div className="mt-5">
            <ScreenshotGallery shots={project.screenshots} title={project.title} />
          </div>
        </section>
      )}

      {others.length > 0 && (
        <section className="mt-20 border-t-2 border-ink/10 pt-10">
          <h2 className="font-display text-xl font-extrabold">Other stuff I made</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {others.map((p) => (
              <Link key={p.slug} to={`/projects/${p.slug}`} className="btn-plain py-2">
                <span className={`h-3 w-3 rounded-full border-2 border-ink ${accentClasses[p.accent].bg}`} aria-hidden />
                {p.title}
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
