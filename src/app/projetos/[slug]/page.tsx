import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projectCaseStudies, getProjectCaseStudy } from "@/data/project-case-studies";
import { ProjectCaseStudy } from "@/components/project-case-study";

export function generateStaticParams() {
  return projectCaseStudies.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectCaseStudy(slug);
  if (!project) return {};
  return { title: project.name, description: project.summary.pt, alternates: process.env.NEXT_PUBLIC_SITE_URL ? { canonical: `/projetos/${project.slug}` } : undefined, openGraph: { title: project.name, description: project.summary.pt, type: "article", images: project.image ? [{ url: project.image, alt: project.imageAlt?.pt ?? project.name }] : undefined } };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectCaseStudy(slug);
  if (!project) notFound();
  const schema = { "@context": "https://schema.org", "@type": "CreativeWork", name: project.name, description: project.summary.pt, image: project.image, url: project.githubUrl };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} /><ProjectCaseStudy project={project} /></>;
}
