# Auditoria Técnica e Arquitetural — Portfólio `Dferreiraz/Portfolio`

> **Escopo:** análise somente leitura do repositório local, `origin https://github.com/Dferreiraz/portfolio`, working tree limpo, 4 commits (`96a2548` no topo).
> **Volume:** 39 arquivos de código/configuração (~127 KB) + ~3,1 MB de assets.
> **Data:** 14/12/2026.
>
> **Decisões registradas após a auditoria (Lote 1):** `react-router-dom` mantido no `package.json` para a futura rota `/projetos`; `src/index.css` mantido e limpo para receber o Tailwind CSS; `src/styles/global.css` e os CSS dos componentes mantidos intactos até a migração para Tailwind.

---

## 0. Resumo Executivo

| # | Achado | Severidade |
|---|---|---|
| 1 | `react-router-dom` instalado mas **não usado**, e o CTA "Ver Mais Projetos" aponta para `/projetos`, que **não existe** (404 no GitHub Pages) | Alta |
| 2 | `npm audit`: 11 vulnerabilidades (1 crítica, 6 altas, 4 moderadas). Em produção, 2 — todas vindas do `react-router-dom` não usado | Alta |
| 3 | SEO inexistente: `index.html` só tem `title`, sem description, Open Graph, favicon, robots.txt ou sitemap | Alta |
| 4 | Acessibilidade: falta `<main>`, `aria-expanded`, focus visível, `prefers-reduced-motion`; menu mobile fechado continua focável por teclado; contraste reprova em AA em 2 pontos | Alta |
| 5 | Conteúdo hardcoded em componentes (`Hero`, `About`, `Skills`, `Contact`) e o `src/data/skills.js` existente está **desatualizado e não é importado** | Média |
| 6 | Assets pesados: ~3,1 MB de imagens, sendo ~1,5 MB não usados/duplicados; ícones "SVG" são PNGs embutidos em base64 (148–175 KB cada) | Média |
| 7 | `src/index.css` e `src/App.css` são sobras do template Vite e não são importados; README é o template padrão | Baixa |
| 8 | Base de código pequena, organizada e legível; CSS por componente bem separado; grids responsivos corretos | Ponto forte |

**Conclusão:** o projeto **já está em Vite + React 19**, então não há "migração de stack" a fazer. O trabalho real é: camada de conteúdo tipada, limpeza de dependências/código morto, SEO, acessibilidade e otimização de imagens.

---

## 1. Stack e Dependências

### 1.1 O que está efetivamente em uso

