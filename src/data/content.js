export const profile = {
  name: 'Gabriel Reis Lebron de Oliveira',
  shortName: 'Gabriel Reis',
  email: 'reislebron@email.com',
  linkedin: 'https://www.linkedin.com/in/gabriel-reis-725908345/',
  github: 'https://github.com/GabrielReiiss',
  cv: 'Currículo - Gabriel Reis.pdf',
  photo: 'fotoPerfil.jpg',
}

export const projects = [
  {
    image: 'ajunta.gif',
    tech: ['Next.js', 'React', 'Go', 'GraphQL', 'PostgreSQL', 'RabbitMQ', 'Docker', 'AWS'],
    pt: {
      name: 'Ajunta',
      desc: 'Rede social para artistas de Contagem - MG, conectando talentos, recrutadores e público.',
      highlight: 'Melhor projeto do 4º semestre de Engenharia de Software da PUC-MG',
    },
    en: {
      name: 'Ajunta',
      desc: 'Social network for artists in Contagem - MG, connecting talents, recruiters and the public.',
      highlight: 'Best project of the 4th semester of Software Engineering at PUC Minas',
    },
  },
  {
    image: 'autocustoms.gif',
    tech: ['Flutter', 'React', 'Go', 'Terraform', 'Docker', 'AWS'],
    pt: {
      name: 'AutoCustoms',
      desc: 'Plataforma B2B2C que conecta clientes a serviços automotivos e oferece gestão modular para lojistas.',
    },
    en: {
      name: 'AutoCustoms',
      desc: 'B2B2C platform that connects customers to automotive services and offers modular management for retailers.',
    },
  },
  {
    image: 'Logo-RocaTech.png',
    background: '#FAFAF9', // mesma cor do fundo da imagem, preenche as faixas

    tech: ['React', 'Node.js', 'Prisma', 'MongoDB', 'Docker'],
    pt: {
      name: 'RoçaTech',
      desc: 'Plataforma web de gestão de fazendas de pecuária, que reúne corte, leite e reprodução em um só lugar, do brinco à previsão de parto.',
    },
    en: {
      name: 'RoçaTech',
      desc: 'Web platform for managing livestock farms, bringing together slaughter, milk, and reproduction in one place, from ear tag to birth prediction.',
    },
  },
  {
    image: 'Banner-Lagzilla.gif',
    // Imagem inteira, sem corte. As faixas de cima e de baixo repetem o
    // degradê roxo das bordas do banner, para parecer uma imagem só.
    background: [
      'linear-gradient(to right, #0D0415, #100419 12.5%, #13051D 25%, #150521 37.5%, #180625 50%, #170624 62.5%, #150521 75%, #13051D 87.5%, #0F0417) top / 100% 50% no-repeat',
      'linear-gradient(to right, #0D0415, #0F0417 12.5%, #100419 25%, #13051D 37.5%, #13051D 50%, #11041A 62.5%, #100419 75%, #0D0415 87.5%, #0D0415) bottom / 100% 50% no-repeat',
      '#0D0415',
    ].join(', '),

    tech: ['JavaScript', 'Node.js', 'Discord.js'],
    pt: {
      name: 'Lagzilla',
      desc: 'Bot de Discord da comunidade Tropa da Jogatina, com boas-vindas automáticas, cargos e comandos slash. Roda 24/7 em um celular Android.',
    },
    en: {
      name: 'Lagzilla',
      desc: 'Discord bot for the Tropa da Jogatina community, with automatic welcome messages, roles, and slash commands. Runs 24/7 on an Android phone.',
    },
  },
]

