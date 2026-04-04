import { useTranslation } from 'react-i18next'
import styles from '../styles/Footer.module.css'

const BOOKING_URL = 'https://www.booking.com/hotel/fr/la-requeyrie.fr.html?aid=2285040'

export default function Footer() {
  const { t } = useTranslation()

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>

        <div className={styles.brand}>
          <span className={styles.name}>La Requeyrie</span>
          <span className={styles.tagline}>{t('footer_tagline')}</span>
        </div>

        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.cta}
        >
          {t('footer_booking')}
        </a>

        <a
          href="mailto:thierrybarberi@icloud.com"
          className={styles.contact}
        >
          Contact: Thierry Barbery
        </a>

        <a
          href="https://www.lechoppeducode.com"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.credits}
        >
          {t('footer_credits')}
        </a>

      </div>
    </footer>
  )
}