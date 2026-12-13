import Image from "next/image";
import type { Locale, Project } from "@/lib/types";
import { TechBadge } from "@/components/tech-badge";

export function ProjectCard({ project, locale, index = 0 }: { project: Project; locale: Locale; index?: number }) {
  return (
    <article className="project-card project-card--system">
      <div className="project-card__media">
        <Image src={project.image} alt={project.imageAlt[locale]} fill sizes="(max-width: 720px) calc(100vw - 36px), 420px" quality={75} />
        <span className="project-card__index">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="project-card__body">
        <p className="project-card__category">{project.category[locale]}</p>
        <h3>{project.name}</h3>
        <p className="project-card__description">{project.description[locale]}</p>
        <div className="project-card__tags">
          {project.technologies.slice(0, 4).map((technology) => <TechBadge key={technology}>{technology}</TechBadge>)}
        </div>
      </div>
    </article>
  );
}
