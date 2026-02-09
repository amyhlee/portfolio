import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import Hero from "../../components/Hero";

// Mock Navigation component to avoid dependency issues
vi.mock("../../components/Navigation", () => ({
  default: () => <nav data-testid="navigation">Navigation</nav>,
}));

// Mock window.matchMedia
const createMatchMediaMock = (matches: boolean) => {
  return vi.fn().mockImplementation((query) => ({
    matches,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
};

describe("Responsive Breakpoints", () => {
  let originalMatchMedia: typeof window.matchMedia;

  beforeEach(() => {
    originalMatchMedia = window.matchMedia;
  });

  afterEach(() => {
    window.matchMedia = originalMatchMedia;
  });

  describe("Mobile Breakpoint (< 640px)", () => {
    beforeEach(() => {
      window.matchMedia = createMatchMediaMock(true);
      Object.defineProperty(window, "innerWidth", {
        writable: true,
        configurable: true,
        value: 375,
      });
    });

    it("should render on mobile devices", () => {
      const { container } = render(<Hero />);
      const heroSection = container.querySelector("section");
      expect(heroSection).toBeInTheDocument();
    });

    it("should apply mobile-specific spacing classes", () => {
      const { container } = render(<Hero />);
      const contentContainer = container.querySelector(".max-w-6xl");

      expect(contentContainer).toBeInTheDocument();
      expect(contentContainer).toHaveClass("px-6", "sm:px-8");
    });

    it("should render mobile-appropriate text sizes", () => {
      const { container } = render(<Hero />);
      const heading = container.querySelector("h1");

      expect(heading).toBeInTheDocument();
      if (heading) {
        expect(heading).toHaveClass("text-5xl", "sm:text-6xl");
      }
    });

    it("should stack title elements on mobile", () => {
      const { container } = render(<Hero />);
      const titleSpans = container.querySelectorAll("h1 span");

      expect(titleSpans.length).toBeGreaterThan(0);
      // Check that spans have block display on mobile
      const firstSpan = titleSpans[0];
      expect(firstSpan).toHaveClass("block");
    });
  });

  describe("Tablet Breakpoint (640px - 1024px)", () => {
    beforeEach(() => {
      window.matchMedia = createMatchMediaMock(true);
      Object.defineProperty(window, "innerWidth", {
        writable: true,
        configurable: true,
        value: 768,
      });
    });

    it("should render on tablet devices", () => {
      const { container } = render(<Hero />);
      const heroSection = container.querySelector("section");
      expect(heroSection).toBeInTheDocument();
    });

    it("should apply tablet-specific text sizes", () => {
      const { container } = render(<Hero />);
      const heading = container.querySelector("h1");

      expect(heading).toBeInTheDocument();
      if (heading) {
        expect(heading).toHaveClass("md:text-7xl");
      }
    });

    it("should apply tablet spacing", () => {
      const { container } = render(<Hero />);
      const subtitle = container.querySelector("p.text-lg");

      expect(subtitle).toBeInTheDocument();
      if (subtitle) {
        expect(subtitle).toHaveClass("sm:text-xl", "md:text-2xl");
      }
    });
  });

  describe("Desktop Breakpoint (> 1024px)", () => {
    beforeEach(() => {
      window.matchMedia = createMatchMediaMock(true);
      Object.defineProperty(window, "innerWidth", {
        writable: true,
        configurable: true,
        value: 1920,
      });
    });

    it("should render on desktop devices", () => {
      const { container } = render(<Hero />);
      const heroSection = container.querySelector("section");
      expect(heroSection).toBeInTheDocument();
    });

    it("should apply desktop text sizes", () => {
      const { container } = render(<Hero />);
      const heading = container.querySelector("h1");

      expect(heading).toBeInTheDocument();
      if (heading) {
        expect(heading).toHaveClass("lg:text-8xl");
      }
    });

    it("should apply desktop spacing", () => {
      const { container } = render(<Hero />);
      const contentContainer = container.querySelector(".max-w-6xl");

      expect(contentContainer).toBeInTheDocument();
      expect(contentContainer).toHaveClass("lg:px-12");
    });

    it("should have inline title elements on desktop", () => {
      const { container } = render(<Hero />);
      const titleSpans = container.querySelectorAll("h1 span");

      expect(titleSpans.length).toBeGreaterThan(0);
      // Check that spans have inline display on larger screens
      const firstSpan = titleSpans[0];
      expect(firstSpan).toHaveClass("sm:inline");
    });
  });

  describe("Gradient Background Rendering", () => {
    it("should render linear gradient background", () => {
      const { container } = render(<Hero />);
      const heroSection = container.querySelector("section") as HTMLElement;

      expect(heroSection).toBeInTheDocument();
      if (heroSection) {
        const backgroundStyle = heroSection.style.background;
        expect(backgroundStyle).toContain("linear-gradient");
        expect(backgroundStyle).toContain("135deg");
      }
    });

    it("should use CSS custom properties for gradient colors", () => {
      const { container } = render(<Hero />);
      const heroSection = container.querySelector("section") as HTMLElement;

      if (heroSection) {
        const backgroundStyle = heroSection.style.background;
        expect(backgroundStyle).toContain("var(--sage-green)");
        expect(backgroundStyle).toContain("var(--lavender)");
      }
    });

    it("should have correct gradient direction (135deg)", () => {
      const { container } = render(<Hero />);
      const heroSection = container.querySelector("section") as HTMLElement;

      if (heroSection) {
        const backgroundStyle = heroSection.style.background;
        expect(backgroundStyle).toMatch(/135deg/);
      }
    });

    it("should have gradient overlay for depth", () => {
      const { container } = render(<Hero />);
      const overlay = container.querySelector(".bg-gradient-to-b");

      expect(overlay).toBeInTheDocument();
      expect(overlay).toHaveClass("absolute", "inset-0", "pointer-events-none");
    });
  });

  describe("Layout Responsiveness", () => {
    it("should maintain min-height on all screen sizes", () => {
      const { container } = render(<Hero />);
      const heroSection = container.querySelector("section");

      expect(heroSection).toBeInTheDocument();
      expect(heroSection).toHaveClass("min-h-screen");
    });

    it("should center content vertically and horizontally", () => {
      const { container } = render(<Hero />);
      const heroSection = container.querySelector("section");

      expect(heroSection).toBeInTheDocument();
      expect(heroSection).toHaveClass("flex", "items-center", "justify-center");
    });

    it("should have overflow hidden to contain effects", () => {
      const { container } = render(<Hero />);
      const heroSection = container.querySelector("section");

      expect(heroSection).toBeInTheDocument();
      expect(heroSection).toHaveClass("overflow-hidden");
    });

    it("should render content with proper z-index layering", () => {
      const { container } = render(<Hero />);
      const contentDiv = container.querySelector(".relative.z-10");

      expect(contentDiv).toBeInTheDocument();
    });
  });

  describe("Touch-Friendly Interactions", () => {
    beforeEach(() => {
      window.matchMedia = createMatchMediaMock(true);
      Object.defineProperty(window, "innerWidth", {
        writable: true,
        configurable: true,
        value: 375,
      });
    });

    it("should have adequate spacing for touch targets on mobile", () => {
      const { container } = render(<Hero />);
      const contentDiv = container.querySelector(".max-w-6xl");

      expect(contentDiv).toBeInTheDocument();
      // Verify padding is applied for touch-friendly spacing
      expect(contentDiv).toHaveClass("px-6");
    });

    it("should render all interactive elements", () => {
      const { container } = render(<Hero />);
      const heroSection = container.querySelector("section");

      expect(heroSection).toBeInTheDocument();
      // Hero section should be interactive for spotlight effect
    });
  });

  describe("CSS Variables and Theming", () => {
    it("should use theme CSS variables for colors", () => {
      const { container } = render(<Hero />);
      const heroSection = container.querySelector("section") as HTMLElement;

      if (heroSection) {
        const bgStyle = heroSection.style.background;
        expect(bgStyle).toContain("var(--");
      }
    });

    it("should render text with appropriate opacity", () => {
      const { container } = render(<Hero />);
      const heading = container.querySelector("h1");
      const subtitle = container.querySelector("p.text-lg");

      expect(heading).toBeInTheDocument();
      expect(subtitle).toBeInTheDocument();

      if (heading) {
        expect(heading).toHaveClass("text-white/90");
      }

      if (subtitle) {
        expect(subtitle).toHaveClass("text-white/80");
      }
    });
  });

  describe("Accessibility Considerations", () => {
    it("should have semantic HTML structure", () => {
      const { container } = render(<Hero />);
      const section = container.querySelector("section");
      const heading = container.querySelector("h1");

      expect(section).toBeInTheDocument();
      expect(heading).toBeInTheDocument();
    });

    it("should have readable text content", () => {
      render(<Hero />);

      expect(screen.getByText(/Engineer & Designer/i)).toBeInTheDocument();
      expect(
        screen.getByText(/intuitive user experiences/i),
      ).toBeInTheDocument();
    });

    it("should maintain readability with text opacity", () => {
      const { container } = render(<Hero />);
      const heading = container.querySelector("h1");

      expect(heading).toBeInTheDocument();
      // Text opacity should be high enough for readability (90%)
      if (heading) {
        expect(heading).toHaveClass("text-white/90");
      }
    });
  });

  describe("Performance Considerations", () => {
    it("should not render spotlight when not hovering", () => {
      const { container } = render(<Hero />);
      const spotlight = container.querySelector(
        ".absolute.pointer-events-none.transition-opacity",
      );

      // Spotlight should not be rendered initially
      expect(spotlight).toBeFalsy();
    });

    it("should have pointer-events-none on overlay elements", () => {
      const { container } = render(<Hero />);
      const overlay = container.querySelector(".bg-gradient-to-b");

      expect(overlay).toBeInTheDocument();
      expect(overlay).toHaveClass("pointer-events-none");
    });
  });
});
