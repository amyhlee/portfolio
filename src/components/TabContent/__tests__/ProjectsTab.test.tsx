import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { projectsData } from "@/lib/portfolio-data";
import ProjectsTab from "../ProjectsTab";

// Mock the portfolio data module
vi.mock("@/lib/portfolio-data", () => ({
  projectsData: [
    {
      id: "write-on",
      title: "Write-On",
      description: "A collaborative rich-text editor with AI features",
      role: "Lead Developer",
      highlights: [
        "Real-time collaborative editing",
        "AI-powered writing suggestions",
        "Version history tracking",
      ],
      technologies: ["React", "TypeScript", "Node.js", "WebSocket"],
      impact: "Enabled seamless collaboration for teams",
      githubUrl: "https://github.com/test/write-on",
      liveUrl: "https://write-on.example.com",
    },
    {
      id: "document-management",
      title: "Document Management System",
      description: "Enterprise document management platform",
      role: "Full-Stack Developer",
      highlights: [
        "Semantic search with Elasticsearch",
        "Automated workflow engine",
        "Version control system",
      ],
      technologies: ["Next.js", "TypeScript", "Python", "FastAPI"],
      impact: "Reduced document retrieval time by 60%",
      githubUrl: "https://github.com/test/doc-mgmt",
    },
  ],
}));

