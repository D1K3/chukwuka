import type { MetadataRoute } from "next";
import { loadPublicContent } from "@/lib/content/loader";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || undefined;

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!baseUrl) return [];
  const { records } = await loadPublicContent();
  const staticRoutes = ["", "/writeups", "/research", "/ctf", "/projects", "/tools", "/topics", "/timeline", "/about", "/resources"];
  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({ url: `${baseUrl}${route}/`, changeFrequency: "monthly", priority: route === "" ? 1 : 0.7 }));
  for (const item of records.filter((entry) => !entry.record.externalArticleOnly)) {
    entries.push({ url: `${baseUrl}${item.route}`, lastModified: item.record.updatedAt ?? item.record.publishedAt ?? undefined, changeFrequency: "monthly", priority: 0.6 });
  }
  return entries;
}
