# Davi Ferreira | Portfólio

<p align="center">
  **Portfólio pessoal e vitrine de projetos**
  <br />
  Desenvolvedor Full Stack
  <br /><br />
  <a href="https://dferreiradev.netlify.app/">Acessar portfólio</a>
</p>

---

## Sobre o projeto

Este repositório contém o código-fonte do meu portfólio profissional, desenvolvido para apresentar minha trajetória na programação, minhas habilidades técnicas e os projetos que venho construindo ao longo da minha jornada como desenvolvedor.

O projeto foi pensado para oferecer uma experiência de navegação intuitiva, responsiva e acessível, mantendo uma identidade visual moderna e consistente.

## Tecnologias

| Tecnologia | Aplicação |
|---|---|
| React 19 | Construção da interface |
| Vite 8 | Ambiente de desenvolvimento e build |
| Tailwind CSS v4 | Estilização e design system |
| React Router 7 | Navegação e gerenciamento de rotas |
| Lucide React | Ícones vetoriais |
| ESLint 10 | Padronização e qualidade do código |

## Funcionalidades

- Apresentação pessoal e profissional.
- Seção sobre minha trajetória na programação.
- Exibição de habilidades e tecnologias.
- Galeria de projetos com página dedicada (`/projetos`) e filtros combináveis por categoria e linguagem.
- Currículo em página dedicada (`/curriculo`), com layout editorial e exportação em PDF via impressão (A4).
- Links para contato e redes profissionais.
- Navegação responsiva.
- Animações e efeitos de interação.
- Otimizações de SEO e compartilhamento social.
- Recursos de acessibilidade.

## Rotas

| Rota | Página | Descrição |
|---|---|---|
| `/` | `Home` | Landing com Hero, Sobre, Projetos em destaque e Contato |
| `/projetos` | `ProjectsPage` | Galeria completa com filtros combináveis por categoria e linguagem |
| `/curriculo` | `ResumePage` | Currículo completo com botão **Imprimir / Salvar PDF** (A4) |

### Filtros de `/projetos`

Os filtros são organizados em dois grupos acessíveis (`role="group"`, `aria-pressed` e contadores dinâmicos):

- **Por Categoria:** Todos, Full Stack, Front-End, Back-End, Jogos, Labs.
- **Por Linguagem:** JavaScript, TypeScript, Python.

Cada projeto em `src/data/projects.js` declara `categories` (área) e `languages` (linguagem principal), e os dois filtros podem ser combinados. Um botão **Limpar filtro** retorna rapidamente para **Todos**.

### Currículo (`/curriculo`)

O antigo arquivo estático `public/curriculo.pdf` foi removido. O currículo agora é uma página interna da aplicação:

- **Dados:** `src/data/resume.js` (cabeçalho, objetivo, experiências, formação, cursos, competências e idiomas).
- **Renderização:** `src/pages/ResumePage.jsx`, no tema dark do portfólio.
- **Impressão:** o botão **Imprimir / Salvar PDF** chama `window.print()`; as classes `print:` do Tailwind ocultam Navbar/Footer e limpam o layout, e `@page { size: A4; margin: 14mm }` (em `src/index.css`) garante a folha A4.


## Estrutura do projeto

```text
.
├── docs/
│   └── audit-portfolio.md
│
├── public/
│   ├── _redirects
│   ├── favicon.svg
│   ├── og-image.jpg
│   ├── robots.txt
│   └── sitemap.xml
│
├── src/
│   ├── assets/
│   │   └── images/
│   │
│   ├── components/
│   │   ├── Navbar/
│   │   ├── Hero/
│   │   ├── About/
│   │   ├── Skills/
│   │   ├── Projects/
│   │   ├── Contact/
│   │   ├── Footer/
│   │   └── UI/
│   │
│   ├── data/
│   │   ├── navLinks.js
│   │   ├── projects.js
│   │   ├── resume.js
│   │   └── site.js
│   │
│   ├── hooks/
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── ProjectsPage.jsx
│   │   └── ResumePage.jsx
│   │
│   ├── utils/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── vite.config.js
└── package.json
```

### Organização

O projeto utiliza uma arquitetura baseada em componentes, separando responsabilidades e facilitando a manutenção e evolução da aplicação.

- **components:** componentes visuais e seções reutilizáveis.
- **data:** centralização dos dados do portfólio (`site.js`, `projects.js`, `resume.js`, `navLinks.js`).
- **hooks:** hooks personalizados para comportamentos da interface.
- **pages:** páginas da aplicação (`Home`, `ProjectsPage`, `ResumePage`) e estruturas de navegação.
- **utils:** funções auxiliares.
- **assets:** recursos visuais utilizados na aplicação.

A estilização é realizada com Tailwind CSS diretamente nos componentes JSX. Os tokens de design, cores, tipografia e animações estão centralizados em `src/index.css`, utilizando `@theme`.

## Deploy

O projeto está hospedado na **Netlify**.

**Acesse:** [dferreiradev.netlify.app](https://dferreiradev.netlify.app/)

| Configuração | Valor |
|---|---|
| Plataforma | Netlify |
| Build command | `npm run build` |
| Publish directory | `dist` |

O arquivo `public/_redirects` configura o fallback de Single Page Application (SPA), permitindo o acesso direto às rotas da aplicação.

## Melhorias futuras

- [x] Criar imagem Open Graph personalizada (`public/og-image.jpg`).
- [ ] Continuar adicionando projetos ao portfólio.
- [ ] Evoluir a apresentação dos projetos e suas informações.

---

## Autor

**Davi Ferreira**

Desenvolvedor Full Stack, interessado em desenvolvimento de software, tecnologias web e criação de soluções digitais.

- **Portfólio:** [dferreiradev.netlify.app](https://dferreiradev.netlify.app/)
- **GitHub:** [@Dferreiraz](https://github.com/Dferreiraz)
- **LinkedIn:** [Davi Ferreira](https://linkedin.com/in/davirobertoferreira)

---

<p align="center">
  Desenvolvido por <strong>Davi Ferreira</strong>.
</p>
