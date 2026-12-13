import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";
type CommonProps = { children: ReactNode; variant?: ButtonVariant; className?: string };

type ButtonProps = CommonProps &
  (ButtonHTMLAttributes<HTMLButtonElement> | (AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }));

export function Button({ children, variant = "primary", className = "", ...props }: ButtonProps) {
  const classes = `button button--${variant} ${className}`.trim();
  if ("href" in props) return <Link className={classes} {...props}>{children}</Link>;
  return <button className={classes} {...props}>{children}</button>;
}
