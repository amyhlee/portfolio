import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { contactData } from "@/lib/portfolio-data";
import { ContactSection } from "../ContactSection";

describe("ContactSection", () => {
  it("is a labelled section anchored at #contact", () => {
    render(<ContactSection />);
    const section = screen.getByRole("region", { name: "Get in Touch" });
    expect(section).toHaveAttribute("id", "contact");
  });

  it("links to the email address", () => {
    render(<ContactSection />);
    expect(
      screen.getByRole("link", { name: contactData.email }),
    ).toHaveAttribute("href", `mailto:${contactData.email}`);
  });

  it("shows the location", () => {
    render(<ContactSection />);
    expect(screen.getByText(contactData.location)).toBeInTheDocument();
  });

  it("opens social profiles in a new tab and email in place", () => {
    render(<ContactSection />);
    for (const social of contactData.socialLinks) {
      const link = screen.getByRole("link", { name: social.platform });
      expect(link).toHaveAttribute("href", social.url);
      const external = social.platform !== "Email";
      expect(link.hasAttribute("target")).toBe(external);
    }
  });
});
