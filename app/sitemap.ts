import type { MetadataRoute } from "next";
import { topics } from "@/content/topics";
import { siteUrl, topicPath } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [{ en: siteUrl, bn: `${siteUrl}/bn` }, ...[...topics.map((t) => t.slug), "download", "privacy", "share"].map((slug) => ({ en: siteUrl + topicPath("/", slug), bn: siteUrl + topicPath("/bn", slug) }))];
  return pages.flatMap((languages) => Object.values(languages).map((url) => ({ url, alternates: { languages } })));
}
