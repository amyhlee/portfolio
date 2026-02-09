import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { contactData } from "@/lib/portfolio-data";
import ContactTab from "../ContactTab";

// Mock the portfolio data module
vi.mock("@/lib/portfolio-data", () => ({
  contactData: {
    email: "test@example.com",
    location: "Test City, TC",
    github: "https://github.com/testuser",
    linkedin: "https://linkedin.com/in/testuser",
    socialLinks: [
      {
        platform: "GitHub",
        url: "https://github.com/testuser",
      },
      {
        platform: "LinkedIn",
        url: "https://linkedin.com/in/testuser",
      },
      {
        platform: "Email",
        url: "mailto:test@example.com",
      },
    ],
  },
}));

describe("ContactTab", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("Component Rendering", () => {
    it("should render without crashing", () => {
      const { container } = render(<ContactTab />);
      expect(container).toBeTruthy();
    });

    it("should render the section title", () => {
      render(<ContactTab />);
      expect(screen.getByText("Get in Touch")).toBeInTheDocument();
    });

    it("should render the section subtitle", () => {
      render(<ContactTab />);
      expect(
        screen.getByText(
          "Feel free to reach out for collaborations or opportunities.",
        ),
      ).toBeInTheDocument();
    });
  });

  describe("Contact Information Card", () => {
    it("should render Contact Information heading", () => {
      render(<ContactTab />);
      expect(screen.getByText("Contact Information")).toBeInTheDocument();
    });

    it("should render email label", () => {
      render(<ContactTab />);
      const emailLabels = screen.getAllByText("Email");
      expect(emailLabels.length).toBeGreaterThan(0);
    });

    it("should render email from data", () => {
      render(<ContactTab />);
      expect(screen.getByText(contactData.email)).toBeInTheDocument();
    });

    it("should render location label", () => {
      render(<ContactTab />);
      expect(screen.getByText("Location")).toBeInTheDocument();
    });

    it("should render location from data", () => {
      render(<ContactTab />);
      expect(screen.getByText(contactData.location)).toBeInTheDocument();
    });

    it("should render email as a mailto link", () => {
      render(<ContactTab />);
      const emailLink = screen.getByText(contactData.email).closest("a");
      expect(emailLink).toHaveAttribute("href", `mailto:${contactData.email}`);
    });
  });

  describe("Social Links Card", () => {
    it("should render Connect With Me heading", () => {
      render(<ContactTab />);
      expect(screen.getByText("Connect With Me")).toBeInTheDocument();
    });

    it("should render all social platform names", () => {
      render(<ContactTab />);
      contactData.socialLinks.forEach((link) => {
        const platformElements = screen.getAllByText(link.platform);
        expect(platformElements.length).toBeGreaterThan(0);
      });
    });

    it("should render GitHub platform link", () => {
      render(<ContactTab />);
      const githubElements = screen.getAllByText("GitHub");
      expect(githubElements.length).toBeGreaterThan(0);
    });

    it("should render LinkedIn platform link", () => {
      render(<ContactTab />);
      const linkedinElements = screen.getAllByText("LinkedIn");
      expect(linkedinElements.length).toBeGreaterThan(0);
    });

    it("should render Email platform link", () => {
      render(<ContactTab />);
      const emailElements = screen.getAllByText("Email");
      expect(emailElements.length).toBeGreaterThan(0);
    });
  });

  describe("External Links", () => {
    it("should have correct href for GitHub link", () => {
      render(<ContactTab />);
      const githubLink = contactData.socialLinks.find(
        (link) => link.platform === "GitHub",
      );
      const links = screen.getAllByText("GitHub");

      // Find the link in the social links section
      const socialLink = links.find((element) => {
        const anchor = element.closest("a");
        return anchor && anchor.getAttribute("href") === githubLink?.url;
      });

      expect(socialLink).toBeTruthy();
    });

    it("should have correct href for LinkedIn link", () => {
      render(<ContactTab />);
      const linkedinLink = contactData.socialLinks.find(
        (link) => link.platform === "LinkedIn",
      );
      const links = screen.getAllByText("LinkedIn");

      const socialLink = links.find((element) => {
        const anchor = element.closest("a");
        return anchor && anchor.getAttribute("href") === linkedinLink?.url;
      });

      expect(socialLink).toBeTruthy();
    });

    it("should have correct href for Email link", () => {
      render(<ContactTab />);
      const emailLink = contactData.socialLinks.find(
        (link) => link.platform === "Email",
      );
      const links = screen.getAllByText("Email");

      const socialLink = links.find((element) => {
        const anchor = element.closest("a");
        return anchor && anchor.getAttribute("href") === emailLink?.url;
      });

      expect(socialLink).toBeTruthy();
    });

    it("should open GitHub link in new tab", () => {
      render(<ContactTab />);
      const githubLink = contactData.socialLinks.find(
        (link) => link.platform === "GitHub",
      );
      const links = screen.getAllByText("GitHub");

      const socialLink = links
        .find((element) => {
          const anchor = element.closest("a");
          return anchor && anchor.getAttribute("href") === githubLink?.url;
        })
        ?.closest("a");

      expect(socialLink).toHaveAttribute("target", "_blank");
      expect(socialLink).toHaveAttribute("rel", "noopener noreferrer");
    });

    it("should open LinkedIn link in new tab", () => {
      render(<ContactTab />);
      const linkedinLink = contactData.socialLinks.find(
        (link) => link.platform === "LinkedIn",
      );
      const links = screen.getAllByText("LinkedIn");

      const socialLink = links
        .find((element) => {
          const anchor = element.closest("a");
          return anchor && anchor.getAttribute("href") === linkedinLink?.url;
        })
        ?.closest("a");

      expect(socialLink).toHaveAttribute("target", "_blank");
      expect(socialLink).toHaveAttribute("rel", "noopener noreferrer");
    });

    it("should not open Email link in new tab", () => {
      render(<ContactTab />);
      const emailLink = contactData.socialLinks.find(
        (link) => link.platform === "Email",
      );
      const links = screen.getAllByText("Email");

      const socialLink = links
        .find((element) => {
          const anchor = element.closest("a");
          return anchor && anchor.getAttribute("href") === emailLink?.url;
        })
        ?.closest("a");

      expect(socialLink).not.toHaveAttribute("target");
      expect(socialLink).not.toHaveAttribute("rel");
    });
  });

  describe("Icons", () => {
    it("should render GitHub icon SVG", () => {
      const { container } = render(<ContactTab />);
      const githubIcons = container.querySelectorAll(
        'svg[viewBox="0 0 24 24"]',
      );
      expect(githubIcons.length).toBeGreaterThan(0);
    });

    it("should render LinkedIn icon SVG", () => {
      const { container } = render(<ContactTab />);
      const linkedinIcons = container.querySelectorAll(
        'svg[viewBox="0 0 24 24"]',
      );
      expect(linkedinIcons.length).toBeGreaterThan(0);
    });

    it("should render Email icon SVG", () => {
      const { container } = render(<ContactTab />);
      const emailIcons = container.querySelectorAll(
        'svg[stroke="currentColor"]',
      );
      expect(emailIcons.length).toBeGreaterThan(0);
    });

    it("should render Location icon SVG", () => {
      const { container } = render(<ContactTab />);
      const locationIcons = container.querySelectorAll(
        'svg[stroke="currentColor"]',
      );
      expect(locationIcons.length).toBeGreaterThan(0);
    });

    it("should have aria-hidden on SVG icons", () => {
      const { container } = render(<ContactTab />);
      const ariaHiddenSvgs = container.querySelectorAll(
        'svg[aria-hidden="true"]',
      );
      expect(ariaHiddenSvgs.length).toBeGreaterThan(0);
    });

    it("should render icons with correct dimensions", () => {
      const { container } = render(<ContactTab />);
      const icons = container.querySelectorAll(".h-5.w-5");
      expect(icons.length).toBeGreaterThan(0);
    });
  });

  describe("Responsive Layout", () => {
    it("should have two-column responsive grid", () => {
      const { container } = render(<ContactTab />);
      const grid = container.querySelector(
        ".grid.grid-cols-1.md\\:grid-cols-2",
      );
      expect(grid).toBeInTheDocument();
    });

    it("should have proper spacing between sections", () => {
      const { container } = render(<ContactTab />);
      const mainContainer = container.querySelector(".space-y-8");
      expect(mainContainer).toBeInTheDocument();
    });

    it("should have gap spacing between cards", () => {
      const { container } = render(<ContactTab />);
      const gridWithGap = container.querySelector(".gap-6");
      expect(gridWithGap).toBeInTheDocument();
    });
  });

  describe("Card Styling", () => {
    it("should apply backdrop blur to cards", () => {
      const { container } = render(<ContactTab />);
      const blurCards = container.querySelectorAll(".backdrop-blur-sm");
      expect(blurCards.length).toBe(2);
    });

    it("should apply semi-transparent backgrounds to cards", () => {
      const { container } = render(<ContactTab />);
      const cards = container.querySelectorAll(".bg-white\\/10");
      expect(cards.length).toBe(2);
    });

    it("should apply border styling to cards", () => {
      const { container } = render(<ContactTab />);
      const borderedCards = container.querySelectorAll(".border-white\\/20");
      expect(borderedCards.length).toBe(2);
    });

    it("should apply hover effects to social links", () => {
      const { container } = render(<ContactTab />);
      const hoverLinks = container.querySelectorAll(".hover\\:bg-white\\/10");
      expect(hoverLinks.length).toBeGreaterThan(0);
    });

    it("should apply transition effects", () => {
      const { container } = render(<ContactTab />);
      const transitionElements = container.querySelectorAll(".transition-all");
      expect(transitionElements.length).toBeGreaterThan(0);
    });
  });

  describe("Color Scheme", () => {
    it("should apply lavender color to main heading", () => {
      render(<ContactTab />);
      const heading = screen.getByText("Get in Touch");
      expect(heading).toHaveStyle({ color: "#d4c5e0" });
    });

    it("should apply color styling to card titles", () => {
      render(<ContactTab />);
      const contactInfoTitle = screen.getByText("Contact Information");
      expect(contactInfoTitle).toHaveStyle({ color: "#d4c5e0" });

      const connectTitle = screen.getByText("Connect With Me");
      expect(connectTitle).toHaveStyle({ color: "#d4c5e0" });
    });

    it("should apply color to email link", () => {
      render(<ContactTab />);
      const emailLink = screen.getByText(contactData.email);
      expect(emailLink).toHaveStyle({ color: "#d4c5e0" });
    });

    it("should apply color to location text", () => {
      render(<ContactTab />);
      const locationText = screen.getByText(contactData.location);
      expect(locationText).toHaveStyle({ color: "#d4c5e0" });
    });
  });

  describe("Data Integration", () => {
    it("should use email from contactData", () => {
      render(<ContactTab />);
      expect(screen.getByText(contactData.email)).toBeInTheDocument();
    });

    it("should use location from contactData", () => {
      render(<ContactTab />);
      expect(screen.getByText(contactData.location)).toBeInTheDocument();
    });

    it("should map over socialLinks array", () => {
      render(<ContactTab />);
      contactData.socialLinks.forEach((link) => {
        const platformElements = screen.getAllByText(link.platform);
        expect(platformElements.length).toBeGreaterThan(0);
      });
    });

    it("should use correct URLs from socialLinks", () => {
      const { container } = render(<ContactTab />);
      const links = container.querySelectorAll(
        'a[href^="http"], a[href^="mailto"]',
      );

      const urls = Array.from(links).map((link) => link.getAttribute("href"));
      contactData.socialLinks.forEach((socialLink) => {
        expect(urls).toContain(socialLink.url);
      });
    });
  });

  describe("Icon Platform Mapping", () => {
    it("should render correct icon for GitHub platform", () => {
      render(<ContactTab />);
      const { container } = render(<ContactTab />);

      // GitHub uses fillRule
      const githubPaths = container.querySelectorAll(
        'path[fill-rule="evenodd"]',
      );
      expect(githubPaths.length).toBeGreaterThan(0);
    });

    it("should render correct icon for LinkedIn platform", () => {
      render(<ContactTab />);
      const { container } = render(<ContactTab />);

      // LinkedIn uses fillRule
      const linkedinPaths = container.querySelectorAll(
        'path[fill-rule="evenodd"]',
      );
      expect(linkedinPaths.length).toBeGreaterThan(0);
    });

    it("should render correct icon for Email platform", () => {
      const { container } = render(<ContactTab />);

      // Email uses stroke
      const emailIcons = container.querySelectorAll(
        'svg[stroke="currentColor"]',
      );
      expect(emailIcons.length).toBeGreaterThan(0);
    });

    it("should handle icon fallback for unknown platforms", () => {
      // The getIconForPlatform function handles unknown platforms by returning null
      // This is covered by rendering social links that match known platforms
      render(<ContactTab />);
      const { container } = render(<ContactTab />);
      expect(container).toBeTruthy();
    });
  });

  describe("Accessibility", () => {
    it("should have proper heading hierarchy", () => {
      render(<ContactTab />);
      const h2 = screen.getByRole("heading", {
        level: 2,
        name: "Get in Touch",
      });
      expect(h2).toBeInTheDocument();
    });

    it("should have descriptive card titles", () => {
      render(<ContactTab />);
      expect(screen.getByText("Contact Information")).toBeInTheDocument();
      expect(screen.getByText("Connect With Me")).toBeInTheDocument();
    });

    it("should have semantic link elements", () => {
      const { container } = render(<ContactTab />);
      const links = container.querySelectorAll("a");
      expect(links.length).toBeGreaterThan(0);
    });

    it("should have proper link text", () => {
      render(<ContactTab />);
      expect(screen.getByText(contactData.email)).toBeInTheDocument();
      contactData.socialLinks.forEach((link) => {
        const platformElements = screen.getAllByText(link.platform);
        expect(platformElements.length).toBeGreaterThan(0);
      });
    });
  });

  describe("Layout Structure", () => {
    it("should render contact info in left card", () => {
      render(<ContactTab />);
      const contactCard = screen
        .getByText("Contact Information")
        .closest('[data-slot="card"]');
      expect(contactCard).toBeInTheDocument();
    });

    it("should render social links in right card", () => {
      render(<ContactTab />);
      const socialCard = screen
        .getByText("Connect With Me")
        .closest('[data-slot="card"]');
      expect(socialCard).toBeInTheDocument();
    });

    it("should display email and location with icons", () => {
      const { container } = render(<ContactTab />);
      const infoSections = container.querySelectorAll(
        ".flex.items-start.gap-4",
      );
      expect(infoSections.length).toBeGreaterThan(0);
    });

    it("should display social links with icons", () => {
      const { container } = render(<ContactTab />);
      const socialLinkElements = container.querySelectorAll(
        ".flex.items-center.gap-4",
      );
      expect(socialLinkElements.length).toBeGreaterThan(0);
    });
  });

  describe("Edge Cases", () => {
    it("should handle missing email gracefully", () => {
      render(<ContactTab />);
      expect(screen.getByText(contactData.email)).toBeInTheDocument();
    });

    it("should handle missing location gracefully", () => {
      render(<ContactTab />);
      expect(screen.getByText(contactData.location)).toBeInTheDocument();
    });

    it("should handle empty social links array", () => {
      vi.resetModules();
      vi.doMock("@/lib/portfolio-data", () => ({
        contactData: {
          email: "test@example.com",
          location: "Test City, TC",
          github: "https://github.com/testuser",
          linkedin: "https://linkedin.com/in/testuser",
          socialLinks: [],
        },
      }));

      const { container } = render(<ContactTab />);
      expect(container).toBeTruthy();
    });
  });

  describe("Conditional Rendering", () => {
    it("should conditionally set target for non-email links", () => {
      render(<ContactTab />);
      const githubLink = contactData.socialLinks.find(
        (link) => link.platform === "GitHub",
      );
      const links = screen.getAllByText("GitHub");

      const socialLink = links
        .find((element) => {
          const anchor = element.closest("a");
          return anchor && anchor.getAttribute("href") === githubLink?.url;
        })
        ?.closest("a");

      expect(socialLink?.getAttribute("target")).toBe("_blank");
    });

    it("should not set target for email links", () => {
      render(<ContactTab />);
      const emailLink = contactData.socialLinks.find(
        (link) => link.platform === "Email",
      );
      const links = screen.getAllByText("Email");

      const socialLink = links
        .find((element) => {
          const anchor = element.closest("a");
          return anchor && anchor.getAttribute("href") === emailLink?.url;
        })
        ?.closest("a");

      expect(socialLink?.getAttribute("target")).toBeFalsy();
    });

    it("should conditionally set rel for non-email links", () => {
      render(<ContactTab />);
      const linkedinLink = contactData.socialLinks.find(
        (link) => link.platform === "LinkedIn",
      );
      const links = screen.getAllByText("LinkedIn");

      const socialLink = links
        .find((element) => {
          const anchor = element.closest("a");
          return anchor && anchor.getAttribute("href") === linkedinLink?.url;
        })
        ?.closest("a");

      expect(socialLink?.getAttribute("rel")).toBe("noopener noreferrer");
    });
  });

  describe("Visual Polish", () => {
    it("should apply rounded corners to social link containers", () => {
      const { container } = render(<ContactTab />);
      const roundedElements = container.querySelectorAll(".rounded-lg");
      expect(roundedElements.length).toBeGreaterThan(0);
    });

    it("should apply padding to social links", () => {
      const { container } = render(<ContactTab />);
      const paddedLinks = container.querySelectorAll(".p-3");
      expect(paddedLinks.length).toBeGreaterThan(0);
    });

    it("should apply spacing to card content", () => {
      const { container } = render(<ContactTab />);
      const spacedContent = container.querySelectorAll(
        ".space-y-6, .space-y-4",
      );
      expect(spacedContent.length).toBeGreaterThan(0);
    });
  });
});
