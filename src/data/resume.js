/**
 * Dados do currículo exibidos em /curriculo.
 * Fonte única de verdade para a página dedicada e para impressão em PDF.
 */
export const resume = {
  header: {
    name: 'Davi Roberto de Almeida Ferreira',
    location: 'Suzano - SP',
    contacts: [
      { label: '(11) 91051-9200', url: 'https://wa.me/5511910519200' },
      { label: 'davi2580vege@gmail.com', url: 'mailto:davi2580vege@gmail.com' },
    ],
    links: [
      {
        label: 'LinkedIn',
        value: 'linkedin.com/in/davirobertoferreira',
        url: 'https://linkedin.com/in/davirobertoferreira',
      },
      { label: 'GitHub', value: 'github.com/Dferreiraz', url: 'https://github.com/Dferreiraz' },
      {
        label: 'Portfólio',
        value: 'dferreiradev.netlify.app',
        url: 'https://dferreiradev.netlify.app',
      },
    ],
  },

  objective:
    'Desenvolvedor Full Stack / Web e estudante de Engenharia de Software, aplicando React, TypeScript, JavaScript (ES6+), Node.js, PostgreSQL e Python na criação de interfaces responsivas, APIs REST e aplicações modernas.',

  experience: [
    {
      role: 'Desenvolvedor Front-End',
      company: 'Capamais',
      companyUrl: 'https://capamais.com.br/',
      context: 'Assistência Técnica Especializada e Loja de Acessórios — Mooca, São Paulo - SP',
      description:
        'Desenvolvimento de website institucional e comercial multipágina em React e Vite com componentes reutilizáveis, layout responsivo (mobile-first) e integração com WhatsApp e Google Maps.',
    },
    {
      role: 'Desenvolvedor Front-End',
      company: 'Performa Para-Brisas',
      companyUrl: 'https://performa-parabrisas.vercel.app/',
      context: 'Performa Para Brisas LTDA Vidros Automotivos — Itapeva - SP',
      description:
        'Desenvolvimento de site institucional multipágina responsivo para portfólio de serviços automotivos e atendimento regional, com deploy contínuo na Vercel.',
    },
  ],

  education: [
    {
      degree: 'Bacharelado em Engenharia de Software',
      institution: 'Universidade Estácio de Sá',
      period: 'Nov/2026 – Dez/2030',
      status: 'Cursando',
    },
  ],

  courses: [
    { name: 'Programação em Python', status: 'Cursando', institution: 'SENAI Frederico Jacob (Tatuapé)' },
    { name: 'Desenvolvedor Front-End', institution: 'SENAI Suíço-Brasileiro' },
    { name: 'Capacita+ Inteligência Artificial', institution: 'Google Cloud & SENAI' },
    { name: 'Espanhol (Nível Intermediário)', institution: 'CEL Raul Brasil' },
  ],

  skills: [
    {
      label: 'Linguagens',
      items: ['JavaScript (ES6+)', 'TypeScript', 'Python', 'HTML5', 'CSS3'],
    },
    {
      label: 'Frameworks & Back-End',
      items: ['React', 'Vite', 'Node.js', 'Express', 'Tailwind CSS', 'PostgreSQL', 'SQLite'],
    },
    {
      label: 'Ferramentas & Práticas',
      items: [
        'Git/GitHub',
        'Docker',
        'Vercel',
        'Render',
        'Netlify',
        'Postman',
        'Arquitetura de componentes reutilizáveis',
        'Mobile-First',
        'UI/UX',
      ],
    },
  ],

  languages: [
    { name: 'Português', level: 'Nativo' },
    { name: 'Espanhol', level: 'Intermediário' },
  ],
};
