import { experienceData } from "@/lib/portfolio-data";
import { Section } from "./Section";

export function ExperienceSection() {
  return (
    <Section id="experience" label="Experience" title="Where I've worked">
      <ol className="divide-y divide-border border-y border-border">
        {experienceData.map((role) => (
          <li
            key={`${role.company}-${role.duration}`}
            className="grid gap-4 py-8 md:grid-cols-[14rem_1fr]"
          >
            <p className="font-mono text-sm uppercase tracking-wider text-muted-foreground">
              {role.duration}
            </p>
            <div>
              <h3 className="font-heading text-2xl font-medium">
                {role.position}
                <span className="text-muted-foreground"> · {role.company}</span>
              </h3>
              <ul className="mt-4 space-y-2 text-muted-foreground">
                {role.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
