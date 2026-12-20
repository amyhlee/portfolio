"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const MAX_DOTS = 6000;
const MOBILE_BREAKPOINT = 640;
const DESKTOP_SPACING = 14;
const MOBILE_SPACING = 20;
const DOT_SIZE = 1.5;
const MAX_PIXEL_RATIO = 2;
const INFLUENCE_RADIUS = 140;
const REPEL_FORCE = 5;
const SWIRL = 0.6;
const SPRING = 0.02;
const DAMPING = 0.88;
const OFFSCREEN = -10_000;
const FRAME_SHARE = 0.35;
const FRAME_THICKNESS = 48;
const MIN_REACH = 60;
const MAX_REACH = 420;
const EXPANSION_DISTANCE = 700;
const PLACEMENT_ATTEMPTS = 6;

interface Field {
  anchor: Float32Array;
  normal: Float32Array;
  reach: Float32Array;
  position: Float32Array;
  velocity: Float32Array;
  count: number;
}

interface Point {
  x: number;
  y: number;
}

export interface Frame {
  x: number;
  y: number;
  width: number;
  height: number;
}

const isInside = (frame: Frame, x: number, y: number) =>
  x > frame.x &&
  x < frame.x + frame.width &&
  y > frame.y &&
  y < frame.y + frame.height;

function scatteredPoint(width: number, height: number, frame?: Frame) {
  let x = Math.random() * width;
  let y = Math.random() * height;

  for (
    let attempt = 0;
    frame && isInside(frame, x, y) && attempt < PLACEMENT_ATTEMPTS;
    attempt++
  ) {
    x = Math.random() * width;
    y = Math.random() * height;
  }

  return { x, y, nx: 0, ny: 0 };
}

function framePoint(frame: Frame) {
  const { x, y, width, height } = frame;
  const offset = Math.random() ** 2 * FRAME_THICKNESS;
  const edges = [
    {
      length: width,
      at: (t: number) => ({ x: x + t * width, y: y - offset, nx: 0, ny: -1 }),
    },
    {
      length: width,
      at: (t: number) => ({
        x: x + t * width,
        y: y + height + offset,
        nx: 0,
        ny: 1,
      }),
    },
    {
      length: height,
      at: (t: number) => ({ x: x - offset, y: y + t * height, nx: -1, ny: 0 }),
    },
    {
      length: height,
      at: (t: number) => ({
        x: x + width + offset,
        y: y + t * height,
        nx: 1,
        ny: 0,
      }),
    },
  ];
  let pick = Math.random() * 2 * (width + height);
  const edge = edges.find((candidate) => {
    pick -= candidate.length;
    return pick < 0;
  });

  return (edge ?? edges[3]).at(Math.random());
}

export function createField(
  width: number,
  height: number,
  frame?: Frame,
): Field {
  const spacing = width < MOBILE_BREAKPOINT ? MOBILE_SPACING : DESKTOP_SPACING;
  const count = Math.min(
    MAX_DOTS,
    Math.floor((width * height) / (spacing * spacing)),
  );
  const frameCount = frame ? Math.floor(count * FRAME_SHARE) : 0;
  const anchor = new Float32Array(count * 2);
  const normal = new Float32Array(count * 2);
  const reach = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const point =
      frame && i < frameCount
        ? framePoint(frame)
        : scatteredPoint(width, height, frame);
    anchor[i * 2] = point.x;
    anchor[i * 2 + 1] = point.y;
    normal[i * 2] = point.nx;
    normal[i * 2 + 1] = point.ny;
    reach[i] = MIN_REACH + Math.random() * (MAX_REACH - MIN_REACH);
  }

  return {
    anchor,
    normal,
    reach,
    position: anchor.slice(),
    velocity: new Float32Array(count * 2),
    count,
  };
}

