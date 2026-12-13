import type { LocalizedText } from "@/lib/types";

export type ProjectKind = "professional" | "academic";
export type ProjectMediaKind = "image" | "technical";

export interface ProjectCaseStudy {
  slug: string;
  name: string;
  kind: ProjectKind;
  featured?: boolean;
  category: LocalizedText;
  eyebrow: LocalizedText;
  summary: LocalizedText;
  context: LocalizedText;
  challenge: LocalizedText;
  contribution: LocalizedText;
  technologies: string[];
  image?: string;
  imageAlt?: LocalizedText;
  imageCaption?: LocalizedText;
  imageDimensions?: { width: number; height: number };
  mediaKind: ProjectMediaKind;
  video?: string;
  videoPoster?: string;
  githubUrl?: string;
  demoUrl?: string;
  highlights: LocalizedText[];
}

const text = (pt: string, en: string): LocalizedText => ({ pt, en });

export const projectCaseStudies: ProjectCaseStudy[] = [
  {
    slug: "physio-hub", name: "Physio-HUB", kind: "academic", featured: true,
    category: text("Projeto acadêmico · Cliente real", "Academic project · Real client"),
    eyebrow: text("Gestão para uma clínica de fisioterapia", "Management for a physiotherapy clinic"),
    summary: text("Uma experiência digital para organizar a rotina clínica, conectando pessoas, agenda e cuidado.", "A digital experience for organizing clinical routines, connecting people, schedules, and care."),
    context: text("Desenvolvido em equipe no curso de Engenharia de Software da PUC Minas e entregue para um cliente real.", "Developed as a team project in PUC Minas' Software Engineering course and delivered to a real client."),
    challenge: text("O sistema precisava atender diferentes perfis, organizar agendamentos, evitar conflitos de horário e apoiar a comunicação da clínica.", "The system had to serve different roles, organize appointments, prevent schedule conflicts, and support the clinic's communication."),
    contribution: text("Projeto desenvolvido em equipe. A contribuição individual específica será detalhada após confirmação das informações publicáveis.", "Team project. The specific individual contribution will be detailed after the publishable information is confirmed."),
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express", "Prisma", "PostgreSQL", "GitHub Actions"],
    image: "/images/projects/physio-hub.png", imageAlt: text("Tela real do Physio-HUB", "Real Physio-HUB interface"), mediaKind: "image", video: "/videos/physio-hub-demo.mp4", videoPoster: "/images/projects/physio-hub-poster.jpg",
    githubUrl: undefined, demoUrl: undefined,
    highlights: [text("Perfis de paciente, cuidador, fisioterapeuta e recepção", "Patient, caregiver, physiotherapist, and reception roles"), text("Gestão de agendamentos e conflitos de horários", "Appointment and schedule-conflict management"), text("Lembretes, notificações e controle de acesso por perfil", "Reminders, notifications, and role-based access control")],
  },
  {
    slug: "emissor-nfse", name: "Emissor Nacional de NFS-e", kind: "professional",
    category: text("Estudo de caso profissional", "Professional case study"), eyebrow: text("Integração fiscal", "Fiscal integration"),
    summary: text("Adequação de um emissor de NFS-e ao padrão nacional, preservando a operação fiscal e financeira existente.", "Adapting an NFS-e issuer to the national standard while preserving the existing fiscal and financial operation."),
    context: text("Trabalho profissional desenvolvido com PHP, Scriptcase e MySQL em um sistema empresarial real.", "Professional work developed with PHP, Scriptcase, and MySQL in a real enterprise system."),
    challenge: text("A mudança envolveu geração e validação de XML, assinatura digital XMLDSig, comunicação com serviços nacionais e geração de DANFSE.", "The change involved XML generation and validation, XMLDSig digital signatures, communication with national services, and DANFSE generation."),
    contribution: text("Atuação na adequação do emissor, validação em homologação e publicação de correções em produção, sem expor dados fiscais ou proprietários.", "Worked on adapting the issuer, validating it in a sandbox environment, and publishing production fixes without exposing fiscal or proprietary data."),
    technologies: ["PHP", "Scriptcase", "XML", "DOMDocument", "OpenSSL", "cURL", "MySQL"], image: "/images/projects/NFSe.png", imageAlt: text("Tela do emissor nacional de NFS-e sem dados fiscais preenchidos", "National NFS-e issuer screen with no filled fiscal data"), mediaKind: "image",
    highlights: [text("Geração e validação de XML", "XML generation and validation"), text("Assinatura digital XMLDSig", "XMLDSig digital signature"), text("Integração fiscal, DANFSE e módulo financeiro", "Fiscal integration, DANFSE, and finance module")],
  },
  {
    slug: "faturamento-solar", name: "Faturamento de Energia Solar", kind: "professional",
    category: text("Estudo de caso profissional", "Professional case study"), eyebrow: text("Regras de negócio e financeiro", "Business rules and finance"),
    summary: text("Automação do faturamento mensal de operações de energia solar, conectando contratos, leituras, faturas e recebíveis.", "Monthly billing automation for solar energy operations, connecting contracts, readings, invoices, and receivables."),
    context: text("Módulo empresarial desenvolvido e validado em uma aplicação de produção.", "An enterprise module developed and validated in a production application."),
    challenge: text("O domínio combina concessionárias, contratos, instalações, consumo, regras comerciais, emissão de PDF e integração financeira.", "The domain combines utilities, contracts, installations, consumption, commercial rules, PDF invoices, and financial integration."),
    contribution: text("Atuação no desenvolvimento do módulo, na integração com contas a receber, na baixa financeira e na validação em produção.", "Worked on the module, accounts receivable integration, financial settlement, and production validation."),
    technologies: ["PHP", "Scriptcase", "MySQL", "PDF", "Integração financeira"],
    image: "/images/projects/energia-solar.png",
    imageAlt: text("Interface do sistema de faturamento de energia solar com dados demonstrativos", "Solar energy billing system interface with demonstration data"),
    imageCaption: text("Interface do sistema com dados demonstrativos e informações anonimizadas.", "System interface with demonstration data and anonymized information."),
    imageDimensions: { width: 1672, height: 941 },
    mediaKind: "image",
    highlights: [text("Automação do faturamento mensal", "Monthly billing automation"), text("Gestão de contratos, instalações e leituras", "Contract, installation, and reading management"), text("Emissão de faturas em PDF e integração com contas a receber", "PDF invoice generation and accounts receivable integration")],
  },
  {
    slug: "jurisflow", name: "JurisFlow", kind: "academic", category: text("Legal tech + IA", "Legal tech + AI"), eyebrow: text("Gestão jurídica", "Legal management"),
    summary: text("Sistema de gestão jurídica que centraliza clientes, processos, documentos, agenda e consultas de jurisprudência.", "Legal management system centralizing clients, cases, documents, schedules, and case-law searches."),
    context: text("Sistema desenvolvido para um cliente real, com integração à IA generativa Gemini para revisão e resumos.", "System developed for a real client, with Gemini generative AI integration for review and summaries."),
    challenge: text("A solução reúne fluxos jurídicos, documentos e recursos de IA em uma experiência web construída em equipe.", "The solution brings legal workflows, documents, and AI features together in a team-built web experience."),
    contribution: text("A contribuição individual detalhada não está documentada nos dados atuais e não será presumida.", "The detailed individual contribution is not documented in the current data and will not be assumed."),
    technologies: ["React", "TypeScript", "Vite", "Java", "PostgreSQL", "Docker", "Gemini API"], image: "/images/projects/jurisflow.png", imageAlt: text("Interface real do JurisFlow", "Real JurisFlow interface"), mediaKind: "image",
    githubUrl: "https://github.com/gusLeonardi/plf-es-2026-1-ti3-5533100-jurisflow", highlights: [text("Clientes, processos e documentos", "Clients, cases, and documents"), text("Agenda e consultas de jurisprudência", "Schedules and case-law searches"), text("Revisão e resumos com Gemini", "Review and summaries with Gemini")],
  },
  {
    slug: "bibliotech", name: "Bibliotech", kind: "academic", category: text("Gestão de biblioteca", "Library management"), eyebrow: text("Acervo e circulação", "Collection and circulation"),
    summary: text("Sistema web para apoiar a gestão de biblioteca e o acesso ao acervo.", "A web system supporting library management and access to its collection."),
    context: text("A interface reúne consulta de materiais, empréstimos, reservas, recursos digitais e cadastro de usuários.", "The interface brings together material search, loans, reservations, digital resources, and user records."),
    challenge: text("A experiência precisava organizar diferentes fluxos de acervo e circulação em componentes claros e reutilizáveis.", "The experience needed to organize different collection and circulation flows into clear, reusable components."),
    contribution: text("A contribuição individual detalhada não está documentada nos dados atuais e não será presumida.", "The detailed individual contribution is not documented in the current data and will not be assumed."),
    technologies: ["React", "Node.js", "Java", "Spring Boot", "TypeScript", "MySQL"], image: "/images/projects/bibliotech.png", imageAlt: text("Interface real do Bibliotech", "Real Bibliotech interface"), mediaKind: "image",
    githubUrl: "https://github.com/gusLeonardi/bibliotech", highlights: [text("Consulta de livros e materiais", "Book and material search"), text("Empréstimos e reservas", "Loans and reservations"), text("Usuários e controle de multas", "Users and fine control")],
  },
];

export const getProjectCaseStudy = (slug: string) => projectCaseStudies.find((project) => project.slug === slug);
export const projectsByKind = (kind: ProjectKind) => projectCaseStudies.filter((project) => project.kind === kind);
