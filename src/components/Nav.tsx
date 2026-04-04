import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import styles from "../styles/Nav.module.css";

const LANGS = ["fr", "en", "it", "es", "nl"] as const;
type Lang = (typeof LANGS)[number];

export default function Nav() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  const handleLang = (lang: Lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", lang);
  };

  return (
    <nav className={styles.nav}>
      <a href="#" className={styles.brand} aria-label="Retour à l'accueil">
        <span className={styles.medaillon}>
          <span className={styles.la}>La</span>
          <span className={styles.r}>R.</span>
        </span>
        <span className={styles.brandText}>La Requeyrie</span>
      </a>

      <ul className={styles.links}>
        <li>
          <a href="#appartements">{t("nav_apts")}</a>
        </li>
        <li>
          <a href="#avis">{t("nav_reviews")}</a>
        </li>
        <li>
          <a href="#localisation">{t("nav_location")}</a>
        </li>
        <li>
          <a href="#alentours">{t("nav_around")}</a>
        </li>
        <li>
          <a href="#mentions">{t("nav_legal")}</a>
        </li>
      </ul>

      <div className={styles.langs}>
        {LANGS.map((lang) => (
          <button
            key={lang}
            onClick={() => handleLang(lang)}
            className={`${styles.langBtn} ${i18n.language === lang ? styles.active : ""}`}
          >
            {lang.toUpperCase()}
          </button>
        ))}
      </div>
    </nav>
  );
}
