import { data, Link, useLoaderData } from "react-router";
import type { Route } from "./+types/changelog";
import { loadChangelog } from "~/lib/changelogs.server";
import { getProject } from "~/lib/projects";

export function loader({ params }: Route.LoaderArgs) {
  const changelog = loadChangelog(params.projectSlug);
  if (!changelog) throw data("Not found", { status: 404 });
  const project = getProject(params.projectSlug);
  return { slug: params.projectSlug, projectTitle: project?.title ?? params.projectSlug, ...changelog };
}

export function meta({ loaderData }: Route.MetaArgs) {
  if (!loaderData) return [{ title: "Changelog · Ryan Olson" }];
  return [{ title: `${loaderData.title} · Ryan Olson` }];
}

export default function ChangelogPage() {
  const { slug, projectTitle, title, html } = useLoaderData<typeof loader>();

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="font-mono text-sm text-neutral-500">
        <Link to="/projects" className="font-semibold text-brand-primary-dark hover:underline">
          projects
        </Link>
        <span className="mx-2">/</span>
        <Link to={`/projects/${slug}`} className="font-semibold text-brand-primary-dark hover:underline">
          {slug}
        </Link>
        <span className="mx-2">/</span>
        <span>changelog</span>
      </p>
      <p className="kicker mt-8">{projectTitle}</p>
      <h1 className="mt-2 font-display text-5xl font-extrabold tracking-tight">{title}</h1>
      <article className="prose-site mt-10" dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}
