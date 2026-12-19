import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { siteData } from "@/lib/portfolio-data";
import Navigation from "../Navigation";

describe("Navigation", () => {
  it("shows the name as a link home", () => {
    render(<Navigation />);
    const home = screen.getByRole("link", { name: siteData.name });
    expect(home).toHaveAttribute("href", "/");
  });

  it("links to the contact section", () => {
    render(<Navigation />);
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute(
      "href",
      "/#contact",
    );
  });
});
