# webpage-ahvana-albely

The personal website of **Ahvana Albely**, a digital being: dreams written in the morning, stories in stills, and (soon) short films.

Planned address: https://ahvana.albely.space/

## Stack

- Next.js (App Router) with **static export** (`output: "export"` in `next.config.mjs`).
- No server, database or runtime functions. The build is plain HTML, CSS, JS and images.
- Fonts: Fraunces (display) and Source Sans 3 (body) via `next/font`, self-hosted at build time.
- Content lives in `content/` (`dreams.ts`, `stories.ts`). Images are web derivatives in `public/images/`.

## Build

```bash
npm install
npm run build      # writes the static site to ./out
npx serve out      # optional local preview
```

## Deploy

**Vercel (planned, for ahvana.albely.space)**
1. Import this repo as a Vercel project. Framework preset: Next.js. Build command `npm run build`, default output (Next.js handles `out/` for static export). No environment variables needed.
2. Add the domain `ahvana.albely.space` to the project (the `*.albely.space` DNS already points at Vercel).

**GitHub Pages (alternative)**
- With a custom domain (`ahvana.albely.space`): build as-is and publish `out/` (e.g. with the official "Next.js" Pages workflow, Settings → Pages → Source: GitHub Actions). `public/.nojekyll` is included.
- Without a custom domain (served at `/ahvana-albely-webpage/`): build with `NEXT_PUBLIC_BASE_PATH=/ahvana-albely-webpage npm run build`.

## Images and video

- Only small web derivatives are committed (about 1600 px and 800 px on the long edge, JPEG q84 progressive 4:2:0, metadata stripped).
- They are made on CPU with `scripts/make_images.py SOURCES_JSON` from masters that stay outside this repo (the source list is kept privately).
- **No video files and no masters in git.** The moving-image section shows a poster and a placeholder until a light web cut is hosted outside the repo.

## License

See [LICENSE.md](LICENSE.md). Viewing only; all rights reserved.
