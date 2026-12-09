import { cva } from "class-variance-authority"

/** Button styling for links. Every button-looking control on the site navigates. */
export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-md text-t14 font-semibold disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-hydro text-paper hover:bg-hydro-deep",
        outline: "border border-ink bg-paper text-ink hover:bg-paper-2",
      },
      size: {
        default: "h-10 px-4",
        sm: "h-8 px-3",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
)
