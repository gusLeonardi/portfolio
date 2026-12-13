"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useState } from "react";
import type { Locale } from "@/lib/types";
import type { ProjectCaseStudy } from "@/data/project-case-studies";
import { Parallax, ScrollReveal } from "@/components/motion-primitives";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion";

export function BrowserMockup({ project, locale }: { project: ProjectCaseStudy; locale: Locale }) {
  const reduced = useReducedMotionPreference();
  return (
    <motion.div className="case-browser" whileHover={reduced ? undefined : { rotateX: 0, rotateY: 0, y: -6 }} transition={{ duration: .55, ease: [0.16, 1, .3, 1] }}>
      <div className="case-browser__bar"><span className="case-browser__dots" aria-hidden="true">● ● ●</span><span>{project.name}</span><span aria-hidden="true">•••</span></div>
      <div className="case-browser__body">
        <div className="case-browser__rail"><strong>{project.name.split(" ")[0]}</strong>{project.highlights.slice(0, 3).map((item) => <span key={item.pt}>{item[locale].split(" ").slice(0, 2).join(" ")}</span>)}</div>
        <div className="case-browser__canvas"><small>{project.category[locale]}</small><strong>{project.name}</strong><div className="case-browser__metrics"><i /><i /><i /></div><div className="case-browser__chart"><b /><b /><b /><b /><b /><b /></div></div>
      </div>
    </motion.div>
  );
}

export function ProjectVideo({ project, locale }: { project: ProjectCaseStudy; locale: Locale }) {
  const [failed, setFailed] = useState(false);
  if (project.video && !failed) return <video className="case-video" controls controlsList="nodownload" preload="none" playsInline poster={project.videoPoster} aria-label={locale === "pt" ? `Vídeo demonstrativo de ${project.name}` : `${project.name} demonstration video`} onError={() => setFailed(true)}><source src={project.video} type="video/mp4" />{locale === "pt" ? "Seu navegador não suporta vídeo." : "Your browser does not support video."}</video>;
  return <div className="case-video case-video--pending"><span className="case-video__play" aria-hidden="true">▷</span><strong>{locale === "pt" ? "Vídeo demonstrativo em breve" : "Demo video coming soon"}</strong><small>{locale === "pt" ? "Asset esperado: public/videos/physio-hub-demo.mp4" : "Expected asset: public/videos/physio-hub-demo.mp4"}</small></div>;
}

export function ProjectMediaShowcase({ project, locale, featured = false }: { project: ProjectCaseStudy; locale: Locale; featured?: boolean }) {
  return <ScrollReveal className={`case-media ${featured ? "case-media--featured" : ""}`}><Parallax amount={featured ? 12 : 8}>{project.mediaKind === "image" && project.image ? <figure className="case-media__figure"><div className={`case-media__image ${project.imageDimensions ? "case-media__image--natural" : ""}`} style={project.imageDimensions ? { aspectRatio: `${project.imageDimensions.width} / ${project.imageDimensions.height}` } : undefined}><Image src={project.image} alt={project.imageAlt?.[locale] ?? project.name} fill sizes={featured ? "(max-width: 720px) calc(100vw - 36px), 68vw" : "(max-width: 720px) calc(100vw - 36px), 54vw"} quality={88} /></div>{project.imageCaption ? <figcaption className="case-media__caption">{project.imageCaption[locale]}</figcaption> : null}</figure> : <BrowserMockup project={project} locale={locale} />}</Parallax></ScrollReveal>;
}
