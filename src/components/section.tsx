import type { HTMLAttributes } from "react";
import { Container } from "@/components/container";

type SectionProps = HTMLAttributes<HTMLElement> & {
  containerClassName?: string;
};

export function Section({ className = "", containerClassName = "", children, ...props }: SectionProps) {
  return (
    <section className={`section ${className}`.trim()} {...props}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
