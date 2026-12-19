import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { projectsData } from "@/lib/portfolio-data";
import { WorkSection } from "../WorkSection";

describe("WorkSection", () => {
  it("is a labelled section anchored at #work", () => {
    render(<WorkSection />);
    const section = screen.getByRole("region", { name: "Selected Work" });
    expect(section).toHaveAttribute("id", "work");
  });

  it("renders each project's title and description", () => {
    render(<WorkSection />);
    for (const project of projectsData) {
      expect(screen.getByText(project.title)).toBeInTheDocument();
      expect(screen.getByText(project.description)).toBeInTheDocument();
    }
  });

  it("renders highlights and technologies", () => {
    render(<WorkSection />);
    for (const project of projectsData) {
      for (const highlight of project.highlights) {
        expect(screen.getAllByText(highlight).length).toBeGreaterThan(0);
      }
      for (const tech of project.technologies) {
        expect(screen.getAllByText(tech).length).toBeGreaterThan(0);
      }
    }
  });

  it("opens external project links in a new tab", () => {
    render(<WorkSection />);
    const external = [
      ...screen.queryAllByRole("link", { name: /view repository/i }),
      ...screen.queryAllByRole("link", { name: /live demo/i }),
    ];
    for (const link of external) {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
  });
});
