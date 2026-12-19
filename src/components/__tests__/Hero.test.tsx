import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import Hero from "../Hero";

vi.mock("../Navigation", () => ({
  default: () => <nav data-testid="navigation">Navigation</nav>,
}));

const getSpotlight = (container: HTMLElement) =>
  container.querySelector<HTMLElement>(".spotlight");

describe("Hero", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders the navigation", () => {
    render(<Hero />);
    expect(screen.getByTestId("navigation")).toBeInTheDocument();
  });

  it("renders a single level-one heading", () => {
    render(<Hero />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /Engineer/,
    );
  });

  it("renders the subtitle", () => {
    render(<Hero />);
    expect(screen.getByText(/intuitive user experiences/i)).toBeInTheDocument();
  });

  it("keeps the spotlight out of pointer interactions", () => {
    const { container } = render(<Hero />);
    expect(getSpotlight(container)).toHaveClass("pointer-events-none");
  });

  it("moves the spotlight with the pointer", () => {
    const { container } = render(<Hero />);
    vi.spyOn(window, "innerWidth", "get").mockReturnValue(1000);
    vi.spyOn(window, "innerHeight", "get").mockReturnValue(500);

    fireEvent.mouseMove(document, { clientX: 250, clientY: 100 });

    const spotlight = getSpotlight(container);
    expect(spotlight?.style.getPropertyValue("--x")).toBe("25%");
    expect(spotlight?.style.getPropertyValue("--y")).toBe("20%");
  });

  it("removes the pointer listener on unmount", () => {
    const removeSpy = vi.spyOn(document, "removeEventListener");
    const { unmount } = render(<Hero />);

    unmount();

    expect(removeSpy).toHaveBeenCalledWith("mousemove", expect.any(Function));
  });
});
