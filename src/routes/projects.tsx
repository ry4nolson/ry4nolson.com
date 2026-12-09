import { ProjectCard } from "~/components/ProjectCard";
import { activeProjects, deprecatedProjects } from "~/lib/projects";

export function meta() {
  return [
    { title: "Projects · Ryan Olson" },
    {
      name: "description",
      content: "Things I've built: Clumsy, knURLink, Guitloft, The Annex, and a couple I've retired.",
    },
  ];
}

export default function Projects() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
      <p className="kicker">The shelf</p>
      <h1 className="mt-3 font-display text-5xl font-extrabold tracking-tight sm:text-6xl">Projects</h1>
      <p className="mt-5 max-w-2xl text-lg text-neutral-700">
        Stuff I've shipped, stuff I'm still poking at, and one thing I've put out to pasture.
      </p>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {activeProjects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
      </div>

      {deprecatedProjects.length > 0 && (
        <section className="mt-20">
          <h2 className="font-display text-2xl font-extrabold tracking-tight">The retired shelf</h2>
          <p className="mt-2 text-neutral-600">No longer maintained. Kept around so the links don't rot.</p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {deprecatedProjects.map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
