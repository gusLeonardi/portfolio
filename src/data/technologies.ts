export type TechnologyGroup = {
  key: "backend" | "frontend" | "database" | "infrastructure";
  label: { pt: string; en: string };
  items: string[];
};

export const technologyGroups: TechnologyGroup[] = [
  { key: "backend", label: { pt: "Back-end", en: "Back-end" }, items: ["Java", "Spring Boot", "Node.js", "Express", "PHP", "Scriptcase"] },
  { key: "frontend", label: { pt: "Front-end", en: "Front-end" }, items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"] },
  { key: "database", label: { pt: "Banco de dados", en: "Databases" }, items: ["PostgreSQL", "MySQL", "MariaDB"] },
  { key: "infrastructure", label: { pt: "Ferramentas e infraestrutura", en: "Tools and infrastructure" }, items: ["Git", "GitHub", "Docker", "Postman", "Vercel", "Render"] },
];