| Camada | Tecnologia | Evidência |
|---|---|---|
| Build/dev server | **Vite 8.2.0** | `package.json`, `vite.config.js` (só plugin React) |
| UI | **React 19.2.8 + ReactDOM 19.2.8** | `src/main.jsx` |
| Estilo | **CSS puro**, um arquivo por componente + `src/styles/global.css` com custom properties | sem Tailwind, sem CSS-in-JS |
| Ícones | SVGs/PNGs locais em `src/assets` e SVG inline (seta do Hero) | `Hero.jsx` L36-46 |
| Lint | **ESLint 10** + `@eslint/js`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh` | `eslint.config.js` |
| Tipagem | **Nenhuma** (JavaScript puro) | `.jsx`, sem `tsconfig` |
| Testes | **Nenhum** | sem Vitest/Playwright |
| Roteamento | **Nenhum em uso** | `grep` de `react-router` em `src/` não retorna nada |

### 1.2 Instalado mas não usado / desnecessário

- **`react-router-dom` (7.18.3)** — nenhuma rota, `BrowserRouter` ou `Route` no código. Só o CTA `href="/projetos"` (`Projects.jsx` L50) sugere um roteador que não existe.
- **`@types/react` e `@types/react-dom`** — sem TypeScript no projeto.
- **`src/index.css`** (tema claro/roxo do template Vite) e **`src/App.css`** (vazio) — nunca importados (`main.jsx` importa apenas `styles/global.css`).
- **`src/data/skills.js`** — não importado por ninguém; importa ícones de `src/assets/icons/`.
- **Assets não referenciados:** `programacao.png` (910 KB), `preview-portfolio.png` (94 KB), `tiktok-icon.svg`; além dos ícones duplicados em `assets/icons` × `assets/images`.

### 1.3 Vulnerabilidades (`npm audit`)

| Pacote | Severidade | Contexto | Correção |
|---|---|---|---|
| `cross-spawn` | **Crítica** | transitiva de dev | `npm audit fix` |
| `react-router` | Alta | produção (via react-router-dom) | atualizar router |
| `nanoid`, `source-map-js`, `zod` | Alta | dev/transitivas | `npm audit fix` |
| `vite` | Alta | dev (`>=8.2.0 <=8.2.3`) | atualizar para ≥ 8.2.4 |
| `minimatch`, `brace-expansion`, `eslint`, `@eslint/config-array`, `react-router-dom` | Moderada | dev / produção | `npm audit fix` / atualizar router |

**Produção (`--omit=dev`):** apenas 2 (react-router alta, react-router-dom moderada) — ambas do roteador. Nenhuma dependência está em versão antiga de major; o que falta é rodar `npm audit fix` e atualizar o Vite.

### 1.4 Viabilidade da "stack moderna"

Sua premissa de destino (Vite + React + TS + Tailwind) é, em grande parte, o que já existe:

- **Vite + React:** ✅ já é a base.
- **TypeScript:** altamente recomendado e barato aqui (~10 componentes). Já existem os `@types`.
- **Tailwind:** **opcional**. O CSS atual é modular, legível e com tokens (`global.css` L1-13). Tailwind não deixa o site "mais leve" (adiciona tooling); acelera consistência. Recomendação: manter CSS com tokens ou migrar para CSS Modules, e adotar Tailwind v4 se quiser utility-first. Se migrar, faça componente a componente.
- **Alternativas de baixo custo:** Prettier, `vite-plugin-sitemap` (ou sitemap estático), Vitest + Testing Library, Playwright, Lighthouse CI, GitHub Actions.

---

## 2. Estrutura de Pastas e Arquitetura

### 2.1 Estrutura atual

```
PortfólioDavi/
├─ index.html                  ← única página (title apenas)
├─ package.json / package-lock.json
├─ vite.config.js
├─ eslint.config.js
├─ README.md                   ← template padrão do Vite
├─ public/                     ← VAZIO (sem favicon, robots, sitemap, currículo)
└─ src/
   ├─ main.jsx                 ← importa styles/global.css
   ├─ App.jsx                  ← Navbar › Hero › About › Projects › Contact › Footer
   ├─ App.css                  ← vazio, não importado (removido no Lote 1)
   ├─ index.css                ← template Vite, não importado (limpo no Lote 1)
   ├─ styles/global.css        ← tokens de cor/fonte + animações
   ├─ assets/
   │  ├─ icons/                ← html/css/js SVG (referenciados por data/skills.js)
   │  └─ images/               ← PNGs de projetos, ícones sociais
   ├─ components/
   │  ├─ Navbar/ Hero/ About/ Projects/ Contact/ Footer/ Skills/   ← .jsx + .css
   │  └─ UI/ Button, IconButton, Reveal, SectionHeader
   ├─ data/                    ← navLinks.js, projects.js, contacts.js, skills.js (morto)
   ├─ hooks/                   ← useReveal.js, useNavbarScroll.js
   └─ utils/                   ← scrollToSection.js
