import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Home from "../page";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

describe("Home page", () => {
  it("renders the sections in order", () => {
    render(<Home />);
    const ids = [...document.querySelectorAll("main section[id]")]
      .filter((section) => !section.closest("header"))
      .map((section) => section.id);
    expect(ids).toEqual(["about", "work", "skills", "experience", "contact"]);
  });

  it("has no tabs", () => {
    render(<Home />);
    expect(screen.queryByRole("tablist")).not.toBeInTheDocument();
  });

  it("points every navigation link at a section on the page", () => {
    render(<Home />);
    const nav = screen.getByRole("navigation", { name: "Main" });
    const sectionLinks = within(nav)
      .getAllByRole("link")
      .filter((link) => link.getAttribute("href")?.startsWith("/#"));
    expect(sectionLinks).toHaveLength(6);
    for (const link of sectionLinks) {
      const id = link.getAttribute("href")?.slice(2) ?? "";
      expect(document.getElementById(id)).toBeInTheDocument();
    }
  });

  it("links View work to the work section", () => {
    render(<Home />);
    expect(screen.getByRole("link", { name: /view work/i })).toHaveAttribute(
      "href",
      "#work",
    );
  });
});
