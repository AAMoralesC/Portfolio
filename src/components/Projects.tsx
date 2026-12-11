import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { projects } from "../data/projects";
import { ease } from "../lib/motion";
import { useTranslations } from "../context/LanguageContext";
import type { TranslationSchema } from "../i18n/translations";
import ProjectActionControl from "./ProjectActionControl";

// ─── Componente: Proyectos (Carrusel 2 columnas) ──────────────────────────────

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 120 : -120, opacity: 0, scale: 0.97 }),
  center: { x: 0, opacity: 1, scale: 1 },
  exit:  (dir: number) => ({ x: dir > 0 ? -120 : 120, opacity: 0, scale: 0.97 }),
};

const reducedSlideVariants = {
  enter: { x: 0, opacity: 0, scale: 1 },
  center: { x: 0, opacity: 1, scale: 1 },
  exit: { x: 0, opacity: 0, scale: 1 },
};

// ─── Tarjeta individual ───────────────────────────────────────────────────────
function ProjectCard({
  project,
  index,
  projectDescriptions,
  comingSoon,
  unavailableLabel,
}: {
  project: (typeof projects)[number];
  index: number;
  projectDescriptions: TranslationSchema["projectDescriptions"];
  comingSoon: string;
  unavailableLabel: string;
}) {
  const projectDesc =
    projectDescriptions[
      project.title as keyof TranslationSchema["projectDescriptions"]
    ] ?? project.description;

  return (
    <div
      className="flex flex-col p-6 sm:p-7 rounded-2xl h-full
                 border border-zinc-200/70 dark:border-zinc-800/80
                 bg-white/70 dark:bg-zinc-900/40
                 shadow-md dark:shadow-[0_16px_48px_-16px_rgba(0,0,0,0.5)]
                 ring-1 ring-zinc-100/80 dark:ring-indigo-500/10"
    >
      {/* Badge "Próximamente" */}
      {!project.github && !project.demo && (
        <span className="self-start mb-3 text-xs font-semibold tracking-widest uppercase
                         px-2.5 py-0.5 rounded-full
                         bg-indigo-100 text-zinc-700 dark:text-zinc-200
                         dark:bg-indigo-900/40 dark:text-zinc-300
                         border border-indigo-200 dark:border-indigo-800">
          {comingSoon}
        </span>
      )}

      {/* Número + título */}
      <div className="flex items-start gap-3 mb-3">
        <span className="text-3xl sm:text-4xl font-black text-zinc-400 dark:text-zinc-500
                         leading-none select-none tabular-nums shrink-0">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3 className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-zinc-100
                       leading-tight pt-1">
          {project.title}
        </h3>
      </div>

      {/* Descripción */}
      <p className="text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm leading-relaxed flex-1 mb-5">
        {projectDesc}
      </p>

      {/* Tags */}
      {project.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2 py-0.5 rounded-full
                         bg-zinc-100 dark:bg-zinc-800
                         text-zinc-600 dark:text-zinc-400
                         border border-zinc-200 dark:border-zinc-700"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Links */}
      <div className="flex gap-2 mt-auto">
        <ProjectActionControl
          href={project.github}
          label="GitHub"
          unavailableLabel={unavailableLabel}
          variant="primary"
        />
        <ProjectActionControl
          href={project.demo}
          label="Demo"
          unavailableLabel={unavailableLabel}
          variant="secondary"
        />
      </div>
    </div>
  );
}

// ─── Carrusel principal ───────────────────────────────────────────────────────
const Projects = () => {
  const shouldReduceMotion = useReducedMotion();
  const t = useTranslations();
  const projectsT = t.projects;

  const pageSize   = 2;
  const totalPages = Math.ceil(projects.length / pageSize);

  const [page, setPage]                   = useState(0);
  const [direction, setDirection]         = useState(1);
  const [hasInteracted, setHasInteracted] = useState(false);

  const goTo = (p: number) => {
    setHasInteracted(true);
    setDirection(p > page ? 1 : -1);
    setPage(p);
  };
  const prev = () => goTo((page - 1 + totalPages) % totalPages);
  const next = () => goTo((page + 1) % totalPages);

  const visible = projects.slice(page * pageSize, page * pageSize + pageSize);

  return (
    <div className="w-full">

      {/* ── Encabezado ── */}
      <motion.h2
        initial={{ opacity: 1, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease }}
        className="text-2xl sm:text-3xl md:text-5xl font-bold tracking-tight mb-3"
      >
        {projectsT.heading}
      </motion.h2>

      <motion.p
        initial={{ opacity: 1, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease, delay: 0.08 }}
        className="text-sm sm:text-base md:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mb-8 sm:mb-10"
      >
        {projectsT.subheading}
      </motion.p>

      {/* ── Área de tarjetas ── */}
      <div className="relative overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={page}
            custom={direction}
            variants={shouldReduceMotion ? reducedSlideVariants : slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: shouldReduceMotion ? 0.15 : 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {visible.map((project, i) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={page * pageSize + i}
                projectDescriptions={t.projectDescriptions}
                comingSoon={projectsT.coming_soon}
                unavailableLabel={projectsT.unavailable_label}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── Controles: flechas + puntos ── */}
      <div className="flex items-center justify-between gap-4 mt-5">

        <button
          type="button"
          onClick={prev}
          aria-label={projectsT.prev_page}
          className="flex items-center justify-center w-10 h-10 rounded-xl
                     border border-zinc-200 dark:border-zinc-700
                     bg-white/80 dark:bg-zinc-900/60
                     text-zinc-600 dark:text-zinc-400
                     hover:border-indigo-400 hover:text-indigo-500
                     dark:hover:border-indigo-500 dark:hover:text-indigo-400
                     transition-all duration-200"
      {/* ── Carrusel de proyectos ── */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={projectsT.heading}
      >
        <div
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="sr-only"
        >
          {hasInteracted ? projectsT.page_status(page + 1, totalPages) : ""}
        </div>

        <button
          type="button"
          onClick={next}
          aria-label={projectsT.next_page}
          className="flex items-center justify-center w-10 h-10 rounded-xl
                     border border-zinc-200 dark:border-zinc-700
                     bg-white/80 dark:bg-zinc-900/60
                     text-zinc-600 dark:text-zinc-400
                     hover:border-indigo-400 hover:text-indigo-500
                     dark:hover:border-indigo-500 dark:hover:text-indigo-400
                     transition-all duration-200"
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none"
               stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
               aria-hidden="true">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
        {/* ── Área de tarjetas ── */}
        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={page}
              custom={direction}
              variants={shouldReduceMotion ? reducedSlideVariants : slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: shouldReduceMotion ? 0.15 : 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {visible.map((project, i) => (
                <ProjectCard
                  key={project.title}
                  project={project}
                  index={page * pageSize + i}
                  projectDescriptions={t.projectDescriptions}
                  comingSoon={projectsT.coming_soon}
                  unavailableLabel={projectsT.unavailable_label}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── Controles: flechas + puntos ── */}
        <div className="flex items-center justify-between gap-4 mt-5">

          <button
            type="button"
            onClick={prev}
            aria-label={projectsT.prev_page}
            className="flex items-center justify-center w-10 h-10 rounded-xl
                       border border-zinc-200 dark:border-zinc-700
                       bg-white/80 dark:bg-zinc-900/60
                       text-zinc-600 dark:text-zinc-400
                       hover:border-indigo-400 hover:text-indigo-500
                       dark:hover:border-indigo-500 dark:hover:text-indigo-400
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:focus-visible:ring-indigo-400
                       transition-all duration-200 backdrop-blur-sm"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" aria-hidden="true"
                 stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <div className="flex flex-wrap items-center justify-center gap-0">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`${projectsT.page_label} ${i + 1}`}
                aria-current={i === page ? "true" : undefined}
                className="group inline-flex items-center justify-center min-w-11 min-h-11 rounded-full
                           focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500
                           dark:focus-visible:ring-indigo-400 focus-visible:ring-offset-2
                           dark:focus-visible:ring-offset-zinc-950"
              >
                <span
                  aria-hidden="true"
                  className={`rounded-full transition-all duration-300
                    ${i === page
                      ? "w-6 h-2 bg-indigo-500 dark:bg-indigo-400"
                      : "w-2 h-2 bg-zinc-300 dark:bg-zinc-600 group-hover:bg-zinc-400 dark:group-hover:bg-zinc-500"
                    }`}
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label={projectsT.next_page}
            className="flex items-center justify-center w-10 h-10 rounded-xl
                       border border-zinc-200 dark:border-zinc-700
                       bg-white/80 dark:bg-zinc-900/60
                       text-zinc-600 dark:text-zinc-400
                       hover:border-indigo-400 hover:text-indigo-500
                       dark:hover:border-indigo-500 dark:hover:text-indigo-400
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:focus-visible:ring-indigo-400
                       transition-all duration-200 backdrop-blur-sm"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" aria-hidden="true"
                 stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>

        </div>
      </div>
    </div>
  );
};

export default Projects;
