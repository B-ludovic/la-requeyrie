import type { RefObject } from 'react'
import { useTranslation } from 'react-i18next'
import { useReveal } from '../hooks/useReveal'
import styles from '../styles/Location.module.css'

const FEATURES = ['loc_distance', 'loc_lascaux', 'loc_checkin', 'loc_checkout', 'loc_parking'] as const

export default function Location() {
  const { t } = useTranslation()
  const refHeader = useReveal()
  const refImage = useReveal()
  const refText = useReveal()

  return (
    <section className={styles.section} id="localisation">
      <div className="container">
        <div className={styles.grid}>

          <div className={styles.left}>
            <header ref={refHeader as RefObject<HTMLElement>} className={`reveal`}>
              <span className="label">{t('loc_label')}</span>
              <h2 className="display">{t('loc_title')}</h2>
            </header>

            <div ref={refText as unknown as RefObject<HTMLDivElement>} className={`${styles.text} reveal`}>
              <p>{t('loc_p1')}</p>
              <p>{t('loc_p2')}</p>

              <ul className={styles.features}>
                {FEATURES.map(key => (
                  <li key={key}>{t(key)}</li>
                ))}
              </ul>
            </div>
          </div>

          <div ref={refImage as unknown as RefObject<HTMLDivElement>} className={`${styles.imageWrapper} reveal`}>
            <img
              src="/images/montignac.jpeg"
              alt="Périgord Noir"
            />
          </div>

        </div>
      </div>
    </section>
  )
}