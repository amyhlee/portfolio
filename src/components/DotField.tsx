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

interface Field {
  home: Float32Array;
  position: Float32Array;
  velocity: Float32Array;
  count: number;
}

interface Point {
  x: number;
  y: number;
}

export function createField(width: number, height: number): Field {
  const spacing = width < MOBILE_BREAKPOINT ? MOBILE_SPACING : DESKTOP_SPACING;
  const count = Math.min(
    MAX_DOTS,
    Math.floor((width * height) / (spacing * spacing)),
  );
  const home = new Float32Array(count * 2);

  for (let i = 0; i < count; i++) {
    home[i * 2] = Math.random() * width;
    home[i * 2 + 1] = Math.random() * height;
  }

  return {
    home,
    position: home.slice(),
    velocity: new Float32Array(count * 2),
    count,
  };
}

export function stepField(field: Field, pointer: Point) {
  const { home, position, velocity, count } = field;

  for (let i = 0; i < count; i++) {
    const ix = i * 2;
    const iy = ix + 1;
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

    velocity[ix] =
      (velocity[ix] + (home[ix] - position[ix]) * SPRING) * DAMPING;
    velocity[iy] =
      (velocity[iy] + (home[iy] - position[iy]) * SPRING) * DAMPING;
    position[ix] += velocity[ix];
    position[iy] += velocity[iy];
  }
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

export function DotField({ className }: { className?: string }) {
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
      stepField(field, pointer);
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
      field = createField(width, height);
      render();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    if (reducedMotion) return () => resizeObserver.disconnect();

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
      intersectionObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener(
        "pointerleave",
        handlePointerLeave,
      );
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <div aria-hidden="true" className={cn("pointer-events-none", className)}>
      <canvas ref={canvasRef} className="block h-full w-full text-dot" />
    </div>
  );
}
