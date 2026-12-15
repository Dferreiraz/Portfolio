# Portfólio — Davi Ferreira

Site pessoal e vitrine de projetos de **Davi Ferreira**, desenvolvedor Full Stack.
Disponível em [dferreiradev.netlify.app](https://dferreiradev.netlify.app/).

## Stack

- **React 19** + **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router 7** (`/` e `/projetos`)
- **Lucide React** para ícones vetoriais
- **ESLint 10** para lint

## Estrutura

```
.
├─ public/                  # assets estáticos (favicon, robots, sitemap, _redirects)
├─ src/
│  ├─ assets/images/        # screenshots dos projetos e ícones de contato
│  ├─ components/
│  │  ├─ Navbar/ Hero/ About/ Skills/ Projects/ Contact/ Footer/
│  │  └─ UI/                # Button, IconButton, Reveal, SectionHeader
│  ├─ data/                 # site.js, projects.js, skills.js, contacts.js, navLinks.js
│  ├─ hooks/                # useReveal, useNavbarScroll
│  ├─ pages/                # Home, ProjectsPage
│  ├─ utils/                # scrollToSection
│  ├─ App.jsx               # rotas + skip link
│  ├─ main.jsx
│  └─ index.css             # tema Tailwind, tokens e regras base (único CSS do projeto)
├─ index.html               # SEO, Open Graph, JSON-LD
└─ vite.config.js
```

Todo o estilo é feito com classes utilitárias do Tailwind diretamente no JSX.
O tema (cores, fontes e animações) fica no bloco `@theme` de `src/index.css`.

## Comandos

```bash
npm install      # instala dependências
npm run dev      # servidor de desenvolvimento
npm run lint     # ESLint
npm run build    # build de produção em dist/
npm run preview  # pré-visualiza o build
```

## Deploy (Netlify)

- Build command: `npm run build`
- Publish directory: `dist`
- `public/_redirects` contém `/* /index.html 200` para o fallback de SPA
  (rotas como `/projetos` funcionam em acesso direto).

## Pendências de conteúdo

- `public/curriculo.pdf` — adicionar o PDF para o link “Currículo” do rodapé.
- Imagem Open Graph (`og-image.png`) para preview em redes sociais.
