export function TechBadge({ children, featured = false }: { children: string; featured?: boolean }) {
  return <span className={`tech-badge${featured ? " tech-badge--featured" : ""}`}>{children}</span>;
}
