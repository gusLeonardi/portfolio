"use client";

import { useLanguage } from "@/context/language-context";
import { dictionary, siteConfig } from "@/data/content";
import { ContactForm } from "@/components/contact-form";
import { GithubIcon, LinkedinIcon, MailIcon, WhatsappIcon } from "@/components/icons";
import { ScrollReveal, Stagger } from "@/components/motion-primitives";
import { KineticHeading } from "@/components/kinetic-heading";

export default function ContactPage() {
  const { locale } = useLanguage();
  const copy = dictionary.contact;
  const channels = [{ href: `mailto:${siteConfig.email}`, label: "Email", value: siteConfig.email, icon: MailIcon }, { href: `https://wa.me/${siteConfig.whatsapp}`, label: "WhatsApp", value: "WhatsApp", icon: WhatsappIcon }, { href: siteConfig.linkedin, label: "LinkedIn", value: "LinkedIn", icon: LinkedinIcon }, { href: siteConfig.github, label: "GitHub", value: "GitHub", icon: GithubIcon }];
  return <div className="contact-page"><section className="contact-page__hero page-shell"><ScrollReveal><p className="section-kicker">/ 05 — {locale === "pt" ? "CONEXÕES" : "CONNECTIONS"}</p><KineticHeading>{locale === "pt" ? "Vamos construir algo relevante." : "Let’s build something relevant."}</KineticHeading><p>{copy.subtitle[locale]}</p></ScrollReveal></section><section className="contact-page__body page-shell"><ScrollReveal className="contact-page__channels"><p className="section-kicker">{locale === "pt" ? "CANAIS PROFISSIONAIS" : "PROFESSIONAL CHANNELS"}</p><Stagger>{channels.map(({ href, label, value, icon: Icon }) => <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined} className="contact-channel"><span><Icon className="icon" /></span><div><small>{label}</small><strong>{value}</strong></div><b>↗</b></a>)}</Stagger></ScrollReveal><ScrollReveal className="contact-page__form"><p className="section-kicker">{locale === "pt" ? "ENVIE UMA MENSAGEM" : "SEND A MESSAGE"}</p><ContactForm /></ScrollReveal></section></div>;
}
