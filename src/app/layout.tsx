import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/context/providers";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { siteConfig } from "@/data/content";

const sans = Geist({ variable: "--font-sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const description = "Portfólio de Gustavo Leonardi: engenharia de software, desenvolvimento full-stack e integração de sistemas.";

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: { default: `${siteConfig.name} — Software Engineering`, template: `%s · ${siteConfig.name}` },
  description,
  alternates: siteUrl ? { canonical: "/" } : undefined,
  openGraph: { type: "website", locale: "pt_BR", title: `${siteConfig.name} — Software Engineering`, description, siteName: siteConfig.name, url: siteUrl, images: [{ url: "/images/projects/physio-hub-poster.jpg", width: 1920, height: 1080, alt: "Physio-HUB" }] },
  twitter: { card: "summary_large_image", title: `${siteConfig.name} — Software Engineering`, description, images: ["/images/projects/physio-hub-poster.jpg"] },
  icons: { icon: [{ url: "/images/brand/gl-dark.svg", type: "image/svg+xml", media: "(prefers-color-scheme: dark)" }, { url: "/images/brand/gl-light.svg", type: "image/svg+xml", media: "(prefers-color-scheme: light)" }], shortcut: "/images/brand/gl-light.svg", apple: [{ url: "/images/brand/gl-light.svg", type: "image/svg+xml" }] },
  manifest: "/site.webmanifest",
  robots: { index: true, follow: true },
};

const personSchema = { "@context": "https://schema.org", "@type": "Person", name: siteConfig.name, jobTitle: siteConfig.role.en, email: `mailto:${siteConfig.email}`, url: siteUrl, image: "/images/brand/zeus-logo.webp", sameAs: [siteConfig.github, siteConfig.linkedin] };

export default function RootLayout({ children }: LayoutProps<"/">) {
  const year = new Date().getFullYear();
  return <html lang="pt-BR" className={`${sans.variable} ${mono.variable}`}><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} /><Providers><Header/><main>{children}</main><Footer year={year}/></Providers></body></html>;
}
