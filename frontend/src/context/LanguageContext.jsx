import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    try {
      const savedLanguage = localStorage.getItem("ljka_language");

      return savedLanguage === "en" || savedLanguage === "hi"
        ? savedLanguage
        : "en"; // Default language: English
    } catch {
      return "en"; // Default language: English
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("ljka_language", language);
    } catch {
      // Website continues working if storage is unavailable.
    }

    document.documentElement.lang = language;
  }, [language]);

  const changeLanguage = (lang) => {
    if (lang === "en" || lang === "hi") {
      setLanguage(lang);
    }
  };

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "hi" : "en"));
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage: changeLanguage,
        toggleLanguage,
        isHindi: language === "hi",
        isEnglish: language === "en",
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error(
      "useLanguage must be used within LanguageProvider"
    );
  }

  return context;
};

export default LanguageContext;