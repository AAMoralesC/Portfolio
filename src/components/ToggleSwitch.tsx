import type { ReactNode } from "react";

interface ToggleSwitchProps {
  id?: string;
  pressed: boolean;
  onToggle: () => void;
  label: string;
  visibleLabel?: string;
  thumbContent: ReactNode;
  trackLabels?: ReactNode;
}

// ─── Componente base: ToggleSwitch ───────────────────────────────────────────
// Garantiza semántica de botón nativo (type="button", aria-pressed) y antepone
// el texto visible al nombre accesible (WCAG 2.2 SC 2.5.3 Label in Name).

export default function ToggleSwitch({
  id,
  pressed,
  onToggle,
  label,
  visibleLabel,
  thumbContent,
  trackLabels,
}: ToggleSwitchProps) {
  const trimmedVisibleLabel = visibleLabel?.trim();
  const accessibleName = trimmedVisibleLabel
    ? label.toLowerCase().startsWith(trimmedVisibleLabel.toLowerCase())
      ? label
      : `${trimmedVisibleLabel}, ${label}`
    : label;

  return (
    <button
      id={id}
      type="button"
      onClick={onToggle}
      aria-label={accessibleName}
      aria-pressed={pressed}
      title={accessibleName}
      className="relative w-14 h-8 flex items-center
                 bg-zinc-200 dark:bg-zinc-700
                 rounded-full p-1
                 transition-colors duration-300
                 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
    >
      {/* Thumb deslizante */}
      <div
        className={`w-6 h-6 rounded-full shadow-md z-10
                    flex items-center justify-center
                    bg-white dark:bg-zinc-900
                    transform transition-transform duration-300 ${
                      pressed ? "translate-x-6" : "translate-x-0"
                    }`}
      >
        {thumbContent}
      </div>

      {trackLabels}
    </button>
  );
}
