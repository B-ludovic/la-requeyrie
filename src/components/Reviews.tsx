import type { RefObject } from "react";
import { useTranslation } from "react-i18next";
import { useReveal } from "../hooks/useReveal";
import styles from "../styles/Reviews.module.css";

const BOOKING_URL =
  "https://www.booking.com/hotel/fr/la-requeyrie.fr.html?aid=304142&label=gen173nr-10CAEoggI46AdIM1gEaE2IAQGYATO4AQfIAQ3YAQPoAQH4AQGIAgGoAgG4AqP3vs4GwAIB0gIkMmNkMDA2ZDQtZDJiMy00Njc1LWIyMTUtZGQ4OWIwOTRhYTJi2AIB4AIB&sid=6b7f6cfdbf2d0d48a26aa975ed330fb8&dest_id=9068290&dest_type=hotel&dist=0&group_adults=2&group_children=0&hapos=1&hpos=1&no_rooms=1&req_adults=2&req_children=0&room1=A%2CA&sb_price_type=total&sr_order=popularity&srepoch=1775257126&srpvid=252c9dafd7890405&type=total&ucfs=1&#tab-reviews";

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
