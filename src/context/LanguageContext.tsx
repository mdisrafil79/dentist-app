"use client";
import { createContext, useContext, useState, ReactNode } from "react";
import { Language } from "@/types";
import { translations, Translation } from "@/lib/translations";

interface LanguageContextType {
  lang: Language;
  setLang: (l: Language) => void;
  t: Translation;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>("bn");
  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations[lang] as Translation }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
  return ctx;
}