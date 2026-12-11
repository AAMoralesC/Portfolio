interface ProjectActionControlProps {
  href: string | null;
  label: string;
  projectTitle: string;
  unavailableLabel: string;
  variant: "primary" | "secondary";
}

// ─── Componente base: ProjectActionControl ───────────────────────────────────
// Renderiza un enlace <a> cuando existe URL o un <button type="button" disabled>
// con nombre accesible localizado cuando la acción no está disponible.

export default function ProjectActionControl({
  href,
  label,
  projectTitle,
  unavailableLabel,
  variant,
}: ProjectActionControlProps) {
  if (href) {
    const linkClasses =
      variant === "primary"
        ? "text-xs font-medium px-4 py-2 rounded-xl bg-zinc-900 text-white hover:bg-zinc-700 dark:bg-white dark:text-black dark:hover:bg-zinc-200 transition-colors duration-200"
        : "text-xs font-medium px-4 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors duration-200";

    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${label}: ${projectTitle}`}
        className={linkClasses}
      >
        {label}
      </a>
    );
  }

  const disabledClasses =
    variant === "primary"
      ? "text-xs font-medium px-4 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-400 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700 cursor-not-allowed select-none"
      : "text-xs font-medium px-4 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-400 dark:text-zinc-400 cursor-not-allowed select-none";

  return (
    <button
      type="button"
      disabled
      aria-label={`${label}: ${projectTitle}, ${unavailableLabel}`}
      className={disabledClasses}
    >
      {label}
    </button>
  );
}
