import { describe, expect, it, vi } from "vitest";
import { projectsData, siteData } from "@/lib/portfolio-data";
import { metadata } from "../layout";
import robots from "../robots";
import sitemap from "../sitemap";

vi.mock("next/font/google", () => ({
  Geist: () => ({ variable: "geist" }),
  Geist_Mono: () => ({ variable: "geist-mono" }),
}));

describe("site metadata", () => {
  it("sets the canonical base URL and title", () => {
    expect(metadata.metadataBase?.toString()).toBe(`${siteData.url}/`);
    expect(metadata.title).toBe(siteData.title);
    expect(metadata.alternates?.canonical).toBe("/");
  });

  it("lists the home page and every case study in the sitemap", () => {
    expect(sitemap().map((entry) => entry.url)).toEqual([
      siteData.url,
      ...projectsData.map((project) => `${siteData.url}/work/${project.id}`),
    ]);
  });

  it("allows crawling, blocks the API, and points to the sitemap", () => {
    expect(robots()).toEqual({
      rules: { userAgent: "*", allow: "/", disallow: "/api/" },
      sitemap: `${siteData.url}/sitemap.xml`,
    });
  });
});
