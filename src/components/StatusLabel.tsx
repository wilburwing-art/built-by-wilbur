import type { Status } from "@/data/projects"

const LABEL: Record<Status, string> = {
  live: "Live",
  "in-dev": "In development",
  prototype: "Prototype",
}

// Purple is the USGS photorevision ink: it marks what is still changing.
const TONE: Record<Status, string> = {
  live: "text-ink-2",
  "in-dev": "text-revision",
  prototype: "text-ink-2",
}

export function StatusLabel({ status }: { status: Status }) {
  return <span className={`text-t14 ${TONE[status]}`}>{LABEL[status]}</span>
}
