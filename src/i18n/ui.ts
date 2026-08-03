export const languages = {
  en: 'EN',
  es: 'ES',
};

export const defaultLang = 'en';

export type Project = {
  title: string;
  description: string;
  skills: string[];
  demoURL?: string;
  repoURL: string;
  imgSrc: string;
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  description: string;
  url: string;
  skills: string[];
};

export const skillIcons: Record<string, string> = {
  JavaScript: 'skill-icons:javascript',
  TypeScript: 'skill-icons:typescript',
  React: 'skill-icons:react-dark',
  Next: 'skill-icons:nextjs-dark',
  Astro: 'skill-icons:astro',
  CSS: 'skill-icons:css',
  Sass: 'skill-icons:sass',
  Tailwind: 'skill-icons:tailwindcss-dark',
  HTML: 'skill-icons:html',
  Java: 'skill-icons:java-light',
  SpringBoot: 'skill-icons:spring-dark',
  MySQL: 'skill-icons:mysql-light',
  PostgreSQL: 'skill-icons:postgresql-dark',
  Python: 'skill-icons:python-dark',
  Docker: 'skill-icons:docker',
  Django: 'skill-icons:django',
  Go: 'skill-icons:golang',
  Vite: 'skill-icons:vite-dark',
  FFmpeg: 'simple-icons:ffmpeg',
  Shopify: 'skill-icons:shopify',
  Liquid: 'skill-icons:liquid',
  SQL: 'skill-icons:mysql-light',
  Node: 'skill-icons:nodejs-dark',
  n8n: 'simple-icons:n8n',
};

