// ─── Traducciones del portfolio ──────────────────────────────────────────────
// Añade aquí todos los textos en español e inglés.

import type { Language } from "../context/LanguageContext";

export interface NavItemTranslation {
  id: string;
  label: string;
}

export interface ContactItemTranslation {
  label: string;
  description: string;
}

export interface TranslationSchema {
  meta: {
    title: string;
  };
  nav: readonly NavItemTranslation[];
  navbar: {
    home_aria: string;
    open_menu: string;
    close_menu: string;
  };
  hero: {
    subtitle: string;
    description: string;
    cta_projects: string;
    cta_cv: string;
    cta_contact: string;
    photo_alt: string;
  };
  about: {
    headline: string;
    bio1: string;
    bio2: string;
    sidebar_title: string;
    edu_title: string;
    edu_body: string;
    interest_title: string;
    interest_body: string;
    availability_title: string;
    availability_body: string;
    roles_title: string;
    roles_body: string;
  };
  skills: {
    heading: string;
    categories: {
      "Lenguajes": string;
      "Frameworks y Librerías": string;
      "Bases de Datos": string;
      "Herramientas": string;
      "Arquitectura de Software": string;
      "Ciberseguridad": string;
    };
    skillNames: {
      "Separación de capas": string;
      "Diseño modular": string;
      "Conceptos básicos": string;
      "Autenticación segura": string;
      "IA Generativa": string;
      "Control de acceso": string;
    };
  };
  projects: {
    heading: string;
    subheading: string;
    coming_soon: string;
    prev_page: string;
    next_page: string;
    page_label: string;
    unavailable_label: string;
  };
  projectDescriptions: {
    Kutral: string;
    CiberPyme: string;
    Ferremas: string;
    CodigoTrauma: string;
    GitEz: string;
  };
  contact: {
    heading: string;
    subheading: string;
    items: {
      linkedin: ContactItemTranslation;
      github: ContactItemTranslation;
      email: ContactItemTranslation;
      cv: ContactItemTranslation;
    };
  };
  experience: {
    heading: string;
  };
  certifications: {
    heading: string;
    issued: string;
    verified: string;
  };
  toggles: {
    lang_aria: string;
    theme_dark: string;
    theme_light: string;
  };
  a11y: {
    skip_to_content: string;
    nav_label: string;
  };
  footer: {
    back_to_top: string;
  };
}

