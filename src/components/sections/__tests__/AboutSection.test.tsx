import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { aboutData } from "@/lib/portfolio-data";
import { AboutSection } from "../AboutSection";

describe("AboutSection", () => {
  it("is a labelled section anchored at #about", () => {
    render(<AboutSection />);
    const section = screen.getByRole("region", { name: "My Mission" });
    expect(section).toHaveAttribute("id", "about");
  });

  it("renders the mission", () => {
    render(<AboutSection />);
    expect(screen.getByText(aboutData.mission)).toBeInTheDocument();
  });

  it("renders every stat with its label", () => {
    render(<AboutSection />);
    for (const stat of aboutData.stats) {
      const term = screen.getByText(stat.label);
      expect(term.tagName).toBe("DT");
      expect(
        within(term.parentElement as HTMLElement).getByText(stat.value),
      ).toBeInTheDocument();
    }
  });

  it("renders every specialty", () => {
    render(<AboutSection />);
    for (const specialty of aboutData.specialties) {
      expect(
        screen.getByRole("heading", { name: specialty.title }),
      ).toBeInTheDocument();
      expect(screen.getByText(specialty.description)).toBeInTheDocument();
    }
  });
});
