import { useEffect } from 'react'
import './styles/global.css'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Apartments from './components/Apartments'
import Reviews from './components/Reviews'
import Location from './components/Location'
import Around from './components/Around'
import Legal from './components/Legal'
import Footer from './components/Footer'
import { useTranslation } from 'react-i18next'

export default function App() {
  const { i18n } = useTranslation()

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const urlLang = params.get('lang')
    const stored = localStorage.getItem('lang')
    const lang = urlLang || stored
    if (lang) {
      i18n.changeLanguage(lang)
      document.documentElement.lang = lang
      if (urlLang) localStorage.setItem('lang', urlLang)
    }
  }, [i18n])

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Apartments />
        <Reviews />
        <Location />
        <Around />
        <Legal />
      </main>
      <Footer />
    </>
  )
}