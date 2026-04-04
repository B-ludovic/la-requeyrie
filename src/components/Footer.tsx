import { useTranslation } from 'react-i18next'
import styles from '../styles/Footer.module.css'

const BOOKING_URL = 'https://www.booking.com/hotel/fr/la-requeyrie.fr.html?aid=2285040&label=1775265511.277462&sid=6b7f6cfdbf2d0d48a26aa975ed330fb8&dest_id=-1452973&dest_type=city&dist=0&group_adults=2&group_children=0&hapos=1&hpos=1&no_rooms=1&req_adults=2&req_children=0&room1=A%2CA&sb_price_type=total&sr_order=popularity&srepoch=1775265519&srpvid=5cb70934c83f0295&type=total&ucfs=1&#hotelTmpl'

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