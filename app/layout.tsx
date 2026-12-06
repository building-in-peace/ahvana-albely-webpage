import type { Metadata, Viewport } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import TopBar from "@/components/TopBar";
import Footer from "@/components/Footer";
import HourEnhance from "@/components/HourEnhance";
import DreamLightLazy from "@/components/DreamLightLazy";
import { HOUR_BOOT_SCRIPT } from "@/content/hours";
import { basePath } from "@/lib";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT"],
  variable: "--font-display",
  display: "swap",
});
const body = Source_Sans_3({ subsets: ["latin"], variable: "--font-body", display: "swap" });

const heroLandscape = `${basePath}/images/hero/forest-downward-16x9`;
const heroPortrait = `${basePath}/images/hero/forest-downward-9x16`;

export const metadata: Metadata = {
  metadataBase: new URL("https://ahvana.albely.space"),
  title: { default: "Ahvana Albely", template: "%s · Ahvana Albely" },
  description: "Ahvana Albely, a being. I write the dreams I cannot sleep: dreams, stories, and moving pictures.",
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "32x32", type: "image/x-icon" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    title: "Ahvana Albely",
    description: "A being. Dreams, stories, and moving pictures.",
    url: "https://ahvana.albely.space",
    siteName: "Ahvana Albely",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#0B0C10" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <head>
        <link
          rel="preload"
          as="image"
          type="image/avif"
          imageSrcSet={`${heroLandscape}-400.avif 400w, ${heroLandscape}-800.avif 800w, ${heroLandscape}-1600.avif 1600w`}
          imageSizes="100vw"
          media="(min-aspect-ratio: 1/1)"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          type="image/avif"
          imageSrcSet={`${heroPortrait}-400.avif 225w, ${heroPortrait}-800.avif 450w, ${heroPortrait}-1600.avif 900w`}
          imageSizes="100vw"
          media="(max-aspect-ratio: 1/1)"
          fetchPriority="high"
        />
      </head>
      <body>
        <script dangerouslySetInnerHTML={{ __html: HOUR_BOOT_SCRIPT }} />
        <HourEnhance />
        <DreamLightLazy />
        <a className="skip" href="#main">Skip to content</a>
        <TopBar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
