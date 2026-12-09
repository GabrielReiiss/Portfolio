export const profile = {
  name: "Gabriel Reis Lebron de Oliveira",
  shortName: "Gabriel Reis",
  email: "reislebron@gmail.com",
  linkedin: "https://www.linkedin.com/in/gabriel-reis-725908345/",
  github: "https://github.com/GabrielReiiss",
  cv: "curriculo-gabriel-reis.pdf",
  photo: "fotoPerfil.jpg",
};

export const projects = [
  {
    image: "ajunta.gif",
    tech: [
      "Next.js",
      "React",
      "Go",
      "GraphQL",
      "PostgreSQL",
      "RabbitMQ",
      "Docker",
      "AWS",
    ],
    pt: {
      name: "Ajunta",
      desc: "Rede social para artistas de Contagem - MG, conectando talentos, recrutadores e público.",
      tag: "Projeto acadêmico · 4º período",
      highlight:
        "Melhor projeto do 4º período de Engenharia de Software da PUC Minas",
    },
    en: {
      name: "Ajunta",
      desc: "A social network for artists in Contagem, Minas Gerais, connecting talent, recruiters, and the public.",
      tag: "Academic project · 4th semester",
      highlight:
        "Best project of the 4th semester of the Software Engineering program at PUC Minas",
    },
  },
  {
    image: "autocustoms.gif",
    tech: ["Flutter", "React", "Go", "Terraform", "Docker", "AWS"],
    pt: {
      name: "AutoCustoms",
      desc: "Plataforma B2B2C que conecta clientes a serviços automotivos e oferece gestão modular para lojistas.",
      tag: "Projeto acadêmico · 5º período",
    },
    en: {
      name: "AutoCustoms",
      desc: "A B2B2C platform that connects customers with automotive services and offers modular management tools for shop owners.",
      tag: "Academic project · 5th semester",
    },
  },
  {
    image: "Logo-RocaTech.png",
    background: "#FAFAF9",

    tech: ["React", "Node.js", "Prisma", "MongoDB", "Docker"],
    pt: {
      name: "RoçaTech",
      tag: "Projeto pessoal",
      desc: "Plataforma web de gestão de fazendas de pecuária, que reúne corte, leite e reprodução em um só lugar, do brinco à previsão de parto.",
    },
    en: {
      name: "RoçaTech",
      tag: "Personal project",
      desc: "A web platform for managing livestock farms that brings beef, dairy, and breeding management together in one place, from ear tagging to calving prediction.",
    },
  },
  {
    image: "Banner-Lagzilla.gif",
    background: [
      "linear-gradient(to right, #0D0415, #100419 12.5%, #13051D 25%, #150521 37.5%, #180625 50%, #170624 62.5%, #150521 75%, #13051D 87.5%, #0F0417) top / 100% 50% no-repeat",
      "linear-gradient(to right, #0D0415, #0F0417 12.5%, #100419 25%, #13051D 37.5%, #13051D 50%, #11041A 62.5%, #100419 75%, #0D0415 87.5%, #0D0415) bottom / 100% 50% no-repeat",
      "#0D0415",
    ].join(", "),

    tech: ["JavaScript", "Node.js", "Discord.js"],
    pt: {
      name: "Lagzilla",
      tag: "Projeto pessoal",
      desc: "Bot de Discord da comunidade Tropa da Jogatina, com boas-vindas automáticas, cargos e comandos slash. Roda 24/7 em um celular Android.",
    },
    en: {
      name: "Lagzilla",
      tag: "Personal project",
      desc: "A Discord bot for the Tropa da Jogatina community, with automatic welcome messages, roles, and slash commands. It runs 24/7 on an Android phone.",
    },
  },
];

