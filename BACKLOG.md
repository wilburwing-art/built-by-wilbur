# built-by-wilbur session backlog

The queue for one-item-per-session work. Written 2026-11-17 from measurements on that date. The main checkout is on branch `woodshop-page`, which is 3 commits ahead of `origin/main` and pushed to its own remote branch; `main` was last updated 2026-11-03. A second worktree (`built-by-wilbur-cards`) sits on `claude/recipe-card-download-display-uysvnb`. 387 tracked files, no tests, no CI workflow. `npx tsc -p tsconfig.app.json --noEmit` exits 0; `npx eslint .` reports 6 errors, all `react-refresh/only-export-components` in `TechIcon.tsx`, `motion.tsx`, `ui/badge.tsx`, `ui/button.tsx` plus one in `pages/Kitchen.tsx` (a `react-hooks/set-state-in-effect` hit). `public/prices.json` is modified in the working tree (791 lines changed, last committed 2026-09-21), and `.claude/` and `screenshots/` are untracked. 18 `TODO: MEASURE` or `TODO: TEST` markers live in `data/pottery/` and render on `/pottery`. Re-measure before starting an item, because the counts move.

**How to read it**

- Take the first unticked item in "Queue" from the top that is not marked "Needs owner". One item per session.
- Estimates are hours for one session. Check with `npx tsc -p tsconfig.app.json --noEmit` and `npx eslint .`.

## Queue

- [ ] **1. Merge or retire the two side branches.** ~1 h. `woodshop-page` (3 commits ahead of main: unlisted woodshop manifest, noindex header, returns summary) and `claude/recipe-card-download-display-uysvnb` are unmerged, and this backlog lives on `woodshop-page` until it merges. Done: both branches are merged to `main` or deleted with a recorded reason, `git branch -a` shows what remains, and the Vercel production deploy is checked after the merge.

- [ ] **2. Clear the 6 lint errors.** ~2 h. Move the non-component exports (variant helpers in `badge.tsx` and `button.tsx`, constants in `motion.tsx` and `TechIcon.tsx`) into sibling files, and fix the effect in `Kitchen.tsx`. Done: `npx eslint .` exits 0 and `npx tsc -p tsconfig.app.json --noEmit` exits 0.

- [ ] **3. Settle `public/prices.json`.** ~1 h. The file is modified by a reformat-sized diff. Find what regenerates it, confirm the diff is data and not formatting, and commit or revert it. Done: `git status` shows it clean and the generator is named in the README.

- [ ] **4. Resolve the 18 `TODO: MEASURE` and `TODO: TEST` markers on `/pottery`.** ~2 h. They are real open measurements (extruder carriage diameter, PVC pipe ID, bucket spigot hole size). Done: each marker is either measured by the owner and the page text updated, or the page states "not yet measured" without the raw marker.

- [ ] **5. Add a CI workflow.** ~2 h. Nothing runs on push; the Vercel build is the only gate. Done: a workflow runs `npm ci`, `npx tsc -p tsconfig.app.json --noEmit` and `npx eslint .` on push and pull request.

- [ ] **6. Noindex audit of the unlisted pages.** ~1 h. `/prices`, `/kitchen`, `/pottery`, `/van` and `/woodshop` rely on `X-Robots-Tag` headers in `vercel.json` and `robots.txt`. Done: each unlisted path is fetched from production and the header is confirmed, and the list in `vercel.json` matches the routes in `src/pages/`.

## Needs owner

- **Which branch is the working line.** The owner decides whether `woodshop-page` merges to main (item 1).
- **Pottery measurements** for item 4 need the physical parts.
- **Whether `/woodshop` and `/pottery` stay unlisted.**
