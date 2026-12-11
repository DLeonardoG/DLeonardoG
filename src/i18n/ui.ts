export const languages = {
  en: 'EN',
  es: 'ES',
};

export const defaultLang = 'en';

export type Project = {
  title: string;
  kind: string;
  year: string;
  tagline: string;
  highlights: string[];
  skills: string[];
  demoURL?: string;
  repoURL: string;
  featured?: boolean;
};

export type BuildingProject = {
  title: string;
  description: string;
  skills: string[];
  repoURL: string;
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
  Next: 'skill-icons:nextjs-dark',
  Prisma: 'skill-icons:prisma',
  FastAPI: 'skill-icons:fastapi',
  LangChain: 'simple-icons:langchain',
  LangGraph: 'simple-icons:langchain',
  R2: 'simple-icons:cloudflare',
  JPA: 'skill-icons:hibernate-dark',
  WebSockets: 'simple-icons:socketdotio',
};

export const ui = {
  en: {
    'site.title': 'Leonardo González · Full-Stack Developer',
    'site.description':
      'Portfolio of Leonardo González, full-stack developer building web products with React, Spring Boot, Python and PostgreSQL.',
    menu: [
      { name: 'Home', url: '/' },
      { name: 'Projects', url: '/#projects' },
      { name: 'About', url: '/aboutMe' },
      { name: 'Contact', url: '/contact' },
    ],
    'menu.theme.light': 'Light mode',
    'menu.theme.dark': 'Dark mode',
    'menu.open': 'Open menu',
    'menu.close': 'Close menu',
    'hero.kicker': 'Full-Stack Software Developer',
    'hero.rotate': ['Full-Stack Developer', 'Java & Spring Boot', 'React & Next.js', 'AI automation', 'Python & LLM agents'],
    'hero.scroll': 'Scroll',
    'hero.name': 'Leonardo González',
    'hero.lead':
      'I build production web apps end to end — Java/Spring and Python APIs, React and Next.js interfaces, PostgreSQL — and AI automations that take repetitive work off teams.',
    'hero.cta.contact': 'Get in touch',
    'hero.cta.projects': 'See projects',
    'hero.cta.experience': 'See experience',
    'hero.available': 'Open to opportunities',
    'sections.experience': 'Experience',
    'sections.experience.lead': 'Companies where I have shipped software for real users and clients.',
    'experience.website': 'Website',
    'sections.projects': 'Selected work',
    'sections.projects.lead': 'What I built, how, and the technical decisions behind it.',
    'sections.building': 'Now building',
    'sections.building.lead': 'Open-source AI projects in active development — follow the progress on GitHub.',
    'building.badge': 'In progress',
    'hero.location': 'Bucaramanga, Colombia · UTC−5',
    'hero.stat.years': 'years building software',
    'hero.stat.companies': 'companies',
    'hero.stat.focus': 'Full-stack + AI automation',
    'pages.about.valuesTitle': 'What I bring to a team',
    'pages.about.values': [
      { title: 'End-to-end ownership', body: 'From the data model and API to the interface, auth, file storage and deploy — I can take a feature from ticket to production.' },
      { title: 'AI that solves real work', body: 'Agents, WhatsApp bots and n8n workflows connected to LLMs, built to automate sales follow-up and customer service — not demos.' },
      { title: 'Clear communication', body: 'Experience on a nearshore team serving North American clients: agile rituals, written updates and code reviews in English.' },
    ],
    'sections.skills': 'Stack',
    'sections.skills.lead': 'The tools I use day to day, grouped by where they live in the stack.',
    'skills.frontend': 'Frontend',
    'skills.backend': 'Backend & data',
    'skills.tools': 'AI, automation & DevOps',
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
          'Built the company landing, an internal admin dashboard and a customer-support bot, plus AI agents on n8n + LLMs that automate sales follow-up, scheduling and customer service over WhatsApp.',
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
        title: 'Compraventa El Primo',
        kind: 'Client project · in production',
        year: '2026',
        featured: true,
        tagline:
          'Website and admin panel for a car dealership in Bucaramanga: inventory, financing simulator, lead capture and hiring — managed by the business itself.',
        highlights: [
          'Next.js 16 App Router + Prisma on serverless Postgres (Neon), deployed on Vercel.',
          'Admin panel protected by a signed JWT session: vehicles, land plots, media, leads and job applications.',
          'Browser-to-bucket uploads with 5-minute presigned URLs on Cloudflare R2, with folder-level permissions.',
          'Credit simulator, five lead types and an auto-generated anti-fraud PDF with the official payment channels.',
        ],
        skills: ['Next', 'TypeScript', 'Prisma', 'PostgreSQL', 'Tailwind', 'R2'],
        repoURL: 'https://github.com/DLeonardoG/Compraventa-el-primo',
      },
      {
        title: 'Ledrian',
        kind: 'Team project · Campuslands',
        year: '2025',
        tagline: 'Social network with real-time chat, posts, follows and notifications.',
        highlights: [
          'Stateless auth with Spring Security + JWT shared by the React client.',
          'WebSocket live chat and instant notifications.',
          'Relational model designed and documented before coding (ER diagrams in the repo).',
        ],
        skills: ['Java', 'SpringBoot', 'WebSockets', 'React', 'MySQL'],
        repoURL: 'https://github.com/DLeonardoG/Ledrian',
      },
      {
        title: 'NovAir',
        kind: 'Backend system',
        year: '2025',
        tagline: 'Airline management API: flights, tickets, crew, planes and maintenance.',
        highlights: [
          'Layered Spring Boot architecture with JPA entities and relationships.',
          'PostgreSQL schema covering the full airline domain.',
        ],
        skills: ['Java', 'SpringBoot', 'JPA', 'PostgreSQL'],
        repoURL: 'https://github.com/DLeonardoG/ActivityJPA',
      },
      {
        title: 'Kevin & Yulieth',
        kind: 'Freelance · live',
        year: '2025',
        tagline: 'Wedding invitation site delivered to real clients and iterated in production.',
        highlights: ['Mobile-first React + Vite build with continuous deploys on Vercel.'],
        skills: ['React', 'Vite', 'JavaScript'],
        demoURL: 'https://kevin-and-yulieth.vercel.app',
        repoURL: 'https://github.com/DLeonardoG/KevinAndYulieth',
      },
    ] satisfies Project[],
    building: [
      {
        title: 'RAG document assistant',
        description: 'API that answers questions over internal PDFs/DOCX and cites the exact source fragment.',
        skills: ['Python', 'FastAPI', 'LangChain', 'PostgreSQL'],
        repoURL: 'https://github.com/DLeonardoG/asistente-rag-documental',
      },
      {
        title: 'AI invoice extractor',
        description: 'LLM extraction validated with business rules (totals, VAT, NIT check digit) before saving to SQL.',
        skills: ['Python', 'PostgreSQL', 'n8n'],
        repoURL: 'https://github.com/DLeonardoG/extractor-facturas-ia',
      },
      {
        title: 'Requirements multi-agent',
        description: 'LangGraph agents that turn meeting transcripts into user stories and BPMN diagrams.',
        skills: ['Python', 'LangGraph'],
        repoURL: 'https://github.com/DLeonardoG/multiagente-requerimientos',
      },
    ] satisfies BuildingProject[],
  },
  es: {
    'site.title': 'Leonardo González · Desarrollador Full-Stack',
    'site.description':
      'Portafolio de Leonardo González, desarrollador full-stack que construye productos web con React, Spring Boot, Python y PostgreSQL.',
    menu: [
      { name: 'Inicio', url: '/es' },
      { name: 'Proyectos', url: '/es#projects' },
      { name: 'Sobre mí', url: '/es/aboutMe' },
      { name: 'Contacto', url: '/es/contact' },
    ],
    'menu.theme.light': 'Modo claro',
    'menu.theme.dark': 'Modo oscuro',
    'menu.open': 'Abrir menú',
    'menu.close': 'Cerrar menú',
    'hero.kicker': 'Desarrollador de software Full-Stack',
    'hero.rotate': ['Desarrollador Full-Stack', 'Java y Spring Boot', 'React y Next.js', 'Automatización con IA', 'Python y agentes LLM'],
    'hero.scroll': 'Desliza',
    'hero.name': 'Leonardo González',
    'hero.lead':
      'Construyo aplicaciones web de punta a punta — APIs en Java/Spring y Python, interfaces en React y Next.js, PostgreSQL — y automatizaciones con IA que le quitan trabajo repetitivo a los equipos.',
    'hero.cta.contact': 'Hablemos',
    'hero.cta.projects': 'Ver proyectos',
    'hero.cta.experience': 'Ver experiencia',
    'hero.available': 'Abierto a oportunidades',
    'sections.experience': 'Experiencia',
    'sections.experience.lead': 'Empresas donde he entregado software para usuarios y clientes reales.',
    'experience.website': 'Sitio web',
    'sections.projects': 'Proyectos destacados',
    'sections.projects.lead': 'Qué construí, cómo lo hice y las decisiones técnicas detrás.',
    'sections.building': 'En construcción',
    'sections.building.lead': 'Proyectos de IA open source en desarrollo activo — sigue el avance en GitHub.',
    'building.badge': 'En progreso',
    'hero.location': 'Bucaramanga, Colombia · UTC−5',
    'hero.stat.years': 'años construyendo software',
    'hero.stat.companies': 'empresas',
    'hero.stat.focus': 'Full-stack + automatización con IA',
    'pages.about.valuesTitle': 'Lo que aporto a un equipo',
    'pages.about.values': [
      { title: 'Responsabilidad de punta a punta', body: 'Del modelo de datos y la API a la interfaz, autenticación, almacenamiento de archivos y despliegue: llevo una funcionalidad del ticket a producción.' },
      { title: 'IA que resuelve trabajo real', body: 'Agentes, bots de WhatsApp y flujos en n8n conectados a LLMs para automatizar seguimiento de ventas y atención al cliente — no demos.' },
      { title: 'Comunicación clara', body: 'Experiencia en un equipo nearshore para clientes de Norteamérica: rituales ágiles, reportes escritos y code reviews en inglés.' },
    ],
    'sections.skills': 'Stack',
    'sections.skills.lead': 'Las herramientas que uso a diario, agrupadas por capa del stack.',
    'skills.frontend': 'Frontend',
    'skills.backend': 'Backend y datos',
    'skills.tools': 'IA, automatización y DevOps',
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
          'Construí la landing de la empresa, un panel de administración interno y un bot de soporte, además de agentes de IA en n8n + LLMs que automatizan seguimiento de ventas, agendamiento y atención al cliente por WhatsApp.',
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
        title: 'Compraventa El Primo',
        kind: 'Proyecto para cliente · en producción',
        year: '2026',
        featured: true,
        tagline:
          'Sitio web y panel de administración para un concesionario en Bucaramanga: inventario, simulador de crédito, captación de clientes y hojas de vida — gestionado por el propio negocio.',
        highlights: [
          'Next.js 16 (App Router) + Prisma sobre Postgres serverless (Neon), desplegado en Vercel.',
          'Panel admin protegido con sesión JWT firmada: vehículos, parcelas, fotos/videos, solicitudes y postulaciones.',
          'Subidas directas del navegador al bucket con URLs prefirmadas de 5 minutos en Cloudflare R2 y permisos por carpeta.',
          'Simulador de crédito, cinco tipos de solicitud y PDF antifraude generado con los canales oficiales de pago.',
        ],
        skills: ['Next', 'TypeScript', 'Prisma', 'PostgreSQL', 'Tailwind', 'R2'],
        repoURL: 'https://github.com/DLeonardoG/Compraventa-el-primo',
      },
      {
        title: 'Ledrian',
        kind: 'Proyecto en equipo · Campuslands',
        year: '2025',
        tagline: 'Red social con chat en tiempo real, publicaciones, seguidores y notificaciones.',
        highlights: [
          'Autenticación sin estado con Spring Security + JWT compartida con el cliente React.',
          'Chat en vivo y notificaciones instantáneas con WebSockets.',
          'Modelo relacional diseñado y documentado antes de programar (diagramas ER en el repo).',
        ],
        skills: ['Java', 'SpringBoot', 'WebSockets', 'React', 'MySQL'],
        repoURL: 'https://github.com/DLeonardoG/Ledrian',
      },
      {
        title: 'NovAir',
        kind: 'Sistema backend',
        year: '2025',
        tagline: 'API de gestión de aerolínea: vuelos, tiquetes, tripulación, aviones y mantenimiento.',
        highlights: [
          'Arquitectura por capas en Spring Boot con entidades y relaciones JPA.',
          'Esquema PostgreSQL que cubre todo el dominio de la aerolínea.',
        ],
        skills: ['Java', 'SpringBoot', 'JPA', 'PostgreSQL'],
        repoURL: 'https://github.com/DLeonardoG/ActivityJPA',
      },
      {
        title: 'Kevin & Yulieth',
        kind: 'Freelance · en vivo',
        year: '2025',
        tagline: 'Invitación de boda entregada a clientes reales e iterada en producción.',
        highlights: ['React + Vite mobile-first con despliegue continuo en Vercel.'],
        skills: ['React', 'Vite', 'JavaScript'],
        demoURL: 'https://kevin-and-yulieth.vercel.app',
        repoURL: 'https://github.com/DLeonardoG/KevinAndYulieth',
      },
    ] satisfies Project[],
    building: [
      {
        title: 'Asistente RAG documental',
        description: 'API que responde preguntas sobre PDF/DOCX internos y cita el fragmento exacto de la fuente.',
        skills: ['Python', 'FastAPI', 'LangChain', 'PostgreSQL'],
        repoURL: 'https://github.com/DLeonardoG/asistente-rag-documental',
      },
      {
        title: 'Extractor de facturas con IA',
        description: 'Extracción con LLM validada con reglas de negocio (totales, IVA, dígito de verificación del NIT) antes de guardar en SQL.',
        skills: ['Python', 'PostgreSQL', 'n8n'],
        repoURL: 'https://github.com/DLeonardoG/extractor-facturas-ia',
      },
      {
        title: 'Multiagente de requerimientos',
        description: 'Agentes en LangGraph que convierten transcripciones de reuniones en historias de usuario y diagramas BPMN.',
        skills: ['Python', 'LangGraph'],
        repoURL: 'https://github.com/DLeonardoG/multiagente-requerimientos',
      },
    ] satisfies BuildingProject[],
  },
} as const;
