import { byAudience, type Audience } from "@/data/projects"
import { FeaturedProject, IndexRow } from "@/components/ProjectCard"
import { TopoHero } from "@/components/TopoHero"
import { buttonVariants } from "@/components/ui/button"
import { useAudience } from "@/hooks/useAudience"
import { cn } from "@/lib/utils"
import { Seo } from "@/components/Seo"
import { CopyEmail } from "@/components/CopyEmail"

const EMAIL = "WilburWing@gmail.com"

const COPY: Record<"ai" | "client", { lead: string; sub: string }> = {
  ai: {
    lead: "I build AI-native products with Claude, PydanticAI, and RAG.",
    sub: "AI engineer focused on agent orchestration, retrieval pipelines, and cost-aware production deployments. I ship small, test often, and instrument everything.",
  },
  client: {
    lead: "I design and ship beautiful, fast websites, end to end.",
    sub: "Full-stack web builder working in React, TypeScript, Tailwind, and Vercel. I take small and medium businesses from no-site to launched in a week, with craft on every screen.",
  },
}

function HeroLabel({ audience }: { audience: Audience }) {
  const copy = COPY[audience === "ai" ? "ai" : "client"]
  return (
    <div className="flex flex-col gap-3">
      <h1 id="hero-name" className="text-t36 sm:text-t48">
        Hi, I'm Wilbur.
      </h1>
      <p className="text-t21 font-medium">{copy.lead}</p>
      <p className="text-ink-2">{copy.sub}</p>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-2">
        <a href="#work" className={buttonVariants()}>See the work</a>
        <a href={`mailto:${EMAIL}`} className="hydro">
          Email me
        </a>
      </div>
      <p className="text-t14 text-ink-2">Available for full-time roles and client work.</p>
    </div>
  )
}

function AudienceToggle({
  audience,
  setAudience,
}: {
  audience: Audience
  setAudience: (a: Audience) => void
}) {
  const options: { value: Audience; label: string }[] = [
    { value: "ai", label: "AI engineering" },
    { value: "client", label: "Client work" },
  ]
  return (
    <div role="tablist" aria-label="Work view" className="flex gap-6">
      {options.map((opt) => {
        const active = audience === opt.value
        return (
          <button
            key={opt.value}
            role="tab"
            aria-selected={active}
            onClick={() => setAudience(opt.value)}
            className={cn(
              "border-b-2 pb-1 text-t16 font-semibold",
              active ? "border-ink text-ink" : "border-transparent text-ink-2 hover:text-ink",
            )}
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}

function Work({
  audience,
  setAudience,
}: {
  audience: Audience
  setAudience: (a: Audience) => void
}) {
  const items = byAudience(audience)
  const featured = items.filter((p) => p.screenshot)
  const rest = items.filter((p) => !p.screenshot)

  return (
    <section id="work" className="mt-20 scroll-mt-14 bg-woodland">
      <div className="mx-auto max-w-[1168px] px-6 py-20">
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-t36">
            {audience === "ai" ? "AI systems I've built" : "Sites and products I've shipped"}
          </h2>
          <AudienceToggle audience={audience} setAudience={setAudience} />
        </div>

        {featured.length > 0 && (
          <div className="flex flex-col gap-16">
            {featured.map((p, i) => (
              <FeaturedProject key={p.slug} project={p} flip={i % 2 === 1} />
            ))}
          </div>
        )}

        {rest.length > 0 && (
          <div className={featured.length > 0 ? "mt-20" : ""}>
            {featured.length > 0 && <h3 className="mb-4 text-t21 font-semibold">Also built</h3>}
            <div className="border-b border-ink">
              {rest.map((p) => (
                <IndexRow key={p.slug} project={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

const SKILLS = [
  "TypeScript",
  "React",
  "Next.js",
  "Vite",
  "Tailwind",
  "Python",
  "FastAPI",
  "the Anthropic SDK",
  "PydanticAI",
  "RAG",
  "Supabase",
  "Postgres",
  "Vercel",
]

function About() {
  return (
    <section id="about" className="mx-auto max-w-[1168px] scroll-mt-14 px-6 py-20">
      <div className="grid gap-8 md:grid-cols-[5fr_7fr] md:gap-10">
        <div className="flex flex-col gap-6">
          <h2 className="text-t36">A builder who ships</h2>
          <figure className="w-40 border border-ink bg-paper p-1.5 sm:w-48">
            <img
              src="/about/wilbur.webp"
              alt="Wilbur Pyn"
              width={480}
              height={480}
              loading="lazy"
              className="block aspect-square w-full"
            />
          </figure>
        </div>
        <div className="measure flex flex-col gap-5">
          <p>
            I build tools for the domains I actually live in: ceramics,
            backcountry travel, fitness, and real-estate development. Most of
            what you see above is running for real users, not tutorials.
          </p>
          <p>
            On the AI side, I work with the Anthropic SDK, PydanticAI, RAG
            pipelines, and multi-agent orchestration. I think hard about cost,
            latency, and where an LLM is the right hammer, and where it isn't.
          </p>
          <p>
            On the web side, I ship in React, TypeScript, Tailwind, Next.js,
            Vite, Supabase, and Vercel. I care about typography, load time, and
            the craft that separates "indistinguishable from a template" from
            "this feels good to use."
          </p>
          <p className="text-t14 text-ink-2">Tools I use most: {SKILLS.join(", ")}.</p>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-[1168px] scroll-mt-14 px-6">
      <div className="grid gap-8 border-t border-ink pt-12 md:grid-cols-[5fr_7fr] md:gap-10">
        <h2 className="text-t36">Got a project? Let's talk.</h2>
        <div className="flex flex-col gap-4">
          <p className="measure">
            I take on a small number of client projects each month, plus
            full-time AI Engineer roles. Email is fastest.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <a href={`mailto:${EMAIL}`} className="hydro w-fit text-t28 font-medium sm:text-t36">
              {EMAIL}
            </a>
            <CopyEmail email={EMAIL} />
          </div>
          <p className="flex gap-5">
            <a href="https://github.com/wilburwing-art" target="_blank" rel="noreferrer" className="hydro">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/wilbur-pyn/" target="_blank" rel="noreferrer" className="hydro">
              LinkedIn
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}

export function Home() {
  const [audience, setAudience] = useAudience()

  return (
    <>
      <Seo
        title={audience === "ai" ? "AI Engineering" : "Client Work"}
        description={
          audience === "ai"
            ? "Wilbur Pyn. AI engineer. Agents, RAG, orchestration, Claude and the Anthropic stack."
            : "Wilbur Pyn. Full-stack web builder. Fast, beautiful sites and products for small and medium businesses."
        }
      />
      <TopoHero label={<HeroLabel audience={audience} />} />
      <Work audience={audience} setAudience={setAudience} />
      <About />
      <Contact />
    </>
  )
}
