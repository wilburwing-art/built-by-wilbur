# built-by-wilbur

Portfolio site (Vite, React 19, TypeScript, Tailwind v4) deployed on Vercel, with unlisted sections for the kitchen, pottery, van and woodshop. README.md has the stack and commands.

## Workflow

Read by the user-level `/spec`, `/next` and `/gaps` commands. One backlog item per fresh session.

- **Backlog files:** `BACKLOG.md` (the "Queue" section, top to bottom).
- **Session rules:** none beyond this block. Use subagents for broad search. `built-by-wilbur-cards` is a git worktree of this repo on its own branch: work there stays on that branch and never changes this checkout.
- **Verify:** `npx tsc -p tsconfig.app.json --noEmit` after any edit, plus `npx eslint .`. Page changes are checked in a browser. `npm run build` runs only before a merge to main. A claimed count comes from a command run that session.
- **Blocked markers:** "Needs owner" in an item's text or under the "Needs owner" heading.
- **Commit and push:** stage by named path only; `public/prices.json`, `.claude/` and `screenshots/` can hold another session's work. Push to the checked-out branch after `git fetch` shows nothing new upstream; merging to main follows item 1. No attribution lines.
- **Standing rules:** unlisted sections (`/prices`, `/kitchen`, `/pottery`, `/van`, `/woodshop`) keep their `X-Robots-Tag: noindex` header and stay out of `robots.txt` and the sitemap. User-facing copy has no em or en dashes. Generated pages under `public/` come from the `scripts/` builders, never hand edits.
- **Lenses for `/gaps`:**
  1. `branches`: unmerged work and what main lacks.
  2. `lint`: type and lint errors, fast-refresh violations.
  3. `unlisted`: noindex coverage of every private route.
  4. `content`: placeholder markers and stale figures on public pages.
  5. `build`: generator scripts that fail or write files the repo does not track.
