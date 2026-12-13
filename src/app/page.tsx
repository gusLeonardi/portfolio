"use client";

import Link from "next/link";
import { useLanguage } from "@/context/language-context";
import { getProjectCaseStudy, projectsByKind } from "@/data/project-case-studies";
import { CinematicHero } from "@/components/cinematic-hero";
import { AboutSection } from "@/components/about-section";
import { TechnologyStack } from "@/components/technology-stack";
import { ProjectMediaShowcase } from "@/components/project-media-showcase";
import { ScrollReveal } from "@/components/motion-primitives";
import { KineticHeading } from "@/components/kinetic-heading";

const stack = ["Java", "Spring Boot", "React", "TypeScript", "Node.js", "PostgreSQL"];

export default function Home() {
  const { locale } = useLanguage();
  const pt = locale === "pt";
  const physio = getProjectCaseStudy("physio-hub");
  const professional = projectsByKind("professional").slice(0, 2);
  return <div className="portfolio-home">
    <CinematicHero />
    <section id="next-section" className="expertise-strip"><div className="page-shell expertise-inner"><small>{pt ? "TECNOLOGIAS & FERRAMENTAS" : "TECHNOLOGIES & TOOLS"}</small><div>{stack.map((item) => <span key={item}>{item}</span>)}</div></div></section>
    {physio && <section id="featured-work" className="featured-case-section"><div className="page-shell"><div className="section-heading"><div><p className="section-kicker">/ 01 — {pt ? "PROJETO EM DESTAQUE" : "FEATURED PROJECT"}</p><KineticHeading>{pt ? "Tecnologia a serviço do cuidado." : "Technology in service of care."}</KineticHeading></div><Link href={`/projetos/${physio.slug}`} className="text-link">{pt ? "Estudo completo" : "Full case study"} ↗</Link></div><div className="featured-case"><ProjectMediaShowcase project={physio} locale={locale} featured /><ScrollReveal className="featured-case__copy"><p className="project-type">{physio.category[locale]}</p><h3>{physio.name}</h3><p>{physio.summary[locale]}</p><div className="project-tags">{physio.technologies.slice(0, 6).map((technology) => <span key={technology}>{technology}</span>)}</div></ScrollReveal></div></div></section>}
    <section className="section-block page-shell professional-preview"><div className="section-heading"><div><p className="section-kicker">/ 02 — {pt ? "SISTEMAS REAIS" : "REAL SYSTEMS"}</p><h2>{pt ? "Engenharia que" : "Engineering that"}<br /><em>{pt ? "chega à produção." : "reaches production."}</em></h2></div><Link href="/projetos" className="text-link">{pt ? "Todos os projetos" : "All projects"} ↗</Link></div><div className="professional-preview__grid">{professional.map((project) => <Link className="professional-preview__item" href={`/projetos/${project.slug}`} key={project.slug}><span>{project.category[locale]}</span><h3>{project.name}</h3><p>{project.summary[locale]}</p><b>↗</b></Link>)}</div></section>
    <AboutSection />
    <section className="section-block page-shell technology-section"><div className="section-heading"><div><p className="section-kicker">/ 03 — {pt ? "COMPETÊNCIAS" : "TOOLKIT"}</p><h2>{pt ? "Tecnologia é meio." : "Technology is a tool."}<br /><em>{pt ? "Resolver é o objetivo." : "Solving is the goal."}</em></h2></div></div><TechnologyStack /></section>
    <section className="closing-section"><div className="page-shell"><p className="section-kicker">/ 04 — {pt ? "VAMOS CONVERSAR" : "LET'S CONNECT"}</p><h2>{pt ? "Tem uma ideia ou uma oportunidade?" : "Have an idea or an opportunity?"}</h2><Link className="closing-action" href="/contato">{pt ? "Vamos construir algo juntos" : "Let's build something together"} <span>↗</span></Link></div></section>
  </div>;
}