```

**Pontos fortes:** separação clara `components / data / hooks / utils`, componentes de UI reutilizáveis (`Button`, `IconButton`, `Reveal`, `SectionHeader`), CSS co-localizado, nenhum arquivo gigante (maior componente: `Contact.jsx` com 124 linhas).

### 2.2 Acoplamentos e conteúdo hardcoded

| Conteúdo | Onde está | Problema |
|---|---|---|
| Nome, cargo, headline | `Hero.jsx` L19-23 | não vem de dados |
| Bio profissional | `About.jsx` L15-23 | texto fixo no JSX |
| Stack + barras de progresso | `Skills.jsx` L5-10 e L13-30 | deveria estar em `data/`; `data/skills.js` existe mas está desatualizado e não é usado |
| Número/URL do WhatsApp | `contacts.js` L7 **e** `Contact.jsx` L32 | número duplicado em dois lugares |
| Template da mensagem | `Contact.jsx` L26-29 | texto fixo |
| Título da página | `index.html` L6 | diverge da identidade "full stack" desejada |
| Ano do rodapé | `Footer.jsx` L7 | `2026` fixo |
| IDs das seções | `navLinks.js` + strings soltas `'projects'`/`'contact'` em `Hero.jsx` L26-30 | acoplamento por string mágica |
| Projetos | `projects.js` | ✅ já centralizado (bom padrão a seguir) |
| Contatos | `contacts.js` | ✅ parcialmente centralizado |

**Oportunidade:** criar `src/data/site.js` (identidade, bio, links, currículo) e `src/data/skills.ts`, e consumir tudo a partir dele. `projects.js` já demonstra o padrão ideal.

---

## 3. Qualidade de Código, Responsividade, SEO e Performance

### 3.1 Semântica HTML

- ❌ **Não existe `<main>`** — `App.jsx` renderiza as seções soltas entre `<Navbar>` e `<Footer>`.
- ✅ Headings em ordem coerente: `h1` (Hero) → `h2` (SectionHeader) → `h3` (projetos) → `h4` (skills).
- ✅ `<nav>`, `<section id>`, `<footer>` usados.
- ❌ Logo da navbar é `<a href="#">` com `preventDefault()` (`Navbar.jsx` L22): link que não leva a lugar nenhum.
- ❌ `.scroll-indicator` é `<div>` com `cursor: pointer` mas **sem clique nem teclado** (`Hero.jsx` L35-47) — affordance enganosa; deveria ser botão ou decorativo (`aria-hidden`).

### 3.2 Acessibilidade

| Item | Situação |
|---|---|
| `aria-label` | apenas `"Menu"` no toggle (`Navbar.jsx` L42) |
| `aria-expanded` / `aria-controls` | ❌ ausentes no menu mobile |
| Menu mobile fechado | ❌ `max-height: 0; overflow: hidden` mantém os links **focáveis por Tab** (invisíveis) — usar `inert`, `visibility` ou desmontar |
| Foco visível | ❌ nenhum `:focus-visible` explícito (só inputs têm `:focus`) |
| `prefers-reduced-motion` | ❌ inexistente, apesar de `fadeIn`, `bounce`, `scrollArrow`, `fillBar`, `.reveal` |
| Skip link | ❌ ausente |
| Alt de imagens | Projetos ✅; ícone GitHub `alt="GitHub"` genérico nos 3 cards; ícones de contato `alt="Ícone WhatsApp"` **redundantes** (o texto está ao lado) → `alt=""` |
| Contraste (WCAG AA) | ❌ `--text-muted` #6b7280 sobre #0a0a0a = **4,10:1**; botão branco sobre #3b82f6 = **3,68:1**. ✅ `--text-secondary` = 7,80:1; azul sobre card = 5,13:1 |
| Formulário | ✅ labels corretos; ❌ sem `autocomplete`, sem feedback de erro/`aria-live` |
| `window.open` sem `noopener` | ❌ `Contact.jsx` L35 (risco de `opener` + bloqueio de pop-up) |

Sugestões de cor com AA comprovado: botão primário `#2563eb` (branco = **5,17:1**), texto muted `#8b93a1` (**6,40:1**).

### 3.3 SEO / Open Graph

`index.html` tem apenas `charset`, `viewport` e `title`. Faltam:

- `meta name="description"`, `author`, `theme-color`;
- **Open Graph** (`og:title`, `og:description`, `og:image`, `og:url`, `og:type`) e **Twitter Card**;
- favicon/apple-touch-icon (`public/` está vazio);
- `canonical`, `robots.txt`, `sitemap.xml`, `manifest.webmanifest`;
- **JSON-LD `Person`** (nome, cargo, `sameAs` para GitHub/LinkedIn);
- ✅ `lang="pt-BR"` já correto.

Sem `og:image`, compartilhamentos no WhatsApp/LinkedIn não exibem preview.

### 3.4 Performance e carregamento de assets

| Asset | Dimensão | Peso | Uso |
|---|---|---|---|
| `Performa.png` | 1906×907 | **783 KB** | card de projeto |
| `programacao.png` | 800×534 | **910 KB** | ❌ não usado (removido no Lote 1) |
| `AgencyWeb.png` | 1904×905 | 172 KB | card |
| `TechSolutions.png` | 1919×906 | 141 KB | card |
| `symbole-github-azul.png` | 500×500 | 100 KB | exibido em **20×20** |
| `html/css/js-icon.svg` | ~607px raster embutido | 148–175 KB **cada**, duplicados | skills |

