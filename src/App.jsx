import { useEffect, useState } from 'react'
import { content } from './data/content'
import Header from './components/Header'
import Hero from './components/Hero'
import Projects from './components/Projects'
import About from './components/About'
import Skills from './components/Skills'
import Education from './components/Education'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { sectionFromUrl, scrollToSection } from './utils/navigation'

function readSaved(key, allowed, fallback) {
  const saved = localStorage.getItem(key)
  return allowed.includes(saved) ? saved : fallback
}

export default function App() {
  const [theme, setTheme] = useState(() => readSaved('theme', ['dark', 'light'], 'dark'))
  const [lang, setLang] = useState(() => readSaved('lang', ['pt', 'en'], 'pt'))

  const t = content[lang]

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
    document.title = t.pageTitle
    localStorage.setItem('lang', lang)
  }, [lang, t.pageTitle])

  useEffect(() => {
    const initial = sectionFromUrl()
    if (initial) requestAnimationFrame(() => scrollToSection(initial, false))

    const onPopState = () => scrollToSection(sectionFromUrl() || 'inicio')
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))

  const skipToContent = (e) => {
    e.preventDefault()
    document.getElementById('conteudo')?.focus()
  }

  return (
    <>
      <a className="skip-link" href="#conteudo" onClick={skipToContent}>{t.skip}</a>
      <Header t={t} lang={lang} setLang={setLang} theme={theme} toggleTheme={toggleTheme} />
      <main id="conteudo" tabIndex={-1}>
        <Hero t={t} />
        <Projects t={t} lang={lang} />
        <Experience t={t} />
        <About t={t} />
        <Skills t={t} />
        <Education t={t} />
        <Contact t={t} />
      </main>
      <Footer />
    </>
  )
}