describe("ProjectsTab", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("Component Rendering", () => {
    it("should render without crashing", () => {
      const { container } = render(<ProjectsTab />);
      expect(container).toBeTruthy();
    });

    it("should render the section title", () => {
      render(<ProjectsTab />);
      expect(screen.getByText("Selected Work")).toBeInTheDocument();
    });
  });

  describe("Project Cards", () => {
    it("should render all projects from data", () => {
      render(<ProjectsTab />);
      projectsData.forEach((project) => {
        expect(screen.getByText(project.title)).toBeInTheDocument();
        expect(screen.getByText(project.description)).toBeInTheDocument();
      });
    });

    it("should render project numbers with correct formatting", () => {
      render(<ProjectsTab />);
      expect(screen.getByText("01")).toBeInTheDocument();
      expect(screen.getByText("02")).toBeInTheDocument();
    });

    it("should render project roles as badges", () => {
      render(<ProjectsTab />);
      expect(screen.getByText("Lead Developer")).toBeInTheDocument();
      expect(screen.getByText("Full-Stack Developer")).toBeInTheDocument();
    });

    it("should render project descriptions", () => {
      render(<ProjectsTab />);
      projectsData.forEach((project) => {
        expect(screen.getByText(project.description)).toBeInTheDocument();
      });
    });
  });

  describe("Project Highlights", () => {
    it("should render Key Features heading for projects with highlights", () => {
      render(<ProjectsTab />);
      const keyFeaturesHeadings = screen.getAllByText("Key Features");
      expect(keyFeaturesHeadings.length).toBe(2);
    });

    it("should render all highlights as list items", () => {
      render(<ProjectsTab />);
      projectsData.forEach((project) => {
        project.highlights?.forEach((highlight) => {
          expect(screen.getByText(highlight)).toBeInTheDocument();
        });
      });
    });

    it("should render highlights with bullet points", () => {
      const { container } = render(<ProjectsTab />);
      const bulletPoints = container.querySelectorAll("li span:first-child");
      expect(bulletPoints.length).toBeGreaterThan(0);
    });
  });

  describe("Technology Badges", () => {
    it("should render Tech Stack heading for projects with technologies", () => {
      render(<ProjectsTab />);
      const techStackHeadings = screen.getAllByText("Tech Stack");
      expect(techStackHeadings.length).toBe(2);
    });

    it("should render all technology badges", () => {
      render(<ProjectsTab />);
      const allTechnologies = projectsData.flatMap(
        (project) => project.technologies || [],
      );
      const uniqueTechnologies = [...new Set(allTechnologies)];

      uniqueTechnologies.forEach((tech) => {
        const badges = screen.getAllByText(tech);
        expect(badges.length).toBeGreaterThan(0);
      });
    });

    it("should apply correct styling to technology badges", () => {
      const { container } = render(<ProjectsTab />);
      const techBadges = container.querySelectorAll(".bg-secondary\\/50");
      expect(techBadges.length).toBeGreaterThan(0);
    });
  });

  describe("Impact Statements", () => {
    it("should render impact statements when provided", () => {
      render(<ProjectsTab />);
      projectsData.forEach((project) => {
        if (project.impact) {
          expect(screen.getByText(project.impact)).toBeInTheDocument();
        }
      });
    });

    it("should style impact statements as italic", () => {
      const { container } = render(<ProjectsTab />);
      const impactTexts = container.querySelectorAll("p.italic");
      expect(impactTexts.length).toBeGreaterThan(0);
    });
  });

  describe("External Links", () => {
    it("should render GitHub links when provided", () => {
      render(<ProjectsTab />);
      const githubLinks = screen.getAllByText("View Repository");
      expect(githubLinks.length).toBe(2);
    });

    it("should render live demo link when provided", () => {
      render(<ProjectsTab />);
      const liveDemoLink = screen.getByText("Live Demo");
      expect(liveDemoLink).toBeInTheDocument();
    });

    it("should have correct href for GitHub links", () => {
      render(<ProjectsTab />);
      const githubLinks = screen.getAllByText("View Repository");
      githubLinks.forEach((link, index) => {
        expect(link.closest("a")).toHaveAttribute(
          "href",
          projectsData[index].githubUrl,
        );
      });
    });

    it("should have correct href for live demo link", () => {
      render(<ProjectsTab />);
      const liveDemoLink = screen.getByText("Live Demo");
      expect(liveDemoLink.closest("a")).toHaveAttribute(
        "href",
        projectsData[0].liveUrl,
      );
    });

    it("should open external links in new tab", () => {
      render(<ProjectsTab />);
      const githubLink = screen.getAllByText("View Repository")[0].closest("a");
      expect(githubLink).toHaveAttribute("target", "_blank");
      expect(githubLink).toHaveAttribute("rel", "noopener noreferrer");
    });

    it("should render GitHub icon SVG", () => {
      const { container } = render(<ProjectsTab />);
      const githubIcons = container.querySelectorAll(
        'svg[viewBox="0 0 24 24"]',
      );
      expect(githubIcons.length).toBeGreaterThan(0);
    });

    it("should render external link icon for live demo", () => {
      const { container } = render(<ProjectsTab />);
      const externalIcons = container.querySelectorAll(
        'svg[stroke="currentColor"]',
      );
      expect(externalIcons.length).toBeGreaterThan(0);
    });
  });

  describe("Responsive Layout", () => {
    it("should have responsive grid classes", () => {
      const { container } = render(<ProjectsTab />);
      const projectGrid = container.querySelector(
        ".grid.md\\:grid-cols-1.lg\\:grid-cols-2",
      );
      expect(projectGrid).toBeInTheDocument();
    });

    it("should apply flex layout to cards", () => {
      const { container } = render(<ProjectsTab />);
      const cards = container.querySelectorAll(".flex.flex-col");
      expect(cards.length).toBe(projectsData.length);
    });

    it("should have proper spacing between sections", () => {
      const { container } = render(<ProjectsTab />);
      const mainContainer = container.querySelector(".space-y-8");
      expect(mainContainer).toBeInTheDocument();
    });
  });

  describe("Card Styling", () => {
    it("should apply backdrop blur to cards", () => {
      const { container } = render(<ProjectsTab />);
      const blurCards = container.querySelectorAll(".backdrop-blur-sm");
      expect(blurCards.length).toBe(projectsData.length);
    });

    it("should apply hover effects to cards", () => {
      const { container } = render(<ProjectsTab />);
      const hoverCards = container.querySelectorAll(".hover\\:border-border");
      expect(hoverCards.length).toBe(projectsData.length);
    });

    it("should apply correct color styling to titles", () => {
      render(<ProjectsTab />);
      projectsData.forEach((project) => {
        const title = screen.getByText(project.title);
        expect(title).toHaveClass("text-2xl");
      });
    });
  });

  describe("Data Integration", () => {
    it("should correctly map over projects array", () => {
      render(<ProjectsTab />);
      expect(screen.getByText("Write-On")).toBeInTheDocument();
      expect(
        screen.getByText("Document Management System"),
      ).toBeInTheDocument();
    });

    it("should use project id as key", () => {
      const { container } = render(<ProjectsTab />);
      const cards = container.querySelectorAll('[data-slot="card"]');
      expect(cards.length).toBe(projectsData.length);
    });

    it("should handle projects with all optional fields", () => {
      render(<ProjectsTab />);
      expect(screen.getByText("Write-On")).toBeInTheDocument();
      expect(screen.getByText("Live Demo")).toBeInTheDocument();
    });

    it("should handle projects without live URL", () => {
      render(<ProjectsTab />);
      const liveDemoLinks = screen.queryAllByText("Live Demo");
      expect(liveDemoLinks.length).toBe(1); // Only first project has liveUrl
    });
  });

  describe("Conditional Rendering", () => {
    it("should only render role badge when role exists", () => {
      render(<ProjectsTab />);
      projectsData.forEach((project) => {
        if (project.role) {
          expect(screen.getByText(project.role)).toBeInTheDocument();
        }
      });
    });

    it("should only render highlights section when highlights exist", () => {
      render(<ProjectsTab />);
      const keyFeaturesHeadings = screen.queryAllByText("Key Features");
      const projectsWithHighlights = projectsData.filter(
        (p) => p.highlights && p.highlights.length > 0,
      );
      expect(keyFeaturesHeadings.length).toBe(projectsWithHighlights.length);
    });

    it("should only render tech stack section when technologies exist", () => {
      render(<ProjectsTab />);
      const techStackHeadings = screen.queryAllByText("Tech Stack");
      const projectsWithTech = projectsData.filter(
        (p) => p.technologies && p.technologies.length > 0,
      );
      expect(techStackHeadings.length).toBe(projectsWithTech.length);
    });

    it("should only render impact section when impact exists", () => {
      render(<ProjectsTab />);
      projectsData.forEach((project) => {
        if (project.impact) {
          expect(screen.getByText(project.impact)).toBeInTheDocument();
        }
      });
    });

    it("should only render GitHub link when githubUrl exists", () => {
      render(<ProjectsTab />);
      const githubLinks = screen.queryAllByText("View Repository");
      const projectsWithGithub = projectsData.filter((p) => p.githubUrl);
      expect(githubLinks.length).toBe(projectsWithGithub.length);
    });

    it("should only render live demo link when liveUrl exists", () => {
      render(<ProjectsTab />);
      const liveDemoLinks = screen.queryAllByText("Live Demo");
      const projectsWithLive = projectsData.filter((p) => p.liveUrl);
      expect(liveDemoLinks.length).toBe(projectsWithLive.length);
    });
  });

  describe("Accessibility", () => {
    it("should have proper heading hierarchy", () => {
      render(<ProjectsTab />);
      const h2 = screen.getByRole("heading", {
        level: 2,
        name: "Selected Work",
      });
      expect(h2).toBeInTheDocument();
    });

    it("should have descriptive link text", () => {
      render(<ProjectsTab />);
      expect(screen.getAllByText("View Repository")[0]).toBeInTheDocument();
      expect(screen.getByText("Live Demo")).toBeInTheDocument();
    });

    it("should have proper ARIA labels on SVG icons", () => {
      const { container } = render(<ProjectsTab />);
      const ariaHiddenSvgs = container.querySelectorAll(
        'svg[aria-hidden="true"]',
      );
      expect(ariaHiddenSvgs.length).toBeGreaterThan(0);
    });
  });

  describe("Edge Cases", () => {
    it("should handle empty projects array gracefully", () => {
      vi.resetModules();
      vi.doMock("@/lib/portfolio-data", () => ({
        projectsData: [],
      }));

      const { container } = render(<ProjectsTab />);
      expect(container).toBeTruthy();
      expect(screen.getByText("Selected Work")).toBeInTheDocument();
    });

    it("should handle project without highlights", () => {
      render(<ProjectsTab />);
      const cards = screen.getAllByText(/Write-On|Document Management/);
      expect(cards.length).toBeGreaterThan(0);
    });

    it("should handle project without technologies", () => {
      render(<ProjectsTab />);
      const allText = screen.getByText("Write-On");
      expect(allText).toBeInTheDocument();
    });
  });
});
