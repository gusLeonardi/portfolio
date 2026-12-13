"use client";

import Link from "next/link";
import { useLanguage } from "@/context/language-context";
import { dictionary } from "@/data/content";
import { experiences } from "@/data/experiences";
import { Container } from "@/components/container";
import { ScrollReveal, Stagger } from "@/components/motion-primitives";
import { useTimelineProgress } from "@/hooks/use-timeline-progress";

const contributions = [
  { title: { pt: "Emissor Nacional de NFS-e", en: "National NFS-e issuer" }, items: { pt: ["Adequação do emissor ao padrão nacional", "Geração e validação de XML", "Assinatura digital de documentos", "Geração de DANFSE", "Integração entre emissão fiscal e módulo financeiro", "Validação da geração automática de títulos a receber e provisões financeiras", "Homologação e publicação de correções em produção"], en: ["Adaptation of the issuer to the national standard", "XML generation and validation", "Digital signing of documents", "DANFSE generation", "Integration between fiscal issuance and the finance module", "Validation of automatic receivables and financial provisions", "Sandbox validation and production release of fixes"] } },
  { title: { pt: "Sistema de Faturamento de Energia Solar", en: "Solar Energy Billing System" }, items: { pt: ["Desenvolvimento do fluxo de faturamento mensal", "Modelagem de contratos, instalações e concessionárias", "Gestão de leituras e consumo de energia", "Implementação de regras comerciais", "Geração de faturas em PDF", "Dashboard de acompanhamento financeiro", "Integração com contas a receber e validação em produção"], en: ["Development of the monthly billing flow", "Modeling of contracts, installations, and utilities", "Energy reading and consumption management", "Implementation of commercial rules", "PDF invoice generation", "Financial monitoring dashboard", "Accounts receivable integration and production validation"] } },
] as const;
const contributionLinks = ["emissor-nfse", "faturamento-solar"] as const;

export default function ExperiencesPage() {
  const { locale } = useLanguage();
  const copy = dictionary.experience;
  const timelineRef = useTimelineProgress<HTMLDivElement>();
  const organizations = Array.from(new Set(experiences.map((experience) => experience.organization))).map((organization) => ({ organization, roles: experiences.filter((experience) => experience.organization === organization) }));

  return (
    <Container className="experience-editorial">
      <header className="experience-editorial__intro"><ScrollReveal><p className="section-kicker">/ 02 — {locale === "pt" ? "TRAJETÓRIA" : "JOURNEY"}</p><h1>{copy.title[locale]}</h1><p>{copy.subtitle[locale]}</p></ScrollReveal></header>
      <div ref={timelineRef} className="experience-list">
        {organizations.map((organization, organizationIndex) => (
          <article className={`experience-company ${organizationIndex === 0 ? "experience-company--featured" : ""}`} key={organization.organization}>
            <div className="experience-company__meta"><span className="experience-company__index">0{organizationIndex + 1}</span><span className="experience-company__label">{locale === "pt" ? "EMPRESA" : "COMPANY"}</span></div>
            <div className="experience-company__content">
              <ScrollReveal><p className="experience-company__eyebrow">{locale === "pt" ? "Evolução profissional" : "Professional growth"}</p><h2>{organization.organization}</h2></ScrollReveal>
              <div className="experience-company__roles">
                {organization.roles.map((experience, roleIndex) => <ScrollReveal key={`${experience.role[locale]}-${experience.period[locale]}`} className={`experience-role ${roleIndex === 1 ? "experience-role--featured" : ""}`}><span className="experience-role__marker">0{roleIndex + 1}</span><div><div className="experience-role__heading"><h3>{experience.role[locale]}</h3><span>{experience.period[locale]}</span></div><p>{experience.description[locale]}</p></div></ScrollReveal>)}
              </div>
            </div>
          </article>
        ))}
      </div>
      <section className="contributions-section" aria-labelledby="contributions-title">
        <ScrollReveal><p className="section-kicker">/ 03 — {locale === "pt" ? "CONTRIBUIÇÕES" : "CONTRIBUTIONS"}</p><h2 id="contributions-title">{locale === "pt" ? "Soluções desenvolvidas em ambiente profissional." : "Solutions developed in a professional environment."}</h2></ScrollReveal>
        <Stagger className="contributions-list">{contributions.map((contribution, index) => <article className="contribution-item" key={contribution.title.pt} style={{ ["--stagger-index" as string]: index }}><span className="contribution-item__number">0{index + 1}</span><div><h3>{contribution.title[locale]}</h3><ul>{contribution.items[locale].map((item) => <li key={item}>{item}</li>)}</ul><Link className="text-link contribution-item__link" href={`/projetos/${contributionLinks[index]}`}>{locale === "pt" ? "Ver estudo de caso" : "View case study"} ↗</Link></div></article>)}</Stagger>
      </section>
    </Container>
  );
}
