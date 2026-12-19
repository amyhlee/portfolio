import { cleanup, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { projectsData } from "@/lib/portfolio-data";
import CaseStudyPage, { generateMetadata, generateStaticParams } from "../page";

const notFound = vi.fn(() => {
  throw new Error("NEXT_NOT_FOUND");
});

vi.mock("next/navigation", () => ({ notFound: () => notFound() }));

const renderCaseStudy = async (slug: string) =>
  render(await CaseStudyPage({ params: Promise.resolve({ slug }) }));

describe("Case study page", () => {
  it("generates a page for every project", () => {
    expect(generateStaticParams()).toEqual(
      projectsData.map((project) => ({ slug: project.id })),
    );
  });

  it.each(projectsData)("renders the $id case study", async (project) => {
    await renderCaseStudy(project.id);

    expect(
      screen.getByRole("heading", { level: 1, name: project.title }),
    ).toBeInTheDocument();
    expect(screen.getByText(project.description)).toBeInTheDocument();
    for (const highlight of project.highlights) {
      expect(screen.getByText(highlight)).toBeInTheDocument();
    }
    for (const tech of project.technologies) {
      expect(screen.getByText(tech)).toBeInTheDocument();
    }
  });

  it("shows the outcome only when one is documented", async () => {
    const withoutImpact = projectsData.find((project) => !project.impact);
    const withImpact = projectsData.find((project) => project.impact);

    await renderCaseStudy(withImpact?.id ?? "");
    expect(
      screen.getByRole("heading", { name: "Outcome" }),
    ).toBeInTheDocument();
    expect(screen.getByText(withImpact?.impact ?? "")).toBeInTheDocument();

    cleanup();
    await renderCaseStudy(withoutImpact?.id ?? "");
    expect(
      screen.queryByRole("heading", { name: "Outcome" }),
    ).not.toBeInTheDocument();
  });

  it("links back to the work section", async () => {
    await renderCaseStudy(projectsData[0].id);
    expect(screen.getByRole("link", { name: "All work" })).toHaveAttribute(
      "href",
      "/#work",
    );
  });

  it("returns not found for an unknown project", async () => {
    await expect(renderCaseStudy("missing")).rejects.toThrow("NEXT_NOT_FOUND");
  });

  it("uses the project for page metadata", async () => {
    const [project] = projectsData;
    const metadata = await generateMetadata({
      params: Promise.resolve({ slug: project.id }),
    });
    expect(metadata.title).toBe(`${project.title} | Amy Lee`);
    expect(metadata.description).toBe(project.summary);
  });
});
