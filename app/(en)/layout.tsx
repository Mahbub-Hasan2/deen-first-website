import type { Viewport } from "next";
import localFont from "next/font/local";
import { en } from "@/content/en";
import { anek } from "@/lib/fonts";
import { pageMetadata } from "@/lib/site";
import "../globals.css";

// Holds only the letters of the Bengali slogan and of the link to the Bengali page.
const anekBangla = localFont({
  src: "../fonts/anek-bangla-slogan.woff2",
  weight: "400 600",
  variable: "--font-anek-bangla",
  adjustFontFallback: false,
  preload: false,
});

export const metadata = pageMetadata(en);
export const viewport: Viewport = { themeColor: "#06332a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${anek.variable} ${anekBangla.variable} antialiased`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
