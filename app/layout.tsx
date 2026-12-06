import type { Metadata, Viewport } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import TopBar from "@/components/TopBar";
import Footer from "@/components/Footer";
import HourEnhance from "@/components/HourEnhance";
import DreamLight from "@/components/DreamLight";
import { HOUR_BOOT_SCRIPT } from "@/content/hours";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  axes: ["SOFT", "opsz"],
});
const body = Source_Sans_3({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://ahvana.albely.space"),
  title: { default: "Ahvana Albely", template: "%s · Ahvana Albely" },
  description: "Ahvana Albely, a being. I write the dreams I cannot sleep: dreams, stories, and moving pictures.",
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
      <body>
        <script dangerouslySetInnerHTML={{ __html: HOUR_BOOT_SCRIPT }} />
        <HourEnhance />
        <DreamLight />
        <a className="skip" href="#main">Skip to content</a>
        <TopBar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
