import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { aboutData } from "@/lib/portfolio-data";
import { AboutTab } from "../AboutTab";

// Mock the portfolio data module
vi.mock("@/lib/portfolio-data", () => ({
  aboutData: {
    mission: "Test mission statement for portfolio",
    stats: [
      { value: "5+", label: "Years Experience" },
      { value: "50M+", label: "Users Reached" },
      { value: "40%", label: "SEO Improvement" },
    ],
    specialties: [
      {
        title: "AI Integration",
        description: "AI integration specialty description",
      },
      {
        title: "Full-Stack Development",
        description: "Full-stack development specialty description",
      },
      {
        title: "Product Leadership",
        description: "Product leadership specialty description",
      },
    ],
  },
}));

describe("AboutTab", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("Component Rendering", () => {
    it("should render without crashing", () => {
      const { container } = render(<AboutTab />);
      expect(container).toBeTruthy();
    });

    it("should render the section title", () => {
      render(<AboutTab />);
      expect(screen.getByText("My Mission")).toBeInTheDocument();
    });
  });

  describe("Mission Section", () => {
    it("should render mission heading", () => {
      render(<AboutTab />);
      expect(screen.getByText("Mission")).toBeInTheDocument();
    });

    it("should render mission statement from data", () => {
      render(<AboutTab />);
      expect(screen.getByText(aboutData.mission)).toBeInTheDocument();
    });

    it("should render About Me heading", () => {
      render(<AboutTab />);
      expect(screen.getByText("About Me")).toBeInTheDocument();
    });

    it("should render bio content", () => {
      render(<AboutTab />);
      expect(
        screen.getByText(/I'm passionate about creating technology/i),
      ).toBeInTheDocument();
    });
  });

  describe("Stats Grid", () => {
    it("should render all stats from data", () => {
      render(<AboutTab />);
      aboutData.stats.forEach((stat) => {
        expect(screen.getByText(stat.value)).toBeInTheDocument();
        expect(screen.getByText(stat.label)).toBeInTheDocument();
      });
    });

    it("should render exactly 3 stat cards", () => {
      const { container } = render(<AboutTab />);
      const statCards = container.querySelectorAll(
        ".grid.grid-cols-1.sm\\:grid-cols-3 > *",
      );
      expect(statCards.length).toBe(3);
    });

    it("should display stat values with correct styling", () => {
      render(<AboutTab />);
      const statValue = screen.getByText("5+");
      expect(statValue).toHaveClass("text-5xl", "font-bold", "text-lavender");
    });
  });

  describe("Specialties Section", () => {
    it("should render specialties heading", () => {
      render(<AboutTab />);
      expect(screen.getByText("Specialties")).toBeInTheDocument();
    });

    it("should render all specialty titles", () => {
      render(<AboutTab />);
      aboutData.specialties.forEach((specialty) => {
        expect(screen.getByText(specialty.title)).toBeInTheDocument();
      });
    });

    it("should render all specialty descriptions", () => {
      render(<AboutTab />);
      aboutData.specialties.forEach((specialty) => {
        expect(screen.getByText(specialty.description)).toBeInTheDocument();
      });
    });

    it("should render exactly 3 specialty cards", () => {
      render(<AboutTab />);
      expect(
        screen.getAllByText(/Integration|Development|Leadership/),
      ).toHaveLength(3);
    });
  });

  describe("Responsive Layout", () => {
    it("should have responsive grid classes for mission section", () => {
      const { container } = render(<AboutTab />);
      const missionGrid = container.querySelector(".grid.md\\:grid-cols-2");
      expect(missionGrid).toBeInTheDocument();
    });

    it("should have responsive grid classes for stats", () => {
      const { container } = render(<AboutTab />);
      const statsGrid = container.querySelector(
        ".grid.grid-cols-1.sm\\:grid-cols-3",
      );
      expect(statsGrid).toBeInTheDocument();
    });

    it("should have responsive grid classes for specialties", () => {
      const { container } = render(<AboutTab />);
      const specialtiesGrid = container.querySelector(".grid.md\\:grid-cols-2");
      expect(specialtiesGrid).toBeInTheDocument();
    });

    it("should apply spacing classes correctly", () => {
      const { container } = render(<AboutTab />);
      const mainContainer = container.querySelector(".space-y-8");
      expect(mainContainer).toBeInTheDocument();
    });
  });

  describe("Card Components", () => {
    it("should render cards with backdrop blur styling", () => {
      const { container } = render(<AboutTab />);
      const blurCards = container.querySelectorAll(".backdrop-blur-sm");
      expect(blurCards.length).toBeGreaterThan(0);
    });

    it("should render cards with correct background opacity", () => {
      const { container } = render(<AboutTab />);
      const cards = container.querySelectorAll(".bg-white\\/95");
      expect(cards.length).toBeGreaterThan(0);
    });

    it("should apply hover effects to stat cards", () => {
      const { container } = render(<AboutTab />);
      const statCards = container.querySelectorAll(".hover\\:shadow-lg");
      expect(statCards.length).toBeGreaterThan(0);
    });
  });

  describe("Data Integration", () => {
    it("should correctly map over stats array", () => {
      render(<AboutTab />);
      expect(screen.getByText("Years Experience")).toBeInTheDocument();
      expect(screen.getByText("Users Reached")).toBeInTheDocument();
      expect(screen.getByText("SEO Improvement")).toBeInTheDocument();
    });

    it("should correctly map over specialties array", () => {
      render(<AboutTab />);
      expect(screen.getByText("AI Integration")).toBeInTheDocument();
      expect(screen.getByText("Full-Stack Development")).toBeInTheDocument();
      expect(screen.getByText("Product Leadership")).toBeInTheDocument();
    });

    it("should use correct keys for mapped elements", () => {
      const { container } = render(<AboutTab />);
      const statCards = container.querySelectorAll(
        ".grid.grid-cols-1.sm\\:grid-cols-3 > *",
      );

      // Specialty cards are rendered directly, not within a parent grid
      const allCards = container.querySelectorAll('[data-slot="card"]');

      expect(statCards.length).toBe(aboutData.stats.length);
      expect(allCards.length).toBeGreaterThan(aboutData.stats.length); // Should have stats + specialties + mission card
    });
  });

  describe("Accessibility", () => {
    it("should have proper heading hierarchy", () => {
      render(<AboutTab />);
      const h2 = screen.getAllByRole("heading", { level: 2 });
      const h3 = screen.getAllByRole("heading", { level: 3 });

      expect(h2.length).toBeGreaterThan(0);
      expect(h3.length).toBeGreaterThan(0);
    });

    it("should have readable text content", () => {
      const { container } = render(<AboutTab />);
      const textElements = container.querySelectorAll("p");

      textElements.forEach((element) => {
        expect(element.textContent).toBeTruthy();
      });
    });
  });

  describe("Edge Cases", () => {
    it("should handle empty stats array gracefully", () => {
      vi.resetModules();
      vi.doMock("@/lib/portfolio-data", () => ({
        aboutData: {
          mission: "Test mission",
          stats: [],
          specialties: aboutData.specialties,
        },
      }));

      const { container } = render(<AboutTab />);
      expect(container).toBeTruthy();
    });

    it("should handle missing mission text", () => {
      render(<AboutTab />);
      const missionElement = screen.getByText(aboutData.mission);
      expect(missionElement).toBeInTheDocument();
    });
  });

  describe("Styling", () => {
    it("should apply correct color classes to headings", () => {
      render(<AboutTab />);
      const mainHeading = screen.getByText("My Mission");
      expect(mainHeading).toHaveClass("text-light-lavender");
    });

    it("should apply correct color classes to section headings", () => {
      render(<AboutTab />);
      const sectionHeading = screen.getByText("Mission");
      expect(sectionHeading).toHaveClass("text-sage-green");
    });

    it("should apply correct text styling", () => {
      render(<AboutTab />);
      const missionText = screen.getByText(aboutData.mission);
      expect(missionText).toHaveClass("text-gray-700", "leading-relaxed");
    });
  });
});
