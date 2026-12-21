import type { MetadataRoute } from "next";
import { articles } from "@/data/resources";
import { services } from "@/data/services";

const BASE_URL = "https://leanon.ca";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/services",
    "/approche",
    "/realisations",
    "/a-propos",
    "/ressources",
    "/consultation",
    "/confidentialite",
  ].map((path) => ({
    url: `${BASE_URL}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : path === "/consultation" ? 0.9 : 0.8,
  }));

  const serviceRoutes = services.map((service) => ({
    url: `${BASE_URL}/services/${service.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const articleRoutes = articles.map((article) => ({
    url: `${BASE_URL}/ressources/${article.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes, ...articleRoutes];
}
