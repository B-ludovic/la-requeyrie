import { useTranslation } from "react-i18next";
import styles from "../styles/Hero.module.css";

const BOOKING_URL =
  "https://www.booking.com/hotel/fr/la-requeyrie.fr.html?aid=2285040";

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <span className="label">{t("hero_label")}</span>

        <h1 className={styles.title}>
          La <em>Requeyrie</em>
        </h1>

        <p className={styles.sub}>{t("hero_sub")}</p>

        <div className={styles.rating}>
          <span className={styles.score}>{t("hero_rating")}</span>
          <span className={styles.ratingLabel}>{t("hero_rating_sub")}</span>
        </div>

        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.cta}
        >
          {t("hero_cta")}
        </a>
      </div>
    </section>
  );
}