export const translationsByLanguage: Record<Language, TranslationSchema> = {
  es: {
    meta: {
      title: "Andrés Morales — Desarrollador Odoo Fullstack · IA aplicada",
    },
    nav: [
      { id: "hero",           label: "Inicio"          },
      { id: "about",          label: "Sobre mí"         },
      { id: "experience",     label: "Experiencia"      },
      { id: "skills",         label: "Habilidades"      },
      { id: "certifications", label: "Certificaciones"  },
      { id: "projects",       label: "Proyectos"        },
      { id: "contact",        label: "Contacto"         },
    ],
    navbar: {
      home_aria:  "Inicio",
      open_menu:  "Abrir menú",
      close_menu: "Cerrar menú",
    },
    hero: {
      subtitle: "Ingeniero en Informática · DUOC UC",
      description:
        "Hoy desarrollo soluciones Odoo en Mobilize, con foco en el backend: APIs REST, bases de datos relacionales y autenticación de usuarios. Trabajo con Python, Laravel y React.",
      cta_projects: "Ver proyectos",
      cta_cv:       "Descargar CV",
      cta_contact:  "Contactar",
      photo_alt:    "Foto de perfil de Andrés Morales",
    },
    about: {
      headline:
        "Escribo código claro, mantenible y pensado para escalar.",
      bio1:
        "Soy titulado de DUOC UC en Ingeniería en Informática, con mención en Gestión de Proyectos. Durante la carrera desarrollé plataformas cubriendo backend y frontend, diseñando APIs REST, bases de datos relacionales y módulos de autenticación.",
      bio2:
        "Actualmente desarrollo soluciones Odoo (Python, PostgreSQL, XML y JavaScript) en Mobilize. Antes trabajé en soporte técnico en Entel, lo que fortaleció mi análisis, resolución de incidencias y comunicación técnica con usuarios. Integro IA en mi trabajo y proyectos: desarrollo con agentes como OpenCode y Antigravity, y he integrado APIs de LLMs (OpenAI, Gemini, Llama 3). Cuento con certificaciones de Google y Anthropic en IA.",
      sidebar_title:      "En resumen",
      edu_title:          "Formación",
      edu_body:           "Ingeniería en Informática · DUOC UC · Mención en Gestión de Proyectos",
      interest_title:     "Área de interés",
      interest_body:      "Backend, full stack, bases de datos y arquitectura de APIs.",
      availability_title: "Disponibilidad",
      availability_body:  "Actualmente empleado. Abierto a nuevas oportunidades (presencial, híbrido o remoto).",
      roles_title:        "Abierto a roles como",
      roles_body:         "Desarrollador Junior, Analista de Sistemas, DBA Junior, Soporte TI con perfil técnico.",
    },
    skills: {
      heading: "Habilidades técnicas",
      categories: {
        "Lenguajes":                "Lenguajes",
        "Frameworks y Librerías":   "Frameworks y Librerías",
        "Bases de Datos":           "Bases de Datos",
        "Herramientas":             "Herramientas",
        "Arquitectura de Software": "Arquitectura de Software",
        "Ciberseguridad":           "Ciberseguridad",
      },
      skillNames: {
        "Separación de capas":  "Separación de capas",
        "Diseño modular":       "Diseño modular",
        "Conceptos básicos":    "Conceptos básicos",
        "Autenticación segura": "Autenticación segura",
        "IA Generativa":        "IA Generativa",
        "Control de acceso":    "Control de acceso",
      },
    },
    projects: {
      heading:           "Proyectos",
      subheading:        "Algunos de mis trabajos más relevantes.",
      coming_soon:       "Próximamente",
      prev_page:         "Página anterior",
      next_page:         "Página siguiente",
      page_label:        "Página",
      unavailable_label: "no disponible",
    },
    projectDescriptions: {
      Kutral:
        "Bot de Discord multifuncional con arquitectura modular. Integra Inteligencia Artificial Autónoma (Llama 3) capaz de ejecutar herramientas por sí sola (Tool Calling), sistema de música avanzado, mecánicas de experiencia (XP), comandos de asistente personal y moderación con persistencia de datos en SQLite.",
      CiberPyme:
        "Plataforma web de diagnóstico de ciberseguridad para PYMES. Incluye checklist dinámico con puntaje por categoría, análisis automático de brechas mediante OpenAI API, generación de reportes ejecutivos en PDF, autenticación y control de acceso por roles.",
      Ferremas:
        "E-commerce funcional con catálogo de productos, carrito de compras y checkout. Integra una API de pasarela de pagos y la API del Banco Central para conversión de precios a USD en tiempo real.",
      CodigoTrauma:
        "Sistema web de gestión enfocado en arquitectura limpia y separación de responsabilidades. Aplica fuertemente principios de diseño modular y el patrón MVC para asegurar que el código sea mantenible, escalable y robusto a largo plazo.",
      GitEz:
        "CLI interactiva que analiza los archivos en staging y sugiere mensajes de commit estandarizados bajo Conventional Commits. Detecta extensiones, documentación, tests y configuraciones para inferir automáticamente el tipo de commit. 100% local y offline, sin APIs ni LLMs.",
    },
    contact: {
      heading:    "Hablemos",
      subheading: "Trabajo como desarrollador Odoo y estoy abierto a conversar sobre proyectos y nuevas oportunidades. Si tienes una idea o una vacante, escríbeme.",
      items: {
        linkedin: { label: "LinkedIn",   description: "Conectemos profesionalmente" },
        github:   { label: "GitHub",     description: "Revisa mis proyectos"        },
        email:    { label: "Email",      description: "andresdremc@gmail.com"       },
        cv:       { label: "Currículum", description: "Descargar en PDF"            },
      },
    },
    experience: {
      heading: "Experiencia",
    },
    certifications: {
      heading:  "Certificaciones",
      issued:   "Expedido:",
      verified: "Verificado",
    },
    toggles: {
      lang_aria:   "cambiar a inglés",
      theme_dark:  "Cambiar a modo claro",
      theme_light: "Cambiar a modo oscuro",
    },
    a11y: {
      skip_to_content: "Saltar al contenido principal",
      nav_label:       "Navegación principal",
    },
    footer: {
      back_to_top: "Volver al inicio",
    },
  },
  en: {
    meta: {
      title: "Andrés Morales — Fullstack Odoo Developer · Applied AI",
    },
    nav: [
      { id: "hero",           label: "Home"           },
      { id: "about",          label: "About"          },
      { id: "experience",     label: "Experience"     },
      { id: "skills",         label: "Skills"         },
      { id: "certifications", label: "Certifications" },
      { id: "projects",       label: "Projects"       },
      { id: "contact",        label: "Contact"        },
    ],
    navbar: {
      home_aria:  "Home",
      open_menu:  "Open menu",
      close_menu: "Close menu",
    },
    hero: {
      subtitle: "Computer Engineering · DUOC UC",
      description:
        "I currently build Odoo solutions at Mobilize, with a focus on the backend: REST APIs, relational databases, and user authentication. I work with Python, Laravel, and React.",
      cta_projects: "View projects",
      cta_cv:       "Download CV",
      cta_contact:  "Contact me",
      photo_alt:    "Profile photo of Andrés Morales",
    },
    about: {
      headline:
        "Write clear, maintainable code built to scale.",
      bio1:
        "I hold a degree in Computer Engineering from DUOC UC, with a focus on Project Management. During my studies I built full-stack platforms, designing REST APIs, relational databases, and authentication modules.",
      bio2:
        "I currently build Odoo solutions (Python, PostgreSQL, XML, and JavaScript) at Mobilize. Previously I worked in technical support at Entel, which strengthened my analysis, incident resolution, and technical communication skills. I integrate AI into my work and projects: I develop with agents such as OpenCode and Antigravity, and I've integrated LLM APIs (OpenAI, Gemini, Llama 3). I hold Google and Anthropic AI certifications.",
      sidebar_title:      "In brief",
      edu_title:          "Education",
      edu_body:           "Computer Engineering · DUOC UC · Project Management Specialization",
      interest_title:     "Area of interest",
      interest_body:      "Backend, full stack, databases, and API architecture.",
      availability_title: "Availability",
      availability_body:  "Currently employed. Open to new opportunities (on-site, hybrid, or remote).",
      roles_title:        "Open to roles such as",
      roles_body:         "Junior Developer, Systems Analyst, Junior DBA, IT Support with a technical profile.",
    },
    skills: {
      heading: "Technical Skills",
      categories: {
        "Lenguajes":                "Languages",
        "Frameworks y Librerías":   "Frameworks & Libraries",
        "Bases de Datos":           "Databases",
        "Herramientas":             "Tools",
        "Arquitectura de Software": "Software Architecture",
        "Ciberseguridad":           "Cybersecurity",
      },
      skillNames: {
        "Separación de capas":  "Layer Separation",
        "Diseño modular":       "Modular Design",
        "Conceptos básicos":    "Basic Concepts",
        "Autenticación segura": "Secure Authentication",
        "IA Generativa":        "Generative AI",
        "Control de acceso":    "Access Control",
      },
    },
    projects: {
      heading:           "Projects",
      subheading:        "Some of my most relevant work.",
      coming_soon:       "Coming Soon",
      prev_page:         "Previous page",
      next_page:         "Next page",
      page_label:        "Page",
      unavailable_label: "unavailable",
    },
    projectDescriptions: {
      Kutral:
        "A multipurpose Discord bot with a modular architecture. Integrates an autonomous AI (Llama 3) able to run tools on its own (Tool Calling), an advanced music system, experience (XP) mechanics, personal assistant commands, and moderation with SQLite data persistence.",
      CiberPyme:
        "A web-based cybersecurity diagnostic platform for SMEs. Features a dynamic checklist with per-category scoring, automatic gap analysis via the OpenAI API, executive PDF report generation, and role-based access control.",
      Ferremas:
        "A functional e-commerce app with a product catalog, shopping cart, and checkout. Integrates a payment gateway API and the Chilean Central Bank API for real-time USD price conversion.",
      CodigoTrauma:
        "A web management system focused on clean architecture and separation of concerns. Strongly applies modular design principles and the MVC pattern to ensure the codebase is maintainable, scalable, and robust over time.",
      GitEz:
        "An interactive CLI that analyzes staged files and suggests standardized commit messages following the Conventional Commits spec. Detects file extensions, docs, tests, and configs to infer the commit type automatically. 100% local and offline — no API keys required.",
    },
    contact: {
      heading:    "Let's Talk",
      subheading: "I work as an Odoo developer and I'm open to talking about projects and new opportunities. If you have an idea or an opening, reach out.",
      items: {
        linkedin: { label: "LinkedIn", description: "Let's connect professionally" },
        github:   { label: "GitHub",   description: "Check out my projects"        },
        email:    { label: "Email",    description: "andresdremc@gmail.com"        },
        cv:       { label: "Résumé",   description: "Download as PDF"              },
      },
    },
    experience: {
      heading: "Experience",
    },
    certifications: {
      heading:  "Certifications",
      issued:   "Issued:",
      verified: "Verified",
    },
    toggles: {
      lang_aria:   "switch to Spanish",
      theme_dark:  "Switch to light mode",
      theme_light: "Switch to dark mode",
    },
    a11y: {
      skip_to_content: "Skip to main content",
      nav_label:       "Main navigation",
    },
    footer: {
      back_to_top: "Back to top",
    },
  },
};

