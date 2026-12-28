export type Lang = 'es' | 'en';

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  current?: boolean;
  description: string;
  tags: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  field: string;
}

export interface ProjectItem {
  title: string;
  description: string;
  tags: string[];
  repoUrl?: string;
  liveUrl?: string;
  badge?: string;
}

export interface TranslationSchema {
  titles: {
    home: string;
    cv: string;
    projects: string;
  };
  nav: {
    home: string;
    cv: string;
    projects: string;
    switchToDark: string;
    switchToLight: string;
    switchLang: string;
  };
  home: {
    badge: string;
    greeting: string;
    role: string;
    summary: string;
    ctaCv: string;
    ctaProjects: string;
    ctaContact: string;
    stackTitle: string;
    highlightsTitle: string;
    highlights: Array<{ title: string; description: string }>;
    aboutTitle: string;
    aboutText: string;
  };
  cv: {
    title: string;
    subtitle: string;
    downloadPdf: string;
    copyEmail: string;
    emailCopied: string;
    linkedin: string;
    summaryTitle: string;
    summaryText: string;
    experienceTitle: string;
    presentBadge: string;
    experience: ExperienceItem[];
    skillsTitle: string;
    skillGroups: SkillGroup[];
    educationTitle: string;
    education: EducationItem[];
    languagesTitle: string;
    languages: Array<{ name: string; level: string }>;
  };
  projects: {
    title: string;
    subtitle: string;
    viewCode: string;
    liveDemo: string;
    items: ProjectItem[];
    moreTitle: string;
    moreText: string;
  };
  footer: {
    hostedOn: string;
    copyEmail: string;
    copied: string;
    rights: string;
  };
}

