# Plano de Retrofit — Portfólio Gustavo Leonardi

> Documento de auditoria e planejamento. Nesta etapa, nenhum componente, estilo, dado, rota ou configuração existente foi alterado.

## 1. Resumo executivo

O projeto atual é um portfólio Next.js moderno, pequeno e funcional, baseado no App Router, React Server/Client Components, TypeScript e Tailwind CSS v4. A base já possui uma separação razoável entre páginas, componentes, dados e contextos, além de uma integração funcional de contato via Route Handler e Resend.

O principal gap não é estrutural: é a distância entre a linguagem visual premium da referência e a experiência atual. Hoje há uma homepage editorial com fotografia, cards e uma animação de entrada simples, mas ainda não existe uma narrativa cinematográfica orientada por rolagem, esfera tridimensional vazada, revelações progressivas, mídia em vídeo ou uma composição de projetos que diferencie trabalhos profissionais de acadêmicos.

O retrofit deve preservar as rotas e os contratos existentes, evoluindo a homepage e as páginas internas sem transformar a interface em um template genérico. O conteúdo deve ser revisado antes de ser exibido publicamente, especialmente em projetos de clientes reais.

## 2. Estado do Git e escopo desta etapa

- Branch de trabalho criada com segurança: `feature/portfolio-retrofit`.
- Branch principal não foi alterada.
- Estado inicial verificado: `main` estava alinhada a `origin/main` no commit `322434f`.
- Alteração pré-existente preservada: diretório não rastreado `references/`, contendo `references/portfolio-premium-v2.html`.
- Nenhuma operação destrutiva foi executada.
- Único arquivo planejado para esta entrega: `docs/RETROFIT_PLAN.md`.

## 3. Auditoria técnica

### 3.1 Arquitetura atual

O projeto usa a estrutura de `src/app` do App Router:

```text
src/
├── app/
│   ├── page.tsx                 # Homepage
│   ├── projetos/page.tsx       # Listagem de projetos
│   ├── experiencias/page.tsx    # Linha do tempo profissional
│   ├── contato/page.tsx         # Canais e formulário
│   ├── api/contact/route.ts     # POST de contato via Resend
│   ├── layout.tsx               # Metadata, fontes, providers e chrome global
│   └── globals.css              # Tokens, layout e responsividade
├── components/                  # Componentes de navegação, mídia, ícones e formulário
├── context/                     # Tema e idioma
├── data/                        # Conteúdo e configuração do site
└── lib/                         # Tipos e formatação de datas
```

As páginas de interface são Client Components porque consomem os contextos de idioma e tema. O `layout.tsx` continua sendo o ponto Server Component que define metadata, fontes e a composição global `Providers > Header + main + Footer`.

### 3.2 Dependências e versões

Dependências declaradas em `package.json`:

| Dependência | Versão declarada | Uso observado |
|---|---:|---|
| `next` | `16.3.1` | App Router, build, `next/image`, fontes e Route Handler |
| `react` | `19.2.8` | UI e hooks |
| `react-dom` | `19.2.8` | Renderização |
| `resend` | `^6.20.0` | Envio do formulário no servidor |
| `tailwindcss` | `^4` | Utilitários e tema CSS |
| `@tailwindcss/postcss` | `^4` | Integração PostCSS |
| `typescript` | `^5` | Tipagem e checagem do build |
| `eslint` | `^9` | Lint |
| `eslint-config-next` | `16.3.1` | Regras Next.js |
| `@types/node` / `@types/react` / `@types/react-dom` | `^20` / `^19` / `^19` | Tipos |

Não há `motion`, `gsap`, `ScrollTrigger`, biblioteca de ícones externa, biblioteca de testes ou dependência de vídeo declarada. A recomendação é adicionar somente uma biblioteca de animação, escolhida após um spike visual; não adicionar Motion e GSAP por padrão.

### 3.3 Rotas e funcionalidades

Rotas atuais:

| Rota | Renderização atual | Responsabilidade |
|---|---|---|
| `/` | Estática/prerenderizada | Hero, fotografia, projetos em destaque, sobre, competências e CTA |
| `/projetos` | Estática/prerenderizada | Grade de todos os projetos, tecnologias e links |
| `/experiencias` | Estática/prerenderizada | Linha do tempo de experiências |
| `/contato` | Estática/prerenderizada | Canais de contato e formulário |
| `/api/contact` | Dinâmica sob demanda | Validação, honeypot e envio por Resend |

Funcionalidades preservadas que não podem regredir:

- Navegação entre as quatro rotas com `next/link`.
- Menu mobile com estado aberto/fechado.
- Alternância PT/EN persistida em `localStorage` pela chave `portfolio-locale`.
- Alternância claro/escuro persistida em `localStorage` pela chave `portfolio-theme`, com fallback para preferência do sistema.
- Imagens otimizadas com `next/image`.
- Links para GitHub, LinkedIn, e-mail e WhatsApp.
- Validação client-side e server-side do contato.
- Honeypot `company` contra spam básico.
- Envio de texto por Resend usando `RESEND_API_KEY` e `CONTACT_EMAIL_TO`.
- Compatibilidade de leitura com `prefers-reduced-motion` já iniciada no CSS.

### 3.4 Inventário de componentes reutilizáveis

- `Header`: navegação, indicação de rota ativa, menu mobile e controles globais.
- `Footer`: assinatura, direitos e links sociais.
- `ContactForm`: campos, validação, estados `idle/sending/success/error` e chamada da API.
- `ProjectMedia`: encapsula `next/image`, `alt`, `sizes` e qualidade da mídia.
- `LanguageToggle`: troca PT/EN e expõe label acessível.
- `ThemeToggle`: troca tema e expõe label acessível.
- `icons.tsx`: ícones SVG inline sem dependência externa.
- `Providers`: composição dos providers de idioma e tema.

O futuro retrofit deve extrair apenas padrões que realmente se repitam: por exemplo, `Reveal`, `ProjectShowcase`, `Orb`, `MediaFrame` e `SectionMarker`. A extração deve evitar componentes excessivamente genéricos e manter o conteúdo em `src/data`.

### 3.5 Estado, contextos e internacionalização

O tema e o idioma usam `useSyncExternalStore`, listeners próprios, `localStorage` e sincronização por evento `storage`. O idioma também atualiza `document.documentElement.lang` para `pt-BR` ou `en`.

O conteúdo bilíngue está concentrado em `src/data/content.ts`, `src/data/projects.ts` e `src/data/experiences.ts`, com o tipo `LocalizedText` em `src/lib/types.ts`. A modelagem é simples e adequada ao volume atual, mas deve ser mantida consistente no retrofit: toda nova string visível precisa ter PT e EN, inclusive `aria-label`, estados de carregamento, vídeo e mensagens de erro.

Pontos de atenção:

- O conteúdo atual aparece no terminal com sinais de possível mojibake em alguns textos acentuados; antes da implementação deve ser verificado se é apenas codificação do terminal ou se há bytes incorretos nos arquivos.
- A homepage usa uma lista local de stack que inclui `Inteligência Artificial`; Python não aparece nela, o que deve ser preservado.
- A referência contém textos conceituais e dados ilustrativos; eles não devem ser copiados como fatos do portfólio.

### 3.6 Tema, CSS e responsividade atuais

`src/app/globals.css` define tokens CSS para tema claro e escuro, integração Tailwind v4, tipografias Manrope/IBM Plex Mono, layout da homepage, cards, formulários, breakpoints em 900px e 720px e fallback de movimento reduzido.

O design atual é editorial e verde, com:

- header sticky com blur;
- hero em duas colunas com retrato em moldura arqueada;
- strip de tecnologias;
- grid de três projetos na homepage;
- banda de sobre mim;
- nuvem de skills;
- CTA final verde;
- páginas internas com utilitários Tailwind e CSS complementar.

Há uma mistura intencional, porém difícil de governar, entre classes utilitárias nas páginas internas e CSS global com nomes sem escopo. A arquitetura proposta deve centralizar tokens e componentes visuais, evitando duplicar decisões de espaçamento, cor, raio e transição.

### 3.7 Conteúdo e ativos

Ativos atuais:

- `public/images/Profile.png` — fotografia usada no hero.
- `public/images/projects/physio-hub.png`.
- `public/images/projects/jurisflow.png`.
- `public/images/projects/bibliotech.png`.
- `public/images/projects/NFSe.png`.
- `public/images/projects/.gitkeep`.

