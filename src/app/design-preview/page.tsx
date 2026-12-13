"use client";

import { notFound } from "next/navigation";
import { useRef } from "react";
import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { Divider } from "@/components/divider";
import { AmbientBackground } from "@/components/ambient-background";
import { SectionHeading } from "@/components/section-heading";
import { TechBadge } from "@/components/tech-badge";
import { TextLink } from "@/components/text-link";
import { ProjectCard } from "@/components/project-card";
import { LanguageSwitcher } from "@/components/language-switcher";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { GsapScrollDemo } from "@/components/gsap-scroll-demo";
import { MagneticButton, Parallax, ScrollReveal, Stagger, TextReveal } from "@/components/motion-primitives";
import { projects } from "@/data/projects";

export default function DesignPreviewPage() {
  if (process.env.NODE_ENV === "production") notFound();
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <AmbientBackground className="design-preview">
      <Container>
        <header className="design-preview__header">
          <div><p className="section-eyebrow">Stage 02 / Design System</p><h1>Gustavo Leonardi<span>.</span></h1></div>
          <div className="design-preview__controls"><LanguageSwitcher /><ThemeSwitcher /></div>
        </header>

        <main>
          <section className="design-preview__hero">
            <p className="eyebrow">Premium portfolio foundation</p>
            <h2><TextReveal>Quietly expressive.</TextReveal><br /><span>Technically precise.</span></h2>
            <p>Uma bancada visual para revisar contraste, ritmo, profundidade e comportamento antes da implementação das páginas definitivas.</p>
            <div className="design-preview__actions"><MagneticButton><Button href="#components">Explorar componentes <span>↘</span></Button></MagneticButton><Button href="/" variant="secondary">Voltar ao portfólio</Button></div>
          </section>

          <section id="tokens" className="preview-section">
            <SectionHeading eyebrow="01 / Tokens" title="Paleta, ritmo e superfície." description="Tokens centralizados em CSS Variables para manter a mesma linguagem entre homepage, páginas internas e estados de interação." />
            <div className="token-grid">
              {[['Background', 'var(--background)', 'var(--foreground)'], ['Surface', 'var(--surface)', 'var(--foreground)'], ['Elevated', 'var(--surface-elevated)', 'var(--foreground)'], ['Accent', 'var(--accent)', 'var(--accent-foreground)']].map(([label, color, text]) => <div key={label} className="token-swatch" style={{ background: color, color: text }}><span>{label}</span><code>{color}</code></div>)}
            </div>
            <div className="type-specimen"><span className="section-eyebrow">Typography / Geist + Geist Mono</span><p className="type-specimen__display">Aa — 01</p><p className="type-specimen__body">Texto secundário com largura de leitura controlada, contraste calibrado e espaço suficiente para respirar.</p></div>
          </section>

          <section id="components" className="preview-section">
            <SectionHeading eyebrow="02 / Components" title="Primitives que sustentam a interface." />
            <div className="component-showcase">
              <div className="showcase-block"><span className="showcase-label">Buttons</span><div className="showcase-row"><Button>Primary action <span>↗</span></Button><Button variant="secondary">Secondary action</Button><Button variant="ghost">Ghost link</Button></div></div>
              <Divider />
              <div className="showcase-block"><span className="showcase-label">Links + badges</span><div className="showcase-row"><TextLink href="#animations">Explore the system ↗</TextLink><TechBadge featured>TypeScript</TechBadge><TechBadge>Next.js</TechBadge><TechBadge>GSAP</TechBadge></div></div>
              <Divider />
              <div className="showcase-block"><span className="showcase-label">States</span><div className="state-card"><span className="status-dot" /> Available for meaningful work <span className="state-card__line" /> Focus and hover are visible</div></div>
            </div>
          </section>

          <section className="preview-section">
            <SectionHeading eyebrow="03 / Real content" title="Componentes com conteúdo do portfólio." description="A preview usa os dados reais existentes apenas para validar proporções e hierarquia, sem criar uma nova narrativa de conteúdo." />
            <div className="preview-projects">{projects.slice(0, 3).map((project, index) => <ProjectCard key={project.slug} project={project} locale="pt" index={index} />)}</div>
          </section>

          <section id="animations" className="preview-section" ref={scrollRef}>
            <SectionHeading eyebrow="04 / Motion" title="Depth without noise." description="Motion cuida de microinterações e entradas; GSAP/ScrollTrigger fica reservado para sequências ligadas à rolagem." />
            <div className="animation-grid">
              <ScrollReveal><div className="animation-demo animation-demo--motion"><span>Motion / React</span><strong>Scroll reveal</strong></div></ScrollReveal>
              <GsapScrollDemo />
              <ScrollReveal delay={0.12}><div className="animation-demo animation-demo--stagger"><Stagger><span style={{ ["--stagger-index" as string]: 0 }}>01 — Layer</span><span style={{ ["--stagger-index" as string]: 1 }}>02 — Rhythm</span><span style={{ ["--stagger-index" as string]: 2 }}>03 — Restraint</span></Stagger></div></ScrollReveal>
            </div>
            <Parallax className="parallax-demo"><span>Ambient movement</span><strong>Reduced motion is a first-class state.</strong></Parallax>
          </section>

          <section className="preview-section preview-section--final">
            <p className="section-eyebrow">05 / Ready for review</p>
            <h2>Uma base consistente<br /><span>para a próxima cena.</span></h2>
            <Button href="/">Abrir portfólio atual <span>↗</span></Button>
          </section>
        </main>
      </Container>
    </AmbientBackground>
  );
}
