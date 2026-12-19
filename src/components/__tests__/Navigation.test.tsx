import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { contactData, siteData } from "@/lib/portfolio-data";
import Navigation from "../Navigation";

describe("Navigation", () => {
  it("shows the name and location as a link home", () => {
    render(<Navigation />);
    const home = screen.getByRole("link", {
      name: `${siteData.name} · ${contactData.location}`,
    });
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