Os projetos cadastrados hoje são JurisFlow, Physio-HUB, Bibliotech e Emissor NFSe. Ainda não há cadastro para Sistema de Faturamento Solar nem Módulo de Seguros, e não há vídeo demonstrativo no repositório. O plano deve prever slots para esses ativos sem inventar imagens, métricas, URLs ou resultados.

### 3.8 Formulário de contato e Resend

`src/components/contact-form.tsx` envia JSON para `/api/contact`. O Route Handler:

1. interpreta o JSON;
2. faz trim dos campos;
3. encerra silenciosamente entradas com honeypot preenchido;
4. valida nome, e-mail e mensagem com mínimo de 10 caracteres;
5. exige `RESEND_API_KEY` e `CONTACT_EMAIL_TO` no servidor;
6. envia e-mail por `onboarding@resend.dev`, com `replyTo` do visitante;
7. retorna `200`, `400`, `502`, `503` ou `500` conforme o caso.

Melhorias planejadas, sem alterar o contrato externo:

- manter segredos exclusivamente no servidor e documentar variáveis na Vercel;
- considerar limite de tamanho dos campos, timeout e rate limiting compatível com Vercel;
- melhorar mensagens acessíveis com `aria-invalid`, `aria-describedby`, região de status e foco após erro/sucesso;
- avaliar domínio remetente verificado no Resend antes da produção;
- não registrar corpo, e-mail ou mensagem do visitante nos logs;
- manter o honeypot e adicionar uma estratégia anti-abuso proporcional ao volume, sem degradar o formulário.

### 3.9 SEO, acessibilidade, desempenho e deploy

SEO atual: existe `metadata` global com título, descrição e favicon, mas não há metadata específica por rota, Open Graph/Twitter, canonical, sitemap ou robots explícitos. A proposta é evoluir o metadata no App Router e gerar os arquivos de convenção apenas quando houver conteúdo real para preenchê-los.

Acessibilidade atual: há `alt` localizado em imagens, labels de formulário e labels dos controles, além de `prefers-reduced-motion`. Ainda faltam auditorias de foco visível, hierarquia de headings, estados de formulário, semântica do menu mobile, contraste nos dois temas, descrição de mídia e comportamento de teclado da esfera/interações.

Desempenho atual: `next/image` é usado corretamente, mas as imagens têm qualidade 90 e a foto é pesada. A futura seção de vídeo precisa usar poster, carregamento sob demanda e `preload="metadata"` ou `none`, sem autoplay com áudio. Animações devem priorizar `transform` e `opacity`, evitar trabalho por frame em React e não manter listeners ativos quando a seção não está visível.

Deploy: o README documenta Vercel e as variáveis do Resend. O build atual produz páginas estáticas para a interface e mantém `/api/contact` dinâmico, compatível com a Vercel. Não há configuração de domínio/canonical ou pipeline de testes no repositório; isso deve entrar na validação final.

## 4. Leitura da referência `portfolio-premium-v2.html`

A referência é um conceito estático em um único HTML, sem framework ou dependências externas. Os elementos que devem orientar o retrofit, sem copiar identidade ou textos, são:

- fundo escuro com grade discreta e iluminação radial controlada pelo ponteiro;
- navegação fixa/translúcida com baixo contraste e separadores finos;
- hero de viewport quase integral com tipografia muito grande, espaçada e compacta;
- esfera vazada composta por 14 anéis CSS com `transform-style: preserve-3d` e rotação contínua;
- apresentação em duas colunas com texto e fotografia;
- projetos em seções altas, cada uma com mídia em perspectiva e tilt por ponteiro;
- revelação por `IntersectionObserver`, usando opacidade e deslocamento vertical;
- contato como fechamento da narrativa, com iluminação ambiental;
- media queries móveis que removem a perspectiva e empilham conteúdo;
- `prefers-reduced-motion` que desliga animações, transições e rolagem suave.

A referência também possui um seletor local de foto e telas de dashboard com dados ilustrativos. Esses dois comportamentos não devem ser adotados literalmente: a aplicação deve usar a fotografia já autorizada e mídias reais do portfólio, e nunca apresentar métricas ou telas fictícias como fatos.

## 5. Arquitetura visual e técnica proposta

### 5.1 Estrutura de experiência

Manter as rotas públicas atuais e concentrar a narrativa premium em `/`:

1. Header global minimalista com assinatura tipográfica “Gustavo Leonardi”, navegação, idioma e tema.
2. Hero imersivo com esfera vazada, mensagem de posicionamento e fotografia integrada.
3. Introdução curta sobre Engenharia de Software e atuação em sistemas reais.
4. Projetos profissionais, com NFS-e, Faturamento Solar e Seguros, em composição de destaque.
5. Physio-HUB como case acadêmico principal, com área de vídeo demonstrativo quando o arquivo estiver disponível.
6. Projetos acadêmicos complementares: JurisFlow e Bibliotech.
7. Experiência, competências e contato como seções narrativas ou páginas acessíveis pelos mesmos links existentes.
8. Footer com links e contexto mínimo.

Os dados continuam em `src/data`, mas o modelo de projeto deverá suportar, quando implementado, `kind` (`professional`/`academic`), `featured`, `video`, `videoPoster`, `disclaimer` e links opcionais. Nenhum campo deve ser preenchido com informação não confirmada.

### 5.2 Esfera tridimensional

Implementar a esfera como componente visual decorativo e não como canvas obrigatório: anéis posicionados via CSS 3D, `aria-hidden="true"`, sem texto essencial dentro dela e com fallback estático para navegadores ou usuários que reduzam movimento. A quantidade de anéis pode ser calibrada em CSS/JS, mas deve permanecer leve em mobile.

O componente deve:

- não capturar ponteiro nem bloquear links;
- respeitar `prefers-reduced-motion` antes de iniciar o loop;
- reduzir intensidade ou congelar ao sair da viewport;
- evitar filtros caros e sombras excessivas;
- ter contraste suficiente apenas como elemento decorativo, sem competir com a leitura.

### 5.3 Fotografia e mídia real

Reutilizar `public/images/Profile.png` com `next/image`, `sizes` coerente, `quality` calibrada por teste visual e `object-position` revisado. Para projetos, preservar `ProjectMedia` como ponto de extensão para imagem, vídeo e poster.

O Physio-HUB deve ter um bloco de vídeo acessível, mas o plano não inclui fabricar ou buscar vídeo. A implementação só deve ativá-lo quando um arquivo ou URL fornecido pelo usuário estiver disponível, com poster, controles nativos, legenda/transcrição quando necessário e fallback para a imagem atual.

## 6. Estratégia de animações

### Princípios

- Animação serve à hierarquia e à orientação, não à decoração contínua.
- Preferir `transform`, `opacity` e propriedades compositoras.
- Usar `IntersectionObserver` ou abstração equivalente para revelar conteúdo apenas quando necessário.
- Evitar parallax agressivo, scroll hijacking, autoplay com áudio e transições que atrasem navegação.
- Toda animação deverá ter estado final imediatamente legível e funcionar sem JavaScript quando possível.

### Biblioteca recomendada

Começar com Motion para entradas, presença e transformações pontuais em React. Considerar GSAP + ScrollTrigger somente se o storyboard final exigir sequências pinadas, scrub preciso ou timelines complexas impossíveis de manter com CSS/Motion. Não instalar as duas bibliotecas sem uma necessidade comprovada; a decisão será registrada após um spike pequeno.

Se GSAP for escolhido, limitar seu uso a um módulo de animação client-only, registrar cleanup de contextos e desativar ScrollTrigger sob `prefers-reduced-motion`. Se Motion for escolhido, manter variants e transições curtas, sem espalhar lógica de animação por todos os componentes.

### Mapa de interações

| Área | Comportamento | Fallback |
|---|---|---|
| Hero | Entrada escalonada de eyebrow, título, descrição e CTA; esfera em rotação lenta | Conteúdo visível; esfera congelada |
| Esfera | Rotação contínua e, opcionalmente, resposta muito sutil ao ponteiro | Sem interação em touch/reduced motion |
| Seções | Revelação ao entrar na viewport | Opacidade 1 e transform none |
| Projetos | Pequena profundidade/tilt apenas em pointer fine; foco e hover com transição curta | Card plano em touch/teclado |
| Physio-HUB | Entrada do poster e controles; vídeo sem autoplay agressivo | Imagem estática e link para assistir |
| Header | Mudança discreta de fundo/borda no scroll | Header sempre legível |
| CTA e links | Hover/focus com deslocamento mínimo, cor e underline | Foco visível sem movimento |

