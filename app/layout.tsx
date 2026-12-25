import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { description, siteUrl, title } from "@/lib/site";
import "./globals.css";

const anek = localFont({
  src: "./fonts/anek-latin.woff2",
  weight: "400 700",
  variable: "--font-anek",
  declarations: [{ prop: "font-stretch", value: "75% 100%" }],
});

// Holds only the letters of the Bengali lines on the page.
const anekBangla = localFont({
  src: "./fonts/anek-bangla.woff2",
  weight: "100 800",
  variable: "--font-anek-bangla",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "Deen First",
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: "Deen First", title, description, locale: "en" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#06332a" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${anek.variable} ${anekBangla.variable} antialiased`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
