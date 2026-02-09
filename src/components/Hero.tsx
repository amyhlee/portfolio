"use client";

import { useEffect, useRef, useState } from "react";
import Navigation from "./Navigation";

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        setMousePosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }
    };

    const heroElement = heroRef.current;
    if (heroElement) {
      heroElement.addEventListener("mousemove", handleMouseMove);
      heroElement.addEventListener("mouseenter", () => setIsHovering(true));
      heroElement.addEventListener("mouseleave", () => setIsHovering(false));
    }

    return () => {
      if (heroElement) {
        heroElement.removeEventListener("mousemove", handleMouseMove);
        heroElement.removeEventListener("mouseenter", () =>
          setIsHovering(true),
        );
        heroElement.removeEventListener("mouseleave", () =>
          setIsHovering(false),
        );
      }
    };
  }, []);

  return (
    <>
      <Navigation />
      <section
        ref={heroRef}
        className="relative min-h-screen flex flex-col justify-center items-start overflow-hidden px-8 sm:px-12 md:px-16 lg:px-28 py-32"
      >
        {/* Spotlight Effect */}
        {isHovering && (
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-300"
            style={{
              background: `radial-gradient(circle 800px at ${(mousePosition.x / (heroRef.current?.offsetWidth || 1)) * 100}% ${(mousePosition.y / (heroRef.current?.offsetHeight || 1)) * 100}%, rgba(180, 170, 200, 0.4), rgba(155, 143, 168, 0.2) 40%, transparent 70%)`,
              opacity: isHovering ? 0.8 : 0,
            }}
          />
        )}

        {/* Content */}
        <div className="relative z-10 w-full max-w-full">
          {/* Intro text */}
          <p
            className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light mb-0"
            style={{
              animation: "fadeIn 1s ease 0.2s forwards",
              opacity: 0,
            }}
          >
            I'm an
          </p>

          {/* Main title with offset "Designer" */}
          <h1
            className="font-heading font-light text-6xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[12rem] leading-[0.85] mb-8 tracking-tight"
            style={{
              animation: "fadeIn 1s ease 0.4s forwards",
              opacity: 0,
              letterSpacing: "-0.02em",
            }}
          >
            Engineer &<br />
            <span
              className="inline-block"
              style={{
                marginLeft: "clamp(10rem, 35vw, 40rem)",
                marginTop: "-0.5rem",
              }}
            >
              Designer
            </span>
          </h1>

          {/* Subtitle - right aligned */}
          <p
            className="font-heading text-xl sm:text-2xl md:text-3xl lg:text-4xl font-light opacity-90 w-full text-right"
            style={{
              animation: "fadeIn 1s ease 0.6s forwards",
              opacity: 0,
            }}
          >
            specializing in intuitive user experiences enhanced with seamless AI
            integration
          </p>
        </div>
      </section>
    </>
  );
}
