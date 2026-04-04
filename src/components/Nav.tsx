import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import styles from "../styles/Nav.module.css";

const LANGS = ["fr", "en", "it", "es", "nl"] as const;
type Lang = (typeof LANGS)[number];

const SECTIONS = ["appartements", "avis", "localisation", "alentours", "mentions"] as const;

export default function Nav() {
  const { t, i18n } = useTranslation();
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const handleLang = (lang: Lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", lang);
    const url = new URL(window.location.href);
    if (lang === "fr") {
      url.searchParams.delete("lang");
    } else {
      url.searchParams.set("lang", lang);
    }
    window.history.replaceState({}, "", url.toString());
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
          <a href="#appartements" className={activeSection === "appartements" ? styles.linkActive : ""}>{t("nav_apts")}</a>
        </li>
        <li>
          <a href="#avis" className={activeSection === "avis" ? styles.linkActive : ""}>{t("nav_reviews")}</a>
        </li>
        <li>
          <a href="#localisation" className={activeSection === "localisation" ? styles.linkActive : ""}>{t("nav_location")}</a>
        </li>
        <li>
          <a href="#alentours" className={activeSection === "alentours" ? styles.linkActive : ""}>{t("nav_around")}</a>
        </li>
        <li>
          <a href="#mentions" className={activeSection === "mentions" ? styles.linkActive : ""}>{t("nav_legal")}</a>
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
