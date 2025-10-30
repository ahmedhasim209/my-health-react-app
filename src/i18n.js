import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import en from "./langs/en/translation.json";
import ar from "./langs/ar/translation.json";


i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      ar: { translation: ar },
    },
    fallbackLng: "en",
    detection: {
      order: ["localStorage", "htmlTag", "navigator"],
      caches: ["localStorage"],
    },
    interpolation: {
      escapeValue: false,
    },
  });

// Apply direction dynamically
const currentLang = i18n.language || "en";
document.body.dir = currentLang === "ar" ? "rtl" : "ltr";
document.documentElement.lang = currentLang; // ✅ keep <html lang> correct

export default i18n;
