import { useState, type ReactNode } from "react"
import topoSvg from "@/assets/topo/wasatch.svg?raw"
import topo from "@/data/topo.json"

// The builder writes a bare <svg> with two <path> elements; keep only the
// paths so this component owns the viewBox, the labels and the draw-in.
const PATHS = topoSvg.replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "")

const SCALE_KM = 5
const scalePct = (SCALE_KM / topo.width_km) * 100

function dms(value: number, pos: string, neg: string) {
  const v = Math.abs(value)
  const d = Math.floor(v)
  const m = Math.floor((v - d) * 60)
  const s = Math.round(((v - d) * 60 - m) * 60)
  return `${d}°${String(m).padStart(2, "0")}′${String(s).padStart(2, "0")}″ ${value >= 0 ? pos : neg}`
}

const NW = `${dms(topo.nw.lat, "N", "S")}  ${dms(topo.nw.lon, "E", "W")}`
const SE = `${dms(topo.se.lat, "N", "S")}  ${dms(topo.se.lon, "E", "W")}`

/** Plays the contour draw-in once per visit, not on every return to home. */
function useFirstVisit() {
  const [first] = useState(() => {
    if (typeof window === "undefined") return false
    const seen = sessionStorage.getItem("bbw-topo-drawn")
    sessionStorage.setItem("bbw-topo-drawn", "1")
    return !seen
  })
  return first
}

export function TopoHero({ label }: { label: ReactNode }) {
  const draw = useFirstVisit()
  const { w, h } = topo.view

  return (
    <section id="top" aria-labelledby="hero-name" className="mx-auto max-w-[1168px] px-6 pt-8">
      <p className="mb-1.5 text-t12 tabular-nums text-ink-2">{NW}</p>

      <div className="relative border border-ink">
        <svg
          viewBox={`0 0 ${w} ${h}`}
          className={`block w-full ${draw ? "topo-draw" : ""}`}
          role="img"
          aria-label={`Contour map of the Central Wasatch, Utah, ${topo.interval_m} meter interval`}
        >
          <g
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="[&_.c-minor]:stroke-contour [&_.c-minor]:[stroke-width:0.7] [&_.c-minor]:opacity-60 [&_.c-index]:stroke-contour-index [&_.c-index]:[stroke-width:1.4]"
            dangerouslySetInnerHTML={{ __html: PATHS }}
          />
          <g className="max-sm:hidden" fontFamily="inherit">
            {topo.peaks.map((p) => (
              <g key={p.name} transform={`translate(${p.x} ${p.y})`}>
                <path d="M-5 -5L5 5M-5 5L5 -5" stroke="#000" strokeWidth="1.6" />
                <text x="14" y="-8" fontSize="21" fill="#000">
                  {p.name}
                </text>
                <text x="14" y="15" fontSize="18" fill="#000" style={{ fontVariantNumeric: "tabular-nums" }}>
                  {p.elev_m.toLocaleString("en-US")}
                </text>
              </g>
            ))}
          </g>
        </svg>

        <div className="border-t border-ink bg-paper p-6 sm:absolute sm:bottom-8 sm:left-8 sm:w-[min(420px,40%)] sm:border sm:p-7">
          {label}
        </div>
      </div>

      <div className="mt-2" aria-hidden>
        <div className="flex" style={{ width: `${scalePct}%` }}>
          <span className="h-1.5 flex-1 border border-ink bg-ink" />
          <span className="h-1.5 flex-1 border border-l-0 border-ink" />
        </div>
      </div>
      <div className="mt-1 flex flex-wrap items-start justify-between gap-x-8 gap-y-2 text-t12 text-ink-2">
        <p className="tabular-nums">0 to {SCALE_KM} kilometers</p>
        <p className="max-w-[52ch]">
          Central Wasatch, Utah. Contour interval {topo.interval_m} meters, index
          contours every {topo.index_every_m}. Elevations in meters from USGS 3DEP,
          public domain.
        </p>
        <p className="tabular-nums">{SE}</p>
      </div>
    </section>
  )
}
