import { ogSize, renderOgImage } from "@/lib/og-image";
import { findProject, projectsData, siteData } from "@/lib/portfolio-data";

export const alt = "Case study";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projectsData.map((project) => ({ slug: project.id }));
}

export default async function CaseStudyImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const project = findProject((await params).slug);

  return renderOgImage({
    label: `${siteData.name} · Case study`,
    title: project?.title ?? siteData.title,
    footer: project?.role ?? new URL(siteData.url).host,
  });
}
