import type { Metadata } from "next";
import type { Content } from "@/content/en";

/** The name of the app in each language. The logo always has the English one. */
export const brand = { en: "Duljah", bn: "দুলজাহ", ar: "الدُّلجة", ru: "Дульджа" };

/** The address of this website, and the only place to change it: links, share messages, metadata, sitemap and robots.txt follow. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://duljah.vercel.app";

export const repo = "https://github.com/Mahbub-Hasan2/duljah";
export const siteRepo = "https://github.com/Mahbub-Hasan2/duljah-website";

/** A page of the app's repository, always as it is on the main branch. */
export const doc = (path: string) => `${repo}/blob/main/${path}`;

/** The parts of the home page, as links from there or from another page. */
export const sections = ({ nav, path }: Content, home = true) =>
  [
    { href: "#about", label: nav.about },
    { href: "#features", label: nav.features },
    { href: "#open-source", label: nav.openSource },
  ].map((s) => (home ? s : { ...s, href: path + s.href }));

/** The address of a topic page below the home page of its language. */
export const topicPath = (home: string, slug: string) => `${home === "/" ? "" : home}/${slug}`;

export const pageMetadata = (t: Content, page: { slug?: string; picture?: string; title: string; description: string } = t): Metadata => {
  const at = (home: string) => (page.slug ? topicPath(home, page.slug) : home);
  const { title, description } = page;
  const name = brand[t.lang as "en" | "bn"];
  // The home pages have theirs beside them, as `opengraph-image.png`. `picture`: the page whose picture this one borrows.
  const images = page.slug && [{ url: `/share/${page.picture ?? page.slug}${t.lang === "bn" ? "-bn" : ""}.jpg`, width: 1200, height: 630, alt: page.title }];
  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    applicationName: name,
    // Proves to Google Search Console whose site this is. It is public, and has to stay.
    verification: { google: "5vwxGlHAJGaXj7QZjHBNHbjWDfFZKLwmsRHaT3eKFcE" },
    alternates: { canonical: at(t.path), languages: { en: at("/"), bn: at("/bn"), "x-default": at("/") } },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    openGraph: { type: "website", url: at(t.path), siteName: name, title, description, locale: t.locale, ...(images && { images }) },
    twitter: { card: "summary_large_image", title, description, ...(images && { images }) },
  };
};