## 7. Estratégia de responsividade

- Mobile-first, com largura de leitura confortável e áreas de toque de pelo menos 44px.
- Hero em uma coluna; esfera menor e fotografia abaixo ou em composição sobreposta sem cobrir texto.
- Desativar perspectiva/tilt e parallax em touch, telas pequenas e reduced motion.
- Projetos em fluxo vertical; priorizar título, contexto, imagem/poster e ação antes de tags secundárias.
- Vídeo com proporção estável, poster rápido e controles acessíveis.
- Header mobile com menu sem prender o scroll; fechar ao navegar e suportar Escape.
- Testar, no mínimo, 320px, 375px, 768px, 1024px, 1440px e telas ultrawide.
- Validar landscape mobile e zoom de 200% sem perda de conteúdo ou sobreposição.
- Manter PT/EN em ambos os idiomas, verificando que strings mais longas não quebram a composição.

## 8. Dependências recomendadas

| Dependência | Decisão | Justificativa |
|---|---|---|
| Motion (`motion`) | Recomendada como primeira opção | Entradas, reveal e microinterações com API React consistente e menor complexidade que uma timeline global |
| GSAP + `ScrollTrigger` | Condicional | Adicionar apenas se o storyboard exigir scrub/pinning avançado; é mais poderoso, mas aumenta peso e responsabilidade de cleanup |
| Biblioteca externa de ícones | Não recomendada | O projeto já possui SVGs próprios suficientes; evita dependência e mudanças visuais inesperadas |
| Player de vídeo | Não recomendado inicialmente | `<video>` nativo cobre poster, controles, track e fallback; adicionar player apenas diante de requisito real |
| Analytics/heatmap | Fora desta etapa | Exige decisão de privacidade, consentimento e objetivo mensurável |

Antes de instalar qualquer dependência, rodar `npm ls`, verificar compatibilidade com Next 16/React 19, avaliar bundle e registrar a decisão no PR.

## 9. Plano de implementação por etapas

### Etapa 0 — Aprovação e preparação

- Aprovar este documento.
- Confirmar quais imagens, vídeos, links e textos podem ser publicados.
- Confirmar se projetos profissionais podem ser nomeados e em que nível de detalhe.
- Escolher Motion ou GSAP após spike visual mínimo.

### Etapa 1 — Fundação e conteúdo

- Normalizar encoding e conteúdo PT/EN.
- Revisar tipos de projeto e separar profissional/acadêmico.
- Adicionar apenas os dados confirmados de Faturamento Solar e Módulo de Seguros.
- Definir tokens visuais, breakpoints e contrato de mídia.
- Corrigir/expandir metadata, canonical, Open Graph, sitemap e robots quando houver URL canônica.

### Etapa 2 — Sistema visual

- Reorganizar `globals.css` em tokens e camadas previsíveis.
- Construir shell de navegação, assinatura temporária e componentes de seção.
- Implementar esfera vazada, fotografia e mídia responsiva.
- Preservar os controles de tema, idioma, menu e os contratos de navegação.

### Etapa 3 — Narrativa da homepage

- Reestruturar hero, apresentação, projetos e CTA em fluxo cinematográfico.
- Destacar Physio-HUB sem inventar resultados.
- Adicionar vídeo somente com asset fornecido e fallback de imagem.
- Implementar reveals, profundidade e microinterações com reduced motion.

### Etapa 4 — Páginas internas e contato

- Aplicar o mesmo sistema visual em `/projetos`, `/experiencias` e `/contato`.
- Manter URLs e informações existentes.
- Melhorar acessibilidade do formulário, estados e mensagens.
- Revisar Resend, rate limiting, remetente verificado e logs seguros.

### Etapa 5 — Qualidade e entrega

- Rodar lint, typecheck/build, auditoria de acessibilidade, Lighthouse e testes manuais.
- Validar mobile, desktop, temas, PT/EN, teclado e reduced motion.
- Revisar conteúdo contra exposição indevida e contra métricas inventadas.
- Fazer revisão visual com screenshots e revisão de diff antes de qualquer publicação.

## 10. Riscos técnicos e mitigação

| Risco | Impacto | Mitigação |
|---|---|---|
| Animações pesadas no mobile | Alto | CSS compositor, pausa fora da viewport, sem tilt em touch, orçamento de performance |
| ScrollTrigger/pinning prejudicar leitura | Alto | Usar somente em trechos curtos, fallback estático e teste com teclado/zoom |
| Hidratação por tema/idioma persistidos | Médio | Preservar `useSyncExternalStore`, validar primeiro paint e evitar conteúdo essencial dependente de estado tardio |
| Vídeo grande ou sem poster | Alto | Asset otimizado, poster, carregamento tardio, controles e fallback de imagem |
| Informações de clientes expostas | Alto | Revisão/aprovação de texto, anonimização e remoção de detalhes internos |
| Dados ilustrativos confundidos com métricas reais | Alto | Não usar dashboards fictícios; rotular claramente conceitos ou preferir mídia real |
| E-mail abusado via endpoint público | Médio/alto | Limites, rate limiting compatível com Vercel, honeypot e observabilidade sem PII |
| Contraste insuficiente em dark/light | Médio | Testar WCAG AA e estados hover/focus nos dois temas |
| Dependências redundantes | Médio | Escolher Motion ou GSAP, medir bundle e não adicionar player/ícones sem necessidade |
| Conteúdo PT/EN inconsistente | Médio | Tipos localizados, checklist de todas as strings e revisão de comprimento |
| Regressão em rotas atuais | Alto | Smoke tests de todas as rotas e preservação de links/contratos |

## 11. Critérios de aceitação

- [ ] Apenas mudanças aprovadas são implementadas após esta etapa; nenhum componente atual é alterado antes da aprovação.
- [ ] As rotas `/`, `/projetos`, `/experiencias`, `/contato` e `/api/contact` continuam acessíveis.
- [ ] PT/EN, tema claro/escuro, menu mobile e formulário continuam funcionando.
- [ ] O hero contém a assinatura tipográfica temporária, esfera vazada animada e fotografia pessoal integrada.
- [ ] A esfera é decorativa, não bloqueia interação e respeita `prefers-reduced-motion`.
- [ ] A homepage tem revelação progressiva de texto/mídia e transições vinculadas à rolagem sem bloquear navegação.
- [ ] Projetos profissionais e acadêmicos são identificados sem inventar métricas ou funcionalidades.
- [ ] Physio-HUB recebe destaque e possui espaço de vídeo com poster/fallback quando o asset estiver disponível.
- [ ] Python não aparece como competência destacada.
- [ ] Imagens e vídeos são responsivos, otimizados e possuem texto alternativo/legendas ou transcrição quando aplicável.
- [ ] Navegação por teclado, foco visível, labels, headings, contraste e estados de formulário são aprovados.
- [ ] `prefers-reduced-motion` produz uma experiência completa e legível sem movimentos essenciais.
- [ ] SEO inclui metadata adequada e arquivos de descoberta coerentes com o domínio publicado.
- [ ] Lint, TypeScript/build e auditorias de acessibilidade/performance passam sem regressões relevantes.
- [ ] O deploy continua compatível com Vercel e os segredos do Resend não chegam ao cliente.

## 12. Checklist de validação final

### Git e escopo

- [ ] Branch de implementação é `feature/portfolio-retrofit` ou uma branch derivada aprovada.
- [ ] `main` não foi alterada nem publicada.
- [ ] Alterações pré-existentes foram preservadas.
- [ ] Diff não contém `.env.local`, segredos, arquivos gerados ou mídia não autorizada.

### Funcionalidade

- [ ] Homepage carrega com e sem JavaScript essencial para leitura.
- [ ] Todos os links internos e externos têm destino correto.
- [ ] Menu mobile abre, fecha, suporta teclado e não deixa overlay preso.
- [ ] Tema e idioma persistem após recarregar e sincronizam entre abas quando aplicável.
- [ ] Formulário valida cliente e servidor, mostra loading, sucesso e erro acessíveis.
- [ ] Honeypot continua funcionando e endpoint não expõe detalhes internos.

