import type { Project } from "../types";

// ─── Proyectos ───────────────────────────────────────────────────────────────
// Para agregar un proyecto: añade un objeto al array.
// github / demo: string con la URL, o null si aún no está disponible.

export const projects: Project[] = [
  {
    title: "Kutral",
    description:
      "Bot de Discord multifuncional con arquitectura modular. Integra Inteligencia Artificial Autónoma (Llama 3) capaz de ejecutar herramientas por sí sola (Tool Calling), sistema de música avanzado, mecánicas de experiencia (XP), comandos de asistente personal y moderación con persistencia de datos en SQLite.",
    tags: ["Python", "discord.py", { es: "IA", en: "AI" }, "Llama 3", "Groq API", "SQLite", "Bot"],
    github: "https://github.com/AAMoralesC/Kutral",
    demo: null,
  },
  {
    title: "GitEz",
    description: "CLI interactiva que analiza los archivos en staging y sugiere mensajes de commit estandarizados bajo Conventional Commits. Detecta extensiones, documentación, tests y configuraciones para inferir automáticamente el tipo de commit. 100% local y offline, sin APIs ni LLMs.",
    tags: ["Python", "Typer", "Questionary", "Rich", "CLI"],
    github: "https://github.com/AAMoralesC/GitEz",
    demo: null,
  },
  {
    title: "CiberPyme",
    description:
      "Plataforma web de diagnóstico de ciberseguridad para PYMES. Incluye checklist dinámico con puntaje por categoría, análisis automático de brechas mediante OpenAI API, generación de reportes ejecutivos en PDF, autenticación y control de acceso por roles.",
    tags: ["Laravel", "PHP", "MySQL", "API REST", "OpenAI API", { es: "Autenticación", en: "Authentication" }, "Roles"],
    github: "https://github.com/AAMoralesC/CiberPyme",
    demo: null,
  },
  {
    title: "Ferremas",
    description:
      "E-commerce funcional con catálogo de productos, carrito de compras y checkout. Integra una API de pasarela de pagos y la API del Banco Central para conversión de precios a USD en tiempo real.",
    tags: ["PHP", "Laravel", "MySQL", "API REST", { es: "Pasarela de pagos", en: "Payment Gateway" }],
    github: "https://github.com/AAMoralesC/Ferremas",
    demo: null,
  },
  {
    title: "CodigoTrauma",
    description:
      "Sistema web de gestión enfocado en arquitectura limpia y separación de responsabilidades. Aplica fuertemente principios de diseño modular y el patrón MVC para asegurar que el código sea mantenible, escalable y robusto a largo plazo.",
    tags: ["TypeScript", "API REST", { es: "Arquitectura de Software", en: "Software Architecture" }, "MVC"],
    github: "https://github.com/AAMoralesC/CodigoTrauma",
    demo: null,
  },
];

