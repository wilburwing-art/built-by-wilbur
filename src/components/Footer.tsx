const LINKS = [
  { href: "https://github.com/wilburwing-art", label: "GitHub" },
  { href: "https://www.linkedin.com/in/wilbur-pyn/", label: "LinkedIn" },
  { href: "https://www.upwork.com/freelancers/~01459c60bf3db4069f", label: "Upwork" },
  { href: "https://github.com/wilburwing-art/built-by-wilbur", label: "Source for this site" },
]

export function Footer() {
  return (
    <footer className="mt-24 border-t border-ink">
      <div className="mx-auto flex max-w-[1168px] flex-col gap-4 px-6 py-10 text-t14 sm:flex-row sm:items-start sm:justify-between">
        <p className="text-ink-2">
          Built by Wilbur, {new Date().getFullYear()}.
          <br />
          Map from USGS 3DEP elevation data.
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} target="_blank" rel="noreferrer" className="hydro">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