### Conteúdo e privacidade

- [ ] Textos profissionais foram aprovados pelo proprietário.
- [ ] Sistemas de clientes não revelam dados confidenciais.
- [ ] Não existem métricas, resultados, integrações ou funcionalidades inventadas.
- [ ] Projetos Solar e Seguros só aparecem com conteúdo fornecido/confirmado.
- [ ] Vídeo do Physio-HUB só é publicado com autorização e asset real.

### Visual e responsividade

- [ ] Hero, esfera, fotografia, projetos e CTA mantêm hierarquia em light/dark.
- [ ] Breakpoints de 320, 375, 768, 1024, 1440 e ultrawide foram revisados.
- [ ] Hover/tilt não é ativado de forma inadequada em touch.
- [ ] Não há overflow horizontal, CLS perceptível ou texto cortado em PT/EN.

### Acessibilidade e desempenho

- [ ] Lighthouse e auditoria automatizada não apontam regressões críticas.
- [ ] Contraste e foco atendem ao alvo WCAG AA definido para o projeto.
- [ ] Reduced motion remove rotação, tilt, parallax e reveals essenciais.
- [ ] Imagens têm dimensões/sizes corretos; vídeos têm poster e carregamento controlado.
- [ ] Build de produção e rota dinâmica de contato passam em ambiente equivalente à Vercel.

## 13. Verificações realizadas nesta auditoria

- `npm run lint`: concluído com sucesso, sem apontamentos.
- `npm run build`: concluído com sucesso em Next.js `16.3.1`; páginas de interface prerenderizadas e `/api/contact` dinâmica.
- Referência visual analisada: `references/portfolio-premium-v2.html`.
- Documentação local relevante do Next.js 16 consultada para estrutura do App Router, metadata, Route Handlers, deploy e variáveis de ambiente.

## 14. Etapa 02 — Design System e componentes globais

### Implementado

- Tokens CSS centralizados para background, superfícies, bordas, texto, accent azul, iluminação ambiental, sombras, espaçamentos, raios, easing, durações e larguras máximas.
- Tema escuro premium baseado em `#08090B`, `#101218`, `#181B22`, `#F5F5F7`, `#94A3B8` e `#4F8CFF`.
- Tema claro complementar em cinzas frios e azul profundo, sem inversão mecânica das cores escuras.
- Tipografia alterada para Geist + Geist Mono via `next/font`, mantendo o papel técnico do mono sem criar dependência adicional.
- Componentes globais reutilizáveis: `Container`, `Section`, `SectionHeading`, `Button`, `IconButton`, `TextLink`, `TechBadge`, `Divider`, `AmbientBackground`, `ProjectCard`, `ThemeSwitcher` e `LanguageSwitcher`.
- `Header` com transparência controlada, listener passivo de rolagem, estado `is-scrolled`, navegação existente e controles PT/EN/tema preservados.
- `Footer` refatorado para compartilhar o mesmo `Container`, tokens e tratamento de links externos.
- `ProjectCard` baseado nos projetos reais existentes, usando `next/image`, `alt` localizado e badges técnicos.
- Infraestrutura Motion para `TextReveal`, `ScrollReveal`, `Stagger`, `MagneticButton` e `Parallax`.
- Infraestrutura GSAP + ScrollTrigger encapsulada em `useScrollSequence`, com `gsap.context().revert()` no cleanup e bypass sob reduced motion.
- Hook `useReducedMotionPreference` baseado em `matchMedia`, com atualização quando a preferência do sistema muda.
- Rota temporária `/design-preview`, bloqueada em `NODE_ENV=production` com `notFound()`, contendo tokens, tipografia, botões, badges, estados, cards reais e exemplos Motion/GSAP.

### Dependências adicionadas

| Dependência | Versão instalada | Responsabilidade |
|---|---:|---|
| `motion` | `15.0.2` | Microinterações, entradas, reveal, stagger, parallax pontual e resposta magnética |
| `gsap` | `3.15.1` | Sequências vinculadas à rolagem via `ScrollTrigger` |

A instalação exigiu `--strict-ssl=false` porque o registry do ambiente retornou `UNABLE_TO_VERIFY_LEAF_SIGNATURE`. O `npm install` concluiu, mas reportou 14 vulnerabilidades já no grafo instalado; elas devem ser revisadas em etapa própria antes de qualquer release e não foram corrigidas automaticamente para evitar mudanças fora do escopo.

### Arquivos criados

- `src/components/container.tsx`
- `src/components/section.tsx`
- `src/components/section-heading.tsx`
- `src/components/button.tsx`
- `src/components/icon-button.tsx`
- `src/components/text-link.tsx`
- `src/components/tech-badge.tsx`
- `src/components/divider.tsx`
- `src/components/ambient-background.tsx`
- `src/components/project-card.tsx`
- `src/components/theme-switcher.tsx`
- `src/components/language-switcher.tsx`
- `src/components/motion-primitives.tsx`
- `src/components/gsap-scroll-demo.tsx`
- `src/hooks/use-reduced-motion.ts`
- `src/hooks/use-scroll-sequence.ts`
- `src/app/design-preview/page.tsx`

### Arquivos modificados

- `package.json` e `package-lock.json`: inclusão de `motion` e `gsap`.
- `src/app/globals.css`: tokens, tema claro/escuro, componentes globais, estados de foco e estilos da preview.
- `src/app/layout.tsx`: Geist e Geist Mono via `next/font`.
- `src/components/header.tsx`: Container, aliases dos switches e estado visual durante rolagem.
- `src/components/footer.tsx`: Container compartilhado, semântica de links externos e assinatura visual atualizada.

### Decisões técnicas

- Motion e GSAP não controlam o mesmo elemento: Motion fica nos primitives React; GSAP fica isolado no hook de sequência de scroll.
- A preview usa componentes e conteúdo real para revisão de proporção, mas não altera a Hero nem cria a esfera 3D, fotografia ou narrativa cinematográfica das próximas etapas.
- A esfera e o novo storytelling foram deliberadamente adiados conforme o escopo aprovado.
- A rota de preview retorna 404 em produção; durante desenvolvimento pode ser acessada em `/design-preview`.
- Não foi adicionado player de vídeo, biblioteca de ícones ou dependência de analytics.

### Limitações conhecidas

- A rota ainda aparece na tabela de rotas durante `next build`, pois é um artefato de desenvolvimento dentro do App Router; em runtime de produção ela é encerrada com `notFound()`.
- A validação visual em navegador real, mobile, teclado e reduced motion ainda precisa ser feita antes de aprovar a etapa 03.
- A instalação reportou vulnerabilidades do npm; a investigação de cadeia de dependências fica fora do escopo desta etapa.
- As páginas definitivas ainda mantêm sua composição atual; os novos primitives estão prontos para serem adotados na etapa seguinte.

### Validação da etapa 02

- `npm run lint`: concluído sem erros após correção do render de conteúdo do `Button`.
- `npm run build`: concluído com sucesso; as rotas existentes continuam gerando e `/api/contact` segue dinâmica.
- Dependências verificadas com `npm ls motion gsap --depth=0`.

## 15. Etapa 03 — Hero cinematográfica e OrbitalSphere

### Implementado

- Homepage passou a usar uma Hero dedicada em `CinematicHero`, sem alterar as seções de Sobre Mim, experiências, projetos ou contato desta etapa.
- Composição de primeira viewport com nome Gustavo Leonardi, posicionamento profissional, CTA de projetos, CTA de contato, links sociais e indicador discreto de continuidade.
- `OrbitalSphere` independente e reutilizável com 14 anéis CSS 3D, `transform-style: preserve-3d`, eixos variados, inclinações, profundidade e iluminação azul controlada.
- Interação de cursor feita por CSS custom properties aplicadas diretamente no DOM, sem setState por frame; o retorno usa transição natural dos valores.
- Esfera adaptada ao tema claro com tokens de cor e glow específicos, sem virar esfera sólida ou ilustração 2D.
- Esfera pausa quando sai da viewport, quando a aba fica oculta ou quando `prefers-reduced-motion` está ativo.
- Coreografia de entrada com Motion: eyebrow, saudação, nome, descrição, CTAs, links sociais e visual entram em sequência curta e não bloqueante.
- Transição Hero → próxima seção com GSAP/ScrollTrigger atuando apenas na moldura externa da esfera, reduzindo escala, deslocando e diminuindo sua opacidade durante a rolagem.
- Iluminação da Hero acompanha suavemente o cursor via CSS variables e diminui durante a transição de scroll.
- Fallback para `prefers-reduced-motion` e `@media (scripting: none)`, mantendo conteúdo legível sem animação ou JavaScript.
- Layouts específicos para desktop, tablet e mobile, removendo a dependência de reduzir apenas a composição desktop.

