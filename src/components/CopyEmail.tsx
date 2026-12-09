import { useEffect, useState } from "react"
import { buttonVariants } from "@/components/ui/button"

type State = "idle" | "copied" | "failed"

const LABEL: Record<State, string> = {
  idle: "Copy",
  copied: "Copied",
  failed: "Copy failed",
}

/**
 * A mailto: link does nothing on a machine with no default mail handler, so
 * the address also gets a copy button.
 */
export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<State>("idle")

  useEffect(() => {
    if (state === "idle") return
    const t = window.setTimeout(() => setState("idle"), 2000)
    return () => window.clearTimeout(t)
  }, [state])

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setState("copied")
    } catch {
      setState("failed")
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className={`${buttonVariants({ variant: "outline", size: "sm" })} w-[7.5rem]`}
        aria-label={`Copy ${email}`}
      >
        {LABEL[state]}
      </button>
      <span className="sr-only" aria-live="polite">
        {state === "copied" ? `${email} copied` : state === "failed" ? "Copy failed" : ""}
      </span>
    </>
  )
}
