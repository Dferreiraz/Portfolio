/**
 * Projetos do portfólio.
 * - featured: true  -> aparece na Home (até 4), na ordem deste array
 * - categories      -> usado pelos filtros de área da página /projetos
 * - languages       -> usado pelos filtros de linguagem da página /projetos
 * - image ausente   -> card usa `gradient` como placeholder
 * - repoUrl: null   -> repositório privado; o card mostra a demo + badge
 * - demoUrl: null   -> sem demo publicada; o card mostra só o repositório
 */
export const projects = [
  // ── Destaques da Home ──────────────────────────────────────────────
  {
    id: 'performa-parabrisas',
    title: 'Performa Para-brisas',
    description:
      'Plataforma web institucional e catálogo digital para especialista em vidros automotivos, com apresentação de serviços, marcas atendidas e canais rápidos de orçamento.',
    tech: ['ReactJS', 'CSS3', 'Vite'],
    languages: ['JavaScript'],
    categories: ['Front-End'],
    demoUrl: 'https://performa-parabrisas.vercel.app/',
    repoUrl: null,
    gradient: 'linear-gradient(135deg, #0c4a6e 0%, #38bdf8 100%)',
    featured: true,
  },
  {
    id: 'capamais',
    title: 'CapaMais',
    description:
      'Website comercial e vitrine digital para loja especializada em capas e acessórios automotivos, focado em conversão, performance e navegação mobile-first.',
    tech: ['ReactJS', 'JavaScript (ES6+)', 'CSS3'],
    languages: ['JavaScript'],
    categories: ['Front-End'],
    demoUrl: 'https://capamais.com.br/',
    repoUrl: null,
    gradient: 'linear-gradient(135deg, #7f1d1d 0%, #f97316 100%)',
    featured: true,
  },
  {
    id: 'dinoatlas-api',
    title: 'DinoAtlasAPI',
    description:
      'Aplicação full-stack e API RESTful dedicada à catalogação e consulta de dados paleontológicos sobre dinossauros, com interface web e endpoints estruturados em JSON.',
    tech: ['Node.js', 'HTML5', 'CSS3', 'JSON', 'Render'],
    languages: ['JavaScript'],
    categories: ['Full Stack', 'Back-End', 'Front-End'],
    demoUrl: 'https://dinoatlasapi.onrender.com/',
    repoUrl: 'https://github.com/Dferreiraz/DinoAtlasAPI',
    gradient: 'linear-gradient(135deg, #14532d 0%, #84cc16 100%)',
    featured: true,
  },

  // ── Sistemas completos ────────────────────────────────────────────
  {
    id: 'agenda-pro',
    title: 'AgendaPro',
    description:
      'Plataforma SaaS de agendamento e gestão de horários com interface moderna e foco em produtividade.',
    tech: ['ReactJS', 'Tailwind CSS', 'Vite'],
    languages: ['JavaScript'],
    categories: ['Front-End'],
    demoUrl: 'https://oagendapro.vercel.app/',
    repoUrl: 'https://github.com/Dferreiraz/AgendaPro',
    gradient: 'linear-gradient(135deg, #3730a3 0%, #0ea5e9 100%)',
    featured: false,
  },
  {
    id: 'barber-pro',
    title: 'BarberPro',
    description:
      'Sistema full-stack de gestão e agendamento para barbearias com API REST, controle de horários, serviços e banco PostgreSQL.',
    tech: ['Node.js', 'ReactJS', 'Vite', 'PostgreSQL', 'Tailwind CSS'],
    languages: ['JavaScript'],
    categories: ['Full Stack', 'Back-End', 'Front-End'],
    demoUrl: 'https://obarberpro.vercel.app/login',
    repoUrl: 'https://github.com/Dferreiraz/BarberPro',
    apiUrl: 'https://barberpro-agvh.onrender.com/',
    gradient: 'linear-gradient(135deg, #7c2d12 0%, #f59e0b 100%)',
    featured: false,
  },
  {
    id: 'pokemon-explorer',
    title: 'Pokémon Explorer',
    description:
      'Pokédex retrô interativa consumindo a PokéAPI com cache local, prefetch inteligente e transições fluidas sem recarregamento.',
    tech: ['ReactJS', 'JavaScript (ES6+)', 'PokéAPI', 'Vite'],
    languages: ['JavaScript'],
    categories: ['Front-End'],
    demoUrl: 'https://opokemonexplorer.vercel.app/',
    repoUrl: 'https://github.com/Dferreiraz/PokemonExplorer',
    gradient: 'linear-gradient(135deg, #991b1b 0%, #facc15 100%)',
    featured: false,
  },
  {
    id: 'dino-dex',
    title: 'DinoDex',
    description:
      'Enciclopédia interativa de dinossauros com busca, filtros por período/dieta e visualização detalhada de espécies.',
    tech: ['HTML5 & CSS3', 'JavaScript (ES6+)'],
    languages: ['JavaScript'],
    categories: ['Front-End'],
    demoUrl: 'https://dferreiraz.github.io/DinoDex/',
    repoUrl: 'https://github.com/Dferreiraz/DinoDex',
    gradient: 'linear-gradient(135deg, #064e3b 0%, #2dd4bf 100%)',
    featured: false,
  },
  {
    id: 'doc-transcriber',
    title: 'DocTranscriber',
    description:
      'Aplicação full-stack em Node.js e React para transcrição, extração e processamento automatizado de documentos e textos.',
    tech: ['Node.js', 'ReactJS', 'Vite'],
    languages: ['JavaScript'],
    categories: ['Full Stack', 'Back-End', 'Front-End'],
    demoUrl: null,
    repoUrl: 'https://github.com/Dferreiraz/DocTranscriber',
    gradient: 'linear-gradient(135deg, #1e293b 0%, #06b6d4 100%)',
    featured: false,
  },

  // ── Jogos ─────────────────────────────────────────────────────────
  {
    id: 'simulator-tech-repair',
    title: 'SimulatorTechRepair',
    description:
      'Simulador 3D de oficina de manutenção de computadores no navegador com diagnósticos de hardware, troca de peças e progressão.',
    tech: ['ReactJS', 'Three.js / WebGL', 'Tailwind CSS', 'Vite'],
    languages: ['JavaScript'],
    categories: ['Jogos', 'Front-End'],
    demoUrl: 'https://simulatortechrepair.vercel.app/',
    repoUrl: 'https://github.com/On11zeStudios/SimulatorTechRepair',
    gradient: 'linear-gradient(135deg, #1e3a8a 0%, #8b5cf6 100%)',
    featured: false,
  },
  {
    id: 'school-scape',
    title: 'SchoolScape',
    description:
      'Jogo 2D furtivo de fuga escolar com detecção de dispositivo (desktop/mobile), cones de visão de NPCs e ranking global persistente.',
    tech: ['Node.js', 'HTML5', 'Tailwind CSS', 'Railway'],
    languages: ['JavaScript'],
    categories: ['Jogos', 'Full Stack', 'Back-End'],
    demoUrl: 'https://schoolscape-production.up.railway.app/',
    repoUrl: 'https://github.com/On11zeStudios/SchoolScape',
    gradient: 'linear-gradient(135deg, #065f46 0%, #22c55e 100%)',
    featured: false,
  },

  // ── Laboratórios ──────────────────────────────────────────────────
  {
    id: 'react-lab',
    title: 'React.Lab',
    description:
      'Laboratório prático de componentes, hooks, gerenciamento de estado e padrões modernos no ecossistema React.',
    tech: ['ReactJS', 'Tailwind CSS', 'Vite'],
    languages: ['JavaScript'],
    categories: ['Labs', 'Front-End'],
    demoUrl: 'https://laboratorioreact.vercel.app/',
    repoUrl: 'https://github.com/Dferreiraz/React.Lab',
    gradient: 'linear-gradient(135deg, #0e7490 0%, #38bdf8 100%)',
    featured: false,
  },
  {
    id: 'logic-ts-lab',
    title: 'LogicTS.Lab',
    description:
      'Coleção estruturada de fundamentos e mini-projetos práticos em TypeScript estrito com Vite e Tailwind CSS.',
    tech: ['TypeScript', 'Tailwind CSS', 'Vite'],
    languages: ['TypeScript'],
    categories: ['Labs', 'Front-End'],
    demoUrl: 'https://dferreiraz.github.io/LogicTS.Lab/',
    repoUrl: 'https://github.com/Dferreiraz/LogicTS.Lab',
    gradient: 'linear-gradient(135deg, #1e40af 0%, #64748b 100%)',
    featured: false,
  },
  {
    id: 'logic-js-lab',
    title: 'LogicJS.Lab',
    description:
      'Repositório dedicado à lógica de programação, manipulação de DOM e algoritmos em JavaScript moderno.',
    tech: ['JavaScript (ES6+)', 'HTML5 & CSS3'],
    languages: ['JavaScript'],
    categories: ['Labs', 'Front-End'],
    demoUrl: 'https://dferreiraz.github.io/LogicJS.Lab/',
    repoUrl: 'https://github.com/Dferreiraz/LogicJS.Lab',
    gradient: 'linear-gradient(135deg, #854d0e 0%, #facc15 100%)',
    featured: false,
  },
  {
    id: 'logic-py-lab',
    title: 'LogicPy.Lab',
    description:
      'Acervo de algoritmos, estruturas de dados e exercícios em Python padronizados com Ruff, Pyright e Pytest.',
    tech: ['Python', 'Pytest', 'Ruff'],
    languages: ['Python'],
    categories: ['Python', 'Labs'],
    demoUrl: null,
    repoUrl: 'https://github.com/Dferreiraz/LogicPy.Lab',
    gradient: 'linear-gradient(135deg, #065f46 0%, #0ea5e9 100%)',
    featured: false,
  },
  {
    id: 'crud-lab',
    title: 'CRUD.Lab',
    description:
      'Laboratório focado em operações CRUD, persistência de dados, validação e integração de APIs.',
    tech: ['NodeJS', 'APIs REST', 'JavaScript (ES6+)'],
    languages: ['JavaScript'],
    categories: ['Labs', 'Back-End'],
    demoUrl: null,
    repoUrl: 'https://github.com/Dferreiraz/CRUD.Lab',
    gradient: 'linear-gradient(135deg, #581c87 0%, #ec4899 100%)',
    featured: false,
  },
  {
    id: 'fetch-lab',
    title: 'Fetch.Lab',
    description:
      'Experimentos práticos com requisições assíncronas, consumo de APIs REST, tratamento de erros e estados de carregamento.',
    tech: ['JavaScript (ES6+)', 'APIs REST'],
    languages: ['JavaScript'],
    categories: ['Labs', 'Front-End'],
    demoUrl: 'https://dferreiraz.github.io/Fetch.Lab/',
    repoUrl: 'https://github.com/Dferreiraz/Fetch.Lab',
    gradient: 'linear-gradient(135deg, #134e4a 0%, #22d3ee 100%)',
    featured: false,
  },
  {
    id: 'interface-lab',
    title: 'Interface.Lab',
    description:
      'Estudos de UI, layouts responsivos, micro-interações e componentes visuais modernos.',
    tech: ['HTML5 & CSS3', 'JavaScript (ES6+)'],
    languages: ['JavaScript'],
    categories: ['Labs', 'Front-End'],
    demoUrl: 'https://dferreiraz.github.io/Interface.Lab/',
    repoUrl: 'https://github.com/Dferreiraz/Interface.Lab',
    gradient: 'linear-gradient(135deg, #831843 0%, #a855f7 100%)',
    featured: false,
  },
  {
    id: 'creative-lab',
    title: 'Creative.Lab',
    description:
      'Experimentos criativos com animações, efeitos visuais e interatividade na web.',
    tech: ['HTML5 & CSS3', 'JavaScript (ES6+)'],
    languages: ['JavaScript'],
    categories: ['Labs', 'Front-End'],
    demoUrl: 'https://dferreiraz.github.io/Creative.Lab/',
    repoUrl: 'https://github.com/Dferreiraz/Creative.Lab',
    gradient: 'linear-gradient(135deg, #701a75 0%, #f97316 100%)',
    featured: false,
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
