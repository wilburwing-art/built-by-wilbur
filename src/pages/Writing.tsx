import { Link } from "react-router-dom"
import { posts } from "@/data/posts"
import { Badge } from "@/components/ui/badge"
import { Seo } from "@/components/Seo"

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  })
}

export function Writing() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
      <Seo
        title="Writing"
        description="Short notes on building: AI engineering, data pipelines, and web craft."
        path="/writing"
      />
      <header className="mb-12">
        <h1 className="mb-4 text-t36 sm:text-t48">
          Notes on building.
        </h1>
        <p className="max-w-2xl text-t21 text-ink">
          Short pieces on how I think about AI engineering, data pipelines,
          and web craft. Drafts appear first, polished versions follow.
        </p>
      </header>

      <ul className="flex flex-col border-t border-border">
        {posts.map((p) => (
          <li key={p.slug} className="border-b border-border">
            <Link
              to={`/writing/${p.slug}`}
              className="group flex flex-col gap-2 py-6"
            >
              <div className="flex flex-wrap items-center gap-2 text-t14 tabular-nums text-ink-2">
                <span>{formatDate(p.date)}</span>
                {p.status === "draft" && (
                  <Badge variant="muted">
                    Draft
                  </Badge>
                )}
                {p.tags.map((t) => (
                  <Badge key={t} variant="outline">
                    {t}
                  </Badge>
                ))}
              </div>
              <h2 className="text-t21 font-semibold group-hover:text-hydro">
                {p.title}
              </h2>
              <p className="text-ink-2">
                {p.summary}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
