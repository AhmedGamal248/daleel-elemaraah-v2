import { useEffect, useMemo, useState } from "react";
import { LanguageContext } from "./language-context";
import { getTranslations } from "../data/translations";

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    const savedLanguage = localStorage.getItem("site-language");
    return savedLanguage === "en" ? "en" : "ar";
  });
  const translations = useMemo(() => getTranslations(language), [language]);

  useEffect(() => {
    localStorage.setItem("site-language", language);
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.title = translations.siteTitle;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", translations.siteDescription);
  }, [language, translations]);

  const value = useMemo(
    () => ({ language, setLanguage, translations }),
    [language, translations],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}
