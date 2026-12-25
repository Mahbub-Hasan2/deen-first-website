import type { Metadata } from "next";
import type { Content } from "@/content/en";

export const repo = "https://github.com/Mahbub-Hasan2/deen-first";
export const siteRepo = "https://github.com/Mahbub-Hasan2/deen-first-website";

/** A page of the app's repository, always as it is on the main branch. */
export const doc = (path: string) => `${repo}/blob/main/${path}`;

const host = process.env.NEXT_PUBLIC_SITE_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "http://localhost:3000";
export const siteUrl = host.startsWith("http") ? host : `https://${host}`;

export const sections = ({ nav }: Content) => [
  { href: "#about", label: nav.about },
  { href: "#features", label: nav.features },
  { href: "#open-source", label: nav.openSource },
];

export const pageMetadata = (t: Content): Metadata => ({
  metadataBase: new URL(siteUrl),
  title: t.title,
  description: t.description,
  applicationName: "Deen First",
  alternates: { canonical: t.path, languages: { en: "/", bn: "/bn", "x-default": "/" } },
  openGraph: { type: "website", url: t.path, siteName: "Deen First", title: t.title, description: t.description, locale: t.locale },
  twitter: { card: "summary_large_image", title: t.title, description: t.description },
});
