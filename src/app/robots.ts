import type { MetadataRoute } from "next";
import { siteData } from "@/lib/portfolio-data";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${siteData.url}/sitemap.xml`,
  };
}
