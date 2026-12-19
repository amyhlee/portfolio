import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { projectsData } from "@/lib/portfolio-data";

export default function ProjectsTab() {
  return (
    <div className="space-y-8">
      {/* Section Title */}
      <div className="text-center">
        <h2
          className="text-3xl font-bold tracking-tight font-heading"
          style={{ color: "#d4c5e0" }}
        >
          Selected Work
        </h2>
      </div>

      {/* Project Cards Grid */}
      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
        {projectsData.map((project, index) => (
          <Card
            key={project.id}
            className="flex flex-col border-white/10 bg-black/30 backdrop-blur-sm hover:shadow-lg transition-all"
          >
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  {/* Project Number */}
                  <div className="mb-2">
                    <span
                      className="text-sm font-mono font-semibold"
                      style={{ color: "#d4c5e0" }}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Project Title */}
                  <CardTitle
                    className="text-2xl mb-2 font-heading"
                    style={{ color: "#d4c5e0" }}
                  >
                    {project.title}
                  </CardTitle>

                  {/* Role Badge */}
                  {project.role && (
                    <Badge
                      variant="outline"
                      className="mb-3 border-white/20"
                      style={{ color: "#d4c5e0" }}
                    >
                      {project.role}
                    </Badge>
                  )}
                </div>
              </div>

              {/* Project Description */}
              <CardDescription
                className="text-base leading-relaxed font-body"
                style={{ color: "#d4c5e0", opacity: 0.9 }}
              >
                {project.description}
              </CardDescription>
            </CardHeader>

            <CardContent className="flex-1 space-y-4">
              {/* Key Features/Highlights */}
              {project.highlights && project.highlights.length > 0 && (
                <div>
                  <h4
                    className="text-sm font-semibold mb-2 font-body"
                    style={{ color: "#d4c5e0" }}
                  >
                    Key Features
                  </h4>
                  <ul className="space-y-1">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="text-sm flex items-start gap-2 font-body"
                        style={{ color: "#d4c5e0", opacity: 0.85 }}
                      >
                        <span>•</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Tech Stack Badges */}
              {project.technologies && project.technologies.length > 0 && (
                <div>
                  <h4
                    className="text-sm font-semibold mb-2 font-body"
                    style={{ color: "#d4c5e0" }}
                  >
                    Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="bg-white/10 border-white/10 hover:bg-white/20 transition-colors font-body"
                        style={{ color: "#d4c5e0" }}
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Impact Statement */}
              {project.impact && (
                <div className="pt-2 border-t border-white/10">
                  <p
                    className="text-sm italic font-body"
                    style={{ color: "#d4c5e0", opacity: 0.9 }}
                  >
                    {project.impact}
                  </p>
                </div>
              )}
            </CardContent>

            <CardFooter className="flex gap-3">
              {/* GitHub Link */}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium transition-opacity hover:opacity-70"
                  style={{ color: "#d4c5e0" }}
                >
                  <svg
                    className="h-4 w-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                      clipRule="evenodd"
                    />
                  </svg>
                  View Repository
                </a>
              )}

              {/* Live Demo Link */}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium transition-opacity hover:opacity-70"
                  style={{ color: "#d4c5e0" }}
                >
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                  Live Demo
                </a>
              )}
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
