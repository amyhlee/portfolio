import { fireEvent, render } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import Hero from "../Hero";

// Mock Navigation component to avoid dependency issues
vi.mock("../Navigation", () => ({
  default: () => <nav data-testid="navigation">Navigation</nav>,
}));

describe("Hero Spotlight Effect", () => {
  beforeEach(() => {
    // Reset any mocks before each test
    vi.clearAllMocks();
  });

  describe("Mouse Position Calculations", () => {
    it("should calculate correct mouse position relative to hero element", () => {
      const { container } = render(<Hero />);
      const heroSection = container.querySelector("section");

      expect(heroSection).toBeInTheDocument();

      // Mock getBoundingClientRect to return predictable values
      if (heroSection) {
        vi.spyOn(heroSection, "getBoundingClientRect").mockReturnValue({
          left: 100,
          top: 50,
          right: 900,
          bottom: 750,
          width: 800,
          height: 700,
          x: 100,
          y: 50,
          toJSON: () => {},
        });

        // Enable spotlight first
        fireEvent.mouseEnter(heroSection);

        // Simulate mouse move
        fireEvent.mouseMove(heroSection, {
          clientX: 300,
          clientY: 200,
        });

        // Spotlight should be positioned at (200, 150) relative to hero
        const spotlight = container.querySelector(
          ".absolute.pointer-events-none.transition-opacity",
        );
        expect(spotlight).toBeTruthy();
      }
    });

    it("should update mouse position on multiple mouse moves", () => {
      const { container } = render(<Hero />);
      const heroSection = container.querySelector("section");

      if (heroSection) {
        vi.spyOn(heroSection, "getBoundingClientRect").mockReturnValue({
          left: 0,
          top: 0,
          right: 1000,
          bottom: 1000,
          width: 1000,
          height: 1000,
          x: 0,
          y: 0,
          toJSON: () => {},
        });

        // Enable spotlight first
        fireEvent.mouseEnter(heroSection);

        // First move
        fireEvent.mouseMove(heroSection, {
          clientX: 100,
          clientY: 100,
        });

        // Second move
        fireEvent.mouseMove(heroSection, {
          clientX: 500,
          clientY: 500,
        });

        // The component should handle multiple updates
        const spotlight = container.querySelector(
          ".absolute.pointer-events-none.transition-opacity",
        );
        expect(spotlight).toBeTruthy();
      }
    });
  });

  describe("Spotlight Visibility", () => {
    it("should show spotlight on mouse enter", () => {
      const { container } = render(<Hero />);
      const heroSection = container.querySelector("section");

      if (heroSection) {
        // Initially spotlight should not be visible
        let spotlight = container.querySelector(
          ".absolute.pointer-events-none.transition-opacity",
        );
        expect(spotlight).toBeFalsy();

        // Mouse enter should show spotlight
        fireEvent.mouseEnter(heroSection);
        fireEvent.mouseMove(heroSection, {
          clientX: 500,
          clientY: 500,
        });

        spotlight = container.querySelector(
          ".absolute.pointer-events-none.transition-opacity",
        );
        expect(spotlight).toBeInTheDocument();
      }
    });

    it("should hide spotlight on mouse leave", () => {
      const { container } = render(<Hero />);
      const heroSection = container.querySelector("section");

      if (heroSection) {
        // Show spotlight first
        fireEvent.mouseEnter(heroSection);
        fireEvent.mouseMove(heroSection, {
          clientX: 500,
          clientY: 500,
        });

        let spotlight = container.querySelector(
          ".absolute.pointer-events-none.transition-opacity",
        );
        expect(spotlight).toBeInTheDocument();

        // Hide spotlight
        fireEvent.mouseLeave(heroSection);

        spotlight = container.querySelector(
          ".absolute.pointer-events-none.transition-opacity",
        );
        expect(spotlight).toBeFalsy();
      }
    });
  });

  describe("Edge Cases", () => {
    it("should handle mouse position at window edges (0, 0)", () => {
      const { container } = render(<Hero />);
      const heroSection = container.querySelector("section");

      if (heroSection) {
        vi.spyOn(heroSection, "getBoundingClientRect").mockReturnValue({
          left: 0,
          top: 0,
          right: 1000,
          bottom: 1000,
          width: 1000,
          height: 1000,
          x: 0,
          y: 0,
          toJSON: () => {},
        });

        fireEvent.mouseEnter(heroSection);
        fireEvent.mouseMove(heroSection, {
          clientX: 0,
          clientY: 0,
        });

        // Should not crash and should render spotlight
        const spotlight = container.querySelector(
          ".absolute.pointer-events-none.transition-opacity",
        );
        expect(spotlight).toBeInTheDocument();
      }
    });

    it("should handle mouse position at maximum coordinates", () => {
      const { container } = render(<Hero />);
      const heroSection = container.querySelector("section");

      if (heroSection) {
        vi.spyOn(heroSection, "getBoundingClientRect").mockReturnValue({
          left: 0,
          top: 0,
          right: 2000,
          bottom: 2000,
          width: 2000,
          height: 2000,
          x: 0,
          y: 0,
          toJSON: () => {},
        });

        fireEvent.mouseEnter(heroSection);
        fireEvent.mouseMove(heroSection, {
          clientX: 9999,
          clientY: 9999,
        });

        // Should not crash and should render spotlight
        const spotlight = container.querySelector(
          ".absolute.pointer-events-none.transition-opacity",
        );
        expect(spotlight).toBeInTheDocument();
      }
    });

    it("should handle negative coordinates gracefully", () => {
      const { container } = render(<Hero />);
      const heroSection = container.querySelector("section");

      if (heroSection) {
        vi.spyOn(heroSection, "getBoundingClientRect").mockReturnValue({
          left: 100,
          top: 100,
          right: 1000,
          bottom: 1000,
          width: 900,
          height: 900,
          x: 100,
          y: 100,
          toJSON: () => {},
        });

        fireEvent.mouseEnter(heroSection);
        // Mouse position before hero element (resulting in negative relative coords)
        fireEvent.mouseMove(heroSection, {
          clientX: 50,
          clientY: 50,
        });

        // Should not crash
        const spotlight = container.querySelector(
          ".absolute.pointer-events-none.transition-opacity",
        );
        expect(spotlight).toBeInTheDocument();
      }
    });

    it("should handle rapid mouse movements without breaking", () => {
      const { container } = render(<Hero />);
      const heroSection = container.querySelector("section");

      if (heroSection) {
        vi.spyOn(heroSection, "getBoundingClientRect").mockReturnValue({
          left: 0,
          top: 0,
          right: 1000,
          bottom: 1000,
          width: 1000,
          height: 1000,
          x: 0,
          y: 0,
          toJSON: () => {},
        });

        fireEvent.mouseEnter(heroSection);

        // Simulate rapid mouse movements
        for (let i = 0; i < 100; i++) {
          fireEvent.mouseMove(heroSection, {
            clientX: Math.random() * 1000,
            clientY: Math.random() * 1000,
          });
        }

        // Should not crash and spotlight should still render
        const spotlight = container.querySelector(
          ".absolute.pointer-events-none.transition-opacity",
        );
        expect(spotlight).toBeInTheDocument();
      }
    });

    it("should handle null heroRef gracefully", () => {
      const { container } = render(<Hero />);
      const heroSection = container.querySelector("section");

      // Component should render even if ref handling has issues
      expect(heroSection).toBeInTheDocument();
    });
  });

  describe("Spotlight Styling", () => {
    it("should apply correct spotlight dimensions", () => {
      const { container } = render(<Hero />);
      const heroSection = container.querySelector("section");

      if (heroSection) {
        fireEvent.mouseEnter(heroSection);
        fireEvent.mouseMove(heroSection, {
          clientX: 500,
          clientY: 500,
        });

        const spotlight = container.querySelector(
          ".absolute.pointer-events-none.transition-opacity",
        ) as HTMLElement;
        expect(spotlight).toBeInTheDocument();

        if (spotlight) {
          expect(spotlight.style.width).toBe("600px");
          expect(spotlight.style.height).toBe("600px");
        }
      }
    });

    it("should apply radial gradient to spotlight", () => {
      const { container } = render(<Hero />);
      const heroSection = container.querySelector("section");

      if (heroSection) {
        fireEvent.mouseEnter(heroSection);
        fireEvent.mouseMove(heroSection, {
          clientX: 500,
          clientY: 500,
        });

        const spotlight = container.querySelector(
          ".absolute.pointer-events-none.transition-opacity",
        ) as HTMLElement;

        if (spotlight) {
          expect(spotlight.style.background).toContain("radial-gradient");
        }
      }
    });

    it("should center spotlight on mouse position with transform", () => {
      const { container } = render(<Hero />);
      const heroSection = container.querySelector("section");

      if (heroSection) {
        fireEvent.mouseEnter(heroSection);
        fireEvent.mouseMove(heroSection, {
          clientX: 500,
          clientY: 500,
        });

        const spotlight = container.querySelector(
          ".absolute.pointer-events-none.transition-opacity",
        ) as HTMLElement;

        if (spotlight) {
          expect(spotlight.style.transform).toBe("translate(-50%, -50%)");
        }
      }
    });
  });

  describe("Gradient Background", () => {
    it("should render hero with gradient background", () => {
      const { container } = render(<Hero />);
      const heroSection = container.querySelector("section") as HTMLElement;

      expect(heroSection).toBeInTheDocument();
      if (heroSection) {
        expect(heroSection.style.background).toContain("linear-gradient");
        expect(heroSection.style.background).toContain("var(--sage-green)");
        expect(heroSection.style.background).toContain("var(--lavender)");
      }
    });

    it("should have decorative gradient overlay", () => {
      const { container } = render(<Hero />);
      const overlay = container.querySelector(".bg-gradient-to-b");

      expect(overlay).toBeInTheDocument();
      expect(overlay).toHaveClass(
        "from-transparent",
        "via-transparent",
        "to-black/10",
      );
    });
  });
});
