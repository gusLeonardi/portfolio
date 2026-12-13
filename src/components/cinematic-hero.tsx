"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/button";
import { OrbitalSphere } from "@/components/orbital-sphere";
import { useLanguage } from "@/context/language-context";
import { dictionary, siteConfig } from "@/data/content";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion";

gsap.registerPlugin(ScrollTrigger);

const sequence = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number) => ({ opacity: 1, y: 0, transition: { duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] as const } }),
};

export function CinematicHero() {
  const { locale } = useLanguage();
  const copy = dictionary.home;
  const reduced = useReducedMotionPreference();
  const heroRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const updateLight = (event: PointerEvent) => {
      hero.style.setProperty("--hero-light-x", `${(event.clientX / window.innerWidth) * 100}%`);
      hero.style.setProperty("--hero-light-y", `${(event.clientY / window.innerHeight) * 100}%`);
    };
    hero.addEventListener("pointermove", updateLight, { passive: true });
    return () => hero.removeEventListener("pointermove", updateLight);
  }, []);

  useLayoutEffect(() => {
    const hero = heroRef.current;
    const frame = frameRef.current;
    if (!hero || !frame || reduced) return;
    const context = gsap.context(() => {
      gsap.to(frame, {
        scale: 0.72,
        y: 110,
        opacity: 0.68,
        ease: "none",
        scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 1.1 },
      });
      gsap.to(hero, {
        "--hero-light-opacity": 0.1,
        ease: "none",
        scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 1.1 },
      });
    }, hero);
    return () => context.revert();
  }, [reduced]);

  const motionInitial = reduced ? false : "hidden";
  return (
    <section ref={heroRef} className="cinematic-hero" aria-labelledby="hero-title">
      <div className="cinematic-hero__grid" aria-hidden="true" />
      <div className="cinematic-hero__ambient" aria-hidden="true" />
      <div className="cinematic-hero__layout">
        <div className="cinematic-hero__copy">
          <motion.p className="cinematic-hero__eyebrow" initial={motionInitial} animate={reduced ? undefined : "visible"} custom={0.05} variants={sequence}><span className="status-dot" />{copy.availability[locale]}</motion.p>
          <motion.p className="cinematic-hero__greeting" initial={motionInitial} animate={reduced ? undefined : "visible"} custom={0.18} variants={sequence}>{copy.greeting[locale]}</motion.p>
          <motion.h1 id="hero-title" initial={motionInitial} animate={reduced ? undefined : "visible"} custom={0.28} variants={sequence}>Gustavo<br /><span>Leonardi<span className="period">.</span></span></motion.h1>
          <motion.p className="cinematic-hero__role" initial={motionInitial} animate={reduced ? undefined : "visible"} custom={0.4} variants={sequence}>{siteConfig.role[locale]}</motion.p>
          <motion.p className="cinematic-hero__description" initial={motionInitial} animate={reduced ? undefined : "visible"} custom={0.5} variants={sequence}>{copy.tagline[locale]}</motion.p>
          <motion.div className="cinematic-hero__actions" initial={motionInitial} animate={reduced ? undefined : "visible"} custom={0.62} variants={sequence}>
            <Button href="/projetos">{copy.ctaProjects[locale]} <span>↗</span></Button>
            <Button href="/contato" variant="secondary">{copy.ctaContact[locale]} <span>→</span></Button>
          </motion.div>
          <motion.div className="cinematic-hero__social" initial={motionInitial} animate={reduced ? undefined : "visible"} custom={0.72} variants={sequence}>
            <span>Belo Horizonte, BR</span><i aria-hidden="true" /><a href={siteConfig.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={siteConfig.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          </motion.div>
        </div>
        <motion.div className="cinematic-hero__visual" initial={reduced ? false : { opacity: 0, scale: .86 }} animate={reduced ? undefined : { opacity: 1, scale: 1 }} transition={{ duration: 1.25, delay: .2, ease: [0.16, 1, 0.3, 1] }}>
          <OrbitalSphere />
          <div ref={frameRef} className="cinematic-hero__orb-frame"><div className="cinematic-hero__orb-caption">ORBITAL SYSTEM / 01</div></div>
        </motion.div>
      </div>
      <Link className="cinematic-hero__scroll" href="#next-section" aria-label={locale === "pt" ? "Ir para a próxima seção" : "Go to the next section"}><span>{locale === "pt" ? "ROLE PARA DESCOBRIR" : "SCROLL TO DISCOVER"}</span><i aria-hidden="true" /></Link>
    </section>
  );
}
