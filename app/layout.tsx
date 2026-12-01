import type { Metadata, Viewport } from "next";
import { Caveat, Geist_Mono, Hanken_Grotesk, Newsreader } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken", display: "swap" });
const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  style: ["normal", "italic"],
  weight: ["400", "500"],
  display: "swap",
});
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat", weight: ["500"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://shreyar.space"),
  title: { default: "Shreya R — Product Designer", template: "%s — Shreya R" },
  description:
    "Shreya R is a product designer with 4.5+ years of experience, currently at FYERS, designing products used by 1M+ users.",
  openGraph: { type: "website", siteName: "Shreya R", images: ["/img/portrait.jpg"] },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${hanken.variable} ${newsreader.variable} ${geistMono.variable} ${caveat.variable}`}>
      <body>
        <a className="sr-only" href="#main">Skip to content</a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
