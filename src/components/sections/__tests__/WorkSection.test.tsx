import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { employers, projectsData } from "@/lib/portfolio-data";
import { WorkSection } from "../WorkSection";

describe("WorkSection", () => {
  it("is a labelled section anchored at #work", () => {
    render(<WorkSection />);
    const section = screen.getByRole("region", { name: "Selected Work" });
    expect(section).toHaveAttribute("id", "work");
  });

  it("lists every employer from the resume", () => {
    render(<WorkSection />);
    const heading = screen.getByRole("heading", {
      name: "Teams I've built with",
    });
    const ticker = heading.nextElementSibling as HTMLElement;
    const names = within(ticker)
      .getAllByRole("listitem")
      .map((item) => item.textContent);
    expect(names).toEqual(employers);
    expect(names).toContain("Stealth AI fintech startup");
  });

  it("links each project card to its case study", () => {
    render(<WorkSection />);
    for (const project of projectsData) {
      const title = screen.getByRole("heading", { name: project.title });
      const card = title.closest("a");
      expect(card).toHaveAttribute("href", `/work/${project.id}`);
      expect(card).toHaveTextContent(project.summary);
    }
  });
});
