"use client";

import { useState, useEffect, useRef } from "react";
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
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          background: `linear-gradient(135deg, var(--sage-green) 0%, var(--lavender) 100%)`,
        }}
      >
        {/* Spotlight Effect */}
        {isHovering && (
          <div
            className="absolute pointer-events-none transition-opacity duration-300"
            style={{
              left: `${mousePosition.x}px`,
              top: `${mousePosition.y}px`,
              width: "600px",
              height: "600px",
              transform: "translate(-50%, -50%)",
              background: `radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.05) 30%, transparent 70%)`,
              opacity: isHovering ? 1 : 0,
            }}
          />
        )}

        {/* Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col items-center text-center">
            {/* Title with offset styling */}
            <div className="mb-8">
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-heading font-light text-white/90 leading-tight">
                <span className="block sm:inline">I'm an</span>{" "}
                <span className="block sm:inline font-semibold sm:ml-4 md:ml-8">
                  Engineer & Designer
                </span>
              </h1>
            </div>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl md:text-2xl font-body text-white/80 max-w-3xl leading-relaxed">
              specializing in intuitive user experiences enhanced with seamless
              AI integration
            </p>
          </div>
        </div>

        {/* Decorative gradient overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/10 pointer-events-none" />
      </section>
    </>
  );
}
