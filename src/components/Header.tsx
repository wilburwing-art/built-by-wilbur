import { Link } from "react-router-dom"

const NAV = [
  { to: "/#work", label: "Work" },
  { to: "/writing", label: "Writing" },
  { to: "/#about", label: "About" },
  { to: "/#contact", label: "Contact" },
]

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-rule bg-paper">
      <div className="mx-auto flex h-14 max-w-[1168px] items-center justify-between px-6">
        <Link to="/" className="text-t16 font-bold">
          Built by Wilbur
        </Link>
        <nav className="flex items-center gap-6 text-t14">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="hidden text-ink-2 hover:text-ink sm:inline"
            >
              {item.label}
            </Link>
          ))}
          <a href="mailto:WilburWing@gmail.com" className="hydro sm:hidden">
            Email
          </a>
        </nav>
      </div>
    </header>
  )
}
