import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { FloatingChatWidget } from "../FloatingChatWidget";

const usePathname = vi.hoisted(() => vi.fn());

vi.mock("next/navigation", () => ({ usePathname }));

describe("FloatingChatWidget", () => {
  afterEach(() => {
    usePathname.mockReset();
  });

  it("is hidden on the home page, where the chat panel is in the hero", () => {
    usePathname.mockReturnValue("/");
    render(<FloatingChatWidget />);
    expect(
      screen.queryByRole("button", {
        name: /interview me! open ai chat assistant/i,
      }),
    ).not.toBeInTheDocument();
  });

  it("is shown on other pages", () => {
    usePathname.mockReturnValue("/work/payload-migration");
    render(<FloatingChatWidget />);
    expect(
      screen.getByRole("button", {
        name: /interview me! open ai chat assistant/i,
      }),
    ).toBeInTheDocument();
  });
});
