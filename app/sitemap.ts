import type { MetadataRoute } from "next";

const BASE_URL = "https://thebigbite.co.uk";

const ROUTES = [
  "",
  "/about",
  "/services",
  "/services/data-reporting-dashboards",
  "/services/paid-media",
  "/services/organic-social-optimisation",
  "/services/ai-search-growth",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
  }));
}
