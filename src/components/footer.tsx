"use client";

import { useLanguage } from "@/context/language-context";
import { dictionary, siteConfig } from "@/data/content";
import { GithubIcon, LinkedinIcon, MailIcon } from "@/components/icons";
import { Container } from "@/components/container";
import Image from "next/image";

export function Footer({ year }: { year: number }) {
  const { locale } = useLanguage();
  const links = [
    { href: `mailto:${siteConfig.email}`, label: "Email", icon: MailIcon },
    { href: siteConfig.linkedin, label: "LinkedIn", icon: LinkedinIcon },
    { href: siteConfig.github, label: "GitHub", icon: GithubIcon },
  ];

  return (
    <footer className="site-footer">
      <Container className="footer-inner">
        <div className="footer-brand"><Image src="/images/brand/zeus-logo.webp" alt="Logo Zeus GL de Gustavo Leonardi" width={128} height={128} /></div>
        <div>
          <p>© {year} {siteConfig.name}. {dictionary.footer.rights[locale]}</p>
          <p>{dictionary.footer.builtWith[locale]}</p>
        </div>
        <div className="social-icons">
          {links.map(({ href, label, icon: Icon }) => (
            <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined} aria-label={label}>
              <Icon className="icon" />
            </a>
          ))}
        </div>
      </Container>
    </footer>
  );
}
