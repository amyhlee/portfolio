import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import { ProjectVisual } from "@/components/ProjectVisual";
import { findProject, projectsData, siteData } from "@/lib/portfolio-data";

interface CaseStudyProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return projectsData.map((project) => ({ slug: project.id }));
}

export async function generateMetadata({
  params,
}: CaseStudyProps): Promise<Metadata> {
  const project = findProject((await params).slug);
  if (!project) return {};

  const title = `${project.title} | ${siteData.name}`;
  const path = `/work/${project.id}`;

  return {
    title,
    description: project.summary,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      siteName: siteData.name,
      title,
      description: project.summary,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.summary,
    },
  };
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-border py-10 md:grid-cols-[12rem_1fr]">
      <h2 className="font-mono text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
        {title}
      </h2>
      <div className="text-lg leading-relaxed">{children}</div>
    </section>
  );
}

export default async function CaseStudyPage({ params }: CaseStudyProps) {
  const project = findProject((await params).slug);
  if (!project) notFound();

  const links = [
    { href: project.githubUrl, label: "View repository" },
    { href: project.liveUrl, label: "Live demo" },
  ].filter((link) => link.href);

  return (
    <main className="min-h-screen">
      <Navigation />
      <header data-theme="dark" className="text-white">
        <div className="mx-auto max-w-5xl px-6 pt-32 pb-16 sm:pt-36">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-sm font-medium text-white/80 hover:text-white"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            All work
          </Link>
          <p className="mt-10 font-mono text-sm font-semibold uppercase tracking-[0.2em]">
            {project.role}
          </p>
          <h1 className="mt-4 text-balance font-heading text-5xl font-medium leading-[1.05] tracking-tight sm:text-6xl">
            {project.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/80">
            {project.summary}
          </p>
          <ProjectVisual
            projectId={project.id}
            className="mt-12 aspect-[21/9] ring-1 ring-white/10"
          />
        </div>
      </header>

      <article data-theme="light">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <Block title="Overview">
            <p>{project.description}</p>
          </Block>
          <Block title="Approach">
            <ul className="list-disc space-y-2 pl-5">
              {project.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </Block>
          <Block title="Stack">
            <ul className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-border px-3 py-1.5 text-sm font-medium"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </Block>
          {project.impact && (
            <Block title="Outcome">
              <p>{project.impact}</p>
            </Block>
          )}
          {links.length > 0 && (
            <Block title="Links">
              <ul className="flex flex-wrap gap-6">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium underline-offset-4 hover:underline"
                    >
                      {link.label}
                      <ArrowUpRight aria-hidden="true" className="size-4" />
                    </a>
                  </li>
                ))}
              </ul>
            </Block>
          )}
        </div>
      </article>

      <div data-theme="dark">
        <Footer />
      </div>
    </main>
  );
}
