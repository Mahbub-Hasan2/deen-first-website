import type { Metadata } from "next";
import type { Content } from "@/content/en";

export const repo = "https://github.com/Mahbub-Hasan2/deen-first";
export const siteRepo = "https://github.com/Mahbub-Hasan2/deen-first-website";

/** A page of the app's repository, always as it is on the main branch. */
export const doc = (path: string) => `${repo}/blob/main/${path}`;

const host = process.env.NEXT_PUBLIC_SITE_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "http://localhost:3000";
export const siteUrl = host.startsWith("http") ? host : `https://${host}`;

/** The parts of the home page, as links from there or from another page. */
export const sections = ({ nav, path }: Content, home = true) =>
  [
    { href: "#about", label: nav.about },
    { href: "#features", label: nav.features },
    { href: "#open-source", label: nav.openSource },
  ].map((s) => (home ? s : { ...s, href: path + s.href }));

/** The address of a topic page below the home page of its language. */
export const topicPath = (home: string, slug: string) => `${home === "/" ? "" : home}/${slug}`;

export const pageMetadata = (t: Content, page: { slug?: string; title: string; description: string } = t): Metadata => {
  const at = (home: string) => (page.slug ? topicPath(home, page.slug) : home);
  const { title, description } = page;
  // The home pages have theirs beside them, as `opengraph-image.png`.
  const images = page.slug && [{ url: `/share/${page.slug}${t.lang === "bn" ? "-bn" : ""}.jpg`, width: 1200, height: 630, alt: page.title }];
  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    applicationName: "Deen First",
    // Proves to Google Search Console whose site this is. It is public, and has to stay.
    verification: { google: "5vwxGlHAJGaXj7QZjHBNHbjWDfFZKLwmsRHaT3eKFcE" },
    alternates: { canonical: at(t.path), languages: { en: at("/"), bn: at("/bn"), "x-default": at("/") } },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    openGraph: { type: "website", url: at(t.path), siteName: "Deen First", title, description, locale: t.locale, ...(images && { images }) },
    twitter: { card: "summary_large_image", title, description, ...(images && { images }) },
  };
};
