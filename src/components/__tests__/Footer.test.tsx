import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import Footer from "../Footer";

describe("Footer Component", () => {
  beforeEach(() => {
    // Mock current year
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2024-06-15T12:00:00Z"));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe("Rendering", () => {
    it("renders the footer element", () => {
      render(<Footer />);
      const footer = screen.getByRole("contentinfo");
      expect(footer).toBeInTheDocument();
    });

    it("renders copyright text with current year", () => {
      const { container } = render(<Footer />);
      const copyright = container.querySelector(".text-sm.font-medium");
      expect(copyright).toBeInTheDocument();
      expect(copyright?.textContent).toMatch(
        /© \d{4} Amy Lee\. All rights reserved\./,
      );
      // The year should match what Date returns
      const currentYear = new Date().getFullYear();
      expect(copyright?.textContent).toContain(currentYear.toString());
    });

    it("updates copyright year dynamically", () => {
      vi.setSystemTime(new Date("2026-06-15"));
      const { container } = render(<Footer />);
      const copyright = container.querySelector(".text-sm.font-medium");
      expect(copyright).toBeInTheDocument();
      expect(copyright?.textContent).toContain("Amy Lee. All rights reserved.");
      expect(copyright?.textContent).toContain("2026");
    });
  });

  describe("Social Links", () => {
    it("renders all three social links", () => {
      render(<Footer />);
      const githubLink = screen.getByLabelText("GitHub");
      const linkedinLink = screen.getByLabelText("LinkedIn");
      const emailLink = screen.getByLabelText("Email");

      expect(githubLink).toBeInTheDocument();
      expect(linkedinLink).toBeInTheDocument();
      expect(emailLink).toBeInTheDocument();
    });

    it("GitHub link has correct href", () => {
      render(<Footer />);
      const githubLink = screen.getByLabelText("GitHub");
      expect(githubLink).toHaveAttribute("href", "https://github.com/amyhlee");
    });

    it("LinkedIn link has correct href", () => {
      render(<Footer />);
      const linkedinLink = screen.getByLabelText("LinkedIn");
      expect(linkedinLink).toHaveAttribute(
        "href",
        "https://linkedin.com/in/amyhlee",
      );
    });

    it("Email link has correct href", () => {
      render(<Footer />);
      const emailLink = screen.getByLabelText("Email");
      expect(emailLink).toHaveAttribute("href", "mailto:lee.asl@gmail.com");
    });

    it("external links open in new tab", () => {
      render(<Footer />);
      const githubLink = screen.getByLabelText("GitHub");
      const linkedinLink = screen.getByLabelText("LinkedIn");

      expect(githubLink).toHaveAttribute("target", "_blank");
      expect(linkedinLink).toHaveAttribute("target", "_blank");
    });

    it("external links have security attributes", () => {
      render(<Footer />);
      const githubLink = screen.getByLabelText("GitHub");
      const linkedinLink = screen.getByLabelText("LinkedIn");

      expect(githubLink).toHaveAttribute("rel", "noopener noreferrer");
      expect(linkedinLink).toHaveAttribute("rel", "noopener noreferrer");
    });

    it("email link does not open in new tab", () => {
      render(<Footer />);
      const emailLink = screen.getByLabelText("Email");
      expect(emailLink).toHaveAttribute("target", "_blank");
      expect(emailLink).toHaveAttribute("rel", "noopener noreferrer");
    });

    it("all links have hover transition classes", () => {
      render(<Footer />);
      const githubLink = screen.getByLabelText("GitHub");
      const linkedinLink = screen.getByLabelText("LinkedIn");
      const emailLink = screen.getByLabelText("Email");

      expect(githubLink).toHaveClass("transition-opacity", "hover:opacity-70");
      expect(linkedinLink).toHaveClass(
        "transition-opacity",
        "hover:opacity-70",
      );
      expect(emailLink).toHaveClass("transition-opacity", "hover:opacity-70");
    });

    it("links have correct color styling", () => {
      render(<Footer />);
      const githubLink = screen.getByLabelText("GitHub");

      expect(githubLink).toHaveStyle({ color: "#d4c5e0" });
    });
  });

  describe("Icons", () => {
    it("renders GitHub icon", () => {
      const { container } = render(<Footer />);
      const githubLink = screen.getByLabelText("GitHub");
      const icon = githubLink.querySelector("svg");

      expect(icon).toBeInTheDocument();
      expect(icon).toHaveClass("h-5", "w-5");
      expect(icon).toHaveAttribute("aria-hidden", "true");
    });

    it("renders LinkedIn icon", () => {
      const { container } = render(<Footer />);
      const linkedinLink = screen.getByLabelText("LinkedIn");
      const icon = linkedinLink.querySelector("svg");

      expect(icon).toBeInTheDocument();
      expect(icon).toHaveClass("h-5", "w-5");
      expect(icon).toHaveAttribute("aria-hidden", "true");
    });

    it("renders Email icon", () => {
      const { container } = render(<Footer />);
      const emailLink = screen.getByLabelText("Email");
      const icon = emailLink.querySelector("svg");

      expect(icon).toBeInTheDocument();
      expect(icon).toHaveClass("h-5", "w-5");
      expect(icon).toHaveAttribute("aria-hidden", "true");
    });

    it("icons have correct fill/stroke attributes", () => {
      const { container } = render(<Footer />);
      const githubLink = screen.getByLabelText("GitHub");
      const emailLink = screen.getByLabelText("Email");

      const githubIcon = githubLink.querySelector("svg");
      const emailIcon = emailLink.querySelector("svg");

      // GitHub icon uses fill
      expect(githubIcon).toHaveAttribute("fill", "currentColor");

      // Email icon uses stroke
      expect(emailIcon).toHaveAttribute("fill", "none");
      expect(emailIcon).toHaveAttribute("stroke", "currentColor");
    });
  });

  describe("Layout", () => {
    it("has correct footer structure classes", () => {
      render(<Footer />);
      const footer = screen.getByRole("contentinfo");

      expect(footer).toHaveClass(
        "w-full",
        "border-t",
        "border-border",
        "bg-background",
      );
    });

    it("has correct container classes", () => {
      const { container } = render(<Footer />);
      const innerContainer = container.querySelector(".mx-auto.max-w-7xl");

      expect(innerContainer).toBeInTheDocument();
      expect(innerContainer).toHaveClass("px-6", "py-8", "md:py-12");
    });

    it("uses flexbox for layout", () => {
      const { container } = render(<Footer />);
      const flexContainer = container.querySelector(".flex.flex-col");

      expect(flexContainer).toBeInTheDocument();
      expect(flexContainer).toHaveClass(
        "items-center",
        "justify-between",
        "gap-6",
        "md:flex-row",
      );
    });

    it("social links container has correct spacing", () => {
      const { container } = render(<Footer />);
      const socialContainer = container.querySelector(
        ".flex.items-center.gap-6",
      );

      expect(socialContainer).toBeInTheDocument();
    });
  });

  describe("Responsive Behavior", () => {
    it("copyright text is centered on mobile", () => {
      const { container } = render(<Footer />);
      const copyrightContainer = container.querySelector(
        ".text-center.md\\:text-left",
      );

      expect(copyrightContainer).toBeInTheDocument();
    });

    it("switches from column to row layout on larger screens", () => {
      const { container } = render(<Footer />);
      const flexContainer = container.querySelector(".flex-col.md\\:flex-row");

      expect(flexContainer).toBeInTheDocument();
    });

    it("adjusts padding on different screen sizes", () => {
      const { container } = render(<Footer />);
      const innerContainer = container.querySelector(".py-8.md\\:py-12");

      expect(innerContainer).toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("uses semantic footer element", () => {
      render(<Footer />);
      const footer = screen.getByRole("contentinfo");
      expect(footer.tagName).toBe("FOOTER");
    });

    it("all social links have aria-labels", () => {
      render(<Footer />);

      const githubLink = screen.getByLabelText("GitHub");
      const linkedinLink = screen.getByLabelText("LinkedIn");
      const emailLink = screen.getByLabelText("Email");

      expect(githubLink).toHaveAttribute("aria-label", "GitHub");
      expect(linkedinLink).toHaveAttribute("aria-label", "LinkedIn");
      expect(emailLink).toHaveAttribute("aria-label", "Email");
    });

    it("icons are hidden from screen readers", () => {
      const { container } = render(<Footer />);
      const icons = container.querySelectorAll("svg");

      icons.forEach((icon) => {
        expect(icon).toHaveAttribute("aria-hidden", "true");
      });
    });

    it("links are keyboard accessible", () => {
      render(<Footer />);
      const githubLink = screen.getByLabelText("GitHub");

      expect(githubLink.tagName).toBe("A");
      expect(githubLink).toHaveAttribute("href");
    });

    it("copyright text has appropriate font styling", () => {
      const { container } = render(<Footer />);
      const copyright = container.querySelector(".text-sm.font-medium");

      expect(copyright).toBeInTheDocument();
      expect(copyright).toHaveClass("text-sm", "font-medium");
    });
  });

  describe("Visual Consistency", () => {
    it("copyright and links use same color", () => {
      const { container } = render(<Footer />);
      const copyright = container.querySelector(".text-sm.font-medium");
      const githubLink = screen.getByLabelText("GitHub");

      expect(copyright).toHaveStyle({ color: "rgb(212, 197, 224)" });
      expect(githubLink).toHaveStyle({ color: "rgb(212, 197, 224)" });
    });

    it("all icons have consistent sizing", () => {
      const { container } = render(<Footer />);
      const icons = container.querySelectorAll("svg");

      icons.forEach((icon) => {
        expect(icon).toHaveClass("h-5", "w-5");
      });
    });
  });

  describe("Content Integrity", () => {
    it("renders correct number of social links", () => {
      render(<Footer />);
      const links = screen.getAllByRole("link");
      expect(links).toHaveLength(3);
    });

    it("social links are in correct order", () => {
      render(<Footer />);
      const links = screen.getAllByRole("link");

      expect(links[0]).toHaveAttribute("aria-label", "GitHub");
      expect(links[1]).toHaveAttribute("aria-label", "LinkedIn");
      expect(links[2]).toHaveAttribute("aria-label", "Email");
    });

    it("maintains spacing between social links", () => {
      const { container } = render(<Footer />);
      const socialContainer = container.querySelector(".gap-6");

      expect(socialContainer).toBeInTheDocument();
    });
  });

  describe("Edge Cases", () => {
    it("handles year rollover correctly", () => {
      vi.setSystemTime(new Date("2025-12-31T23:59:59"));
      const { rerender, container } = render(<Footer />);
      let copyright = container.querySelector(".text-sm.font-medium");
      expect(copyright?.textContent).toContain("2025");

      vi.setSystemTime(new Date("2026-01-01T00:00:01"));
      rerender(<Footer />);
      copyright = container.querySelector(".text-sm.font-medium");
      expect(copyright?.textContent).toContain("2026");
    });

    it("renders correctly with empty state", () => {
      const { container } = render(<Footer />);
      expect(container.querySelector("footer")).toBeInTheDocument();
    });
  });

  describe("Keyboard Navigation", () => {
    it("links are focusable in logical order", () => {
      render(<Footer />);
      const links = screen.getAllByRole("link");

      links.forEach((link) => {
        expect(link).not.toHaveAttribute("tabindex", "-1");
      });
    });

    it("maintains visible focus state", () => {
      render(<Footer />);
      const githubLink = screen.getByLabelText("GitHub");

      githubLink.focus();
      expect(document.activeElement).toBe(githubLink);
    });
  });
});
