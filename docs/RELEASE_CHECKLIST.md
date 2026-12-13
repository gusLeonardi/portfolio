# Release Checklist — Portfólio Gustavo Leonardi

Última verificação: 13/12/2026. Branch: `feature/portfolio-retrofit`.

## Verificado nesta etapa

- [x] `npm run lint` executado sem erros após as alterações.
- [x] `npm run build` executado com sucesso após a atualização do Next.js.
- [x] O único aviso do build é a ausência esperada de `NEXT_PUBLIC_SITE_URL`, que faz o Next usar `http://localhost:3000` apenas como fallback para resolver imagens sociais.
- [x] `git diff --check` executado; sem erros de whitespace.
- [x] `npm audit` executado: metadata do audit registra 11 vulnerabilidades no grafo completo — 1 crítica, 3 altas e 7 moderadas, concentradas em dependências de desenvolvimento. A saída textual do npm reportou 22 ocorrências de advisories, pois alguns pacotes possuem múltiplos advisories.
- [x] `npm audit --omit=dev` executado: 0 vulnerabilidades de produção.
- [x] `npm outdated` executado e dependências fora do escopo de atualização maior registradas.
- [x] Next.js atualizado para `16.5.1` e `sharp` transitivo para `0.35.6`.
- [x] `@tailwindcss/postcss` e `tailwindcss` atualizados para `4.3.5`.
- [x] `resend` atualizado para `6.44.0`.
- [x] `source-map-js` fixado em `1.3.0` via `overrides`.
- [x] Vídeo Physio-HUB validado: 1920×1080, 48s, H.264, AAC, aproximadamente 16,7 MB.
- [x] Poster extraído de frame real do vídeo.
- [x] Vídeo integrado com `preload="none"`, controles, tela cheia nativa, `playsInline`, sem autoplay e fallback de erro.
- [x] Endpoint de contato auditado com limite de payload, validação de tipos/tamanho, honeypot, respostas genéricas e rate limiting.
- [x] Rate limiting distribuído preparado para Upstash Redis via `UPSTASH_REDIS_REST_URL` e `UPSTASH_REDIS_REST_TOKEN`.
- [x] Metadata global, metadata de rotas, Open Graph, Twitter Cards, sitemap, robots e JSON-LD adicionados.
- [x] Screenshot do NFS-e revisado: sem cliente, documento fiscal, credencial ou valor preenchido; restaurado em `public/images/projects/NFSe.png` conforme autorização do proprietário.
- [x] Java usa SVG local do Devicon em `public/images/technologies/java.svg`; Scriptcase permanece com fallback `SC` por ausência de asset oficial confiável identificado.
- [x] Módulo de Seguros removido do código funcional, dados e rotas geradas.
- [x] Contribuições profissionais reorganizadas em dois projetos, com links para os estudos de caso.

## Pendências antes da publicação

- [ ] Definir `NEXT_PUBLIC_SITE_URL` com o domínio oficial para canonical, sitemap, robots, Open Graph e JSON-LD.
- [ ] Configurar Upstash Redis ou mecanismo distribuído equivalente na Vercel; o fallback em memória não deve ser considerado proteção suficiente em múltiplas instâncias.
- [ ] Confirmar autorização formal da marca/interface Mayer Sistemas para publicação contínua do screenshot do NFS-e.
- [ ] Confirmar `RESEND_API_KEY`, `CONTACT_EMAIL_TO` e domínio remetente verificado.
- [ ] Revisar visualmente o poster do Physio-HUB e o vídeo em mobile antes da publicação.
- [ ] Executar Lighthouse/Core Web Vitals em ambiente de navegador real.
- [ ] Executar auditoria automatizada de acessibilidade, como axe ou Lighthouse.
- [ ] Testar navegação por teclado e leitor de tela.
- [ ] Revisar todas as larguras: 360, 390, 768, 1024, 1440 e 1920px.
- [ ] Confirmar períodos profissionais e textos bilíngues com o proprietário.
- [ ] Reavaliar as 11 vulnerabilidades de desenvolvimento antes do pipeline de produção.

## Critérios de publicação

- Build e lint verdes em ambiente limpo.
- Audit de produção sem vulnerabilidades conhecidas críticas ou altas.
- Domínio e canonical configurados.
- Rate limiting distribuído ativo.
- Formulário Resend testado com sucesso e sem exposição de segredos.
- Conteúdo profissional, screenshots e vídeo autorizados.
- Contraste, foco, reduced motion e navegação mobile aprovados manualmente.
- Sem overflow horizontal, layout shift relevante ou carregamento antecipado do vídeo.

