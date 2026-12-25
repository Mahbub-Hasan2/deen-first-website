import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { en: siteUrl, bn: `${siteUrl}/bn` };
  return Object.values(languages).map((url) => ({ url, alternates: { languages } }));
}
