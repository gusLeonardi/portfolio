import type { Experience } from "@/lib/types";

export const experiences: Experience[] = [
  {
    organization: "Mayer Sistemas",
    role: { pt: "Estagiário de suporte", en: "Support Intern" },
    period: { pt: "Mar 2020 – Presente", en: "Mar 2020 – Present" },
    description: {
      pt: "Atendimento de chamados de help desk, configuração e manutenção de computadores, apoiando a continuidade da operação e a resolução de problemas do dia a dia.",
      en: "Handled Help Desk tickets, computer configuration, and maintenance, supporting operational continuity and day-to-day problem solving.",
    },
  },
  {
    organization: "Mayer Sistemas",
    role: { pt: "Estagiário de desenvolvimento", en: "Development Intern" },
    period: { pt: "Jul 2026 – Presente", en: "Jul 2026 – Present" },
    description: {
      pt: "Desenvolvimento e manutenção de sistemas com PHP, Scriptcase e bancos de dados relacionais; adequação do emissor de NFS-e ao padrão nacional, com geração e validação de XML, assinatura digital e integração fiscal. Também atuo no módulo de faturamento de energia solar, integrando faturamento e contas a receber, com validação e publicação de funcionalidades em produção.",
      en: "Developed and maintained systems with PHP, Scriptcase, and relational databases; adapted the NFS-e issuer to the national standard, including XML generation and validation, digital signatures, and fiscal integration. I also work on a solar energy billing module, integrating billing with accounts receivable, validating and publishing production features.",
    },
  },
];
