# Portfólio Profissional

Portfólio profissional bilíngue (**Português/Inglês**) e responsivo,
desenvolvido para o **Laboratório 1 da disciplina Projeto de Software
--- Engenharia de Software, PUC Minas**.

O site apresenta informações profissionais, projetos desenvolvidos,
experiências e formas de contato. A aplicação também possui alternância
entre tema claro e escuro e formulário de contato com envio de e-mail
por meio de uma API própria.

## 🌐 Site publicado

**Portfólio:** https://portfolio-delta-liart-63.vercel.app

## 🎨 Protótipo

Os wireframes e o protótipo da interface foram desenvolvidos no Figma.

**Figma:**
https://www.figma.com/design/DV5dIJR6QSNuIARWeF3Suw/Prototipo-Portfolio?node-id=0-1

## 👥 Equipe

-   Felipe Costa
-   Sofia Fernandes
-   Arthur Martins
-   Gustavo Leonardi

> Cada integrante possui seu próprio portfólio e repositório,
> compartilhando apenas a estrutura e os componentes-base desenvolvidos
> pela equipe.

## 🚀 Funcionalidades

-   Interface bilíngue em Português e Inglês;
-   Tema claro e escuro;
-   Layout responsivo para diferentes tamanhos de tela;
-   Hero cinematográfica com OrbitalSphere e animações respeitando reduced motion;
-   Página **Sobre Mim** com apresentação, áreas de atuação e objetivos
    profissionais;
-   Página **Projetos** com estudos de caso profissionais e acadêmicos;
-   Página de estudo individual para cada projeto;
-   Tecnologias utilizadas em cada projeto;
-   Links para repositórios públicos dos projetos, quando disponíveis;
-   Imagens dos projetos em funcionamento;
-   Página **Experiências** com histórico profissional;
-   Página **Contato** com e-mail, WhatsApp, LinkedIn e GitHub;
-   Formulário de contato com validação;
-   Envio de e-mails pelo back-end utilizando Resend;
-   Proteção contra spam utilizando honeypot, validação server-side e rate limiting;
-   Identidade visual oficial Zeus GL no Header, Footer, favicon e manifest.

## 🛠️ Tecnologias

-   **Next.js** --- framework React full-stack com App Router e API
    Routes.
-   **React** --- biblioteca para construção das interfaces.
-   **TypeScript** --- tipagem estática.
-   **Tailwind CSS** --- estilização, responsividade e temas
    claro/escuro.
-   **Resend** --- envio de e-mails pelo formulário de contato.
-   **Motion** e **GSAP** --- microinterações e sequências vinculadas à rolagem.
-   **Simple Icons** --- ícones das tecnologias.
-   **Vercel** --- hospedagem e deploy da aplicação.

## 📦 Principais dependências

-   Next.js
-   React
-   React DOM
-   TypeScript
-   Tailwind CSS
-   Resend

As versões utilizadas podem ser consultadas no arquivo `package.json`.

## 📁 Estrutura de diretórios

``` text
src/
├── app/
│   ├── page.tsx
│   ├── projetos/
│   ├── experiencias/
│   ├── contato/
│   └── api/
│       └── contact/
├── components/
├── context/
├── data/
└── lib/
```

## 💻 Como executar localmente

### Pré-requisitos

-   Node.js 20 ou superior
-   npm
-   Git

### 1. Clone o repositório

``` bash
git clone https://github.com/gusLeonardi/portfolio.git
cd portfolio
```

### 2. Instale as dependências

``` bash
npm install
```

### 3. Configure o formulário de contato

Crie um arquivo `.env.local` na raiz do projeto:

``` env
NEXT_PUBLIC_SITE_URL=https://seu-dominio.vercel.app
RESEND_API_KEY=sua_chave_do_resend
CONTACT_EMAIL_TO=seu_email
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```

> Nunca envie o arquivo `.env.local` ou sua `RESEND_API_KEY` para o
> GitHub.

### 4. Execute a aplicação

``` bash
npm run dev
```

Acesse `http://localhost:3000`.

## 🔧 Outros comandos

``` bash
npm run build
npm run start
npm run lint
```

## 📸 Capturas de tela

| Sobre mim | Projetos |
| --- | --- |
| ![Página Sobre Mim](./docs/screenshots/sobre-mim.jpg) | ![Página Projetos](./docs/screenshots/projetos.jpg) |

| Experiências | Contato |
| --- | --- |
| ![Página Experiências](./docs/screenshots/experiencias.jpg) | ![Página Contato](./docs/screenshots/contato.jpg) |

## ☁️ Deploy

A aplicação está hospedada na **Vercel** e integrada ao repositório do
GitHub. Novos commits enviados para a branch de produção geram
automaticamente um novo deploy.

**Aplicação publicada:** https://portfolio-delta-liart-63.vercel.app

Para SEO correto e o formulário funcionar em produção, configure na Vercel:

``` env
NEXT_PUBLIC_SITE_URL
RESEND_API_KEY
CONTACT_EMAIL_TO
UPSTASH_REDIS_REST_URL
UPSTASH_REDIS_REST_TOKEN
```

`UPSTASH_REDIS_REST_URL` e `UPSTASH_REDIS_REST_TOKEN` são recomendados para
rate limiting distribuído entre instâncias serverless. Sem eles, o endpoint
usa apenas um fallback best-effort em memória.

## ✅ Validação antes da publicação

``` bash
npm run lint
npm run build
npm audit --omit=dev
git diff --check
```

A rota `/design-preview` é exclusiva para desenvolvimento e é bloqueada em
produção. O arquivo `.env.local` nunca deve ser versionado.

## 📚 Projeto acadêmico

Projeto desenvolvido para a disciplina **Projeto de Software**, do curso
de **Engenharia de Software da PUC Minas**, como parte do Laboratório 1
--- Portfólio Profissional.
