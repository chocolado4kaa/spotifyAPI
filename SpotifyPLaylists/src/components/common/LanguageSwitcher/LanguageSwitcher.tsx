import { useTranslation } from "react-i18next";
import styles from "./languageSwitcher.module.scss";

export const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const changeLanguage = (lang: "en" | "uk") => {
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", lang);
  };

  return (
    <div className={styles.switcher}>
      <button
        className={`${styles.lang} ${i18n.language === "en" ? styles.active : ""}`}
        onClick={() => changeLanguage("en")}
      >
        EN
      </button>

      <button
        className={`${styles.lang} ${i18n.language === "uk" ? styles.active : ""}`}
        onClick={() => changeLanguage("uk")}
      >
        UA
      </button>
    </div>
  );
};
