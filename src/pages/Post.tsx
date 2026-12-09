import { Link, useParams } from "react-router-dom"
import { bySlug } from "@/data/posts"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { Seo } from "@/components/Seo"

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  })
}

export function Post() {
  const { slug } = useParams<{ slug: string }>()
  const post = slug ? bySlug(slug) : undefined

  if (!post) {
    return (
      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="text-3xl font-semibold mb-3">
          Post not found
        </h1>
        <Link to="/writing" className={buttonVariants({ variant: "outline" })}>Back to writing</Link>
      </section>
    )
  }

  return (
    <article className="mx-auto max-w-2xl px-6 py-12 sm:py-16">
      <Seo
        title={post.title}
        description={post.summary}
        path={`/writing/${post.slug}`}
        type="article"
      />
      <Link
        to="/writing"
        className="hydro mb-12 inline-block"
      >
        Back to writing
      </Link>

      <header className="flex flex-col gap-4 mb-10">
        <div className="flex flex-wrap items-center gap-2 text-t14 tabular-nums text-ink-2">
          <span>{formatDate(post.date)}</span>
          {post.status === "draft" && (
            <Badge variant="muted">
              Draft
            </Badge>
          )}
          {post.tags.map((t) => (
            <Badge key={t} variant="outline">
              {t}
            </Badge>
          ))}
        </div>
        <h1 className="text-t36 sm:text-t48">
          {post.title}
        </h1>
        <p className="text-t21 text-ink">
          {post.summary}
        </p>
      </header>

      <div className="flex flex-col gap-6 text-t16 leading-[28px]">
        {post.body.split("\n\n").map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
    </article>
  )
}
