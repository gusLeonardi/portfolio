"use client";

import Image from "next/image";
import Link from "next/link";
import profileImage from "../../public/images/Profile.png";
import { motion } from "motion/react";
import { useLanguage } from "@/context/language-context";
import { dictionary } from "@/data/content";
import { Parallax, ScrollReveal, Stagger } from "@/components/motion-primitives";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion";
import { useTheme } from "@/context/theme-context";

export function AboutSection() {
  const { locale } = useLanguage();
  const copy = dictionary.home;
  const pt = locale === "pt";
  const reduced = useReducedMotionPreference();
  const { theme } = useTheme();

  return (
    <section id="sobre" className="about-editorial">
      <div className="page-shell about-editorial__layout">
        <ScrollReveal className="about-editorial__media">
          <Parallax amount={12}>
            <div className="about-editorial__photo">
              <Image src={profileImage} alt={pt ? "Retrato de Gustavo Leonardi" : "Portrait of Gustavo Leonardi"} fill sizes="(max-width: 720px) calc(100vw - 36px), 48vw" quality={90} />
              <span className="about-editorial__photo-label">GUSTAVO LEONARDI / 01</span>
              <motion.span className="about-editorial__reveal-line" initial={reduced ? false : { scaleY: 1 }} whileInView={reduced ? undefined : { scaleY: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }} aria-hidden="true" />
            </div>
          </Parallax>
        </ScrollReveal>
        <div className="about-editorial__content">
          <ScrollReveal><p className="section-kicker">/ 02 — {pt ? "SOBRE MIM" : "ABOUT ME"}</p><h2>{copy.aboutTitle[locale]}</h2></ScrollReveal>
          <Stagger className="about-editorial__copy">
            <p style={{ ["--stagger-index" as string]: 0 }}>{copy.aboutBody[locale]}</p>
            <p style={{ ["--stagger-index" as string]: 1 }}>{copy.goalsBody[locale]}</p>
          </Stagger>
          <ScrollReveal delay={0.12}><Link className="text-link" href="/experiencias">{pt ? "Conheça minha trajetória" : "Explore my journey"} ↗</Link></ScrollReveal>
          <ScrollReveal delay={0.18}><div className="about-editorial__brand about-editorial__brand--gl"><Image src={theme === "dark" ? "/images/brand/gl-dark.svg" : "/images/brand/gl-light.svg"} alt="GL" width={64} height={64} /></div></ScrollReveal>
        </div>
      </div>
    </section>
  );
}
