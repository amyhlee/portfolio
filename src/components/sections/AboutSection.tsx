import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { aboutData } from "@/lib/portfolio-data";
import { Section } from "./Section";

export function AboutSection() {
  return (
    <Section id="about" label="About" title="My Mission">
      <div className="space-y-12">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="mb-4 font-heading text-2xl font-medium">Mission</h3>
            <p className="text-lg leading-relaxed text-muted-foreground">
              {aboutData.mission}
            </p>
          </div>
          <div>
            <h3 className="mb-4 font-heading text-2xl font-medium">About Me</h3>
            <p className="text-lg leading-relaxed text-muted-foreground">
              I'm passionate about creating technology that makes a real
              difference. My approach combines technical excellence with a deep
              understanding of user needs, ensuring every solution is both
              powerful and intuitive. By embedding AI into my own development
              process, I stay at the cutting edge—building not just for users,
              but with the same tools and workflows that define the future of
              software engineering.
            </p>
          </div>
        </div>

        <ul className="grid gap-6 sm:grid-cols-3">
          {aboutData.stats.map((stat) => (
            <li key={stat.label}>
              <Card className="h-full text-center">
                <CardContent className="space-y-2">
                  <p className="font-heading text-5xl font-medium">
                    {stat.value}
                  </p>
                  <p className="text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>

        <div>
          <h3 className="mb-6 font-heading text-3xl font-medium">
            Specialties
          </h3>
          <div className="grid gap-6 md:grid-cols-2">
            {aboutData.specialties.map((specialty) => (
              <Card key={specialty.title}>
                <CardHeader>
                  <h4 className="font-heading text-xl font-semibold leading-none">
                    {specialty.title}
                  </h4>
                </CardHeader>
                <CardContent>
                  <p className="leading-relaxed text-muted-foreground">
                    {specialty.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