### Arquivos criados

- `src/components/cinematic-hero.tsx`
- `src/components/orbital-sphere.tsx`

### Arquivos modificados

- `src/app/page.tsx`: substituição exclusiva do hero antigo por `CinematicHero` e âncora `#next-section` na faixa seguinte.
- `src/app/globals.css`: estilos da Hero, esfera CSS 3D, iluminação, coreografia responsiva e fallback sem JavaScript.
- `docs/RETROFIT_PLAN.md`: registro desta etapa, decisões, auditoria e limitações.

### Decisões técnicas

- A esfera utiliza CSS 3D, como na referência aprovada, sem Three.js ou dependências pesadas.
- Motion controla apenas entrada de componentes; GSAP controla apenas escala/posição/opacidade da moldura durante o scroll. O elemento visual animado pelo loop contínuo permanece independente.
- O movimento de cursor usa listeners nativos com cleanup e escreve CSS variables no nó da esfera, evitando re-renderizações contínuas do React.
- O loop da esfera usa `IntersectionObserver` e `visibilitychange` para suspender trabalho fora da viewport ou com a aba inativa.
- O indicador de continuidade é um link real para `#next-section`, permitindo navegação por teclado e sem scroll hijacking.
- A fotografia pessoal foi deliberadamente mantida fora desta etapa, conforme os limites aprovados.

### Auditoria de dependências

As auditorias foram executadas sem correções automáticas. O registry exigiu `--strict-ssl=false` por `UNABLE_TO_VERIFY_LEAF_SIGNATURE`.

`npm audit` — 14 vulnerabilidades no total:

- 2 críticas
- 5 altas
- 7 moderadas
- 0 baixas

O principal risco de produção é `next@16.3.1`, com 1 vulnerabilidade crítica direta e correção indicada pelo npm para `16.5.1`. Também aparecem `sharp` (2 altas), `source-map-js` (1 alta) e dependências transitivas de tooling como `cross-spawn`, `brace-expansion`, `js-yaml`, `minimatch`, `zod` e `typescript-eslint`.

`npm audit --omit=dev` — 3 vulnerabilidades de produção:

- `next`: 1 crítica e 1 alta, além de avisos moderados associados à mesma versão vulnerável.
- `sharp`: 1 alta.
- `source-map-js`: 1 alta transitiva.

Nenhuma atualização ou correção automática foi aplicada. A atualização de Next.js e do grafo de `sharp` deve ser tratada como atividade de segurança antes de produção, com nova validação de build.

### Validação da etapa 03

- `npm run lint`: concluído sem erros.
- `npm run build`: concluído com sucesso em Next.js `16.3.1`.
- `npm audit`: executado e registrado acima.
- `npm audit --omit=dev`: executado e registrado acima.
- Validação visual manual: ainda pendente, conforme aprovação técnica do proprietário. O host de navegador automatizado permaneceu indisponível na sessão anterior; não foi feito deploy nem merge.

## 16. Etapa 04 — Refinamento da Hero, Sobre Mim e experiência profissional

### Implementado

- Letter-spacing do nome da Hero suavizado em desktop, tablet e mobile, preservando o tamanho expressivo sem sobreposição das letras.
- Ponto final do nome alinhado ao accent azul; o laranja não é mais usado nesse elemento.
- Disponibilidade atualizada para “Aberto a oportunidades” / “Open to opportunities”.
- Subtítulo atualizado para “Estudante de Engenharia de Software · Desenvolvedor Full Stack com foco em Back-end” e tradução correspondente.
- Descrição atualizada para destacar back-end, integrações, aplicações web, arquitetura e produção, sem métricas ou competências inventadas.
- Navegação recebeu aumento discreto de legibilidade e mantém transparência, estado de scroll, PT/EN, tema e menu mobile.
- Esfera tridimensional não foi alterada.
- Nova seção editorial `AboutSection`, com fotografia real de `public/images/Profile.png`, proporção retangular generosa, iluminação ambiental, recorte progressivo, parallax moderado e composição assimétrica.
- Conteúdo Sobre Mim atualizado com PUC Minas, Full Stack com preferência por back-end, sistemas, integrações, APIs, bancos, produção, arquitetura e sustentabilidade técnica.
- Página `/experiencias` reformulada em uma timeline editorial, preservando Mayer Sistemas, cargos e períodos existentes.
- Descrições profissionais ampliadas somente com as contribuições fornecidas: PHP, Scriptcase, bancos relacionais, NFS-e nacional, XML, assinatura digital, integração fiscal, faturamento solar, contas a receber e publicação em produção.
- Competências organizadas em Back-end, Front-end, Banco de dados e Ferramentas/infraestrutura.
- Python não foi incluído.
- Microinterações nos marcadores tecnológicos usam Motion e são desativadas sob reduced motion.
- Não foram introduzidos logotipo definitivo, nova seção de projetos, vídeo ou reformulação de conteúdo de projetos.

### Arquivos criados

- `src/components/about-section.tsx`
- `src/components/technology-stack.tsx`
- `src/data/technologies.ts`

### Arquivos modificados

- `src/data/content.ts`: disponibilidade, role, descrição, textos Sobre Mim e experiência.
- `src/data/experiences.ts`: descrições profissionais PT/EN, mantendo empresa, cargos e períodos.
- `src/app/page.tsx`: inclusão de Sobre Mim e stack categorizado; projetos permanecem na composição atual.
- `src/app/experiencias/page.tsx`: timeline editorial e animações de entrada.
- `src/app/globals.css`: refinamento tipográfico da Hero, layout editorial, fotografia, categorias tecnológicas e timeline.
- `docs/RETROFIT_PLAN.md`: registro desta etapa.

### Decisões técnicas

- A fotografia existente foi reutilizada; não foi criado fallback com pessoa fictícia nem imagem gerada.
- Não foi adicionada biblioteca de logos oficiais. Os marcadores tipográficos de tecnologia funcionam como ícones compactos e evitam introduzir dependência visual externa; uma futura aplicação de brand assets pode substituir os marcadores sem alterar o contrato do componente.
- A seção Sobre Mim usa Motion para recorte de imagem e os primitives existentes para reveal/parallax, com fallback estático em reduced motion.
- A timeline mantém semântica de artigos e texto legível, evitando cards genéricos e excesso de informação na primeira viewport.
- A esfera permanece isolada em `OrbitalSphere` e não compartilha transformações com a nova fotografia ou com o conteúdo editorial.

### Validação da etapa 04

- `npm run lint`: concluído sem erros.
- `npm run build`: concluído com sucesso; todas as rotas existentes continuam gerando e `/api/contact` permanece dinâmica.
- Temas, idioma, rotas e formulário não foram removidos ou substituídos.
- Validação visual desktop: refinamentos preparados para aprovação visual; validações específicas de mobile, teclado e reduced motion continuam recomendadas antes da etapa seguinte.

## 17. Etapa 04.1 — Fotografia, ícones e storytelling profissional

### Implementado

- A fotografia de Sobre Mim continua usando o asset real `public/images/Profile.png` via import estático e `next/image`.
- Causa corrigida: o `clip-path` inicial `inset(0 0 100% 0)` ocultava toda a imagem até a animação executar. A imagem agora permanece visível por padrão; a revelação foi preservada com uma linha vertical independente e não bloqueante.
- Stack tecnológica atualizada com SVGs do pacote local `simple-icons`, em modo monocromático que revela a cor da marca no hover.
- Java e Scriptcase permanecem com abreviações de fallback porque não estão disponíveis no catálogo do `simple-icons`; isso está isolado no componente para futura substituição por assets oficiais confirmados.
- Competências mantêm as quatro categorias solicitadas e não incluem Python.
- `/experiencias` agora agrupa os cargos da Mayer Sistemas sob uma única empresa, com o cargo de desenvolvimento em destaque visual e timeline interna para suporte e desenvolvimento.
- Adicionada seção de contribuições selecionadas para NFS-e, faturamento solar, módulo de seguros (placeholder explícito) e integração financeira, apenas com informações fornecidas.
- Adicionada progressão da linha principal via GSAP + ScrollTrigger, com cleanup por `gsap.context().revert()` e estado completo sob reduced motion.
- Mantidos Hero, OrbitalSphere, rotas, PT/EN, temas e formulário de contato sem alterações de contrato.

