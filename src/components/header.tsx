"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLanguage } from "@/context/language-context";
import { dictionary, siteConfig } from "@/data/content";
import { LanguageSwitcher } from "@/components/language-switcher";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { CloseIcon, MenuIcon } from "@/components/icons";
import { Container } from "@/components/container";
import { ScrollProgress } from "@/components/scroll-progress";

const navItems = [{ href: "/", key: "about" as const }, { href: "/projetos", key: "projects" as const }, { href: "/experiencias", key: "experience" as const }, { href: "/contato", key: "contact" as const }];

export function Header() {
  const { locale } = useLanguage();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 16);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <ScrollProgress />
      <Container className="header-inner">
        <Link href="/" className="brand" onClick={() => setOpen(false)} aria-label={`${siteConfig.name} — início`}><span className="brand-mark"><Image src="/images/brand/zeus-mascot.webp" alt="Zeus" width={35} height={35} priority /></span><span>{siteConfig.name}</span></Link>
        <nav className="desktop-nav" aria-label="Principal">{navItems.map(item => <Link key={item.href} href={item.href} className={pathname === item.href ? "active" : ""}>{dictionary.nav[item.key][locale]}</Link>)}</nav>
        <div className="desktop-controls"><LanguageSwitcher/><ThemeSwitcher/></div>
        <button type="button" className="menu-button" onClick={() => setOpen(v => !v)} aria-expanded={open} aria-label={open ? "Fechar menu" : "Abrir menu"}>{open ? <CloseIcon className="icon"/> : <MenuIcon className="icon"/>}</button>
      </Container>
      {open && <div className="mobile-menu"><nav>{navItems.map(item => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className={pathname === item.href ? "active" : ""}>{dictionary.nav[item.key][locale]}</Link>)}</nav><div><LanguageSwitcher/><ThemeSwitcher/></div></div>}
    </header>
  );
}
