// ─── Certificaciones ─────────────────────────────────────────────────────────
// Para agregar una certificación: añade un objeto al array.
// credentialUrl → link directo a la credencial (opcional).

import type { LocalizedString, TaggedText } from "../types";

export interface Certification {
  name:          TaggedText;      // Nombre oficial con idioma explícito (mismo en ambos idiomas)
  issuer:        string;
  issuerType:    "google" | "certiprof" | "anthropic";
  date?:         LocalizedString; // { es: "jul. 2026", en: "Jul 2026" }
  credentialId?: string;
  credentialUrl?: string;
}

export const certifications: Certification[] = [
  {
    name:         { text: "AI Agent Manager Certification \u2013 AIAM\u2122", lang: "en" },
    issuer:       "CertiProf",
    issuerType:   "certiprof",
    date:         { es: "nov. 2026", en: "Nov 2026" },
    credentialId: "FLLWBBLDWJQ-RGFGSGRJQ-WQWBHBKDZF",
  },
  {
    name:         { text: "Lead Cybersecurity Professional Certification \u2013 LCSPC\u2122", lang: "en" },
    issuer:       "CertiProf",
    issuerType:   "certiprof",
    date:         { es: "oct. 2026", en: "Oct 2026" },
    credentialId: "TLZZGDQLHGQ-XPYRTMSTR-RLRFDTRPHT",
  },
  {
    name:         { text: "Ethical Hacking Professional Certification (CEHPC)", lang: "en" },
    issuer:       "CertiProf",
    issuerType:   "certiprof",
    date:         { es: "sept. 2026", en: "Sep 2026" },
    credentialId: "JLRRDSTSRPD-WKKNHCTVB-YTYYYBGYQD",
  },
  {
    name:         { text: "Technical Support Fundamentals", lang: "en" },
    issuer:       "Google",
    issuerType:   "google",
    date:         { es: "jul. 2026", en: "Jul 2026" },
    credentialId: "A77X2E9SQ75C",
  },
  {
    name:         { text: "Introduction to AI", lang: "en" },
    issuer:       "Google",
    issuerType:   "google",
    date:         { es: "jul. 2026", en: "Jul 2026" },
    credentialId: "G8H2XAWF99CC",
  },
  {
    name:         { text: "Foundations of Cybersecurity", lang: "en" },
    issuer:       "Google",
    issuerType:   "google",
    date:         { es: "jul. 2026", en: "Jul 2026" },
    credentialId: "MDUE9NS3LTIW",
  },
  {
    name:         { text: "Crash Course on Python", lang: "en" },
    issuer:       "Google",
    issuerType:   "google",
    date:         { es: "jul. 2026", en: "Jul 2026" },
    credentialId: "7GF1AMWKLROP",
  },
  {
    name:         { text: "Scrum Master Professional Certification - SMPC\u00ae", lang: "en" },
    issuer:       "CertiProf",
    issuerType:   "certiprof",
    date:         { es: "nov. 2025", en: "Nov 2025" },
    credentialId: "37f2a1ee-ec66-4be4-a7de-741acea93ff1",
  },
  {
    name:         { text: "Scrum Foundation Professional Certification SFPC\u2122", lang: "en" },
    issuer:       "CertiProf",
    issuerType:   "certiprof",
    date:         { es: "ago. 2023", en: "Aug 2023" },
    credentialId: "88245992",
  },
  {
    name:         { text: "Claude Code in Action", lang: "en" },
    issuer:       "Anthropic",
    issuerType:   "anthropic",
    date:         { es: "jul. 2026", en: "Jul 2026" },
    credentialId: "2dm5hv24h9qp",
  },
  {
    name:         { text: "Claude Code 101", lang: "en" },
    issuer:       "Anthropic",
    issuerType:   "anthropic",
    date:         { es: "jul. 2026", en: "Jul 2026" },
    credentialId: "actcp76xubi8",
  },
  {
    name:         { text: "Claude 101", lang: "en" },
    issuer:       "Anthropic",
    issuerType:   "anthropic",
    date:         { es: "jul. 2026", en: "Jul 2026" },
    credentialId: "ox43yyehumx3",
  },
];
