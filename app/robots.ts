import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || undefined;
  const result: MetadataRoute.Robots = { rules: { userAgent: "*", allow: "/", disallow: ["/search/?"] } };
  if (baseUrl) result.sitemap = `${baseUrl}/sitemap.xml`;
  return result;
}