## Verificações da mídia Solar

- [x] Faturamento de Energia Solar usa `public/images/projects/energia-solar.png` como mídia real na listagem e no estudo de caso.
- [x] Proporção original da captura Solar preservada; perspectiva, parallax e reveal mantidos.
- [x] Legendas PT/EN da captura Solar indicam dados demonstrativos e informações anonimizadas.
- [x] Valores demonstrativos da captura Solar não foram publicados como métricas de resultado.
- [x] `/private-assets/` está no `.gitignore` e não há assets desse diretório rastreados pelo Git.

## Verificações da identidade visual oficial

- [x] Asset original `public/images/brand/zeus-gl-logo.webp` preservado sem alteração.
- [x] Recortes de logo completa, mascote, monograma e favicon referenciam o asset original.
- [x] Ícones 192×192 e 512×512 e manifest web adicionados para dispositivos móveis.
- [x] Header usa o monograma GL e Footer/Sobre usam o mascote com presença moderada.
- [x] Metadata global referencia favicon, ícones de dispositivo e imagem oficial no JSON-LD.
- [x] Paleta premium, Hero, OrbitalSphere, temas e animações existentes preservados.
- [x] `npm run lint` executado sem erros.
- [x] `npm run build` executado com sucesso; aviso conhecido de `NEXT_PUBLIC_SITE_URL` ausente permanece.
- [x] `npm audit --omit=dev` executado: 0 vulnerabilidades de produção.
- [x] `git diff --check` executado sem erros de whitespace.
- [ ] Revisão visual manual dos recortes em desktop, tablet, mobile, tema claro e tema escuro.
- [x] Ícones raster específicos para dispositivos gerados; não dependem de suporte legado a SVG.

## Correção de carregamento da identidade

- [x] SVGs dependentes de `<image>` externo removidos dos pontos funcionais da marca.
- [x] Monograma, mascote, favicon e ícones de manifest convertidos para PNG autocontido derivado do WebP oficial.
- [x] Assets verificados via HTTP local com status 200 e content-type `image/png`.
- [x] Homepage verificada por HTML servido localmente com referências ao monograma e mascote PNG.
- [ ] Validação visual em navegador real permanece pendente porque o navegador automatizado estava indisponível.

## Etapa 09.3 — assets definitivos

- [x] Header usa `gl-dark.svg` no tema escuro e `gl-light.svg` no tema claro.
- [x] Sobre e Footer usam `zeus-mascot.webp` com `object-fit: contain`.
- [x] Favicon e manifest usam os monogramas definitivos.
- [x] Assets antigos sem referências removidos.
- [ ] Aprovação visual manual em desktop, mobile e ambos os temas.

## Etapa 09.4 — Footer

- [x] Footer usa a logo completa `zeus-logo.webp`.
- [x] Proporções preservadas com `object-fit: contain`.
- [x] Header, Sobre, Hero e OrbitalSphere não alterados.
- [ ] Aprovação visual manual do Footer em desktop, mobile e ambos os temas.

## Etapa 10 — auditoria final

- [x] `npm run lint` executado sem erros.
- [x] `npm run build` executado com sucesso; permanece apenas o aviso de `NEXT_PUBLIC_SITE_URL` ausente.
- [x] `npm audit --omit=dev` executado: 0 vulnerabilidades de produção.
- [x] `git diff --check` executado sem erros; avisos limitados a conversão LF/CRLF.
- [x] Rotas, links, traduções, temas, assets, metadata, sitemap e robots revisados estaticamente.
- [x] Favicon legado removido; metadata aponta para os assets oficiais Zeus GL.
- [x] `.env.example` criado sem segredos e liberado no `.gitignore`.
- [x] README atualizado com configuração Vercel e comandos de validação.
- [ ] Definir `NEXT_PUBLIC_SITE_URL` com o domínio oficial na Vercel.
- [ ] Configurar `RESEND_API_KEY`, `CONTACT_EMAIL_TO` e domínio remetente verificado.
- [ ] Configurar Upstash Redis para rate limiting distribuído.
- [ ] Executar validação visual real em desktop, tablet e mobile.
- [ ] Executar teste real do formulário com Resend sem expor dados ou segredos.