export const content = {
  pt: {
    pageTitle: "Gabriel Reis - Portfólio",
    skip: "Pular para o conteúdo",
    navLabel: "Principal",
    nav: {
      projects: "Projetos",
      about: "Sobre",
      skills: "Habilidades",
      edu: "Formação",
      exp: "Experiência",
      contact: "Contato",
    },
    langLabel: "Idioma",
    themeToLight: "Mudar para tema claro",
    themeToDark: "Mudar para tema escuro",
    menuOpen: "Abrir menu",
    menuClose: "Fechar menu",

    status: "Estudante de Engenharia de Software · Estagiário Full Stack na SimpleLab",
    heroLine:
      "Transformo regras de negócio em aplicações web bem estruturadas, do front-end ao back-end.",
    place:
      "Pontifícia Universidade Católica de Minas Gerais · Belo Horizonte - Minas Gerais, Brasil",
    ctaProjects: "Ver projetos",
    ctaContact: "Fale comigo",
    cv: "Baixar currículo (PDF)",

    projEyebrow: "Trabalhos selecionados",
    projTitle: "Projetos em destaque",
    seeAll: "Ver todos no GitHub →",
    imgPh: "[Imagem do projeto]",
    imgLabel: "Imagem do projeto",

    aboutTitle: "Sobre mim",
    photoPh: "[Sua foto]",
    photoLabel: "Foto de Gabriel Reis",
    about: [
      "Sou estudante de Engenharia de Software na PUC Minas, no 6º período, e estagiário de desenvolvimento na SimpleLab, onde construo aplicações web full stack com React, Node.js e MongoDB.",
      "Antes disso, passei dois anos na Sisloc Softwares parametrizando sistemas e desenvolvendo documentos em HTML, CSS e JavaScript. Lá, aprendi a traduzir requisitos e regras de negócio em soluções que funcionam para o cliente. Na faculdade, levei essa experiência para projetos como o Ajunta, reconhecido como o melhor projeto do 4º período.",
      "Tenho interesse em desenvolvimento web e mobile, banco de dados e arquitetura de software. Busco escrever código limpo e bem estruturado e quero contribuir com projetos que gerem impacto real.",
    ],

    skillsTitle: "Habilidades e ferramentas",
    skills: [
      {
        title: "Front-end",
        items: "React · Next.js · Angular · HTML · CSS · JavaScript",
      },
      {
        title: "Back-end",
        items: "Java · Spring Boot · Node.js · Go · Python · C/C++",
      },
      {
        title: "Banco de Dados",
        items: "MySQL · MongoDB · PostgreSQL",
      },
      { title: "Ferramentas & Versionamento", items: "Git · GitHub · Docker" },
    ],

    eduTitle: "Formação",
    edu: [
      {
        period: "Fev 2024 – Dez 2027",
        title: "Bacharelado em Engenharia de Software",
        sub: "Pontifícia Universidade Católica de Minas Gerais - PUC Minas · Em andamento",
      },
    ],

    expTitle: "Experiência",
    exp: [
      {
        period: "Mai 2026 – atual",
        title: "Estagiário de Desenvolvimento – SimpleLab",
        sub: "Desenvolvo aplicações web full stack com React no front-end e Node.js no back-end, modelando e consultando dados no MongoDB. Trabalho em time ágil, com foco em código limpo e versionamento com Git.",
      },
      {
        period: "Mar 2025 – Abr 2026",
        title: "Assistente de Sistemas – Sisloc Softwares",
        sub: "Parametrizei o CRM Força de Vendas, com mais de 100 propostas entregues seguindo as regras de negócio de cada cliente. Desenvolvi documentos operacionais em HTML, CSS e JavaScript e fiz a ponte técnica entre suporte, desenvolvimento e implantação.",
      },
      {
        period: "Mar 2024 – Fev 2025",
        title: "Estagiário de Sistemas – Sisloc Softwares",
        sub: "Parametrizei regras de negócio e integrações bancárias de acordo com as exigências fiscais e financeiras dos clientes. Criei documentos fiscais e operacionais em HTML e prestei suporte técnico por acesso remoto.",
      },
    ],

    contactTitle: "Vamos conversar?",
    contactText:
      "Fique à vontade para me chamar para falar sobre um projeto, uma oportunidade ou simplesmente sobre tecnologia.",
  },

  en: {
    pageTitle: "Gabriel Reis - Portfolio",
    skip: "Skip to content",
    navLabel: "Main",
    nav: {
      projects: "Projects",
      about: "About",
      skills: "Skills",
      edu: "Education",
      exp: "Experience",
      contact: "Contact",
    },
    langLabel: "Language",
    themeToLight: "Switch to light theme",
    themeToDark: "Switch to dark theme",
    menuOpen: "Open menu",
    menuClose: "Close menu",

    status: "Software Engineering student · Full-Stack Intern at SimpleLab",
    heroLine:
      "I turn business rules into well-structured web applications, from front end to back end.",
    place:
      "Pontifical Catholic University of Minas Gerais · Belo Horizonte - Minas Gerais, Brazil",
    ctaProjects: "See projects",
    ctaContact: "Get in touch",
    cv: "Download résumé (PDF)",

    projEyebrow: "Selected work",
    projTitle: "Featured projects",
    seeAll: "See all on GitHub →",
    imgPh: "[Project image]",
    imgLabel: "Project image",

    aboutTitle: "About me",
    photoPh: "[Your photo]",
    photoLabel: "Photo of Gabriel Reis",
    about: [
      "I am a Software Engineering student at PUC Minas, currently in my 6th semester, and a development intern at SimpleLab, where I build full-stack web applications with React, Node.js, and MongoDB.",
      "Before that, I spent two years at Sisloc Softwares configuring systems and developing documents with HTML, CSS, and JavaScript. There, I learned to translate requirements and business rules into solutions that work for the client. At university, I have brought this experience to projects such as Ajunta, recognized as the best project of the 4th semester.",
      "I am interested in web and mobile development, databases, and software architecture. I strive to write clean, well-structured code, and I want to contribute to projects that create real impact.",
    ],

    skillsTitle: "Skills and tools",
    skills: [
      {
        title: "Front-end",
        items: "React · Next.js · Angular · HTML · CSS · JavaScript",
      },
      {
        title: "Back-end",
        items: "Java · Spring Boot · Node.js · Go · Python · C/C++",
      },
      {
        title: "Databases",
        items: "MySQL · MongoDB · PostgreSQL",
      },
      { title: "Tools & version control", items: "Git · GitHub · Docker" },
    ],

    eduTitle: "Education",
    edu: [
      {
        period: "Feb 2024 – Dec 2027",
        title: "Bachelor's Degree in Software Engineering",
        sub: "Pontifical Catholic University of Minas Gerais - PUC Minas · In progress",
      },
    ],

    expTitle: "Experience",
    exp: [
      {
        period: "May 2026 – present",
        title: "Software Development Intern – SimpleLab",
        sub: "I develop full-stack web applications using React on the front end and Node.js on the back end, modeling and querying data in MongoDB. I work on an agile team, with a focus on clean code and version control with Git.",
      },
      {
        period: "Mar 2025 – Apr 2026",
        title: "Systems Assistant – Sisloc Softwares",
        sub: "I configured the Força de Vendas CRM, delivering more than 100 proposals that followed each client's business rules. I developed operational documents with HTML, CSS, and JavaScript and acted as the technical bridge between support, development, and implementation.",
      },
      {
        period: "Mar 2024 – Feb 2025",
        title: "Systems Intern – Sisloc Softwares",
        sub: "I configured business rules and bank integrations according to each client's tax and financial requirements. I created tax and operational documents in HTML and provided technical support via remote access.",
      },
    ],

    contactTitle: "Let's talk!",
    contactText:
      "Feel free to reach out to talk about a project, an opportunity, or simply technology.",
  },
};
