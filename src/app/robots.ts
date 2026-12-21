import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/consultation/confirmation"],
    },
    sitemap: "https://leanon.ca/sitemap.xml",
  };
}