- Imagens de card são renderizadas em ~400 px (3 colunas), mas servidas a ~1900 px: **~2,4× maiores que o necessário para 2x**.
- **Nenhum `width`/`height`** nas imagens de projeto (`Projects.jsx` L22) → risco de **CLS**.
- ❌ sem `srcset`/WebP/AVIF, sem compressão.
- ✅ `loading="lazy"` usado; ✅ sem webfonts (stack de sistema em `global.css` L12); ✅ sem imagens no Hero.
- `filter: blur(120px)` nos glows (`Hero.css` L23) é caro em GPUs fracas de celular; um `radial-gradient` custaria bem menos.
- Bundle único é adequado para uma landing page; se criar `/projetos`, use `React.lazy`.

### 3.5 Responsividade

✅ Boa cobertura de breakpoints: projetos 1→2→3 colunas (640/1024), skills 4→2→1 (1024/600), about e contato 1→2 (900), navbar mobile em 768, ajustes finos em 480.

Pontos de atenção:
- `top: 65px` fixo no menu mobile (`Navbar.css` L100) não acompanha a altura real da navbar;
- `max-height: 300px` (`Navbar.css` L114) pode cortar itens com zoom/fonte ampliada;
- verificar overflow horizontal do formulário em 320 px (inputs com `width: 100%` são seguros, mas o `padding: 32px` do wrapper pode apertar).

---

## 4. Diagnóstico para Atualização de Conteúdo

### 4.1 Bio, resumo profissional e stack

| O que atualizar | Arquivo | Linhas |
|---|---|---|
| Nome / cargo / headline | `src/components/Hero/Hero.jsx` | 19–23 |
| Bio (2 parágrafos) | `src/components/About/About.jsx` | 15–23 |
| Barras de progresso | `src/components/Skills/Skills.jsx` | 5–10 |
| Categorias (Front/Back/Estudos/Ferramentas) | `src/components/Skills/Skills.jsx` | 13–30 |
| Fonte de dados de skills (morta/desatualizada) | `src/data/skills.js` | 5–9 |
| Título da aba | `index.html` | 6 |
| Tokens visuais (se quiser nova paleta) | `src/styles/global.css` | 1–13 |

Stack de destino (**ReactJS, TypeScript, NodeJS, Tailwind CSS, PostgreSQL, Python**) hoje **não é refletida**: o site mostra HTML/CSS/JS/React e Node/SQLite, e o próprio código é JS (não TS), sem Tailwind. Atualizar também o subtítulo "Desenvolvedor Front-End" se a posição for full stack.

### 4.2 Vitrine de projetos

| O que | Arquivo | Linhas |
|---|---|---|
| Array de projetos (adicionar `SimulatorTechRepair`, `SchoolScape`, `BarberPro`, `IsoHome`, `LogicTS.Lab`…) | `src/data/projects.js` | 7–45 |
| Imports das imagens | `src/data/projects.js` | 1–5 |
| Quantidade exibida na home (`slice(0, 3)`) | `src/components/Projects/Projects.jsx` | 11 |
| CTA "Ver Mais Projetos" → `/projetos` (rota inexistente) | `src/components/Projects/Projects.jsx` | 49–53 |
| Imagens dos cards | `src/assets/images/` | — |

⚠️ O repositório atual contém apenas **AgencyWeb, TechSolutions e Performa**. Nenhum dos projetos citados na lista existe aqui ainda.

### 4.3 Contatos, GitHub e currículo

| O que | Arquivo | Linhas |
|---|---|---|
| WhatsApp, Instagram, e-mail, localização | `src/data/contacts.js` | 6–11 |
| Número do WhatsApp duplicado | `src/components/Contact/Contact.jsx` | 32 |
| Template da mensagem | `src/components/Contact/Contact.jsx` | 26–29 |
| Ano no rodapé | `src/components/Footer/Footer.jsx` | 7 |
| Links de repositório por projeto | `src/data/projects.js` | 14–15, 23–24, 32–33 |
| Ícone GitHub | `src/components/Projects/Projects.jsx` | 6, 39–41 |

- **GitHub `Dferreiraz`:** aparece só nas URLs de projetos; **não há link do perfil**.
- **Òn11zeStudios:** não aparece em nenhum arquivo do repositório.
- **Currículo:** ✅ resolvido — o PDF estático foi substituído pela rota interna `/curriculo` (ver Seção 6).
- Corrigir: card "Localização" com `url: '#'` abre a mesma página em nova aba (`contacts.js` L9).

---

## 5. Plano de Ação Recomendado

### Fase 1 — Atualização rápida de conteúdo (baixo risco, ~1–2 dias)

