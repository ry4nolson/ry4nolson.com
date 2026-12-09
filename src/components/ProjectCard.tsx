import { Link } from "react-router";
import { accentClasses, type Project } from "~/lib/projects";

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  const accent = accentClasses[project.accent];
  const deprecated = project.status === "deprecated";
  // alternate a slight tilt on the sticker so the grid feels less like a spreadsheet
  const tilt = index % 2 === 0 ? "rotate-6" : "-rotate-6";

  return (
    <Link
      to={`/projects/${project.slug}`}
      className={`card card-hover group relative flex h-full flex-col overflow-hidden ${
        deprecated ? "bg-paper-dark" : ""
      }`}
    >
      <div className={`h-3 border-b-2 border-ink ${accent.bg} ${deprecated ? "opacity-60" : ""}`} />

      {project.sticker && !deprecated && (
        <span
          className={`absolute right-4 top-6 ${tilt} rounded-md border-2 border-ink ${accent.soft} px-2 py-0.5 font-mono text-[11px] font-bold uppercase shadow-hard-sm transition group-hover:rotate-0`}
        >
          {project.sticker}
        </span>
      )}
      {deprecated && (
        <span className="absolute right-4 top-6 -rotate-6 rounded-md border-2 border-red-700 px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-red-700">
          deprecated
        </span>
      )}

      <div className="flex flex-1 flex-col p-6">
        <h3
          className={`pr-16 font-display text-2xl font-extrabold tracking-tight ${
            deprecated ? "text-neutral-500 line-through decoration-2" : ""
          }`}
        >
          {project.title}
        </h3>
        <p className={`mt-2 flex-1 ${deprecated ? "text-neutral-500" : "text-neutral-700"}`}>
          {project.tagline}
        </p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.platforms.map((p) => (
            <span key={p} className="chip">
              {p}
            </span>
          ))}
        </div>
        <span className="mt-5 font-display text-sm font-bold text-brand-primary-dark">
          {deprecated ? "Read the obituary" : "Take a look"}{" "}
          <span className="inline-block transition group-hover:translate-x-1">→</span>
        </span>
      </div>
    </Link>
  );
}
