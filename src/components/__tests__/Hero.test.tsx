import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import Hero from "../Hero";

// Mock Navigation component
vi.mock("../Navigation", () => ({
  default: () => <nav data-testid="navigation">Navigation</nav>,
}));

describe("Hero Component", () => {
  beforeEach(() => {
    // Reset any mocks before each test
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("Rendering", () => {
    it("renders the hero section", () => {
      const { container } = render(<Hero />);
      const heroSection = container.querySelector("section");
      expect(heroSection).toBeInTheDocument();
    });

    it("renders the Navigation component", () => {
      render(<Hero />);
      expect(screen.getByTestId("navigation")).toBeInTheDocument();
    });

    it("renders the main heading", () => {
      render(<Hero />);
      const heading = screen.getByRole("heading", { level: 1 });
      expect(heading).toBeInTheDocument();
      expect(heading).toHaveTextContent(/I'm an/i);
      expect(heading).toHaveTextContent(/Engineer & Designer/i);
    });

    it("renders the subtitle", () => {
      render(<Hero />);
      const subtitle = screen.getByText(
        /specializing in intuitive user experiences enhanced with seamless AI integration/i,
      );
      expect(subtitle).toBeInTheDocument();
    });

    it("has correct heading structure with proper classes", () => {
      render(<Hero />);
      const heading = screen.getByRole("heading", { level: 1 });
      expect(heading).toHaveClass(
        "font-heading",
        "font-light",
        "text-white/90",
      );
    });
  });

  describe("Spotlight Effect", () => {
    it("does not show spotlight initially", () => {
      const { container } = render(<Hero />);
      const _heroSection = container.querySelector("section");

      // Spotlight should not be visible initially (isHovering is false)
      const spotlight = container.querySelector(
        ".absolute.pointer-events-none.transition-opacity",
      );
      expect(spotlight).not.toBeInTheDocument();
    });

    it("shows spotlight on mouse enter", async () => {
      const { container } = render(<Hero />);
      const heroSection = container.querySelector("section");

      // Trigger mouseenter
      if (heroSection) {
        fireEvent.mouseEnter(heroSection);
      }

      await waitFor(() => {
        const spotlight = container.querySelector(
          ".absolute.pointer-events-none.transition-opacity",
        );
        expect(spotlight).toBeInTheDocument();
      });
    });

    it("hides spotlight on mouse leave", async () => {
      const { container } = render(<Hero />);
      const heroSection = container.querySelector("section");

      // First, enter to show spotlight
      if (heroSection) {
        fireEvent.mouseEnter(heroSection);
      }

      await waitFor(() => {
        const spotlight = container.querySelector(
          ".absolute.pointer-events-none.transition-opacity",
        );
        expect(spotlight).toBeInTheDocument();
      });

      // Then leave to hide spotlight
      if (heroSection) {
        fireEvent.mouseLeave(heroSection);
      }

      await waitFor(() => {
        const spotlight = container.querySelector(
          ".absolute.pointer-events-none.transition-opacity",
        );
        expect(spotlight).not.toBeInTheDocument();
      });
    });

    it("updates spotlight position on mouse move", async () => {
      const { container } = render(<Hero />);
      const heroSection = container.querySelector("section");

      if (!heroSection) {
        throw new Error("Hero section not found");
      }

      // Mock getBoundingClientRect
      const mockRect = {
        left: 100,
        top: 100,
        right: 900,
        bottom: 700,
        width: 800,
        height: 600,
        x: 100,
        y: 100,
        toJSON: () => {},
      };

      vi.spyOn(heroSection, "getBoundingClientRect").mockReturnValue(mockRect);

      // Enter to activate spotlight
      fireEvent.mouseEnter(heroSection);

      // Move mouse
      fireEvent.mouseMove(heroSection, {
        clientX: 300,
        clientY: 400,
      });

      await waitFor(() => {
        const spotlight = container.querySelector(
          ".absolute.pointer-events-none.transition-opacity",
        );
        expect(spotlight).toBeInTheDocument();

        if (spotlight instanceof HTMLElement) {
          // Position should be relative to hero section
          // clientX (300) - left (100) = 200
          // clientY (400) - top (100) = 300
          expect(spotlight.style.left).toBe("200px");
          expect(spotlight.style.top).toBe("300px");
        }
      });
    });

    it("spotlight has correct styling", async () => {
      const { container } = render(<Hero />);
      const heroSection = container.querySelector("section");

      if (heroSection) {
        fireEvent.mouseEnter(heroSection);
      }

      await waitFor(() => {
        const spotlight = container.querySelector(
          ".absolute.pointer-events-none.transition-opacity",
        );
        expect(spotlight).toBeInTheDocument();

        if (spotlight instanceof HTMLElement) {
          expect(spotlight.style.width).toBe("600px");
          expect(spotlight.style.height).toBe("600px");
          expect(spotlight.style.transform).toBe("translate(-50%, -50%)");
          expect(spotlight).toHaveClass(
            "absolute",
            "pointer-events-none",
            "transition-opacity",
            "duration-300",
          );
        }
      });
    });
  });

  describe("Layout and Styling", () => {
    it("has correct section classes", () => {
      const { container } = render(<Hero />);
      const heroSection = container.querySelector("section");
      expect(heroSection).toHaveClass(
        "relative",
        "min-h-screen",
        "flex",
        "items-center",
        "justify-center",
        "overflow-hidden",
      );
    });

    it("applies gradient background", () => {
      const { container } = render(<Hero />);
      const heroSection = container.querySelector("section");
      expect(heroSection).toHaveStyle({
        background:
          "linear-gradient(135deg, var(--sage-green) 0%, var(--lavender) 100%)",
      });
    });

    it("renders decorative gradient overlay", () => {
      const { container } = render(<Hero />);
      const overlay = container.querySelector(
        ".bg-gradient-to-b.from-transparent",
      );
      expect(overlay).toBeInTheDocument();
      expect(overlay).toHaveClass("pointer-events-none");
    });
  });

  describe("Responsive Behavior", () => {
    it("has responsive text classes on heading", () => {
      render(<Hero />);
      const heading = screen.getByRole("heading", { level: 1 });
      expect(heading).toHaveClass(
        "text-5xl",
        "sm:text-6xl",
        "md:text-7xl",
        "lg:text-8xl",
      );
    });

    it("has responsive text classes on subtitle", () => {
      render(<Hero />);
      const subtitle = screen.getByText(
        /specializing in intuitive user experiences/i,
      );
      expect(subtitle).toHaveClass("text-lg", "sm:text-xl", "md:text-2xl");
    });

    it("has responsive padding classes", () => {
      const { container } = render(<Hero />);
      const contentWrapper = container.querySelector(".max-w-6xl");
      expect(contentWrapper).toHaveClass("px-6", "sm:px-8", "lg:px-12");
    });

    it("heading spans adjust based on screen size", () => {
      render(<Hero />);
      const heading = screen.getByRole("heading", { level: 1 });
      const spans = heading.querySelectorAll("span");

      expect(spans[0]).toHaveClass("block", "sm:inline");
      expect(spans[1]).toHaveClass("block", "sm:inline", "font-semibold");
    });
  });

  describe("Accessibility", () => {
    it("uses semantic HTML with section element", () => {
      const { container } = render(<Hero />);
      const section = container.querySelector("section");
      expect(section).toBeInTheDocument();
      expect(section?.tagName).toBe("SECTION");
    });

    it("has proper heading hierarchy", () => {
      render(<Hero />);
      const h1 = screen.getByRole("heading", { level: 1 });
      expect(h1).toBeInTheDocument();
    });

    it("text has sufficient color contrast classes", () => {
      render(<Hero />);
      const heading = screen.getByRole("heading", { level: 1 });
      expect(heading).toHaveClass("text-white/90");

      const subtitle = screen.getByText(
        /specializing in intuitive user experiences/i,
      );
      expect(subtitle).toHaveClass("text-white/80");
    });

    it("decorative elements do not interfere with interactions", async () => {
      const { container } = render(<Hero />);
      const heroSection = container.querySelector("section");

      if (heroSection) {
        fireEvent.mouseEnter(heroSection);
      }

      await waitFor(() => {
        const spotlight = container.querySelector(
          ".absolute.pointer-events-none.transition-opacity",
        );
        expect(spotlight).toHaveClass("pointer-events-none");
      });

      const overlay = container.querySelector(".bg-gradient-to-b");
      expect(overlay).toHaveClass("pointer-events-none");
    });
  });

  describe("Event Handlers", () => {
    it("properly cleans up event listeners on unmount", () => {
      const { container, unmount } = render(<Hero />);
      const heroSection = container.querySelector("section");

      if (!heroSection) {
        throw new Error("Hero section not found");
      }

      // Spy on removeEventListener
      const removeEventListenerSpy = vi.spyOn(
        heroSection,
        "removeEventListener",
      );

      unmount();

      // Should remove all three listeners
      expect(removeEventListenerSpy).toHaveBeenCalledWith(
        "mousemove",
        expect.any(Function),
      );
      expect(removeEventListenerSpy).toHaveBeenCalledWith(
        "mouseenter",
        expect.any(Function),
      );
      expect(removeEventListenerSpy).toHaveBeenCalledWith(
        "mouseleave",
        expect.any(Function),
      );

      // Should be called exactly 3 times
      expect(removeEventListenerSpy).toHaveBeenCalledTimes(3);
    });

    it("handles cleanup when component unmounts immediately", () => {
      const { unmount } = render(<Hero />);
      // Unmount immediately without any interaction
      expect(() => unmount()).not.toThrow();
    });

    it("handles multiple mouse movements correctly", async () => {
      const { container } = render(<Hero />);
      const heroSection = container.querySelector("section");

      if (!heroSection) {
        throw new Error("Hero section not found");
      }

      const mockRect = {
        left: 0,
        top: 0,
        right: 1000,
        bottom: 1000,
        width: 1000,
        height: 1000,
        x: 0,
        y: 0,
        toJSON: () => {},
      };

      vi.spyOn(heroSection, "getBoundingClientRect").mockReturnValue(mockRect);

      fireEvent.mouseEnter(heroSection);

      // First movement
      fireEvent.mouseMove(heroSection, { clientX: 100, clientY: 200 });

      await waitFor(() => {
        const spotlight = container.querySelector(
          ".absolute.pointer-events-none.transition-opacity",
        );
        if (spotlight instanceof HTMLElement) {
          expect(spotlight.style.left).toBe("100px");
          expect(spotlight.style.top).toBe("200px");
        }
      });

      // Second movement
      fireEvent.mouseMove(heroSection, { clientX: 300, clientY: 400 });

      await waitFor(() => {
        const spotlight = container.querySelector(
          ".absolute.pointer-events-none.transition-opacity",
        );
        if (spotlight instanceof HTMLElement) {
          expect(spotlight.style.left).toBe("300px");
          expect(spotlight.style.top).toBe("400px");
        }
      });
    });
  });

  describe("Content Structure", () => {
    it("renders content in correct z-index order", () => {
      const { container } = render(<Hero />);
      const contentWrapper = container.querySelector(".z-10");
      expect(contentWrapper).toBeInTheDocument();
      expect(contentWrapper).toHaveClass("relative");
    });

    it("centers content properly", () => {
      const { container } = render(<Hero />);
      const flexContainer = container.querySelector(
        ".flex.flex-col.items-center.text-center",
      );
      expect(flexContainer).toBeInTheDocument();
    });

    it("applies max-width constraint to content", () => {
      const { container } = render(<Hero />);
      const contentWrapper = container.querySelector(".max-w-6xl");
      expect(contentWrapper).toBeInTheDocument();
      expect(contentWrapper).toHaveClass("mx-auto");
    });

    it("subtitle has proper max-width constraint", () => {
      render(<Hero />);
      const subtitle = screen.getByText(
        /specializing in intuitive user experiences/i,
      );
      expect(subtitle).toHaveClass("max-w-3xl");
    });
  });
});
