import { useTranslation } from "react-i18next";
import { useReveal } from "../hooks/useReveal";
import styles from "../styles/Apartments.module.css";

const BOOKING_URL =
  "https://www.booking.com/hotel/fr/la-requeyrie.fr.html?aid=304142&label=gen173nr-10CAEoggI46AdIM1gEaE2IAQGYATO4AQfIAQ3YAQPoAQH4AQGIAgGoAgG4AqP3vs4GwAIB0gIkMmNkMDA2ZDQtZDJiMy00Njc1LWIyMTUtZGQ4OWIwOTRhYTJi2AIB4AIB&sid=6b7f6cfdbf2d0d48a26aa975ed330fb8&dest_id=9068290&dest_type=hotel&dist=0&group_adults=2&group_children=0&hapos=1&hpos=1&no_rooms=1&req_adults=2&req_children=0&room1=A%2CA&sb_price_type=total&sr_order=popularity&srepoch=1775257126&srpvid=252c9dafd7890405&type=total&ucfs=1&#tab-main";

const APARTMENTS = [
  {
    id: "apt1",
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80",
    amenities: [
      "am_wifi",
      "am_parking",
      "am_bbq",
      "am_terrace",
      "am_kitchen",
      "am_bath",
      "am_pmi",
      "am_garden",
    ],
  },
  {
    id: "apt2",
    image:
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
    amenities: [
      "am_wifi",
      "am_parking",
      "am_bbq",
      "am_terrace",
      "am_kitchen",
      "am_bath",
      "am_garden",
      "am_sound",
    ],
  },
  {
    id: "apt3",
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
    amenities: [
      "am_wifi",
      "am_parking",
      "am_bbq",
      "am_terrace",
      "am_kitchen",
      "am_bath",
      "am_garden",
      "am_sound",
    ],
  },
] as const;

function ApartmentCard({ apt }: { apt: (typeof APARTMENTS)[number] }) {
  const { t } = useTranslation();
  const ref = useReveal();

  return (
    <article
      ref={ref as React.RefObject<HTMLElement>}
      className={`${styles.card} reveal`}
    >
      <div className={styles.imgWrapper}>
        <img src={apt.image} alt={t(`${apt.id}_name`)} />
        <span className={styles.size}>{t(`${apt.id}_size`)}</span>
      </div>
      <div className={styles.body}>
        <p className={styles.floor}>{t(`${apt.id}_floor`)}</p>
        <h3 className={styles.name}>{t(`${apt.id}_name`)}</h3>
        <p className={styles.desc}>{t(`${apt.id}_desc`)}</p>
        <ul className={styles.amenities}>
          {apt.amenities.map((key) => (
            <li key={key}>{t(key)}</li>
          ))}
        </ul>

        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.cta}
        >
          {t("apts_cta")}
        </a>
      </div>
    </article>
  );
}

export default function Apartments() {
  const { t } = useTranslation();
  const ref = useReveal();

  return (
    <section className={styles.section} id="appartements">
      <div className="container">
        <header
          ref={ref as React.RefObject<HTMLElement>}
          className={`${styles.header} reveal`}
        >
          <span className="label">{t("apts_label")}</span>
          <h2 className="display">{t("apts_title")}</h2>
        </header>
        <div className={styles.grid}>
          {APARTMENTS.map((apt) => (
            <ApartmentCard key={apt.id} apt={apt} />
          ))}
        </div>
      </div>
    </section>
  );
}
