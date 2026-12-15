/**
 * Fonte única de verdade para identidade, links e contato do portfólio.
 * Qualquer texto/URL institucional deve ser consumido daqui.
 */
export const site = {
  name: 'Davi Ferreira',
  role: 'Desenvolvedor Full Stack',
  headline: 'ReactJS · TypeScript · NodeJS · Tailwind CSS · PostgreSQL · Python',
  tagline:
    'Construo aplicações web modernas, APIs escaláveis, automações e jogos 2D/3D para navegador com foco em performance e experiência do usuário.',
  bio: [
    'Desenvolvedor Full Stack freelancer e graduando em Engenharia de Software (Estácio), focado em construir aplicações web modernas, APIs escaláveis, ferramentas de automação e jogos 2D/3D para navegador.',
    'Sempre com código limpo, arquitetura documentada e foco na experiência do usuário.',
  ],
  location: 'São Paulo - SP, Brasil',
  links: {
    github: 'https://github.com/Dferreiraz',
    studio: 'https://github.com/On11zeStudios',
    // Coloque o PDF em public/curriculo.pdf para o link funcionar.
    resume: '/curriculo.pdf',
  },
  contact: {
    whatsapp: {
      label: 'WhatsApp',
      info: '(11) 91051-9200',
      url: 'https://wa.me/5511910519200',
    },
    email: {
      label: 'E-mail',
      info: 'davi2580vege@gmail.com',
      url: 'mailto:davi2580vege@gmail.com',
    },
    location: {
      label: 'Localização',
      info: 'São Paulo - SP',
      url: 'https://www.google.com/maps/search/?api=1&query=S%C3%A3o+Paulo+SP',
    },
    instagram: {
      label: 'Instagram',
      info: 'dferreira.dev',
      url: 'https://instagram.com/dferreira.dev',
    },
  },
};
