import { render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  createField,
  DotField,
  expansionFor,
  type Frame,
  stepField,
} from "../DotField";

const offscreen = { x: -10_000, y: -10_000 };

const stubBrowser = (reducedMotion: boolean) => {
  const context = {
    clearRect: vi.fn(),
    fillRect: vi.fn(),
    setTransform: vi.fn(),
  };
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
    context as unknown as CanvasRenderingContext2D,
  );
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({ matches: reducedMotion })),
  );
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe = vi.fn();
      disconnect = vi.fn();
    },
  );
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe = vi.fn();
      disconnect = vi.fn();
    },
  );
  vi.stubGlobal(
    "requestAnimationFrame",
    vi.fn(() => 1),
  );
  vi.stubGlobal("cancelAnimationFrame", vi.fn());
};

describe("createField", () => {
  it("places every dot inside the area", () => {
    const field = createField(800, 600);
    for (let i = 0; i < field.count; i++) {
      expect(field.anchor[i * 2]).toBeLessThanOrEqual(800);
      expect(field.anchor[i * 2 + 1]).toBeLessThanOrEqual(600);
    }
  });

  it("caps the number of dots on large areas", () => {
    expect(createField(4000, 4000).count).toBe(6000);
  });

  it("uses a lower density on mobile widths", () => {
    const mobile = createField(390, 1000).count / (390 * 1000);
    const desktop = createField(1000, 1000).count / (1000 * 1000);
    expect(mobile).toBeLessThan(desktop);
  });
});

describe("stepField", () => {
  const singleDot = (x: number, y: number, nx = 0, ny = 0) => ({
    anchor: new Float32Array([x, y]),
    normal: new Float32Array([nx, ny]),
    reach: new Float32Array([200]),
    position: new Float32Array([x, y]),
    velocity: new Float32Array(2),
    count: 1,
  });

  it("pushes a dot away from a nearby pointer", () => {
    const field = singleDot(100, 100);
    stepField(field, { x: 90, y: 100 });
    expect(field.position[0]).toBeGreaterThan(100);
  });

  it("springs a displaced dot back to its home", () => {
    const field = singleDot(100, 100);
    stepField(field, { x: 90, y: 100 });
    for (let i = 0; i < 300; i++) stepField(field, offscreen);
    expect(field.position[0]).toBeCloseTo(100, 1);
    expect(field.position[1]).toBeCloseTo(100, 1);
  });

  it("ignores a pointer outside the influence radius", () => {
    const field = singleDot(100, 100);
    stepField(field, { x: 500, y: 500 });
    expect(field.position[0]).toBe(100);
  });
});

describe("frame clustering", () => {
  const frame: Frame = { x: 200, y: 400, width: 600, height: 400 };
  const band = 48;

  const nearEdge = (x: number, y: number) => {
    const inOuter =
      x > frame.x - band &&
      x < frame.x + frame.width + band &&
      y > frame.y - band &&
      y < frame.y + frame.height + band;
    return (
      inOuter &&
      !(
        x > frame.x &&
        x < frame.x + frame.width &&
        y > frame.y &&
        y < frame.y + frame.height
      )
    );
  };

  it("concentrates dots in a band around the frame", () => {
    const width = 1000;
    const height = 1200;
    const field = createField(width, height, frame);
    let near = 0;
    for (let i = 0; i < field.count; i++) {
      if (nearEdge(field.anchor[i * 2], field.anchor[i * 2 + 1])) near++;
    }
    const bandArea =
      (frame.width + band * 2) * (frame.height + band * 2) -
      frame.width * frame.height;
    const evenShare = bandArea / (width * height);

    expect(near / field.count).toBeGreaterThan(evenShare * 2);
  });

  it("moves framing dots outward as the page scrolls", () => {
    const field = {
      anchor: new Float32Array([500, 390]),
      normal: new Float32Array([0, -1]),
      reach: new Float32Array([200]),
      position: new Float32Array([500, 390]),
      velocity: new Float32Array(2),
      count: 1,
    };
    for (let i = 0; i < 300; i++) stepField(field, offscreen, 1);
    expect(field.position[1]).toBeCloseTo(190, 0);
  });

  it("expands from none at the top of the page to full after scrolling", () => {
    expect(expansionFor(0)).toBe(0);
    expect(expansionFor(-350)).toBeCloseTo(0.5);
    expect(expansionFor(-2000)).toBe(1);
  });
});

describe("DotField", () => {
  beforeEach(() => {
    vi.spyOn(HTMLCanvasElement.prototype, "getBoundingClientRect");
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("renders a canvas hidden from assistive technology", () => {
    const { container } = render(<DotField />);
    expect(
      container.querySelector('[aria-hidden="true"] > canvas'),
    ).toBeInTheDocument();
  });

  it("starts the animation loop when motion is allowed", () => {
    stubBrowser(false);
    render(<DotField />);
    expect(requestAnimationFrame).toHaveBeenCalled();
  });

  it("does not animate when reduced motion is preferred", () => {
    stubBrowser(true);
    render(<DotField />);
    expect(requestAnimationFrame).not.toHaveBeenCalled();
  });

  it("stops the animation loop on unmount", () => {
    stubBrowser(false);
    const { unmount } = render(<DotField />);
    unmount();
    expect(cancelAnimationFrame).toHaveBeenCalled();
  });
});
