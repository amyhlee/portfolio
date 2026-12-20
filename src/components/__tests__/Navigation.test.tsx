import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { siteData } from "@/lib/portfolio-data";
import Navigation from "../Navigation";

describe("Navigation", () => {
  it("links the name to the Interview me chat", () => {
    render(<Navigation />);
    const name = screen.getByRole("link", { name: siteData.name });
    expect(name).toHaveAttribute("href", "/#hero-chat");
  });

  it("links to the contact section", () => {
    render(<Navigation />);
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute(
      "href",
      "/#contact",
    );
  });
});
