import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  label: string;
  title: string;
  children: ReactNode;
}

export function Section({ id, label, title, children }: SectionProps) {
  const titleId = `${id}-title`;

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className="mx-auto max-w-6xl px-6 py-20 sm:py-24"
    >
      <p className="font-mono text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </p>
      <h2
        id={titleId}
        className="mt-3 font-heading text-4xl font-medium tracking-tight sm:text-5xl"
      >
        {title}
      </h2>
      <div className="mt-10">{children}</div>
    </section>
  );
}
