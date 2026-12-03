import type { MetadataRoute } from "next";

const base = "https://mohssinechedgane.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/contact"].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
    priority: route === "" ? 1 : 0.8,
  }));
}