export const ui = {
  en: {
    'site.title': 'Leonardo González · Full-Stack Developer',
    'site.description':
      'Portfolio of Leonardo González, full-stack developer building web products with React, Spring Boot, Python and PostgreSQL.',
    menu: [
      { name: 'Home', url: '/' },
      { name: 'About', url: '/aboutMe' },
      { name: 'Contact', url: '/contact' },
    ],
    'menu.theme.light': 'Light mode',
    'menu.theme.dark': 'Dark mode',
    'menu.open': 'Open menu',
    'menu.close': 'Close menu',
    'hero.kicker': 'Full-Stack Software Developer',
    'hero.name': 'Leonardo González',
    'hero.lead':
      'I design and ship web products that are fast, clear and useful — from polished interfaces to APIs, data and automation.',
    'hero.cta.contact': 'Get in touch',
    'hero.cta.projects': 'See projects',
    'hero.cta.experience': 'See experience',
    'hero.available': 'Open to opportunities',
    'sections.experience': 'Experience',
    'sections.experience.lead': 'Teams and products I have already shipped with — not only side projects.',
    'experience.website': 'Website',
    'sections.projects': 'Selected work',
    'sections.projects.lead': 'The four systems with the most complete architecture — auth, data, realtime and production storefronts.',
    'sections.skills': 'Stack',
    'sections.skills.lead': 'Tools I use to move from idea to production.',
    'skills.frontend': 'Frontend',
    'skills.backend': 'Backend & data',
    'skills.languages': 'Languages',
    'skills.tools': 'Tools & automation',
    'card.demo': 'Live demo',
    'card.repo': 'Code',
    'pages.about.title': 'About · Leonardo González',
    'pages.about.heading': 'About me',
    'pages.about.lead':
      'Full-stack developer focused on building software that is practical, maintainable and easy to use.',
    'pages.about.p1':
      'I work across the stack: React and TypeScript on the client, Java/Spring Boot and Python on the server, with PostgreSQL and MySQL when data needs to last.',
    'pages.about.p2':
      'I like collaborative teams, clear communication and shipping in small, solid steps. I adapt quickly, learn what the problem needs, and keep the UX as important as the architecture.',
    'pages.about.p3':
      'If you need someone who can own a feature end to end — interface, API, data and deploy — let’s talk.',
    'pages.about.missionTitle': 'Mission',
    'pages.about.mission':
      'Build tools that combine technical rigor with collaboration, from products that help people work better to systems that make technology feel trustworthy.',
    'pages.about.visionTitle': 'Vision',
    'pages.about.vision':
      'Create a positive impact with software that simplifies daily work and opens the door to digital growth for people and teams.',
    'pages.contact.title': 'Contact · Leonardo González',
    'pages.contact.heading': 'Let’s work together',
    'pages.contact.lead': 'I am always open to new projects, collaborations and conversations.',
    'pages.contact.name': 'Name',
    'pages.contact.email': 'Email',
    'pages.contact.message': 'Tell me about your idea…',
    'pages.contact.send': 'Send message',
    'pages.contact.orEmail': 'Or write me directly',
    'footer.rights': 'All rights reserved.',
    experience: [
      {
        company: 'Adeptos AI',
        role: 'Full-Stack Developer',
        period: '2026',
        location: 'Bucaramanga, Colombia',
        description:
          'Built product surfaces for Adeptos AI: landing pages, support bots and AI agents that automate sales, follow-up and customer service across channels like WhatsApp.',
        url: 'https://adeptos.ai',
        skills: ['TypeScript', 'React', 'Python', 'n8n', 'Docker'],
      },
      {
        company: 'Solvo Global',
        role: 'Software Developer',
        period: 'Jun 2025 – Dec 2025',
        location: 'Floridablanca, Colombia',
        description:
          'Developed software in a nearshore team serving North American clients — delivering features end to end with clear communication, agile delivery and production-ready code.',
        url: 'https://solvoglobal.com',
        skills: ['Java', 'SpringBoot', 'React', 'JavaScript'],
      },
      {
        company: 'Campuslands',
        role: 'Software Developer',
        period: '2024 – 2025',
        location: 'Floridablanca, Colombia',
        description:
          'Trained and built in Campuslands’ software factory: full-stack products with Java, Spring Boot, React, Python and SQL, plus teamwork, English and real client-style delivery.',
        url: 'https://campuslands.com',
        skills: ['Java', 'SpringBoot', 'React', 'Python', 'MySQL'],
      },
    ] satisfies Experience[],
    projects: [
      {
        title: 'Ledrian',
        description:
          'Social network with React, Spring Boot, JWT and WebSockets: auth, posts and real-time updates.',
        skills: ['Java', 'SpringBoot', 'React', 'Tailwind'],
        repoURL: 'https://github.com/DLeonardoG/Ledrian',
        imgSrc: 'https://opengraph.githubassets.com/1/DLeonardoG/Ledrian',
      },
      {
        title: 'NovAir',
        description:
          'Airline management system with Spring Boot, JPA and PostgreSQL: flights, tickets, crew, planes and maintenance.',
        skills: ['Java', 'SpringBoot', 'PostgreSQL', 'JavaScript'],
        repoURL: 'https://github.com/DLeonardoG/ActivityJPA',
        imgSrc: 'https://opengraph.githubassets.com/1/DLeonardoG/ActivityJPA',
      },
      {
        title: 'Kaiosamapp',
        description:
          'Python platform for a telecom company: users, plans, services, products and discount management.',
        skills: ['Python'],
        repoURL: 'https://github.com/DLeonardoG/Kaiosamapp',
        imgSrc: 'https://opengraph.githubassets.com/1/DLeonardoG/Kaiosamapp',
      },
      {
        title: 'Kevin & Yulieth',
        description:
          'Wedding invitation site in React and Vite, iterated in production with a live deploy.',
        skills: ['JavaScript', 'React', 'Vite'],
        demoURL: 'https://kevin-and-yulieth.vercel.app',
        repoURL: 'https://github.com/DLeonardoG/KevinAndYulieth',
        imgSrc: 'https://opengraph.githubassets.com/1/DLeonardoG/KevinAndYulieth',
      },
    ] satisfies Project[],
  },
  es: {
    'site.title': 'Leonardo González · Desarrollador Full-Stack',
    'site.description':
      'Portafolio de Leonardo González, desarrollador full-stack que construye productos web con React, Spring Boot, Python y PostgreSQL.',
    menu: [
      { name: 'Inicio', url: '/es' },
      { name: 'Sobre mí', url: '/es/aboutMe' },
      { name: 'Contacto', url: '/es/contact' },
    ],
    'menu.theme.light': 'Modo claro',
    'menu.theme.dark': 'Modo oscuro',
    'menu.open': 'Abrir menú',
    'menu.close': 'Cerrar menú',
    'hero.kicker': 'Desarrollador de software Full-Stack',
    'hero.name': 'Leonardo González',
    'hero.lead':
      'Diseño y lanzo productos web rápidos, claros y útiles: desde interfaces cuidadas hasta APIs, datos y automatización.',
    'hero.cta.contact': 'Hablemos',
    'hero.cta.projects': 'Ver proyectos',
    'hero.cta.experience': 'Ver experiencia',
    'hero.available': 'Abierto a oportunidades',
    'sections.experience': 'Experiencia',
    'sections.experience.lead': 'Equipos y productos con los que ya trabajé — no solo proyectos personales.',
    'experience.website': 'Sitio web',
    'sections.projects': 'Proyectos',
    'sections.projects.lead': 'Los cuatro sistemas con arquitectura más completa: auth, datos, tiempo real y storefronts en producción.',
    'sections.skills': 'Stack',
    'sections.skills.lead': 'Herramientas con las que paso de la idea a producción.',
    'skills.frontend': 'Frontend',
    'skills.backend': 'Backend y datos',
    'skills.languages': 'Lenguajes',
    'skills.tools': 'Herramientas y automatización',
    'card.demo': 'Demo',
    'card.repo': 'Código',
    'pages.about.title': 'Sobre mí · Leonardo González',
    'pages.about.heading': 'Sobre mí',
    'pages.about.lead':
      'Desarrollador full-stack enfocado en software práctico, mantenible y fácil de usar.',
    'pages.about.p1':
      'Trabajo en todo el stack: React y TypeScript en el cliente, Java/Spring Boot y Python en el servidor, con PostgreSQL y MySQL cuando los datos tienen que perdurar.',
    'pages.about.p2':
      'Me gusta el trabajo en equipo, la comunicación clara y entregar en pasos pequeños y sólidos. Me adapto rápido, aprendo lo que el problema necesita y cuido la experiencia tanto como la arquitectura.',
    'pages.about.p3':
      'Si buscas a alguien que pueda llevar una funcionalidad de punta a punta — interfaz, API, datos y despliegue — hablemos.',
    'pages.about.missionTitle': 'Misión',
    'pages.about.mission':
      'Construir herramientas que unan rigor técnico y colaboración, desde productos que ayudan a trabajar mejor hasta sistemas que hacen que la tecnología inspire confianza.',
    'pages.about.visionTitle': 'Visión',
    'pages.about.vision':
      'Generar un impacto positivo con software que simplifique el día a día y abra la puerta al crecimiento digital de personas y equipos.',
    'pages.contact.title': 'Contacto · Leonardo González',
    'pages.contact.heading': 'Trabajemos juntos',
    'pages.contact.lead': 'Siempre estoy abierto a proyectos, colaboraciones y conversaciones.',
    'pages.contact.name': 'Nombre',
    'pages.contact.email': 'Correo',
    'pages.contact.message': 'Cuéntame tu idea…',
    'pages.contact.send': 'Enviar mensaje',
    'pages.contact.orEmail': 'O escríbeme directo',
    'footer.rights': 'Todos los derechos reservados.',
    experience: [
      {
        company: 'Adeptos AI',
        role: 'Desarrollador Full-Stack',
        period: '2026',
        location: 'Bucaramanga, Colombia',
        description:
          'Construí piezas de producto para Adeptos AI: landings, bots de soporte y agentes de IA que automatizan ventas, seguimiento y atención al cliente en canales como WhatsApp.',
        url: 'https://adeptos.ai',
        skills: ['TypeScript', 'React', 'Python', 'n8n', 'Docker'],
      },
      {
        company: 'Solvo Global',
        role: 'Desarrollador de software',
        period: 'Jun 2025 – Dic 2025',
        location: 'Floridablanca, Colombia',
        description:
          'Desarrollé software en un equipo nearshore para clientes de Norteamérica: funcionalidades de punta a punta, comunicación clara, entrega ágil y código listo para producción.',
        url: 'https://solvoglobal.com',
        skills: ['Java', 'SpringBoot', 'React', 'JavaScript'],
      },
      {
        company: 'Campuslands',
        role: 'Desarrollador de software',
        period: '2024 – 2025',
        location: 'Floridablanca, Colombia',
        description:
          'Me formé y construí en la fábrica de software de Campuslands: productos full-stack con Java, Spring Boot, React, Python y SQL, además de trabajo en equipo, inglés y entrega tipo cliente real.',
        url: 'https://campuslands.com',
        skills: ['Java', 'SpringBoot', 'React', 'Python', 'MySQL'],
      },
    ] satisfies Experience[],
    projects: [
      {
        title: 'Ledrian',
        description:
          'Red social con React, Spring Boot, JWT y WebSockets: auth, publicaciones y actualizaciones en tiempo real.',
        skills: ['Java', 'SpringBoot', 'React', 'Tailwind'],
        repoURL: 'https://github.com/DLeonardoG/Ledrian',
        imgSrc: 'https://opengraph.githubassets.com/1/DLeonardoG/Ledrian',
      },
      {
        title: 'NovAir',
        description:
          'Sistema de aerolínea con Spring Boot, JPA y PostgreSQL: vuelos, tiquetes, tripulación, aviones y mantenimiento.',
        skills: ['Java', 'SpringBoot', 'PostgreSQL', 'JavaScript'],
        repoURL: 'https://github.com/DLeonardoG/ActivityJPA',
        imgSrc: 'https://opengraph.githubassets.com/1/DLeonardoG/ActivityJPA',
      },
      {
        title: 'Kaiosamapp',
        description:
          'Plataforma en Python para una empresa de telecomunicaciones: usuarios, planes, servicios, productos y descuentos.',
        skills: ['Python'],
        repoURL: 'https://github.com/DLeonardoG/Kaiosamapp',
        imgSrc: 'https://opengraph.githubassets.com/1/DLeonardoG/Kaiosamapp',
      },
      {
        title: 'Kevin & Yulieth',
        description:
          'Invitación de boda en React y Vite, iterada en producción con deploy en vivo.',
        skills: ['JavaScript', 'React', 'Vite'],
        demoURL: 'https://kevin-and-yulieth.vercel.app',
        repoURL: 'https://github.com/DLeonardoG/KevinAndYulieth',
        imgSrc: 'https://opengraph.githubassets.com/1/DLeonardoG/KevinAndYulieth',
      },
    ] satisfies Project[],
  },
} as const;
