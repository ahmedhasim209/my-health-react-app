import { useTranslation } from "react-i18next";

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === "en" ? "ar" : "en";

    // Save selected language before reload
    localStorage.setItem("i18nextLng", newLang);

    // Change language for i18next (optional since we'll reload)
    i18n.changeLanguage(newLang);

    // Set document direction
    document.body.dir = newLang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = newLang; // ✅ sets <html lang="ar"> or "en"


    // ✅ Force page reload to apply everything cleanly
    window.location.reload();
  };

  return (
    <button onClick={toggleLanguage}
     className="lang-toggle cs_lang_switcher"
    style={{
    background: "none",
    border: "1px solid rgb(0, 135, 135)",
    borderRadius: "5px",
    color: "rgb(0, 135, 135)",
    cursor: "pointer",
    padding: "5px 15px",
    fontWeight: "600",
    fontFamily: "'Cairo', sans-serif",
    }}>
    {i18n.language === "en" ? "العربية" : "English"}
    </button>
  );
}