### Arquivos criados

- `src/hooks/use-timeline-progress.ts`
- `src/data/technologies.ts` (criado na etapa 04 e utilizado nesta etapa)
- `src/components/about-section.tsx` (criado na etapa 04 e corrigido nesta etapa)
- `src/components/technology-stack.tsx` (criado na etapa 04 e atualizado nesta etapa)

### Arquivos modificados

- `package.json` e `package-lock.json`: adição de `simple-icons@16.41.0`.
- `src/app/experiencias/page.tsx`: agrupamento por empresa, cargos internos e contribuições selecionadas bilíngues.
- `src/app/globals.css`: linha de revelação da fotografia, timeline progressiva, cargos e contribuições editoriais responsivas.
- `src/components/about-section.tsx`: fallback visual seguro para a fotografia.
- `src/components/technology-stack.tsx`: SVGs locais e microinterações de marca.
- `docs/RETROFIT_PLAN.md`: registro desta etapa.

### Datas e limitações

- Os períodos existentes foram preservados exatamente como estavam: `Mar 2020 – Presente` para suporte e `Jul 2026 – Presente` para desenvolvimento.
- A segunda data é posterior à data corrente do ambiente (`13/12/2026`) e pode representar um período ainda em andamento; deve ser confirmada pelo proprietário antes da publicação. Nenhuma correção foi feita por suposição.
- A validação visual manual desta etapa, especialmente mobile, light mode, foco por teclado e reduced motion, ainda depende da revisão no navegador. Não houve deploy nem merge.

### Validação da etapa 04.1

- `npm run lint`: concluído sem erros.
- `npm run build`: concluído com sucesso em Next.js `16.3.1`.
- A fotografia foi protegida contra falha de animação e não depende mais de ScrollTrigger para ficar visível.
- O bundle usa os SVGs do `simple-icons` localmente; não foi adicionado carregamento remoto de logos.

## 18. Etapa 05 — Apresentação imersiva dos projetos e estudos de caso

### Implementado

- Dados de projetos centralizados e tipados em `src/data/project-case-studies.ts`, com categoria `professional`/`academic`, contexto, desafio, contribuição, destaques, tecnologias, mídia e links opcionais.
- Physio-HUB tornou-se o projeto principal em destaque na homepage, sem alterar a Hero, a OrbitalSphere, Sobre Mim, competências ou experiência profissional.
- `/projetos` foi transformada em diretório editorial separado entre projetos profissionais e acadêmicos, com composições alternadas e links para estudos individuais.
- Criada rota dinâmica `/projetos/[slug]`, com `generateStaticParams`, mantendo compatibilidade com o App Router e geração estática na Vercel.
- Criados estudos individuais para Physio-HUB, Emissor Nacional de NFS-e, Faturamento de Energia Solar, Módulo de Seguros, JurisFlow e Bibliotech.
- Projetos profissionais sem screenshots autorizados usam mockups técnicos abstratos, identificados como composição conceitual pelo próprio contexto, sem apresentar dados fictícios como interface real.
- O Physio-HUB possui espaço de vídeo com controles nativos, `preload="none"`, sem autoplay e fallback explícito para `public/videos/physio-hub-demo.mp4`.
- A apresentação combina `ScrollReveal`, `Parallax`, perspectiva moderada, hover controlado, stagger e transições ambientais sem scroll hijacking.
- Conteúdo PT/EN foi incluído nos novos componentes, estados, links, vídeo e pendências.
- Links existentes preservados: JurisFlow e Bibliotech continuam apontando para seus repositórios GitHub. Physio-HUB não possuía link público cadastrado e não recebeu URL inventada.

### Assets verificados

- `public/images/projects/physio-hub.png` — interface real disponível e usada no destaque.
- `public/images/projects/jurisflow.png` — interface real disponível.
- `public/images/projects/bibliotech.png` — interface real disponível.
- `public/images/projects/NFSe.png` — imagem existente do emissor, usada como asset autorizado do estudo de caso.
- Não foi encontrado vídeo demonstrativo no repositório.
- Não foram encontrados assets autorizados para Faturamento de Energia Solar ou Módulo de Seguros; ambos usam composição técnica abstrata.

### Arquivos criados

- `src/data/project-case-studies.ts`
- `src/components/project-media-showcase.tsx`
- `src/components/project-case-study.tsx`
- `src/app/projetos/[slug]/page.tsx`

### Arquivos modificados

- `src/app/page.tsx`: Physio-HUB em destaque e prévia de projetos profissionais.
- `src/app/projetos/page.tsx`: diretório categorizado e editorial.
- `src/app/globals.css`: mockups, mídia, estudos, responsividade e estados de reduced motion.
- `docs/RETROFIT_PLAN.md`: registro da etapa e inventário de assets.

### Decisões e limitações

- Não foi adicionada dependência de player de vídeo; o elemento nativo atende poster, controles, acessibilidade e carregamento sob demanda.
- Não foram fabricadas métricas, screenshots, demonstrações, URLs ou contribuições individuais não confirmadas.
- A contribuição individual de Physio-HUB, JurisFlow e Bibliotech permanece explicitamente pendente quando não está documentada nos dados atuais.
- O Módulo de Seguros foi removido do produto conforme decisão do proprietário; referências históricas anteriores nesta documentação registram apenas o estado das etapas passadas.
- O vídeo do Physio-HUB precisa ser fornecido pelo proprietário e avaliado quanto a tamanho, compressão, poster e hospedagem antes de ser versionado.
- A validação visual definitiva em navegador, especialmente mobile, light mode, teclado e reduced motion, continua pendente conforme solicitado.

### Validação da etapa 05

- `npm run lint`: concluído sem erros.
- `npm run build`: concluído com sucesso; 6 estudos de caso foram pré-renderizados.
- `git diff --check`: concluído sem erros; o Git apenas reportou conversão de finais de linha CRLF/LF em arquivos existentes.
- Não houve deploy, merge ou alteração da branch principal.

## 21. Etapa 09 — identidade visual oficial

- O asset aprovado `public/images/brand/zeus-gl-logo.webp` foi preservado como fonte única da identidade visual.
- Foram criados recortes PNG autocontidos para o mascote Zeus, o monograma GL e os ícones de dispositivos, derivados diretamente do WebP original. Não há mais dependência de `<image>` externo em SVG.
- O fundo conectado às bordas foi removido por transparência alfa, preservando o desenho interno. A origem e o método estão registrados em `public/images/brand/README.md`.
- O Header passou a usar o monograma GL; o Footer recebeu uma presença moderada do mascote; a seção Sobre recebeu uma referência visual pequena sem substituir a fotografia pessoal.
- Metadata global passou a referenciar favicon, ícone de atalho, ícone Apple e a imagem oficial no JSON-LD de `Person`.
- Hero, OrbitalSphere, temas, paleta global e animações existentes foram preservados.

### Validação da etapa 09

- `npm run lint`: concluído sem erros.
- `npm run build`: concluído com sucesso; o único aviso permanece relacionado à ausência de `NEXT_PUBLIC_SITE_URL` para `metadataBase`.
- `npm audit --omit=dev`: concluído com 0 vulnerabilidades de produção.
- `git diff --check`: concluído sem erros; os avisos são apenas conversões de finais de linha CRLF/LF.
- Revisão visual manual dos recortes, contraste e integração em todos os breakpoints permanece pendente.

## 22. Correção dos assets da identidade visual

- Causa identificada: os recortes SVG dependiam de uma tag `<image>` externa apontando para o WebP original e ainda usavam coordenadas da versão anterior 1254×1254. Em carregamentos otimizados, isso resultava em viewport vazio no Header.
- Correção aplicada: recortes PNG autocontidos foram gerados diretamente do asset oficial atual, que possui 2048×2048, com transparência alfa nas áreas de fundo conectadas às bordas.
- Header, Footer, Sobre, favicon e manifest passaram a usar PNGs reais; não há mais referências funcionais aos SVGs dependentes de imagem externa.
- Validação HTTP local confirmou status 200 e `image/png` para monograma, mascote e ícones; a homepage também referencia os novos assets.
- O navegador automatizado permaneceu indisponível, portanto a inspeção em viewport real continua pendente.

