"use client";

import Link from "next/link";
import { useLanguage } from "@/context/language-context";
import { projectCaseStudies } from "@/data/project-case-studies";
import { Container } from "@/components/container";
import { ProjectMediaShowcase } from "@/components/project-media-showcase";
import { ScrollReveal } from "@/components/motion-primitives";

export default function ProjectsPage() {
  const { locale } = useLanguage();
  const pt = locale === "pt";
  const professional = projectCaseStudies.filter((project) => project.kind === "professional");
  const academic = projectCaseStudies.filter((project) => project.kind === "academic");
  const renderGroup = (title: string, items: typeof projectCaseStudies) => <section className="projects-directory__group"><ScrollReveal><p className="section-kicker">/ {title}</p></ScrollReveal>{items.map((project, index) => <article className={`project-showcase ${index % 2 ? "project-showcase--reverse" : ""}`} key={project.slug}><ProjectMediaShowcase project={project} locale={locale} featured={project.featured} /><ScrollReveal className="project-showcase__copy"><p className="project-showcase__number">0{index + 1} / {project.category[locale]}</p><h2>{project.name}</h2><p>{project.summary[locale]}</p><div className="project-showcase__tags">{project.technologies.slice(0, 6).map((technology) => <span key={technology}>{technology}</span>)}</div><Link className="text-link" href={`/projetos/${project.slug}`}>{pt ? "Ver estudo de caso" : "View case study"} ↗</Link></ScrollReveal></article>)}</section>;

  return <Container className="projects-directory"><header className="projects-directory__intro"><ScrollReveal><p className="section-kicker">/ PORTFÓLIO</p><h1>{pt ? "Projetos que" : "Work that"}<br /><em>{pt ? "viraram realidade." : "became real."}</em></h1><p>{pt ? "Produtos, sistemas e estudos de caso apresentados com contexto, evidência e respeito ao que é publicável." : "Products, systems, and case studies presented with context, evidence, and respect for what can be published."}</p></ScrollReveal></header>{renderGroup(pt ? "PROJETOS PROFISSIONAIS" : "PROFESSIONAL PROJECTS", professional)}{renderGroup(pt ? "PROJETOS ACADÊMICOS" : "ACADEMIC PROJECTS", academic)}</Container>;
}
