// Static export: `npm run build` writes a plain static site to ./out
// Works on Vercel (framework preset: Next.js) and on GitHub Pages.
// For a GitHub Pages project URL (/<repo>/) set NEXT_PUBLIC_BASE_PATH=/ahvana-albely-webpage
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath,
  assetPrefix: basePath || undefined,
};

export default nextConfig;
