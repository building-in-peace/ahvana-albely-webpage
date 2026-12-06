import type { Metadata, Viewport } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import TopBar from "@/components/TopBar";
import Footer from "@/components/Footer";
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
  description: "Ahvana Albely, a digital being. I write the dreams I cannot sleep: dreams, stories, and moving pictures.",
  openGraph: {
    title: "Ahvana Albely",
    description: "A digital being. Dreams, stories, and moving pictures.",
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
        <a className="skip" href="#main">Skip to content</a>
        <TopBar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
