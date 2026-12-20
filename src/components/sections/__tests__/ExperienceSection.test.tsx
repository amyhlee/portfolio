import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { experienceData } from "@/lib/portfolio-data";
import { ExperienceSection } from "../ExperienceSection";

describe("ExperienceSection", () => {
  it("is a labelled section anchored at #experience", () => {
    render(<ExperienceSection />);
    const section = screen.getByRole("region", { name: "Where I've worked" });
    expect(section).toHaveAttribute("id", "experience");
  });

  it("lists every role in resume order", () => {
    render(<ExperienceSection />);
    const headings = screen.getAllByRole("heading", { level: 3 });
    expect(headings.map((heading) => heading.textContent)).toEqual(
      experienceData.map((role) => `${role.position} · ${role.company}`),
    );
  });

  it("shows each role's dates and responsibilities", () => {
    render(<ExperienceSection />);
    const headings = screen.getAllByRole("heading", { level: 3 });
    for (const [index, role] of experienceData.entries()) {
      const item = headings[index].closest("li") as HTMLElement;
      expect(within(item).getByText(role.duration)).toBeInTheDocument();
      for (const responsibility of role.responsibilities) {
        expect(within(item).getByText(responsibility)).toBeInTheDocument();
      }
    }
  });
});
