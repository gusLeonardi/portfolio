"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useLanguage } from "@/context/language-context";
import type { ProjectCaseStudy } from "@/data/project-case-studies";
import { ProjectMediaShowcase, ProjectVideo } from "@/components/project-media-showcase";
import { ScrollReveal, Stagger } from "@/components/motion-primitives";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion";
import { KineticHeading } from "@/components/kinetic-heading";

export function ProjectCaseStudy({ project }: { project: ProjectCaseStudy }) {
  const { locale } = useLanguage();
  const reduced = useReducedMotionPreference();
  const pt = locale === "pt";
  return (
    <main className="case-study">
      <section className="case-study__hero page-shell">
        <ScrollReveal><p className="section-kicker">/ {project.kind === "academic" ? (pt ? "ACADÊMICO" : "ACADEMIC") : (pt ? "PROFISSIONAL" : "PROFESSIONAL")}</p><p className="case-study__eyebrow">{project.category[locale]}</p><h1>{project.name}</h1><p className="case-study__summary">{project.summary[locale]}</p><div className="case-study__actions">{project.githubUrl && <a className="primary-action" href={project.githubUrl} target="_blank" rel="noreferrer">{pt ? "Ver repositório" : "View repository"} ↗</a>}<Link className="secondary-action" href="/projetos">{pt ? "Voltar aos projetos" : "Back to projects"} ↗</Link></div></ScrollReveal>
        <ProjectMediaShowcase project={project} locale={locale} featured />
      </section>

      <section className="case-study__narrative page-shell"><ScrollReveal><p className="section-kicker">/ 01 — {pt ? "CONTEXTO" : "CONTEXT"}</p><KineticHeading>{project.eyebrow[locale]}</KineticHeading></ScrollReveal><div className="case-study__columns"><ScrollReveal><p>{project.context[locale]}</p></ScrollReveal><ScrollReveal delay={.1}><p>{project.challenge[locale]}</p></ScrollReveal></div></section>

      <section className="case-study__highlights page-shell"><div className="section-heading"><div><p className="section-kicker">/ 02 — {pt ? "DESTAQUES" : "HIGHLIGHTS"}</p><h2>{pt ? "Decisões que deram forma ao produto." : "Decisions that shaped the product."}</h2></div></div><Stagger className="case-highlights">{project.highlights.map((item, index) => <motion.article key={item.pt} className="case-highlight" style={{ ["--stagger-index" as string]: index }} whileHover={reduced ? undefined : { y: -4 }}><span>0{index + 1}</span><p>{item[locale]}</p></motion.article>)}</Stagger></section>

      {project.slug === "physio-hub" && <section className="case-study__video page-shell"><ScrollReveal><p className="section-kicker">/ 03 — {pt ? "DEMONSTRAÇÃO" : "DEMO"}</p><h2>{pt ? "Veja o fluxo em movimento." : "See the flow in motion."}</h2><ProjectVideo project={project} locale={locale} /></ScrollReveal></section>}

      <section className="case-study__details page-shell"><div><p className="section-kicker">/ {project.slug === "physio-hub" ? "04" : "03"} — {pt ? "CONTRIBUIÇÃO" : "CONTRIBUTION"}</p><h2>{pt ? "Engenharia com contexto." : "Engineering with context."}</h2></div><ScrollReveal><p className="case-study__contribution">{project.contribution[locale]}</p><div className="case-study__tech"><p className="section-kicker">{pt ? "TECNOLOGIAS" : "TECHNOLOGIES"}</p><div>{project.technologies.length ? project.technologies.map((technology) => <span key={technology}>{technology}</span>) : <span>{pt ? "A confirmar" : "To be confirmed"}</span>}</div></div></ScrollReveal></section>
    </main>
  );
}
