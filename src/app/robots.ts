import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  return {
    rules: {
      userAgent: "*",
      allow: ["/welcome", "/guide", "/waitlist"],
      disallow: [
        "/admin",
        "/beta",
        "/broadcasts",
        "/commands",
        "/connection",
        "/forgot-password",
        "/groups",
        "/login",
        "/register",
        "/reset-password",
        "/schedules",
        "/settings",
        "/verify-email",
      ],
    },
    ...(siteUrl ? { sitemap: new URL("/sitemap.xml", siteUrl).toString() } : {}),
  };
}
