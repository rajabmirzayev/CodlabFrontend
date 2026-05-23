import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { translations, Language } from "../i18n/config";

const LanguageContext = createContext<{ 
  lang: Language; 
  setLang: (lang: Language) => void;
  t: (typeof translations)["AZ"];
}>({ 
  lang: "AZ", 
  setLang: () => {},
  t: translations.AZ
});

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem("lang");
    return (saved as Language) || "AZ";
  });

  useEffect(() => {
    localStorage.setItem("lang", lang);
  }, [lang]);

  const value = {
    lang,
    setLang,
    t: translations[lang]
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => useContext(LanguageContext);
