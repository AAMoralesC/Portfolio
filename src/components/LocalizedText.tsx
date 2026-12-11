import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { useLanguage } from "../context/LanguageContext";
import type { Language } from "../context/LanguageContext";

// ─── Componente compartido: LocalizedText (WCAG 2.2 SC 3.1.2 / Técnica H58) ──

type LocalizedTextProps<T extends ElementType = "span"> = {
  as?: T;
  lang: Language;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "lang" | "children">;

export default function LocalizedText<T extends ElementType = "span">({
  as,
  lang,
  children,
  ...rest
}: LocalizedTextProps<T>) {
  const { language } = useLanguage();
  const Component = as ?? "span";
  const langAttr = lang !== language ? lang : undefined;

  return (
    <Component lang={langAttr} {...rest}>
      {children}
    </Component>
  );
}
