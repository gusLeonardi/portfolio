import type { ReactNode } from "react";

export function AmbientBackground({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`ambient-background ${className}`.trim()}>{children}</div>;
}
