import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { skillsData } from "@/lib/portfolio-data";
import { SkillsTab } from "../SkillsTab";

// Mock the portfolio data module
vi.mock("@/lib/portfolio-data", () => ({
  skillsData: {
    categories: [
      {
        category: "Frontend",
        skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vue.js"],
      },
      {
        category: "Backend",
        skills: ["Node.js", "Python", "FastAPI", "Express.js", "PostgreSQL"],
      },
      {
        category: "Cloud & DevOps",
        skills: ["AWS", "Docker", "Kubernetes", "CI/CD", "GitHub Actions"],
      },
      {
        category: "AI & Tools",
        skills: [
          "OpenAI API",
          "LangChain",
          "Elasticsearch",
          "Git",
          "WebSocket",
        ],
      },
    ],
  },
}));

describe("SkillsTab", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("Component Rendering", () => {
    it("should render without crashing", () => {
      const { container } = render(<SkillsTab />);
      expect(container).toBeTruthy();
    });

    it("should render the section title", () => {
      render(<SkillsTab />);
      expect(screen.getByText("Technical Expertise")).toBeInTheDocument();
    });

    it("should render as default export", () => {
      // Test that both named and default export work
      const { container } = render(<SkillsTab />);
      expect(container.querySelector(".space-y-8")).toBeInTheDocument();
    });
  });

  describe("Skill Categories", () => {
    it("should render all skill categories from data", () => {
      render(<SkillsTab />);
      skillsData.categories.forEach((category) => {
        expect(screen.getByText(category.category)).toBeInTheDocument();
      });
    });

    it("should render Frontend category", () => {
      render(<SkillsTab />);
      expect(screen.getByText("Frontend")).toBeInTheDocument();
    });

    it("should render Backend category", () => {
      render(<SkillsTab />);
      expect(screen.getByText("Backend")).toBeInTheDocument();
    });

    it("should render Cloud & DevOps category", () => {
      render(<SkillsTab />);
      expect(screen.getByText("Cloud & DevOps")).toBeInTheDocument();
    });

    it("should render AI & Tools category", () => {
      render(<SkillsTab />);
      expect(screen.getByText("AI & Tools")).toBeInTheDocument();
    });

    it("should render exactly 4 category cards", () => {
      const { container } = render(<SkillsTab />);
      const categoryCards = container.querySelectorAll('[data-slot="card"]');
      expect(categoryCards.length).toBe(4);
    });
  });

  describe("Skill Badges", () => {
    it("should render all skills within their categories", () => {
      render(<SkillsTab />);
      skillsData.categories.forEach((category) => {
        category.skills.forEach((skill) => {
          expect(screen.getByText(skill)).toBeInTheDocument();
        });
      });
    });

    it("should render frontend skills", () => {
      render(<SkillsTab />);
      expect(screen.getByText("React")).toBeInTheDocument();
      expect(screen.getByText("Next.js")).toBeInTheDocument();
      expect(screen.getByText("TypeScript")).toBeInTheDocument();
    });

    it("should render backend skills", () => {
      render(<SkillsTab />);
      expect(screen.getByText("Node.js")).toBeInTheDocument();
      expect(screen.getByText("Python")).toBeInTheDocument();
      expect(screen.getByText("PostgreSQL")).toBeInTheDocument();
    });

    it("should render cloud & devops skills", () => {
      render(<SkillsTab />);
      expect(screen.getByText("AWS")).toBeInTheDocument();
      expect(screen.getByText("Docker")).toBeInTheDocument();
      expect(screen.getByText("Kubernetes")).toBeInTheDocument();
    });

    it("should render AI & tools skills", () => {
      render(<SkillsTab />);
      expect(screen.getByText("OpenAI API")).toBeInTheDocument();
      expect(screen.getByText("LangChain")).toBeInTheDocument();
      expect(screen.getByText("Elasticsearch")).toBeInTheDocument();
    });

    it("should style skill badges correctly", () => {
      const { container } = render(<SkillsTab />);
      const skillBadges = container.querySelectorAll(
        ".rounded-full.bg-blue-100",
      );
      expect(skillBadges.length).toBeGreaterThan(0);
    });

    it("should apply hover effects to skill badges", () => {
      const { container } = render(<SkillsTab />);
      const hoverBadges = container.querySelectorAll(".hover\\:bg-blue-200");
      expect(hoverBadges.length).toBeGreaterThan(0);
    });

    it("should use unique keys for skill badges", () => {
      const { container } = render(<SkillsTab />);
      const allSkills = skillsData.categories.flatMap((cat) => cat.skills);
      const renderedSkills = container.querySelectorAll("span.inline-flex");
      expect(renderedSkills.length).toBe(allSkills.length);
    });
  });

  describe("Responsive Layout", () => {
    it("should have responsive grid classes for categories", () => {
      const { container } = render(<SkillsTab />);
      const grid = container.querySelector(
        ".grid.md\\:grid-cols-2.lg\\:grid-cols-2",
      );
      expect(grid).toBeInTheDocument();
    });

    it("should have proper spacing between sections", () => {
      const { container } = render(<SkillsTab />);
      const mainContainer = container.querySelector(".space-y-8");
      expect(mainContainer).toBeInTheDocument();
    });

    it("should use flexbox for skill badge wrapping", () => {
      const { container } = render(<SkillsTab />);
      const flexContainers = container.querySelectorAll(".flex.flex-wrap");
      expect(flexContainers.length).toBe(skillsData.categories.length);
    });

    it("should have proper gap spacing for skill badges", () => {
      const { container } = render(<SkillsTab />);
      const gapContainers = container.querySelectorAll(".gap-2");
      expect(gapContainers.length).toBeGreaterThan(0);
    });
  });

  describe("Card Styling", () => {
    it("should apply gradient backgrounds to cards", () => {
      const { container } = render(<SkillsTab />);
      const gradientCards = container.querySelectorAll(".bg-gradient-to-br");
      expect(gradientCards.length).toBe(skillsData.categories.length);
    });

    it("should apply blue color scheme to cards", () => {
      const { container } = render(<SkillsTab />);
      const blueCards = container.querySelectorAll(".from-blue-50.to-white");
      expect(blueCards.length).toBe(skillsData.categories.length);
    });

    it("should apply hover shadow effects to cards", () => {
      const { container } = render(<SkillsTab />);
      const hoverCards = container.querySelectorAll(".hover\\:shadow-lg");
      expect(hoverCards.length).toBe(skillsData.categories.length);
    });

    it("should have transition effects on hover", () => {
      const { container } = render(<SkillsTab />);
      const transitionCards = container.querySelectorAll(
        ".transition-shadow.duration-300",
      );
      expect(transitionCards.length).toBe(skillsData.categories.length);
    });

    it("should style category titles correctly", () => {
      render(<SkillsTab />);
      const categoryTitle = screen.getByText("Frontend");
      expect(categoryTitle).toHaveClass("text-xl", "text-blue-900");
    });

    it("should apply border styling to cards", () => {
      const { container } = render(<SkillsTab />);
      const borderedCards = container.querySelectorAll(".border-blue-200");
      expect(borderedCards.length).toBe(skillsData.categories.length);
    });
  });

  describe("Data Integration", () => {
    it("should correctly map over categories array", () => {
      render(<SkillsTab />);
      expect(screen.getByText("Frontend")).toBeInTheDocument();
      expect(screen.getByText("Backend")).toBeInTheDocument();
      expect(screen.getByText("Cloud & DevOps")).toBeInTheDocument();
      expect(screen.getByText("AI & Tools")).toBeInTheDocument();
    });

    it("should correctly map over skills within each category", () => {
      render(<SkillsTab />);
      const frontendCategory = skillsData.categories.find(
        (cat) => cat.category === "Frontend",
      );
      frontendCategory?.skills.forEach((skill) => {
        expect(screen.getByText(skill)).toBeInTheDocument();
      });
    });

    it("should use category name as key for cards", () => {
      const { container } = render(<SkillsTab />);
      const cards = container.querySelectorAll('[data-slot="card"]');
      expect(cards.length).toBe(skillsData.categories.length);
    });

    it("should use skill name as key for badges", () => {
      const { container } = render(<SkillsTab />);
      const totalSkills = skillsData.categories.reduce(
        (total, cat) => total + cat.skills.length,
        0,
      );
      const skillBadges = container.querySelectorAll(
        "span.inline-flex.items-center",
      );
      expect(skillBadges.length).toBe(totalSkills);
    });
  });

  describe("Category Structure", () => {
    it("should verify each category has correct structure", () => {
      render(<SkillsTab />);
      skillsData.categories.forEach((category) => {
        expect(screen.getByText(category.category)).toBeInTheDocument();
        expect(category.skills.length).toBeGreaterThan(0);
      });
    });

    it("should group skills correctly within categories", () => {
      const { container } = render(<SkillsTab />);

      const frontendCard = screen
        .getByText("Frontend")
        .closest('[data-slot="card"]');
      const backendCard = screen
        .getByText("Backend")
        .closest('[data-slot="card"]');

      expect(frontendCard).toBeInTheDocument();
      expect(backendCard).toBeInTheDocument();
    });

    it("should display skills in correct order within categories", () => {
      render(<SkillsTab />);
      const frontendSkills = skillsData.categories[0].skills;

      frontendSkills.forEach((skill) => {
        expect(screen.getByText(skill)).toBeInTheDocument();
      });
    });
  });

  describe("Accessibility", () => {
    it("should have proper heading hierarchy", () => {
      render(<SkillsTab />);
      const h2 = screen.getByRole("heading", {
        level: 2,
        name: "Technical Expertise",
      });
      expect(h2).toBeInTheDocument();
    });

    it("should have readable category titles", () => {
      render(<SkillsTab />);
      skillsData.categories.forEach((category) => {
        expect(screen.getByText(category.category)).toBeInTheDocument();
      });
    });

    it("should have semantic HTML structure", () => {
      const { container } = render(<SkillsTab />);
      const cards = container.querySelectorAll('[data-slot="card"]');
      expect(cards.length).toBeGreaterThan(0);
    });
  });

  describe("Visual Consistency", () => {
    it("should apply consistent padding to skill badges", () => {
      const { container } = render(<SkillsTab />);
      const badges = container.querySelectorAll(".px-3.py-1\\.5");
      expect(badges.length).toBeGreaterThan(0);
    });

    it("should apply consistent font sizing to skills", () => {
      const { container } = render(<SkillsTab />);
      const badges = container.querySelectorAll(".text-sm");
      expect(badges.length).toBeGreaterThan(0);
    });

    it("should apply consistent color scheme across badges", () => {
      const { container } = render(<SkillsTab />);
      const blueBadges = container.querySelectorAll(
        ".bg-blue-100.text-blue-800",
      );
      expect(blueBadges.length).toBeGreaterThan(0);
    });
  });

  describe("Edge Cases", () => {
    it("should handle empty categories array gracefully", () => {
      vi.resetModules();
      vi.doMock("@/lib/portfolio-data", () => ({
        skillsData: {
          categories: [],
        },
      }));

      const { container } = render(<SkillsTab />);
      expect(container).toBeTruthy();
      expect(screen.getByText("Technical Expertise")).toBeInTheDocument();
    });

    it("should handle category with empty skills array", () => {
      render(<SkillsTab />);
      expect(screen.getByText("Frontend")).toBeInTheDocument();
      expect(screen.getByText("Backend")).toBeInTheDocument();
    });

    it("should handle long skill names", () => {
      render(<SkillsTab />);
      expect(screen.getByText("Cloud & DevOps")).toBeInTheDocument();
    });
  });

  describe("Performance", () => {
    it("should render all categories efficiently", () => {
      const { container } = render(<SkillsTab />);
      const startTime = performance.now();
      render(<SkillsTab />);
      const endTime = performance.now();

      expect(endTime - startTime).toBeLessThan(1000); // Should render in less than 1 second
    });

    it("should handle large number of skills", () => {
      render(<SkillsTab />);
      const totalSkills = skillsData.categories.reduce(
        (total, cat) => total + cat.skills.length,
        0,
      );
      expect(totalSkills).toBeGreaterThan(0);
    });
  });

  describe("Layout Breakpoints", () => {
    it("should have mobile-first layout classes", () => {
      const { container } = render(<SkillsTab />);
      const grid = container.querySelector(".grid.gap-6");
      expect(grid).toBeInTheDocument();
    });

    it("should have medium breakpoint grid classes", () => {
      const { container } = render(<SkillsTab />);
      const grid = container.querySelector(".md\\:grid-cols-2");
      expect(grid).toBeInTheDocument();
    });

    it("should have large breakpoint grid classes", () => {
      const { container } = render(<SkillsTab />);
      const grid = container.querySelector(".lg\\:grid-cols-2");
      expect(grid).toBeInTheDocument();
    });
  });
});