## 23. Etapa 09.3 — identidade visual definitiva fornecida

- Os assets definitivos fornecidos em `public/images/brand/` passaram a ser a única fonte funcional da identidade: `zeus-logo.webp`, `zeus-mascot.webp`, `gl-dark.svg` e `gl-light.svg`.
- O Header alterna `gl-dark.svg` e `gl-light.svg` conforme o tema, sem fundo ou borda adicional.
- Sobre e Footer usam `zeus-mascot.webp` diretamente com `object-fit: contain`, preservando todas as proporções e sem novos recortes.
- Favicon, ícones e manifest foram atualizados para usar os monogramas definitivos.
- Os assets antigos sem referências foram removidos. Hero, OrbitalSphere, paleta, tipografia, layout e animações permanecem inalterados.

## 24. Etapa 09.4 — ajuste final do Footer

- O Footer passou a usar `public/images/brand/zeus-logo.webp`, contendo Zeus e o monograma GL na composição original.
- A dimensão foi ampliada discretamente e o asset utiliza `object-fit: contain`, sem recorte, filtro, alteração de cor ou modificação do arquivo fornecido.
- Header, Sobre, Hero, OrbitalSphere, textos, alinhamento estrutural e responsividade permaneceram inalterados.

## 25. Etapa 10 — validação final do portfólio

- Auditoria estática concluída para rotas, links internos/externos, traduções, temas, assets, metadata, sitemap, robots, formulário Resend e variáveis de ambiente.
- O favicon legado `src/app/favicon.ico` foi removido para evitar conflito com os monogramas oficiais declarados em metadata.
- `.env.example` foi criado sem segredos e passou a documentar `NEXT_PUBLIC_SITE_URL`, Resend e Upstash; `.env.example` foi explicitamente liberado no `.gitignore`.
- O README foi atualizado com as funcionalidades atuais, comandos de validação e configurações necessárias na Vercel.
- A ausência de `NEXT_PUBLIC_SITE_URL` no ambiente local continua gerando o fallback `http://localhost:3000` no build; o domínio oficial precisa ser configurado na Vercel antes da publicação.
- O rate limiting distribuído depende de Upstash; sem as variáveis correspondentes, permanece apenas o fallback best-effort em memória.
- Não foram alterados estética, Hero, OrbitalSphere, conteúdo aprovado ou integração funcional do formulário.

### Arquivos desta etapa

- `public/images/brand/zeus-gl-logo.png`
- `public/images/brand/zeus-mascot.png`
- `public/images/brand/gl-monogram.png`
- `public/images/brand/icon-192.png`
- `public/images/brand/icon-512.png`
- `public/images/brand/icon-512.png`
- `public/site.webmanifest`
- `public/images/brand/README.md`
- `src/components/header.tsx`
- `src/components/footer.tsx`
- `src/components/about-section.tsx`
- `src/app/layout.tsx`
- `src/app/globals.css`
- `docs/RETROFIT_PLAN.md`
- `docs/RELEASE_CHECKLIST.md`
## 20. Etapa 07 — Mídia, segurança, desempenho, acessibilidade e refinamento técnico

### Mídia Physio-HUB

- O asset recebido estava em `public/images/videos/physio-hub-demo.mp4`; foi movido para o caminho definitivo `public/videos/physio-hub-demo.mp4`.
- Verificação efetiva do arquivo: 1920×1080, 48 segundos, H.264 High, AAC estéreo, 16.689.182 bytes.
- Poster real extraído do frame de 12 segundos em `public/images/projects/physio-hub-poster.jpg`.
- Player nativo configurado com `preload="none"`, `controls`, `playsInline`, `controlsList="nodownload"`, poster, sem autoplay e fallback quando o carregamento falha.
- Não foi criada uma versão comprimida adicional: o arquivo atual tem tamanho compatível com um vídeo curto em Full HD e a redução poderia comprometer a qualidade aprovada. Essa decisão deve ser revisitada após medir carregamento real.
- A ferramenta temporária usada para extrair o poster não foi adicionada ao `package.json` nem ao bundle.

### Segurança de dependências

Auditorias executadas com `strict-ssl=false` devido à limitação de certificado do registry do ambiente:

- `npm audit`: metadata do audit registra 11 vulnerabilidades no grafo completo — 1 crítica, 3 altas e 7 moderadas, associadas principalmente a ESLint e dependências de desenvolvimento. A saída textual listou 22 ocorrências de advisories porque alguns pacotes possuem múltiplos advisories.
- `npm audit --omit=dev`: 0 vulnerabilidades de produção após as atualizações.
- `npm outdated`: mostrou apenas atualizações maiores ou fora do escopo seguro imediato para `@types/node`, ESLint, React e TypeScript.

Atualizações compatíveis aplicadas:

- `next` e `eslint-config-next`: `16.3.1` → `16.5.1`.
- `sharp` transitivo: `0.35.3` → `0.35.6`.
- `@tailwindcss/postcss` e `tailwindcss`: `4.3.3` → `4.3.5`.
- `resend`: `6.20.0` → `6.44.0`.
- `source-map-js`: fixado em `1.3.0` via `package.json.overrides`, removendo a vulnerabilidade de produção.

Não foi executado `npm audit fix --force`. As vulnerabilidades restantes são de desenvolvimento e não justificam, nesta etapa, uma migração maior de ESLint, React ou TypeScript.

### Endpoint de contato

- Mantida a integração Resend e o contrato `POST /api/contact`.
- Adicionado limite de 12 KB para o corpo e limites individuais para nome, e-mail e mensagem.
- Adicionada validação server-side de tipo, tamanho, e-mail e comprimento mínimo.
- Mantidos honeypot e respostas sem detalhes internos do Resend.
- Erros de configuração não expõem nomes ou valores de secrets.
- Rate limiting de 5 requisições por 10 minutos por identificador hash.
- O endpoint usa Upstash Redis REST quando `UPSTASH_REDIS_REST_URL` e `UPSTASH_REDIS_REST_TOKEN` estão configurados; há fallback em memória apenas como proteção best-effort durante ausência da infraestrutura distribuída.
- A configuração distribuída é obrigatória antes da publicação em múltiplas instâncias Vercel.

### SEO e acessibilidade técnica

- Metadata global com title template, descrição, Open Graph, Twitter Cards e robots.
- Metadata específica para projetos, experiências e contato.
- `generateMetadata` e JSON-LD `CreativeWork` nos estudos de caso.
- JSON-LD `Person` global com links reais de GitHub e LinkedIn.
- `sitemap.ts` e `robots.ts` criados, com `NEXT_PUBLIC_SITE_URL` pendente para domínio oficial.
- O preview de desenvolvimento é bloqueado por runtime e também por robots.
- Conteúdo de vídeo possui label acessível, controles nativos e fallback.
- Formulário mantém labels, `aria-invalid`, `aria-describedby`, status de sucesso e alerta de erro.

### Conteúdo e confidencialidade

- O screenshot de NFS-e foi visualmente revisado e contém marca Mayer Sistemas e uma interface interna. Na auditoria inicial ele foi isolado em `private-assets/NFSe.png`; após a revisão do proprietário, a versão sem dados fiscais preenchidos foi restaurada em `public/images/projects/NFSe.png`.
- O estudo de caso NFS-e utiliza composição técnica abstrata, preservando a narrativa sem expor dados fiscais, clientes ou sistema proprietário.
- Não foram inventados dados profissionais, métricas, tecnologias ou resultados.

### Arquivos criados ou modificados

- Criado `docs/RELEASE_CHECKLIST.md`.
- Criados `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/projetos/layout.tsx`, `src/app/experiencias/layout.tsx` e `src/app/contato/layout.tsx`.
- Modificados `src/app/layout.tsx`, `src/app/projetos/[slug]/page.tsx`, `src/components/project-media-showcase.tsx`, `src/data/project-case-studies.ts`, `src/app/api/contact/route.ts`, `package.json` e `package-lock.json`.
- Adicionado `public/videos/physio-hub-demo.mp4` e `public/images/projects/physio-hub-poster.jpg`.

### Limitações e validação

