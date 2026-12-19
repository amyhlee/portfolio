import { render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ThemeObserver } from "../ThemeObserver";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

type Callback = (entries: Partial<IntersectionObserverEntry>[]) => void;

let notify: Callback = () => {};
const observed: Element[] = [];
const disconnect = vi.fn();

const renderPage = () =>
  render(
    <>
      <main>
        <header data-theme="dark" />
        <div data-theme="light" />
      </main>
      <ThemeObserver />
    </>,
  );

describe("ThemeObserver", () => {
  beforeEach(() => {
    observed.length = 0;
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        constructor(callback: Callback) {
          notify = callback;
        }
        observe = (element: Element) => observed.push(element);
        disconnect = disconnect;
      },
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("observes every themed section on the page", () => {
    renderPage();
    expect(
      observed.map((element) => element.getAttribute("data-theme")),
    ).toEqual(["dark", "light"]);
  });

  it("applies the theme of the section crossing the middle of the viewport", () => {
    renderPage();
    notify([
      { isIntersecting: false, target: observed[0] },
      { isIntersecting: true, target: observed[1] },
    ]);
    expect(document.documentElement.dataset.theme).toBe("light");
    expect(document.documentElement).not.toHaveClass("dark");

    notify([{ isIntersecting: true, target: observed[0] }]);
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(document.documentElement).toHaveClass("dark");
  });

  it("keeps the current theme when no section crosses the middle", () => {
    renderPage();
    notify([{ isIntersecting: true, target: observed[1] }]);
    notify([{ isIntersecting: false, target: observed[0] }]);
    expect(document.documentElement.dataset.theme).toBe("light");
  });

  it("disconnects and restores the dark default on unmount", () => {
    const { unmount } = renderPage();
    notify([{ isIntersecting: true, target: observed[1] }]);
    unmount();
    expect(disconnect).toHaveBeenCalled();
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(document.documentElement).toHaveClass("dark");
  });
});
