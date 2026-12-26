import type { Viewport } from "next";
import localFont from "next/font/local";
import { bn } from "@/content/bn";
import { anek } from "@/lib/fonts";
import { pageMetadata } from "@/lib/site";
import "../../globals.css";

const anekBangla = localFont({
  src: "../../fonts/anek-bangla.woff2",
  weight: "400 600",
  variable: "--font-anek-bangla",
  adjustFontFallback: false,
});

export const metadata = pageMetadata(bn);
export const viewport: Viewport = { themeColor: "#0d2140" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn" className={`${anek.variable} ${anekBangla.variable} antialiased`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
