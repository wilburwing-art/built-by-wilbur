# built-by-wilbur

Portfolio site for Wilbur Pyn: selected work in AI engineering and client web builds, at [builtbywilbur.com](https://builtbywilbur.com). Unlisted sections for the kitchen, pottery, van and woodshop live alongside it.

## Stack

- Vite, React 19, TypeScript
- Tailwind CSS v4, with the design tokens in `src/index.css`
- Public Sans (self-hosted through Fontsource), JetBrains Mono for code blocks only
- Deploys to Vercel from `main`

## Design

The employer-facing pages (`/`, `/project/:slug`, `/writing`) follow USGS topographic map conventions. Each colour keeps the job it has on a printed quad:

| Token | Hex | Used for |
|---|---|---|
| `ink` | `#000000` | names and text |
| `contour` / `contour-index` | `#a8784c` / `#7d5532` | terrain linework only |
| `hydro` | `#1f5fa0` | anything you can follow: links (blue italic, the way water is lettered) and the primary button |
| `woodland` | `#ddebd3` | the work index background |
| `revision` | `#8e2c7a` | "In development" status, the way USGS purple marks revised features |

Type runs on a 12 / 14 / 16 / 21 / 28 / 36 / 48 / 72 px scale (`text-t12` through `text-t72`). The one motion on the page is the contour draw-in on the first visit, skipped under `prefers-reduced-motion`.

The unlisted pages carry their own CSS and do not read these tokens.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build   # regenerates the unlisted pages, then tsc -b && vite build
npm run preview
```

`npm run build` runs the generators in `scripts/` (`build-recipes.mjs`, `sync-van-docs.mjs`, `build-pottery-docs.mjs`), which rewrite files under `public/`. Commit those only when their source changed.

## The hero map

`src/assets/topo/wasatch.svg` and `src/data/topo.json` are generated from a USGS 3DEP elevation model of the Central Wasatch (public domain). The DEM lives in the `bench-to-bowl` repo and is gitignored there, so the script is not part of `npm run build`. Re-run it only to change the map:

```bash
uv run scripts/build-topo.py [path/to/dem.tif]   # default: ~/repos/bench-to-bowl/data/raw/dem.tif
```

It needs GDAL on the PATH (`brew install gdal`). Corner coordinates, the scale bar and the contour interval on the page are all read from `topo.json`. Summit labels are limited to peaks whose DEM high point lands within 15 ft of the published summit height; the script records which were tried and dropped.

## Edit the projects shown

Project content lives in `src/data/projects.ts`. A project with a `screenshot` renders as a large inset in the work index; one without renders as a row under "Also built". Screenshots are 1440x900 captures of the live site, saved as WebP under `public/work/`.

The headshot is `public/about/wilbur.webp`.

## Deploy

Push to `main`. Vercel builds with `npm run build` and serves `dist/` with SPA routing; the `X-Robots-Tag: noindex` headers for the unlisted pages are in `vercel.json`.
