import type { RefObject } from "react";
import { useTranslation } from "react-i18next";
import {
  Landmark,
  Leaf,
  ShoppingBasket,
  TreePine,
  Compass,
  ChefHat,
  Flame,
  CalendarClock,
  MapPin,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useReveal } from "../hooks/useReveal";
import styles from "../styles/Around.module.css";

type Category = "culture" | "nature" | "gastronomy" | "adventure";

const CATEGORY_ICONS: Record<Category, LucideIcon> = {
  culture: Landmark,
  nature: Leaf,
  gastronomy: ShoppingBasket,
  adventure: TreePine,
};

const POIS: { id: string; url: string; category: Category; image: string }[] = [
  {
    id: "poi1",
    url: "https://lascaux.fr/fr/",
    category: "culture",
    image: "/images/lascaux-IV.jpg",
  },
  {
    id: "poi2",
    url: "https://lascaux-ii.fr/fr/",
    category: "culture",
    image: "/images/lascaux-ii.jpg",
  },
  {
    id: "poi3",
    url: "https://www.dordogne-perigord-tourisme.fr/offres/jardin-medieval-de-plazac-plazac-fr-2940457/",
    category: "nature",
    image: "/images/jardin-medieval.jpeg",
  },
  {
    id: "poi4",
    url: "https://www.peyraux.fr/",
    category: "nature",
    image: "/images/jardin-peyraux.jpg",
  },
  {
    id: "poi5",
    url: "https://www.appel-de-la-foret.com/",
    category: "adventure",
    image: "/images/appel-foret.jpg",
  },
  {
    id: "poi6",
    url: "https://www.sarlat-tourisme.com/je-decouvre-sarlat-et-le-perigord/escapade-gourmande-sur-les-marches-de-sarlat-et-du-perigord/",
    category: "gastronomy",
    image: "/images/marches-sarlat.webp",
  },
];

const RESTAURANTS: { id: string; url: string; image: string }[] = [
  {
    id: "res1",
    url: "https://www.hotel-restau-archambeau.com/",
    image: "/images/restaurant-archambeau.webp",
  },
  {
    id: "res2",
    url: "https://www.tripadvisor.fr/Restaurant_Review-g2044790-d6673554-Reviews-Le_Triskell-Montignac_Lascaux_Dordogne_Nouvelle_Aquitaine.html",
    image: "/images/triskell.jpg",
  },
  {
    id: "res3",
    url: "https://www.tripadvisor.fr/Restaurant_Review-g2044790-d3307849-Reviews-Chez_Fany-Montignac_Lascaux_Dordogne_Nouvelle_Aquitaine.html",
    image: "/images/fanny.jpg",
  },
];

function PoiCard({
  id,
  url,
  image,
  category,
}: {
  id: string;
  url: string;
  image: string;
  category?: Category;
}) {
  const { t } = useTranslation();
  const ref = useReveal();
  const Icon = category ? CATEGORY_ICONS[category] : null;

  return (
    <a
      ref={ref as RefObject<HTMLAnchorElement>}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`${styles.card} reveal`}
    >
      <div className={styles.bg} style={{ backgroundImage: `url(${image})` }} />
      <span className={styles.distance}>{t(`${id}_dist`)}</span>
      <div className={styles.heading}>
        {Icon && <Icon size={16} strokeWidth={1.5} className={styles.icon} />}
        <h3 className={styles.name}>{t(`${id}_name`)}</h3>
      </div>
      <p className={styles.desc}>{t(`${id}_desc`)}</p>
    </a>
  );
}

function SubsectionHeader({
  icon: Icon,
  label,
}: {
  icon: LucideIcon;
  label: string;
}) {
  return (
    <div className={styles.subsectionHeader}>
      <Icon size={16} strokeWidth={1.5} />
      <span>{label}</span>
    </div>
  );
}

function TableCard() {
  const { t } = useTranslation();
  const ref = useReveal();

  return (
    <div
      ref={ref as unknown as RefObject<HTMLDivElement>}
      className={`${styles.tableCard} reveal`}
    >
      <div className={styles.tableImg}>
        <img src="/images/tonelle.jpeg" alt="La Table de La Requeyrie" />
      </div>
      <div className={styles.tableContent}>
        <span className={styles.tableLabel}>
          <Flame size={12} strokeWidth={1.5} />
          {t("th_label")}
        </span>
        <h3 className={styles.tableTitle}>{t("th_title")}</h3>
        <p className={styles.tableDesc}>{t("th_desc")}</p>

        <div className={styles.tableDivider} />

        <ul className={styles.tableMenus}>
          <li>
            <span className={styles.tableMenuDot} />
            {t("th_menu_perigord")}
          </li>
          <li>
            <span className={styles.tableMenuDot} />
            {t("th_menu_reunion")}
          </li>
        </ul>

        <div className={styles.tableMeta}>
          <div className={styles.tableMetaItem}>
            <CalendarClock size={13} strokeWidth={1.5} />
            <span>{t("th_booking")}</span>
          </div>
          <div className={styles.tableMetaItem}>
            <MapPin size={13} strokeWidth={1.5} />
            <span>{t("th_options")}</span>
          </div>
        </div>

        <span className={styles.tableDate}>{t("th_date")}</span>
      </div>
    </div>
  );
}

export default function Around() {
  const { t } = useTranslation();
  const ref = useReveal();

  return (
    <section className={styles.section} id="alentours">
      <div className="container">
        <header
          ref={ref as RefObject<HTMLElement>}
          className={`${styles.header} reveal`}
        >
          <span className="label">{t("around_label")}</span>
          <h2 className="display">{t("around_title")}</h2>
        </header>

        <div className={styles.subsection}>
          <SubsectionHeader icon={Compass} label={t("around_explore")} />
          <div className={styles.grid}>
            {POIS.map((poi) => (
              <PoiCard
                key={poi.id}
                id={poi.id}
                url={poi.url}
                image={poi.image}
                category={poi.category}
              />
            ))}
          </div>
        </div>

        <div className={styles.subsection}>
          <SubsectionHeader icon={ChefHat} label={t("around_food")} />
          <div className={styles.grid}>
            {RESTAURANTS.map((res) => (
              <PoiCard
                key={res.id}
                id={res.id}
                url={res.url}
                image={res.image}
              />
            ))}
          </div>
        </div>

        <div className={styles.subsection}>
          <SubsectionHeader icon={Flame} label={t("th_title")} />
          <TableCard />
        </div>
      </div>
    </section>
  );
}
