import { useTranslation } from 'react-i18next'
import styles from '../styles/Footer.module.css'

const BOOKING_URL = 'https://www.booking.com/hotel/fr/la-requeyrie.fr.html?aid=304142&label=gen173nr-10CAEoggI46AdIM1gEaE2IAQGYATO4AQfIAQ3YAQPoAQH4AQGIAgGoAgG4AqP3vs4GwAIB0gIkMmNkMDA2ZDQtZDJiMy00Njc1LWIyMTUtZGQ4OWIwOTRhYTJi2AIB4AIB&sid=6b7f6cfdbf2d0d48a26aa975ed330fb8&dest_id=9068290&dest_type=hotel&dist=0&group_adults=2&group_children=0&hapos=1&hpos=1&no_rooms=1&req_adults=2&req_children=0&room1=A%2CA&sb_price_type=total&sr_order=popularity&srepoch=1775257126&srpvid=252c9dafd7890405&type=total&ucfs=1&#tab-reviews'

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