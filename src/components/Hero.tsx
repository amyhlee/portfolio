"use client";

import { useEffect } from "react";
import Navigation from "./Navigation";

export default function Hero() {
  useEffect(() => {
    // Global spotlight effect that follows the mouse across the entire page
    const handleMouseMove = (e: MouseEvent) => {
      const spotlight = document.querySelector(".spotlight") as HTMLElement;
      if (spotlight) {
        const x = (e.clientX / window.innerWidth) * 100;
        const y = (e.clientY / window.innerHeight) * 100;
        spotlight.style.setProperty("--x", `${x}%`);
        spotlight.style.setProperty("--y", `${y}%`);
      }
    };

    document.addEventListener("mousemove", handleMouseMove);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <>
      {/* Global Spotlight Effect - Fixed position, covers entire viewport */}
      <div
        className="spotlight fixed inset-0 pointer-events-none z-[1] opacity-50 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(circle 800px at var(--x, 50%) var(--y, 50%), rgba(180, 170, 200, 0.25), rgba(155, 143, 168, 0.12) 40%, transparent 70%)",
        }}
      />

      <Navigation />
      <section className="relative min-h-screen flex flex-col justify-center items-start overflow-hidden px-8 sm:px-12 md:px-16 lg:px-28 py-32">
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
