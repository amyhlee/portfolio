import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ProjectVisual } from "@/components/ProjectVisual";
import { employers, projectsData } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";
import { Section } from "./Section";

const TICKER_COPIES = [0, 1, 2, 3];

function EmployerList({ copy }: { copy: number }) {
  const hidden = copy > 0;
  return (
    <ul
      aria-hidden={hidden || undefined}
      className={cn(
        "flex shrink-0 items-center gap-x-16 pr-16 font-heading text-xl font-medium whitespace-nowrap motion-reduce:flex-wrap motion-reduce:gap-y-3 motion-reduce:whitespace-normal sm:text-2xl",
        hidden && "motion-reduce:hidden",
      )}
    >
      {employers.map((employer) => (
        <li key={employer}>{employer}</li>
      ))}
    </ul>
  );
}

export function WorkSection() {
  return (
    <Section id="work" label="Work" title="Selected Work">
      <div className="mb-12">
        <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Teams I've built with
        </h3>
        <div className="mt-4 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] motion-reduce:[mask-image:none]">
          <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:animate-none">
            {TICKER_COPIES.map((copy) => (
              <EmployerList key={copy} copy={copy} />
            ))}
          </div>
        </div>
      </div>

      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projectsData.map((project) => (
          <li key={project.id}>
            <Link
              href={`/work/${project.id}`}
              className="group flex h-full flex-col rounded-3xl border border-border bg-card p-3 text-card-foreground transition-shadow hover:shadow-xl"
            >
              <ProjectVisual projectId={project.id} className="aspect-[4/1]" />
              <div className="flex flex-1 flex-col p-4">
                <h3 className="font-heading text-xl font-medium">
                  {project.title}
                </h3>
                <p className="mt-2 flex-1 text-muted-foreground">
                  {project.summary}
                </p>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium">
                  Read case study
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
