import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  id: string;
  label: string;
  title: string;
  hideHeader?: boolean;
  children: ReactNode;
}

export function Section({
  id,
  label,
  title,
  hideHeader = false,
  children,
}: SectionProps) {
  const titleId = `${id}-title`;

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className="mx-auto max-w-6xl px-6 py-20 sm:py-24"
    >
      <div className={cn(hideHeader && "sr-only")}>
        <p className="font-mono text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          {label}
        </p>
        <h2
          id={titleId}
          className="mt-3 font-heading text-4xl font-medium tracking-tight sm:text-5xl"
        >
          {title}
        </h2>
      </div>
      <div className={cn(!hideHeader && "mt-10")}>{children}</div>
    </section>
  );
}
