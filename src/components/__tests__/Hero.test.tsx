import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { heroData } from "@/lib/portfolio-data";
import { suggestedQuestions } from "@/lib/suggested-questions";
import Hero from "../Hero";

vi.mock("../Navigation", () => ({
  default: () => <nav data-testid="navigation">Navigation</nav>,
}));

describe("Hero", () => {
  it("renders the navigation", () => {
    render(<Hero />);
    expect(screen.getByTestId("navigation")).toBeInTheDocument();
  });

  it("renders the headline as the only level-one heading", () => {
    render(<Hero />);
    const headings = screen.getAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent(heroData.headline);
  });

  it("renders the name and summary", () => {
    render(<Hero />);
    expect(screen.getByText(new RegExp(heroData.name))).toBeInTheDocument();
    expect(screen.getByText(heroData.summary)).toBeInTheDocument();
  });

  it("links to the work section, resume, and email", () => {
    render(<Hero />);
    expect(screen.getByRole("link", { name: /view work/i })).toHaveAttribute(
      "href",
      "#work",
    );
    expect(
      screen.getByRole("link", { name: /download resume/i }),
    ).toHaveAttribute("href", heroData.resumeUrl);
    expect(screen.getByRole("link", { name: heroData.email })).toHaveAttribute(
      "href",
      `mailto:${heroData.email}`,
    );
  });

  it("renders a decorative dot field hidden from assistive technology", () => {
    const { container } = render(<Hero />);
    expect(
      container.querySelector('[aria-hidden="true"] > canvas'),
    ).toBeInTheDocument();
  });

  it("renders the chat panel with an input and suggested questions", () => {
    render(<Hero />);
    const panel = screen.getByRole("region", { name: /interview me/i });
    const questionTexts = suggestedQuestions.map((q) => q.text);
    const chips = within(panel)
      .getAllByRole("button")
      .filter((button) => questionTexts.includes(button.textContent ?? ""));

    expect(
      within(panel).getByRole("textbox", { name: /chat message input/i }),
    ).toBeInTheDocument();
    expect(chips).toHaveLength(4);
  });
});