- `npm run lint`, `npm run build`, `npm audit`, `npm audit --omit=dev`, `npm outdated` e `git diff --check` foram executados.
- Lighthouse, Core Web Vitals, leitor de tela, teclado em navegador real e revisão visual nas seis larguras solicitadas não puderam ser executados nesta sessão sem navegador disponível.
- A existência de `NEXT_PUBLIC_SITE_URL`, Upstash Redis e autorização definitiva para assets profissionais continua pendente antes da publicação.

## 21. Etapa 08.1 — Correções visuais e refinamento de conteúdo

### Correções implementadas

- Corrigido o espaçamento do `KineticHeading`: os espaços agora são nós separados entre unidades de palavra, em vez de espaços no final de spans `inline-block`, que eram colapsados pelo navegador. A correção é reutilizável e cobre todos os títulos PT/EN do componente.
- Mantidas quebras naturais, semântica de heading, seleção de texto e comportamento completo sob `prefers-reduced-motion`.
- Java deixou de usar o fallback `JV`; foi adicionado o asset local `public/images/technologies/java.svg`, baseado no Devicon Java Plain, com xícara de café, filtro monocromático e cor original no hover.
- A origem e a licença do asset Java foram registradas em `public/images/technologies/README.md`; o Devicon é MIT, sujeito às políticas da marca Java.
- Não foi encontrado um asset SVG oficial do Scriptcase com origem e autorização claras; o fallback `SC` foi mantido até existir uma fonte confiável e adequada.
- O screenshot original do NFS-e foi reavaliado. A imagem contém a marca Mayer Sistemas, interface interna e Belo Horizonte/MG, mas não mostra cliente preenchido, documento fiscal, credenciais ou valores. O asset foi restaurado em `public/images/projects/NFSe.png` e o estudo de caso voltou a usar sua imagem real, mantendo enquadramento e perspectiva.
- Removido completamente o Módulo de Seguros da aplicação: dados, contribuições, rotas geradas, estudos de caso, sitemap e navegação derivada dos dados.
- A seção de contribuições profissionais agora apresenta apenas dois projetos, com o título “Soluções desenvolvidas em ambiente profissional.” / “Solutions developed in a professional environment.” e links para os estudos de caso.
- A integração financeira foi incorporada ao Emissor Nacional de NFS-e, não sendo mais apresentada como projeto separado.

### Arquivos modificados

- `src/components/kinetic-heading.tsx`
- `src/components/technology-stack.tsx`
- `src/app/globals.css`
- `src/data/project-case-studies.ts`
- `src/app/experiencias/page.tsx`
- `src/data/projects.ts`
- `public/images/projects/NFSe.png`
- `public/images/technologies/java.svg`
- `docs/RETROFIT_PLAN.md`
- `docs/RELEASE_CHECKLIST.md`

### Verificações específicas

- Busca de referências ao Módulo de Seguros realizada no código-fonte; nenhuma referência funcional permanece em `src`.
- Busca de `JV`, títulos cinéticos e textos antigos realizada para localizar ocorrências adicionais.
- A numeração dos projetos profissionais e das contribuições foi reorganizada para dois itens.
- O Scriptcase permanece com fallback textual por ausência de asset oficial confiável identificado.

## 19. Etapa 06 — Motion Design avançado e experiência integrada

### Auditoria das animações existentes

- Motion já controlava entradas, reveals, parallax, hover e esfera visual; GSAP controlava apenas sequências de rolagem na Hero e na timeline profissional.
- Não foi identificado controle simultâneo de um mesmo elemento por Motion e GSAP. Essa separação foi mantida.
- O principal risco encontrado estava no `ScrollReveal`: seu estado inicial com `opacity: 0` poderia manter conteúdo invisível se a observação não fosse inicializada. O estado inicial passou a preservar opacidade total e animar apenas o deslocamento.
- O loop contínuo da OrbitalSphere, o listener de ponteiro da Hero e o ScrollTrigger da Hero permanecem com cleanup e não foram substituídos.
- A referência foi preservada nos pontos de maior impacto: transições por recorte/opacidade, perspectiva moderada, iluminação ambiental e composição conectada por rolagem.

### Implementado

- Tokens de movimento centralizados em CSS: durações rápida/base/lenta, easing premium, distância de entrada e intervalo de stagger.
- `PageTransition` aplicado via `src/app/template.tsx` para transições de montagem entre rotas, sem tela artificial, espera ou alteração do endpoint de contato.
- `ScrollProgress` integrado ao Header, usando `requestAnimationFrame`, atualização direta no DOM e cleanup de scroll/resize listeners.
- `KineticHeading` criado para títulos selecionados, com stagger por palavra, máscara visual por perspectiva e sem remover texto do DOM.
- Physio-HUB e a seção de destaque da homepage receberam tipografia cinética pontual; os demais textos permanecem estáveis para preservar hierarquia e legibilidade.
- Contato reformulado visualmente com composição editorial, iluminação ambiental, canais profissionais, formulário destacado e estados de sucesso/erro acessíveis.
- Campos do formulário receberam `aria-invalid`, `aria-describedby`, `role="status"` e `role="alert"`, preservando integralmente a chamada para `/api/contact` e a integração Resend.
- Microinterações refinadas em canais de contato, mockups, links, botões, campos e indicador de progresso, sem cursor personalizado.
- Reduced motion mantém conteúdo visível, remove transformações de entrada relevantes, neutraliza perspectiva interativa e elimina glow do progresso.

### Arquivos criados

- `src/app/template.tsx`
- `src/components/page-transition.tsx`
- `src/components/scroll-progress.tsx`
- `src/components/kinetic-heading.tsx`

### Arquivos modificados

- `src/components/motion-primitives.tsx`: fallback seguro para reveals e textos.
- `src/components/header.tsx`: indicador de progresso integrado.
- `src/app/page.tsx`: título cinético no projeto Physio-HUB em destaque.
- `src/components/project-case-study.tsx`: título cinético no contexto dos estudos.
- `src/app/contato/page.tsx`: encerramento visual cinematográfico.
- `src/components/contact-form.tsx`: estados e mensagens acessíveis.
- `src/app/globals.css`: tokens de motion, transições, tipografia cinética, contato e responsividade.
- `docs/RETROFIT_PLAN.md`: registro desta etapa.

### Decisões e limitações

- Não foi usado scroll hijacking nem pinning adicional. A navegação continua natural e o histórico do navegador permanece sob controle do App Router.
- A transição de rota é de entrada/montagem; o App Router não recebeu um mecanismo artificial de saída que pudesse interferir em histórico, links diretos ou scroll restoration.
- Não foram adicionadas dependências novas nesta etapa.
- A Sphere 3D, sua composição e suas animações foram preservadas.
- Validação visual definitiva em navegador, mobile, light mode, teclado e reduced motion permanece pendente.

### Validação da etapa 06

- `npm run lint`: concluído sem erros.
- `npm run build`: concluído com sucesso; rotas estáticas, estudos dinâmicos pré-renderizados e `/api/contact` mantidos.
- `git diff --check`: concluído sem erros; os avisos restantes referem-se somente à conversão de finais de linha CRLF/LF.
- Não houve deploy, merge ou alteração da branch principal.

## 20. Ajuste pontual — mídia do Faturamento de Energia Solar

- A mídia principal do estudo de caso foi definida como `public/images/projects/energia-solar.png`, com dimensões originais de 1672 × 941.
- A imagem substitui o mockup técnico genérico tanto na listagem de projetos quanto na rota individual `/projetos/faturamento-solar` por meio do componente reutilizável `ProjectMediaShowcase`.
- A proporção original é preservada com `aspect-ratio` explícito e `object-fit: contain`; perspectiva, parallax, reveal e hover existentes foram mantidos.
- A legenda bilíngue informa que a interface contém dados demonstrativos e informações anonimizadas. Os valores visíveis na captura não são usados nem descritos como métricas profissionais.
- O asset foi inspecionado antes da integração. A apresentação deve continuar condicionada à revisão/autorização visual do proprietário.
- `/private-assets/` foi adicionado ao `.gitignore`; `git ls-files private-assets` não retornou arquivos rastreados.

### Arquivos desta correção

- `public/images/projects/energia-solar.png`
- `src/data/project-case-studies.ts`
- `src/components/project-media-showcase.tsx`
- `src/app/globals.css`
- `.gitignore`
- `docs/RETROFIT_PLAN.md`
- `docs/RELEASE_CHECKLIST.md`
