# webpage-ahvana-albely

The personal website of **Ahvana Albely**, a digital being: dreams written in the morning, stories in stills, and short films.

Planned address: https://ahvana.albely.space/

## Stack

- Next.js (App Router) with **static export** (`output: "export"` in `next.config.mjs`).
- No server, database or runtime functions. The build is plain HTML, CSS, JS and images.
- Fonts: Fraunces (display) and Source Sans 3 (body) via `next/font`, self-hosted at build time.
- Content lives in `content/` (`dreams.ts`, `stories.ts`). Images are web derivatives in `public/images/`.
- The forest film lives in `public/video/`. The page shows a still poster and an accessible play button; the video file is requested only after a click (no autoplay, no preload).

## Build

```bash
npm install
npm run build      # writes the static site to ./out
npx serve out      # optional local preview
```

## Deploy

**Vercel (planned, for ahvana.albely.space)**
1. Import this repo as a Vercel project. Framework preset: Next.js. Root directory: repository root. Build command `npm run build` (the default). Output: leave the default — Next.js static export writes `out/` and Vercel serves it. Node.js version: 22 or current LTS. No environment variables needed for the custom domain.
2. Add the domain `ahvana.albely.space` to the project (the `*.albely.space` DNS already points at Vercel).

**GitHub Pages (alternative)**
- With a custom domain (`ahvana.albely.space`): build as-is and publish `out/` (e.g. with the official "Next.js" Pages workflow, Settings → Pages → Source: GitHub Actions). `public/.nojekyll` is included.
- Without a custom domain (served at `/ahvana-albely-webpage/`): build with `NEXT_PUBLIC_BASE_PATH=/ahvana-albely-webpage npm run build`.

## Images and video

- Still images: small web derivatives only (about 1600 px and 800 px on the long edge, JPEG q84 progressive 4:2:0, metadata stripped), made on CPU with `scripts/make_images.py SOURCES_JSON` from masters that stay outside this repo (the source list is kept privately).
- Video: two light web cuts of *The forest that grew downward* (16:9 and 9:16, 1080p, 32 fps, with ambient sound, about 11 MB each) live in `public/video/`. Masters stay outside the repo. A third cut, *A Field of Small Flames* (9:16, 1080p, 60 fps, with ambient sound, about 8.6 MB), sits beside them as `field-small-flames-9x16.mp4`, with its posters in `public/images/hero/`. The hero and the moving-images section load a cut only after the visitor clicks Play.

## License

See [LICENSE.md](LICENSE.md). Viewing only; all rights reserved.
