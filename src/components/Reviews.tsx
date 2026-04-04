import type { RefObject } from "react";
import { useTranslation } from "react-i18next";
import { useReveal } from "../hooks/useReveal";
import styles from "../styles/Reviews.module.css";

const BOOKING_URL =
  "https://www.booking.com/hotel/fr/la-requeyrie.fr.html?aid=2285040";

const REVIEWS = ["r1", "r2", "r3", "r4"] as const;

function ReviewCard({ id }: { id: (typeof REVIEWS)[number] }) {
  const { t } = useTranslation();
  const ref = useReveal();

  return (
    <article
      ref={ref as RefObject<HTMLElement>}
      className={`${styles.card} reveal`}
    >
      <p className={styles.text}>{t(`${id}_text`)}</p>
      <footer className={styles.footer}>
        <div className={styles.author}>
          <span className={styles.name}>{t(`${id}_author`)}</span>
          <span className={styles.origin}>{t(`${id}_origin`)}</span>
        </div>
        <span className={styles.score}>{t(`${id}_score`)}</span>
      </footer>
    </article>
  );
}

export default function Reviews() {
  const { t } = useTranslation();
  const ref = useReveal();

  return (
    <section className={styles.section} id="avis">
      <div className="container">
        <header
          ref={ref as RefObject<HTMLElement>}
          className={`${styles.header} reveal`}
        >
          <span className="label">{t("reviews_label")}</span>
          <h2 className="display">{t("reviews_title")}</h2>
        </header>

        <div className={styles.grid}>
          {REVIEWS.map((id) => (
            <ReviewCard key={id} id={id} />
          ))}
        </div>

        <div className={styles.cta}>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ctaLink}
          >
            {t("reviews_cta")}
          </a>
        </div>
      </div>
    </section>
  );
}
