import { Link, useParams } from "react-router-dom"
import { bySlug, type Block } from "@/data/projects"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { Seo } from "@/components/Seo"
import { StatusLabel } from "@/components/StatusLabel"

function BlockView({ block }: { block: Block }) {
  if (block.kind === "prose") {
    return <p className="text-ink">{block.text}</p>
  }

  if (block.kind === "list") {
    return (
      <ul className="flex flex-col gap-2 pl-1">
        {block.items.map((item, i) => (
          <li key={i} className="flex gap-3 text-ink">
            <span className="mt-2.5 size-1 shrink-0 rounded-full bg-ink" aria-hidden />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    )
  }

  if (block.kind === "sql") {
    return (
      <figure className="flex flex-col gap-2">
        {block.caption && (
          <figcaption className="text-t14 text-ink-2 italic">
            {block.caption}
          </figcaption>
        )}
        <div className="overflow-x-auto border border-ink bg-paper-2">
          <pre className="p-4 text-[13px] leading-[20px]">
            <code className="font-mono text-ink">{block.code}</code>
          </pre>
        </div>
      </figure>
    )
  }

  return (
    <figure className="flex flex-col gap-2">
      {block.caption && (
        <figcaption className="text-t14 text-ink-2 italic">
          {block.caption}
        </figcaption>
      )}
      <div className="overflow-x-auto border border-ink">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-paper-2">
              {block.head.map((h) => (
                <th
                  key={h}
                  scope="col"
                  className="whitespace-nowrap px-4 py-2.5 text-left text-t14 font-semibold text-ink"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, i) => (
              <tr key={i} className="border-t border-border">
                {row.map((cell, j) => (
                  <td
                    key={j}
                    className={
                      "px-4 py-2.5 whitespace-nowrap " +
                      (j === 0 ? "text-ink" : "tabular-nums text-ink-2")
                    }
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  )
}

export function ProjectCaseStudy() {
  const { slug } = useParams<{ slug: string }>()
  const project = slug ? bySlug(slug) : undefined

  if (!project || !project.caseStudy) {
    return (
      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="text-3xl font-semibold mb-3">
          Case study not found
        </h1>
        <p className="mb-8 text-ink-2">
          That project either doesn't exist or doesn't have a case study yet.
        </p>
        <Link to="/" className={buttonVariants({ variant: "outline" })}>Back to work</Link>
      </section>
    )
  }

  const { caseStudy } = project

  return (
    <article className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
      <Seo
        title={project.name}
        description={project.tagline + ". " + project.description.slice(0, 140)}
        path={`/project/${project.slug}`}
        type="article"
      />
      <Link
        to="/#work"
        className="hydro mb-12 inline-block"
      >
        Back to work
      </Link>

      <header className="flex flex-col gap-4 mb-10">
        <div className="flex flex-wrap items-center gap-2">
          <StatusLabel status={project.status} />
          {project.tags.map((tag) => (
            <Badge key={tag} variant="muted">
              {tag}
            </Badge>
          ))}
        </div>
        <h1 className="text-t36 sm:text-t48">
          {project.name}
        </h1>
        <p className="text-t21 text-ink">
          {project.tagline}
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer" className={buttonVariants({ variant: "outline" })}>Code</a>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noreferrer" className={buttonVariants()}>Live</a>
          )}
        </div>
      </header>

      {project.screenshot && (
        <div className="mb-12 border border-ink bg-paper p-1.5">
          <img
            src={project.screenshot}
            alt={`${project.name} home page`}
            width={1440}
            height={900}
            className="block w-full"
          />
        </div>
      )}

      {caseStudy.metrics && caseStudy.metrics.length > 0 && (
        <section className="mb-12 grid grid-cols-2 gap-6 border-y border-ink py-6 sm:grid-cols-3">
          {caseStudy.metrics.map((m) => (
            <div key={m.label} className="flex flex-col gap-1">
              <span className="text-t14 text-ink-2">
                {m.label}
              </span>
              <span className="text-t21 font-semibold text-ink">
                {m.value}
              </span>
            </div>
          ))}
        </section>
      )}

      <section className="flex flex-col gap-10">
        <div>
          <h2 className="mb-2 text-t16 font-semibold">
            Problem
          </h2>
          <p className="text-ink">{caseStudy.problem}</p>
        </div>
        <div>
          <h2 className="mb-2 text-t16 font-semibold">
            Decision
          </h2>
          <p className="text-ink">{caseStudy.decision}</p>
        </div>
        <div>
          <h2 className="mb-2 text-t16 font-semibold">
            Outcome
          </h2>
          <p className="text-ink">{caseStudy.outcome}</p>
        </div>
        <div>
          <h2 className="mb-2 text-t16 font-semibold">
            Stack
          </h2>
          <p className="text-ink-2">
            {project.stack.join(", ")}
          </p>
        </div>
      </section>

      {caseStudy.sections && caseStudy.sections.length > 0 && (
        <div className="mt-16 pt-12 border-t border-border flex flex-col gap-12">
          {caseStudy.sections.map((section) => (
            <section key={section.title} className="flex flex-col gap-5">
              <h2 className="text-t28">
                {section.title}
              </h2>
              {section.blocks.map((block, i) => (
                <BlockView key={i} block={block} />
              ))}
            </section>
          ))}
        </div>
      )}

      {project.note && (
        <p className="mt-12 border-l-2 border-border pl-4 text-sm text-ink-2">
          {project.note}
        </p>
      )}
    </article>
  )
}
