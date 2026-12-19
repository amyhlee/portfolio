import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { skillsData } from "@/lib/portfolio-data";
import { Section } from "./Section";

export function SkillsSection() {
  return (
    <Section id="skills" label="Skills" title="Technical Expertise">
      <div className="grid gap-6 md:grid-cols-2">
        {skillsData.categories.map((category) => (
          <Card key={category.category}>
            <CardHeader>
              <h3 className="font-heading text-xl font-semibold leading-none">
                {category.category}
              </h3>
            </CardHeader>
            <CardContent>
              <ul className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-border px-3 py-1.5 text-sm font-medium"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}
