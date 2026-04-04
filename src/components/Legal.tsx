import type { RefObject } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import { useReveal } from '../hooks/useReveal'
import styles from '../styles/Legal.module.css'

export default function Legal() {
  const { t } = useTranslation()
  const ref = useReveal()

  return (
    <section className={styles.section} id="mentions">
      <div className="container">
        <div ref={ref as unknown as RefObject<HTMLDivElement>} className={`${styles.inner} reveal`}>
          <header className={styles.header}>
            <span className="label">{t('legal_label')}</span>
            <h2 className="display">{t('legal_title')}</h2>
          </header>

          <div className={styles.blocks}>
            <div className={styles.block}>
              <h3 className={styles.blockTitle}>{t('legal_h1')}</h3>
              <p>{t('legal_p1')}</p>
              <p>{t('legal_p2')}</p>
            </div>

            <div className={styles.block}>
              <h3 className={styles.blockTitle}>{t('legal_h2')}</h3>
              <p>
                <Trans
                  i18nKey="legal_p3"
                  components={{
                    echoppe: (
                      <a
                        href="https://www.lechoppeducode.com"
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    ),
                  }}
                />
              </p>
            </div>

            <div className={styles.block}>
              <h3 className={styles.blockTitle}>{t('legal_h3')}</h3>
              <p>{t('legal_p4')}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}