export function stepField(field: Field, pointer: Point, expansion = 0) {
  const { anchor, normal, reach, position, velocity, count } = field;

  for (let i = 0; i < count; i++) {
    const ix = i * 2;
    const iy = ix + 1;
    const homeX = anchor[ix] + normal[ix] * reach[i] * expansion;
    const homeY = anchor[iy] + normal[iy] * reach[i] * expansion;
    const dx = position[ix] - pointer.x;
    const dy = position[iy] - pointer.y;
    const distance = Math.hypot(dx, dy);

    if (distance > 0 && distance < INFLUENCE_RADIUS) {
      const force = (1 - distance / INFLUENCE_RADIUS) ** 2 * REPEL_FORCE;
      const nx = dx / distance;
      const ny = dy / distance;
      velocity[ix] += (nx - ny * SWIRL) * force;
      velocity[iy] += (ny + nx * SWIRL) * force;
    }

    velocity[ix] = (velocity[ix] + (homeX - position[ix]) * SPRING) * DAMPING;
    velocity[iy] = (velocity[iy] + (homeY - position[iy]) * SPRING) * DAMPING;
    position[ix] += velocity[ix];
    position[iy] += velocity[iy];
  }
}

export function expansionFor(offsetTop: number) {
  return Math.min(Math.max(-offsetTop / EXPANSION_DISTANCE, 0), 1);
}

function measureFrame(
  canvasRect: DOMRect,
  frameId?: string,
): Frame | undefined {
  const element = frameId ? document.getElementById(frameId) : null;
  if (!element) return undefined;

  const rect = element.getBoundingClientRect();
  return {
    x: rect.left - canvasRect.left,
    y: rect.top - canvasRect.top,
    width: rect.width,
    height: rect.height,
  };
}

function drawField(
  context: CanvasRenderingContext2D,
  field: Field,
  width: number,
  height: number,
  color: string,
) {
  context.clearRect(0, 0, width, height);
  context.fillStyle = color;

  for (let i = 0; i < field.count; i++) {
    context.fillRect(
      field.position[i * 2],
      field.position[i * 2 + 1],
      DOT_SIZE,
      DOT_SIZE,
    );
  }
}

interface DotFieldProps {
  className?: string;
  frameId?: string;
}

export function DotField({ className, frameId }: DotFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const pointer: Point = { x: OFFSCREEN, y: OFFSCREEN };
    let field = createField(0, 0);
    let width = 0;
    let height = 0;
    let color = "";
    let frame = 0;
    let isOnScreen = true;

    const render = () => drawField(context, field, width, height, color);

    const tick = () => {
      stepField(
        field,
        pointer,
        expansionFor(canvas.getBoundingClientRect().top),
      );
      render();
      frame = requestAnimationFrame(tick);
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const start = () => {
      if (frame || !isOnScreen || document.hidden) return;
      frame = requestAnimationFrame(tick);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      color = getComputedStyle(canvas).color;
      field = createField(width, height, measureFrame(rect, frameId));
      render();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const themeObserver = new MutationObserver(() => {
      color = getComputedStyle(canvas).color;
      render();
    });
    themeObserver.observe(document.documentElement, {
      attributeFilter: ["class"],
    });

    if (reducedMotion) {
      return () => {
        resizeObserver.disconnect();
        themeObserver.disconnect();
      };
    }

    const handlePointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    };

    const handlePointerLeave = () => {
      pointer.x = OFFSCREEN;
      pointer.y = OFFSCREEN;
    };

    const handleVisibilityChange = () => {
      if (document.hidden) return stop();
      start();
    };

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isOnScreen = entry.isIntersecting;
      if (!isOnScreen) return stop();
      start();
    });
    intersectionObserver.observe(canvas);

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    document.documentElement.addEventListener(
      "pointerleave",
      handlePointerLeave,
    );
    document.addEventListener("visibilitychange", handleVisibilityChange);
    start();

    return () => {
      stop();
      resizeObserver.disconnect();
      themeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener(
        "pointerleave",
        handlePointerLeave,
      );
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [frameId]);

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none text-dot", className)}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