// Exportación compatible con componentes existentes
export const translations = {
  meta: {
    es: translationsByLanguage.es.meta,
    en: translationsByLanguage.en.meta,
  },
  nav: {
    es: translationsByLanguage.es.nav,
    en: translationsByLanguage.en.nav,
  },
  navbar: {
    es: translationsByLanguage.es.navbar,
    en: translationsByLanguage.en.navbar,
  },
  hero: {
    es: translationsByLanguage.es.hero,
    en: translationsByLanguage.en.hero,
  },
  about: {
    es: translationsByLanguage.es.about,
    en: translationsByLanguage.en.about,
  },
  skills: {
    es: translationsByLanguage.es.skills,
    en: translationsByLanguage.en.skills,
  },
  projects: {
    es: translationsByLanguage.es.projects,
    en: translationsByLanguage.en.projects,
  },
  projectDescriptions: {
    Kutral: {
      es: translationsByLanguage.es.projectDescriptions.Kutral,
      en: translationsByLanguage.en.projectDescriptions.Kutral,
    },
    CiberPyme: {
      es: translationsByLanguage.es.projectDescriptions.CiberPyme,
      en: translationsByLanguage.en.projectDescriptions.CiberPyme,
    },
    Ferremas: {
      es: translationsByLanguage.es.projectDescriptions.Ferremas,
      en: translationsByLanguage.en.projectDescriptions.Ferremas,
    },
    CodigoTrauma: {
      es: translationsByLanguage.es.projectDescriptions.CodigoTrauma,
      en: translationsByLanguage.en.projectDescriptions.CodigoTrauma,
    },
    GitEz: {
      es: translationsByLanguage.es.projectDescriptions.GitEz,
      en: translationsByLanguage.en.projectDescriptions.GitEz,
    },
  },
  contact: {
    es: translationsByLanguage.es.contact,
    en: translationsByLanguage.en.contact,
  },
  experience: {
    es: translationsByLanguage.es.experience,
    en: translationsByLanguage.en.experience,
  },
  certifications: {
    es: translationsByLanguage.es.certifications,
    en: translationsByLanguage.en.certifications,
  },
  toggles: {
    es: translationsByLanguage.es.toggles,
    en: translationsByLanguage.en.toggles,
  },

  // ── Accesibilidad y Footer ──────────────────────────────────────────────────
  a11y: {
    es: translationsByLanguage.es.a11y,
    en: translationsByLanguage.en.a11y,
  },

  footer: {
    es: translationsByLanguage.es.footer,
    en: translationsByLanguage.en.footer,
  },
} as const;
