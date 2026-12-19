"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const VIEWPORT_MIDLINE = "-49% 0px -50% 0px";
const DEFAULT_THEME = "dark";

function applyTheme(theme: string) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.classList.toggle("dark", theme === "dark");
}

function SectionThemeObserver() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const active = entries.find((entry) => entry.isIntersecting);
        if (!active) return;
        applyTheme(
          (active.target as HTMLElement).dataset.theme ?? DEFAULT_THEME,
        );
      },
      { rootMargin: VIEWPORT_MIDLINE },
    );

    for (const section of document.querySelectorAll("main [data-theme]")) {
      observer.observe(section);
    }

    return () => {
      observer.disconnect();
      applyTheme(DEFAULT_THEME);
    };
  }, []);

  return null;
}

export function ThemeObserver() {
  return <SectionThemeObserver key={usePathname()} />;
}
