import { useId } from "react";
import { useLanguage, useTranslations } from "../context/LanguageContext";
import ToggleSwitch from "./ToggleSwitch";

interface LanguageToggleProps {
  id?: string;
}

// ─── Componente: Language Toggle ─────────────────────────────────────────────
// Switch idéntico en estilo al ThemeToggle pero para ES ↔ EN.

export default function LanguageToggle({ id }: LanguageToggleProps) {
  const generatedId = useId();
  const { language, toggleLanguage } = useLanguage();
  const t = useTranslations();
  const isEN = language === "en";
  const visibleText = isEN ? "EN" : "ES";

  return (
    <ToggleSwitch
      id={id ?? generatedId}
      pressed={isEN}
      onToggle={toggleLanguage}
      visibleLabel={visibleText}
      label={t.toggles.lang_aria}
      thumbContent={
        <span
          className={`text-[11px] font-bold leading-none select-none transition-colors duration-200 ${
            isEN ? "text-indigo-400" : "text-amber-500"
          }`}
        >
          {visibleText}
        </span>
      }
      trackLabels={
        <>
          <span
            aria-hidden="true"
            className="absolute left-1.5 text-[7px] font-bold text-zinc-400 dark:text-zinc-500 select-none before:content-['ES']"
          />
          <span
            aria-hidden="true"
            className="absolute right-1.5 text-[7px] font-bold text-zinc-400 dark:text-zinc-500 select-none before:content-['EN']"
          />
        </>
      }
    />
  );
}
