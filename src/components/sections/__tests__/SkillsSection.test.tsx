import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { skillsData } from "@/lib/portfolio-data";
import { SkillsSection } from "../SkillsSection";

describe("SkillsSection", () => {
  it("is a labelled section anchored at #skills", () => {
    render(<SkillsSection />);
    const section = screen.getByRole("region", {
      name: "Technical Expertise",
    });
    expect(section).toHaveAttribute("id", "skills");
  });

  it("lists the skills under each category", () => {
    render(<SkillsSection />);
    for (const category of skillsData.categories) {
      const heading = screen.getByRole("heading", { name: category.category });
      const card = heading.closest('[data-slot="card"]') as HTMLElement;
      const items = within(card).getAllByRole("listitem");
      expect(items.map((item) => item.textContent)).toEqual(category.skills);
    }
  });

  it("does not list skills outside Amy's background", () => {
    render(<SkillsSection />);
    for (const skill of ["Python", "Vue", "Kubernetes", "GraphQL"]) {
      expect(screen.queryByText(skill)).not.toBeInTheDocument();
    }
  });
});
