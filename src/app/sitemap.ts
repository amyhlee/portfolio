import type { MetadataRoute } from "next";
import { projectsData, siteData } from "@/lib/portfolio-data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteData.url, priority: 1 },
    ...projectsData.map((project) => ({
      url: `${siteData.url}/work/${project.id}`,
      priority: 0.8,
    })),
  ];
}