export const TRANSLATIONS: Record<Lang, TranslationSchema> = {
  es: {
    titles: {
      home: 'Alejndr | Desarrollador Fullstack',
      cv: 'CV | Ignacio Alejandro de la Maza',
      projects: 'Proyectos | Alejndr',
    },
    nav: {
      home: 'Inicio',
      cv: 'CV',
      projects: 'Proyectos',
      switchToDark: 'Activar modo oscuro',
      switchToLight: 'Activar modo claro',
      switchLang: 'Cambiar a inglés',
    },
    home: {
      badge: 'Disponible para conectar',
      greeting: 'Hola, soy Ignacio Alejandro',
      role: 'Desarrollador Fullstack especializado en Angular & TypeScript',
      summary:
        'Construyo aplicaciones web modernas, escalables y bien estructuradas. Experiencia en el sector automovilístico, asegurador, ERP, sanidad pública y arquitecturas Micro Frontends.',
      ctaCv: 'Ver CV',
      ctaProjects: 'Proyectos',
      ctaContact: 'Contactar',
      stackTitle: 'Stack principal',
      highlightsTitle: 'En qué me enfoco',
      highlights: [
        {
          title: 'Frontend moderno',
          description: 'Angular 20+, TypeScript, RxJS, NgRx y Tailwind CSS orientados a rendimiento y mantenibilidad.',
        },
        {
          title: 'Arquitectura y APIs',
          description: 'Micro Frontends, patrón MVC, integración con microservicios REST y buenas prácticas Agile.',
        },
        {
          title: 'Self-hosting & DevOps',
          description: 'Contenedores Docker, Nginx y despliegues en servidor propio sobre Raspberry Pi.',
        },
      ],
      aboutTitle: 'Más allá del código',
      aboutText:
        'Soy de Málaga y, cuando cierro el editor, me encanta perderme en un buen libro —sobre todo de ciencia ficción y terror—, sacar a la mesa juegos de mesa densos y complejos o descubrir videojuegos poco conocidos. Tengo dos perros con los que disfruto saliendo a caminar por la naturaleza y, si hay que elegir comida, siempre me pierdo por la cocina japonesa y china.',
    },
    cv: {
      title: 'Ignacio Alejandro de la Maza Villalba',
      subtitle: 'Desarrollador Fullstack · Angular · TypeScript · REST APIs',
      downloadPdf: 'Descargar PDF',
      copyEmail: 'Copiar email',
      emailCopied: 'Email copiado',
      linkedin: 'LinkedIn',
      summaryTitle: 'Perfil profesional',
      summaryText:
        'Desarrollador de software con experiencia desde 2018 en proyectos Fullstack y Frontend Angular. Enfocado en crear interfaces rápidas, código mantenible e integraciones limpias con microservicios.',
      experienceTitle: 'Experiencia profesional',
      presentBadge: 'Actual',
      experience: [
        {
          company: 'Novatec',
          role: 'Desarrollador Fullstack',
          period: '2023 – Actualidad',
          current: true,
          description: 'Implementación y evolución de proyectos para una reconocida compañia del sector automovilístico en su servicio post venta.',
          tags: ['Frontend', 'Angular', 'TypeScript', 'REST APIs', 'Automovilístico'],
        },
        {
          company: 'PFS Group',
          role: 'Desarrollador Frontend Angular',
          period: '2020 – 2023',
          description:
            'Implementación y optimización de proyectos Frontend en Angular orientados al ámbito asegurador, integrando microservicios REST y aplicando arquitecturas Micro Frontends y MVC.',
          tags: ['Angular 10+', 'RxJS', 'NgRx', 'Micro Frontends', 'Seguros'],
        },
        {
          company: 'Viewnext',
          role: 'Desarrollador de Software',
          period: '2020',
          description: 'Bugfixing y mantenimiento sobre aplicaciones orientadas a la sanidad pública.',
          tags: ['Bugfixing', 'Sanidad Pública', 'Mantenimiento'],
        },
        {
          company: 'Full Speed Systems AG',
          role: 'Administrador & Desarrollador Netsuite',
          period: '2019 – 2020',
          description: 'Administración y desarrollo de custom-scripts para el ERP Oracle Netsuite.',
          tags: ['Oracle Netsuite', 'Custom Scripts', 'ERP'],
        },
        {
          company: 'Avanade',
          role: 'Desarrollador K2 (Low-Code)',
          period: '2018 – 2019',
          description: 'Desarrollo de aplicaciones en la plataforma low-code K2 para el ámbito asegurador.',
          tags: ['K2', 'Low-Code', 'Seguros'],
        },
      ],
      skillsTitle: 'Habilidades técnicas',
      skillGroups: [
        {
          category: 'Frontend',
          items: ['JavaScript', 'TypeScript', 'Angular 10+', 'RxJS', 'NgRx', 'HTML5', 'CSS / SCSS', 'Tailwind CSS', 'Bootstrap'],
        },
        {
          category: 'Bases de datos',
          items: ['MySQL', 'SQL Server', 'MongoDB'],
        },
        {
          category: 'Arquitectura y metodología',
          items: ['REST APIs', 'Micro Frontends', 'MVC', 'Optimización Angular', 'Agile'],
        },
        {
          category: 'Herramientas y otros',
          items: ['Docker (básico)', 'Testing (básico)', 'RPA con UiPath (básico)', 'Git', 'Nginx'],
        },
      ],
      educationTitle: 'Formación académica',
      education: [
        { degree: 'Grado Superior', field: 'Desarrollo de Aplicaciones Web' },
        { degree: 'Grado Medio', field: 'Sistemas Microinformáticos y Redes' },
      ],
      languagesTitle: 'Idiomas',
      languages: [
        { name: 'Español', level: 'Nativo' },
        { name: 'Inglés', level: 'Profesional' },
      ],
    },
    projects: {
      title: 'Proyectos',
      subtitle: 'Una selección de trabajos personales y experimentos técnicos.',
      viewCode: 'Ver código',
      liveDemo: 'Ver demo',
      items: [
        {
          title: 'RPI.home.mod — Web personal',
          description:
            'Este mismo sitio web: SPA en Angular 14 con Tailwind CSS, modo oscuro, soporte ES/EN y despliegue dockerizado con Nginx en Raspberry Pi.',
          tags: ['Angular 14', 'Tailwind CSS', 'NgRx', 'Docker', 'Nginx'],
          repoUrl: 'https://github.com/alejndr/RPI.home.mod',
          badge: 'Self-hosted',
        },
      ],
      moreTitle: '¿Quieres ver más?',
      moreText:
        'Visita mi perfil de GitHub para seguir futuros proyectos, experimentos de self-hosting y mejoras en esta web.',
    },
    footer: {
      hostedOn: 'Alojado con Docker & Nginx en Raspberry Pi',
      copyEmail: 'Copiar email',
      copied: '¡Copiado!',
      rights: 'Ignacio Alejandro de la Maza Villalba',
    },
  },
  en: {
    titles: {
      home: 'Alejndr | Fullstack Developer',
      cv: 'CV | Ignacio Alejandro de la Maza',
      projects: 'Projects | Alejndr',
    },
    nav: {
      home: 'Home',
      cv: 'CV',
      projects: 'Projects',
      switchToDark: 'Switch to dark mode',
      switchToLight: 'Switch to light mode',
      switchLang: 'Switch to Spanish',
    },
    home: {
      badge: 'Open to connect',
      greeting: "Hi, I'm Ignacio Alejandro",
      role: 'Fullstack Developer specializing in Angular & TypeScript',
      summary:
        'I build modern, scalable, and well-structured web applications. I have experience in the automotive, insurance, ERP, and public health sectors, as well as with micro-frontend architectures.',
      ctaCv: 'View CV',
      ctaProjects: 'Projects',
      ctaContact: 'Contact',
      stackTitle: 'Core stack',
      highlightsTitle: 'What I focus on',
      highlights: [
        {
          title: 'Modern Frontend',
          description: 'Angular 20+, TypeScript, RxJS, NgRx, and Tailwind CSS focused on performance and clean code.',
        },
        {
          title: 'Architecture & APIs',
          description: 'Micro Frontends, MVC patterns, REST microservice integration, and Agile workflows.',
        },
        {
          title: 'Self-hosting & DevOps',
          description: 'Docker containers, Nginx, and self-hosted deployments running on a Raspberry Pi.',
        },
      ],
      aboutTitle: 'Beyond the code',
      aboutText:
        "I'm from Málaga, and when I close the editor I love getting lost in a good book—mostly science fiction and horror—setting up heavy, complex board games, or tracking down obscure video games. I have two dogs and enjoy taking them for long walks out in nature, and my go-to food will always be Japanese and Chinese cuisine.",
    },
    cv: {
      title: 'Ignacio Alejandro de la Maza Villalba',
      subtitle: 'Fullstack Developer · Angular · TypeScript · REST APIs',
      downloadPdf: 'Download PDF',
      copyEmail: 'Copy email',
      emailCopied: 'Email copied',
      linkedin: 'LinkedIn',
      summaryTitle: 'Profile',
      summaryText:
        'Software developer with experience since 2018 across Fullstack and Angular Frontend projects. Focused on fast user interfaces, maintainable code, and clean microservice integrations.',
      experienceTitle: 'Experience',
      presentBadge: 'Present',
      experience: [
        {
          company: 'Novatec',
          role: 'Fullstack Developer',
          period: '2023 – Present',
          current: true,
          description: 'Implementation and development of projects for a well-known automotive company in its after-sales service division.',
          tags: ['Frontend', 'Angular', 'TypeScript', 'REST APIs', 'Automotive'],
        },
        {
          company: 'PFS Group',
          role: 'Angular Frontend Developer',
          period: '2020 – 2023',
          description:
            'Built and optimized Angular Frontend projects for the insurance sector, integrating REST microservices and applying Micro Frontend and MVC architectures.',
          tags: ['Angular 10+', 'RxJS', 'NgRx', 'Micro Frontends', 'Insurance'],
        },
        {
          company: 'Viewnext',
          role: 'Software Developer',
          period: '2020',
          description: 'Bugfixing and maintenance on public healthcare applications.',
          tags: ['Bugfixing', 'Healthcare', 'Maintenance'],
        },
        {
          company: 'Full Speed Systems AG',
          role: 'Netsuite Admin & Developer',
          period: '2019 – 2020',
          description: 'Administration and custom-script development for Oracle Netsuite ERP.',
          tags: ['Oracle Netsuite', 'Custom Scripts', 'ERP'],
        },
        {
          company: 'Avanade',
          role: 'K2 Developer (Low-Code)',
          period: '2018 – 2019',
          description: 'Application development on the K2 low-code platform for the insurance sector.',
          tags: ['K2', 'Low-Code', 'Insurance'],
        },
      ],
      skillsTitle: 'Technical Skills',
      skillGroups: [
        {
          category: 'Frontend',
          items: ['JavaScript', 'TypeScript', 'Angular 10+', 'RxJS', 'NgRx', 'HTML5', 'CSS / SCSS', 'Tailwind CSS', 'Bootstrap'],
        },
        {
          category: 'Databases',
          items: ['MySQL', 'SQL Server', 'MongoDB'],
        },
        {
          category: 'Architecture & Methodology',
          items: ['REST APIs', 'Micro Frontends', 'MVC', 'Angular Optimization', 'Agile'],
        },
        {
          category: 'Tools & Other',
          items: ['Docker (basic)', 'Testing (basic)', 'RPA with UiPath (basic)', 'Git', 'Nginx'],
        },
      ],
      educationTitle: 'Education',
      education: [
        { degree: 'Higher Vocational Degree (CFGS)', field: 'Web Application Development' },
        { degree: 'Intermediate Vocational Degree (CFGM)', field: 'Microcomputer Systems and Networks' },
      ],
      languagesTitle: 'Languages',
      languages: [
        { name: 'Spanish', level: 'Native' },
        { name: 'English', level: 'Professional' },
      ],
    },
    projects: {
      title: 'Projects',
      subtitle: 'A curated selection of personal projects and technical experiments.',
      viewCode: 'View code',
      liveDemo: 'Live demo',
      items: [
        {
          title: 'RPI.home.mod — Personal Website',
          description:
            'This very website: Angular 14 SPA with Tailwind CSS, dark mode, ES/EN toggle, and Docker + Nginx deployment on Raspberry Pi.',
          tags: ['Angular 14', 'Tailwind CSS', 'NgRx', 'Docker', 'Nginx'],
          repoUrl: 'https://github.com/alejndr/RPI.home.mod',
          badge: 'Self-hosted',
        },
      ],
      moreTitle: 'Want to see more?',
      moreText:
        'Check out my GitHub profile for upcoming projects, self-hosting experiments, and improvements to this site.',
    },
    footer: {
      hostedOn: 'Self-hosted with Docker & Nginx on Raspberry Pi',
      copyEmail: 'Copy email',
      copied: 'Copied!',
      rights: 'Ignacio Alejandro de la Maza Villalba',
    },
  },
};
