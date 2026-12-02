import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (!siteUrl) return [];

  const base = new URL(siteUrl);
  return ["/welcome", "/guide", "/waitlist"].map((path) => ({
    url: new URL(path, base).toString(),
    changeFrequency: "weekly",
    priority: path === "/welcome" ? 1 : path === "/waitlist" ? 0.7 : 0.8,
  }));
}
