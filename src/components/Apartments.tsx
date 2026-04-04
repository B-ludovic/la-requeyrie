import type { RefObject } from "react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Wifi,
  Car,
  Flame,
  Sun,
  Utensils,
  Bath,
  Tv,
  Wind,
  CigaretteOff,
  Accessibility,
  Leaf,
  VolumeX,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useReveal } from "../hooks/useReveal";
import styles from "../styles/Apartments.module.css";

const BOOKING_URL =
  "https://www.booking.com/hotel/fr/la-requeyrie.fr.html?aid=304142&label=gen173nr-10CAEoggI46AdIM1gEaE2IAQGYATO4AQfIAQ3YAQPoAQH4AQGIAgGoAgG4AqP3vs4GwAIB0gIkMmNkMDA2ZDQtZDJiMy00Njc1LWIyMTUtZGQ4OWIwOTRhYTJi2AIB4AIB&sid=6b7f6cfdbf2d0d48a26aa975ed330fb8&dest_id=9068290&dest_type=hotel&dist=0&group_adults=2&group_children=0&hapos=1&hpos=1&no_rooms=1&req_adults=2&req_children=0&room1=A%2CA&sb_price_type=total&sr_order=popularity&srepoch=1775257126&srpvid=252c9dafd7890405&type=total&ucfs=1&#tab-main";

const AMENITY_ICONS: Record<string, LucideIcon> = {
  am_wifi: Wifi,
  am_parking: Car,
  am_bbq: Flame,
  am_terrace: Sun,
  am_kitchen: Utensils,
  am_bath: Bath,
  am_tv: Tv,
  am_washer: Wind,
  am_ns: CigaretteOff,
  am_pmi: Accessibility,
  am_garden: Leaf,
  am_sound: VolumeX,
};

const APARTMENTS = [
  {
    id: "apt1",
    images: [
      "/images/face-rdc.jpeg",
      "/images/rdc-salon.jpeg",
      "/images/rdc-chambre.jpeg",
      "/images/rdc-douche.jpeg",
      "/images/rdc-jardin.jpeg",
    ],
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
    images: [
      "/images/glyc-entree.jpeg",
      "/images/glyc-chambre.jpeg",
      "/images/glyc-chambre-sdb.jpeg",
      "/images/glyc-douche.jpeg",
      "/images/glyc-toilette.jpeg",
      "/images/glyc-pav.jpeg",
    ],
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
    images: [
      "/images/tour-entree.jpeg",
      "/images/tour-chambre.jpeg",
      "/images/tour-sdb.jpeg",
      "/images/tour-toilette.jpeg",
      "/images/tour-pav.jpeg",
    ],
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

type Apartment = (typeof APARTMENTS)[number];

function Carousel({ images, alt }: { images: readonly string[]; alt: string }) {
  const [index, setIndex] = useState(0);
  const multi = images.length > 1;

  const prev = (e: React.MouseEvent) => {
    e.preventDefault();
    setIndex((i) => (i - 1 + images.length) % images.length);
  };
  const next = (e: React.MouseEvent) => {
    e.preventDefault();
    setIndex((i) => (i + 1) % images.length);
  };

  return (
    <div className={styles.carousel}>
      <img
        src={images[index]}
        alt={alt}
        key={index}
        className={styles.carouselImg}
      />
      {multi && (
        <>
          <button
            className={`${styles.carouselBtn} ${styles.carouselPrev}`}
            onClick={prev}
            aria-label="Image précédente"
          >
            <ChevronLeft size={18} strokeWidth={1.5} />
          </button>
          <button
            className={`${styles.carouselBtn} ${styles.carouselNext}`}
            onClick={next}
            aria-label="Image suivante"
          >
            <ChevronRight size={18} strokeWidth={1.5} />
          </button>
          <div className={styles.dots}>
            {images.map((_, i) => (
              <button
                key={i}
                className={`${styles.dot} ${i === index ? styles.dotActive : ""}`}
                onClick={(e) => {
                  e.preventDefault();
                  setIndex(i);
                }}
                aria-label={`Image ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function ApartmentCard({ apt }: { apt: Apartment }) {
  const { t } = useTranslation();
  const ref = useReveal();

  return (
    <article
      ref={ref as RefObject<HTMLElement>}
      className={`${styles.card} reveal`}
    >
      <div className={styles.imgWrapper}>
        <Carousel images={apt.images} alt={t(`${apt.id}_name`)} />
        <span className={styles.size}>{t(`${apt.id}_size`)}</span>
      </div>
      <p className={styles.floor}>{t(`${apt.id}_floor`)}</p>
      <h3 className={styles.name}>{t(`${apt.id}_name`)}</h3>
      <p className={styles.desc}>{t(`${apt.id}_desc`)}</p>
      <div className={styles.bottom}>
        <ul className={styles.amenities}>
          {apt.amenities.map((key) => {
            const Icon = AMENITY_ICONS[key];
            return (
              <li key={key}>
                {Icon && <Icon size={13} strokeWidth={1.5} />}
                {t(key)}
              </li>
            );
          })}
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
          ref={ref as RefObject<HTMLElement>}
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
