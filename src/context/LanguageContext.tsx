import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { translationsByLanguage } from "../i18n/translations";
import type { TranslationSchema } from "../i18n/translations";

// ─── Tipos ───────────────────────────────────────────────────────────────────

export type Language = "es" | "en";

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
}

// ─── Contexto ────────────────────────────────────────────────────────────────

export const LanguageContext = createContext<LanguageContextType>({
  language: "es",
  toggleLanguage: () => {},
});

// ─── Hooks de conveniencia ───────────────────────────────────────────────────

export function useLanguage() {
  return useContext(LanguageContext);
}

export function useTranslations(): TranslationSchema {
  const { language } = useLanguage();
  return translationsByLanguage[language];
}

// ─── Provider ────────────────────────────────────────────────────────────────

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem("language");
    return saved === "en" ? "en" : "es";
  });

  useEffect(() => {
    localStorage.setItem("language", language);
    // Actualiza el atributo lang y el título del documento para accesibilidad y SEO
    document.documentElement.setAttribute("lang", language);
    document.title = translationsByLanguage[language].meta.title;
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "es" ? "en" : "es"));
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}