// ---------- Textos da interface ----------
export const content = {
  pt: {
    pageTitle: 'Gabriel Reis - Portfólio',
    skip: 'Pular para o conteúdo',
    navLabel: 'Principal',
    nav: { projects: 'Projetos', about: 'Sobre', skills: 'Habilidades', edu: 'Formação', contact: 'Contato' },
    langLabel: 'Idioma',
    themeToLight: 'Mudar para tema claro',
    themeToDark: 'Mudar para tema escuro',

    status: 'Estudante de Engenharia de Software',
    heroLine: '[Sua frase de impacto — ex.: Construo aplicações web simples de usar e fáceis de manter.]',
    place: 'Pontifícia Universidade Católica de Minas Gerais · Belo Horizonte - Minas Gerais, Brasil',
    ctaProjects: 'Ver projetos',
    ctaContact: 'Fale comigo',
    cv: 'Baixar currículo (PDF)',

    projEyebrow: 'Trabalhos selecionados',
    projTitle: 'Projetos em destaque',
    seeAll: 'Ver todos no GitHub →',
    imgPh: '[Imagem do projeto]',
    imgLabel: 'Imagem do projeto',

    aboutTitle: 'Sobre mim',
    photoPh: '[Sua foto]',
    photoLabel: 'Foto de Gabriel Reis',
    about: [
      'Sou estudante de Engenharia de Software na Pontifícia Universidade Católica de Minas Gerais, no 6º semestre. [Uma frase sobre o que mais gosta de construir — ex.: aplicações web, APIs, apps mobile.]',
      '[Uma frase sobre como você trabalha — ex.: código organizado, testes e boa comunicação com o time.]',
      'Hoje busco um estágio em [área — ex.: back-end / front-end / full-stack] para aprender com um time e contribuir desde o primeiro mês.',
    ],

    skillsTitle: 'Habilidades e ferramentas',
    skills: [
      { title: 'Linguagens', items: '[ex.: Java · Python · JavaScript]' },
      { title: 'Front-end', items: '[ex.: HTML · CSS · React]' },
      { title: 'Back-end e dados', items: '[ex.: Node.js · Spring · SQL]' },
      { title: 'Ferramentas', items: '[ex.: Git · Docker · Figma]' },
    ],

    eduTitle: 'Formação e experiência',
    edu: [
      { period: '[2023 – 2027]', title: 'Bacharelado em Engenharia de Software', sub: '[Universidade] · [previsão de conclusão]' },
      { period: '[Período]', title: '[Estágio, monitoria ou projeto de extensão]', sub: '[Onde] · [O que você fez, em uma linha]' },
      { period: '[Ano]', title: '[Curso ou certificação]', sub: '[Instituição]' },
    ],

    contactTitle: 'Vamos conversar?',
    contactText: 'Estou aberto a vagas de estágio e projetos. Respondo em até [24 horas].',
  },

  en: {
    pageTitle: 'Gabriel Reis - Portfolio',
    skip: 'Skip to content',
    navLabel: 'Main',
    nav: { projects: 'Projects', about: 'About', skills: 'Skills', edu: 'Education', contact: 'Contact' },
    langLabel: 'Language',
    themeToLight: 'Switch to light theme',
    themeToDark: 'Switch to dark theme',

    status: 'Software Engineering student',
    heroLine: '[Your impact line — e.g. I build web apps that are easy to use and easy to maintain.]',
    place: 'Pontifical Catholic University of Minas Gerais · Belo Horizonte - Minas Gerais, Brazil',
    ctaProjects: 'See projects',
    ctaContact: 'Get in touch',
    cv: 'Download résumé (PDF)',

    projEyebrow: 'Selected work',
    projTitle: 'Featured projects',
    seeAll: 'See all on GitHub →',
    imgPh: '[Project image]',
    imgLabel: 'Project image',

    aboutTitle: 'About me',
    photoPh: '[Your photo]',
    photoLabel: 'Photo of Gabriel Reis',
    about: [
      'I am a Software Engineering student at Pontifical Catholic University of Minas Gerais, in my 6th semester. [One sentence on what you enjoy building — e.g. web apps, APIs, mobile apps.]',
      '[One sentence on how you work — e.g. clean code, tests and clear communication with the team.]',
      'I am looking for a [back-end / front-end / full-stack] internship where I can learn from a team and contribute from the first month.',
    ],

    skillsTitle: 'Skills and tools',
    skills: [
      { title: 'Languages', items: '[e.g. Java · Python · JavaScript]' },
      { title: 'Front-end', items: '[e.g. HTML · CSS · React]' },
      { title: 'Back-end & data', items: '[e.g. Node.js · Spring · SQL]' },
      { title: 'Tools', items: '[e.g. Git · Docker · Figma]' },
    ],

    eduTitle: 'Education and experience',
    edu: [
      { period: '[2023 – 2027]', title: 'B.Sc. in Software Engineering', sub: '[University] · [expected graduation]' },
      { period: '[Period]', title: '[Internship, teaching assistant or extension project]', sub: '[Where] · [What you did, in one line]' },
      { period: '[Year]', title: '[Course or certification]', sub: '[Institution]' },
    ],

    contactTitle: 'Let’s talk?',
    contactText: 'I am open to internships and projects. I reply within [24 hours].',
  },
}