- [ ] Criar `src/data/site.js`: nome, cargo, bio, e-mail, WhatsApp, Instagram, **GitHub**, **Òn11zeStudios**, **currículo**, localização.
- [ ] Fazer `Hero`, `About`, `Contact`, `Footer` consumirem `site.js`; ano do rodapé dinâmico.
- [ ] Mover `progressData` e `categories` para `src/data/skills.js` (ou `skills.ts`) e atualizar para a stack real (React, TS, Node, Tailwind, PostgreSQL, Python).
- [ ] Substituir os 3 projetos antigos pelos recentes em `projects.js`, com imagens **otimizadas antes** de subir.
- [ ] Decidir: remover o CTA `/projetos` **ou** criar a página (ver Fase 2).
- [ ] Adicionar links de perfil GitHub, organização e currículo; corrigir `href="#"` da localização.
- [ ] Atualizar `index.html` (title + description) e o `README.md`.
- [ ] Otimizar imagens: WebP/AVIF, largura ~800–1200 px, qualidade ~80 (redução esperada de 3,1 MB → <500 KB).

### Fase 2 — Refatoração técnica e visual (1–2 semanas)

**Limpeza**
- [x] Remover `src/App.css` e assets não usados (Lote 1).
- [x] Limpar o conteúdo legado de `src/index.css` (Lote 1).
- [ ] Remover `src/data/skills.js` (após migrar) e os ícones duplicados restantes.
- [ ] Implementar `BrowserRouter` + página `/projetos` com `React.lazy` (decisão: manter `react-router-dom`).
- [ ] Remover `@types/react*` **ou** adotar TypeScript.
- [ ] `npm audit fix`; manter `vite` ≥ 8.2.4.

**Tipagem e qualidade**
- [ ] Adotar TypeScript (`tsconfig`, renomear `.jsx`→`.tsx`, tipar `Project`, `Skill`, `Contact`, `SiteConfig`).
- [ ] Adicionar Prettier e regra `jsx-a11y` no ESLint.
- [ ] Extrair `useScrolled`/`useActiveSection` com um único `IntersectionObserver` compartilhado (o atual cria um observer por elemento).
- [ ] Listeners de scroll com `{ passive: true }`.

**SEO**
- [ ] Meta description, OG/Twitter, canonical, `theme-color`, favicon e apple-touch-icon.
- [ ] `robots.txt`, `sitemap.xml`, `manifest.webmanifest`.
- [ ] JSON-LD `Person` com `sameAs` (GitHub).

**Acessibilidade**
- [ ] `<main>` + skip link; navbar com `aria-expanded`/`aria-controls`; menu mobile `inert` quando fechado.
- [ ] `:focus-visible` global; `prefers-reduced-motion`.
- [ ] Corrigir contrastes (`#2563eb` no botão, `#8b93a1` no muted).
- [ ] `alt=""` em ícones decorativos; nome acessível nos links GitHub por projeto; `width`/`height` nas imagens.
- [ ] Formulário: `autocomplete`, mensagens de erro, `window.open(..., 'noopener,noreferrer')` ou fallback via link `wa.me`.

**CSS/visual**
- [ ] Migrar para Tailwind v4 por componente (ou manter CSS atual com tokens); padronizar escala tipográfica.
- [ ] Trocar `filter: blur(120px)` por `radial-gradient` nos glows.

**Testes e entrega**
- [ ] Vitest + Testing Library (Button, dados, formulário) e Playwright (smoke mobile/desktop).
- [ ] Lighthouse CI no GitHub Actions + deploy automático no GitHub Pages; Dependabot ativo.

### Fase 3 — Evolução opcional
Blog/notas, página de detalhe de projeto, formulário com backend (Formspree/Resend) em vez de apenas WhatsApp, i18n PT/EN, animações com `motion`.

---

## 6. Atualização final (16/12/2026)

Registro das pendências resolvidas após a auditoria:

- ✅ **Currículo:** a pendência de `public/curriculo.pdf` foi resolvida. O PDF estático foi removido e substituído pela rota interna `/curriculo`, alimentada por `src/data/resume.js` e renderizada por `src/pages/ResumePage.jsx`, com layout editorial no tema dark e suporte a impressão/exportação em A4 (`window.print()` + classes `print:` do Tailwind e `@page { size: A4 }`).
- ✅ **Open Graph:** `public/og-image.jpg` foi adicionado, cobrindo a pendência de imagem de compartilhamento social.
- ✅ **Filtros:** a página `/projetos` agora oferece filtros combináveis por categoria e por linguagem, com `languages` declarado em cada projeto de `src/data/projects.js`.

