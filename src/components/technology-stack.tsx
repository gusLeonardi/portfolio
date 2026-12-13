"use client";

import { motion } from "motion/react";
import Image from "next/image";
import type { CSSProperties } from "react";
import { siDocker, siExpress, siGit, siGithub, siJavascript, siMariadb, siMysql, siNextdotjs, siNodedotjs, siPhp, siPostgresql, siPostman, siReact, siRender, siSpringboot, siTailwindcss, siTypescript, siVercel, type SimpleIcon } from "simple-icons";
import { useLanguage } from "@/context/language-context";
import { technologyGroups } from "@/data/technologies";
import { ScrollReveal } from "@/components/motion-primitives";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion";

const icons: Record<string, SimpleIcon | undefined> = { "Spring Boot": siSpringboot, "Node.js": siNodedotjs, Express: siExpress, PHP: siPhp, React: siReact, "Next.js": siNextdotjs, TypeScript: siTypescript, JavaScript: siJavascript, "Tailwind CSS": siTailwindcss, PostgreSQL: siPostgresql, MySQL: siMysql, MariaDB: siMariadb, Git: siGit, GitHub: siGithub, Docker: siDocker, Postman: siPostman, Vercel: siVercel, Render: siRender };
const brandColors: Record<string, string> = { Java: "#EA2D2E", "Spring Boot": "#6DB33F", "Node.js": "#5FA04E", Express: "#F5F5F5", PHP: "#777BB4", React: "#61DAFB", "Next.js": "#FFFFFF", TypeScript: "#3178C6", JavaScript: "#F7DF1E", "Tailwind CSS": "#06B6D4", PostgreSQL: "#4169E1", MySQL: "#4479A1", MariaDB: "#003545", Git: "#F05032", GitHub: "#FFFFFF", Docker: "#2496ED", Postman: "#FF6C37", Vercel: "#FFFFFF", Render: "#46E3B7" };

function TechnologyIcon({ name }: { name: string }) {
  if (name === "Java") return <Image className="technology-item__icon technology-item__icon--asset" src="/images/technologies/java.svg" alt="" width={30} height={30} aria-hidden="true" />;
  const icon = icons[name];
  if (!icon) return <span className="technology-item__fallback" aria-hidden="true">SC</span>;
  return <svg className="technology-item__icon" style={{ "--brand-color": brandColors[name] } as CSSProperties} viewBox="0 0 24 24" aria-hidden="true"><path d={icon.path} /></svg>;
}

export function TechnologyStack() {
  const { locale } = useLanguage();
  const reduced = useReducedMotionPreference();
  return (
    <div className="technology-stack">
      {technologyGroups.map((group, groupIndex) => (
        <ScrollReveal key={group.key} delay={groupIndex * 0.06}>
          <div className="technology-group">
            <div className="technology-group__heading"><span className="technology-group__number">0{groupIndex + 1}</span><h3>{group.label[locale]}</h3></div>
            <div className="technology-group__items">
              {group.items.map((technology) => <motion.span key={technology} className="technology-item" whileHover={reduced ? undefined : { y: -3 }} transition={{ duration: .2 }}><TechnologyIcon name={technology} /><span>{technology}</span></motion.span>)}
            </div>
          </div>
        </ScrollReveal>
      ))}
    </div>
  );
}
