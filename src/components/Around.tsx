import type { RefObject } from 'react'
import { useTranslation } from 'react-i18next'
import { Landmark, Leaf, ShoppingBasket, TreePine } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'
import styles from '../styles/Around.module.css'

type Category = 'culture' | 'nature' | 'gastronomy' | 'adventure'

const CATEGORY_ICONS: Record<Category, LucideIcon> = {
  culture:    Landmark,
  nature:     Leaf,
  gastronomy: ShoppingBasket,
  adventure:  TreePine,
}

const POIS: { id: string; url: string; category: Category; image: string }[] = [
  { id: 'poi1', url: 'https://lascaux.fr/fr/',                                                                                                                                                                                       category: 'culture',    image: '/images/lascaux-IV.jpg'        },
  { id: 'poi2', url: 'https://lascaux-ii.fr/fr/',                                                                                                                                                                                    category: 'culture',    image: '/images/lascaux-ii.jpg'        },
  { id: 'poi3', url: 'https://www.dordogne-perigord-tourisme.fr/offres/jardin-medieval-de-plazac-plazac-fr-2940457/', category: 'nature',     image: '/images/jardin-medieval.jpeg'  },
  { id: 'poi4', url: 'https://www.peyraux.fr/',                                                                                                                                                                                      category: 'nature',     image: '/images/jardin-peyraux.jpg'    },
  { id: 'poi5', url: 'https://www.appel-de-la-foret.com/',                                                                                                                                                                           category: 'adventure',  image: '/images/appel-foret.jpg'       },
  { id: 'poi6', url: 'https://www.sarlat-tourisme.com/je-decouvre-sarlat-et-le-perigord/escapade-gourmande-sur-les-marches-de-sarlat-et-du-perigord/', category: 'gastronomy', image: '/images/marches-sarlat.webp'   },
]

function PoiCard({ poi }: { poi: typeof POIS[number] }) {
  const { t } = useTranslation()
  const ref = useReveal()
  const Icon = CATEGORY_ICONS[poi.category]

  return (
    <a
      ref={ref as RefObject<HTMLAnchorElement>}
      href={poi.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`${styles.card} reveal`}
    >
      <div className={styles.bg} style={{ backgroundImage: `url(${poi.image})` }} />
      <span className={styles.distance}>{t(`${poi.id}_dist`)}</span>
      <div className={styles.heading}>
        <Icon size={16} strokeWidth={1.5} className={styles.icon} />
        <h3 className={styles.name}>{t(`${poi.id}_name`)}</h3>
      </div>
      <p className={styles.desc}>{t(`${poi.id}_desc`)}</p>
    </a>
  )
}

export default function Around() {
  const { t } = useTranslation()
  const ref = useReveal()

  return (
    <section className={styles.section} id="alentours">
      <div className="container">
        <header ref={ref as RefObject<HTMLElement>} className={`${styles.header} reveal`}>
          <span className="label">{t('around_label')}</span>
          <h2 className="display">{t('around_title')}</h2>
        </header>
        <div className={styles.grid}>
          {POIS.map(poi => (
            <PoiCard key={poi.id} poi={poi} />
          ))}
        </div>
      </div>
    </section>
  )
}
