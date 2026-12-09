import { Link } from "react-router-dom"
import type { Project } from "@/data/projects"
import { StatusLabel } from "@/components/StatusLabel"

function ProjectLinks({ project }: { project: Project }) {
  return (
    <p className="flex flex-wrap gap-x-5 gap-y-1 text-t16">
      {project.caseStudy && (
        <Link to={`/project/${project.slug}`} className="hydro font-semibold">
          Read the case study
        </Link>
      )}
      {project.live && (
        <a href={project.live} target="_blank" rel="noreferrer" className="hydro">
          Visit the site
        </a>
      )}
      {project.github && (
        <a href={project.github} target="_blank" rel="noreferrer" className="hydro">
          Source
        </a>
      )}
    </p>
  )
}

/** A project with a screenshot, set as an inset map beside its text. */
export function FeaturedProject({ project, flip }: { project: Project; flip: boolean }) {
  return (
    <article className="grid items-start gap-6 md:grid-cols-[7fr_5fr] md:gap-10">
      <a
        href={project.live ?? `/project/${project.slug}`}
        target={project.live ? "_blank" : undefined}
        rel="noreferrer"
        className={`block border border-ink bg-paper p-1.5 ${flip ? "md:order-2" : ""}`}
        aria-label={`${project.name}, open the site`}
      >
        <img
          src={project.screenshot}
          alt={`${project.name} home page`}
          width={1440}
          height={900}
          loading="lazy"
          className="block aspect-[16/10] w-full object-cover object-top"
        />
      </a>
      <div className="flex flex-col gap-3">
        <StatusLabel status={project.status} />
        <h3 className="text-t28">{project.name}</h3>
        <p className="text-t21">{project.tagline}</p>
        <p className="measure text-ink-2">{project.description}</p>
        {project.note && <p className="text-t14 text-ink-2 italic">{project.note}</p>}
        <p className="text-t14 text-ink-2">Built with {project.stack.join(", ")}.</p>
        <ProjectLinks project={project} />
      </div>
    </article>
  )
}

/** A project without a screenshot: one row of the index. */
export function IndexRow({ project }: { project: Project }) {
  return (
    <article className="grid gap-2 border-t border-ink py-6 md:grid-cols-[5fr_7fr] md:gap-10">
      <div className="flex flex-col gap-1">
        <StatusLabel status={project.status} />
        <h3 className="text-t21 font-semibold">{project.name}</h3>
        <p className="text-ink-2">{project.tagline}</p>
      </div>
      <div className="flex flex-col gap-3">
        <p className="measure text-ink-2">{project.description}</p>
        <p className="text-t14 text-ink-2">Built with {project.stack.join(", ")}.</p>
        <ProjectLinks project={project} />
      </div>
    </article>
  )
}
