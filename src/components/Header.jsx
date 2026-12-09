import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/content'
import { SunIcon, MoonIcon, MenuIcon, CloseIcon } from './Icons'
import SectionLink from './SectionLink'

const LINKS = [
  { to: 'projetos', key: 'projects' },
  { to: 'experiencia', key: 'exp' },
  { to: 'sobre', key: 'about' },
  { to: 'habilidades', key: 'skills' },
  { to: 'formacao', key: 'edu' },
  { to: 'contato', key: 'contact' },
]

const MOBILE_QUERY = '(max-width: 960px)'

export default function Header({ t, lang, setLang, theme, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef(null)
  const menuButtonRef = useRef(null)

  const isDark = theme === 'dark'
  const themeLabel = isDark ? t.themeToLight : t.themeToDark
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    if (!menuOpen) return

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    const onPointerDown = (e) => {
      if (!headerRef.current?.contains(e.target)) setMenuOpen(false)
    }
    const media = window.matchMedia(MOBILE_QUERY)
    const onMediaChange = (e) => {
      if (!e.matches) setMenuOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    media.addEventListener('change', onMediaChange)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
      media.removeEventListener('change', onMediaChange)
    }
  }, [menuOpen])

  return (
    <header className="site-header" ref={headerRef}>
      <nav className="container nav" aria-label={t.navLabel}>
        <SectionLink to="inicio" className="brand" onNavigate={closeMenu}>
          {profile.shortName}
        </SectionLink>

        <div className="nav-right">
          <div id="menu-links" className={`nav-links${menuOpen ? ' is-open' : ''}`}>
            {LINKS.map((link) => (
              <SectionLink key={link.key} to={link.to} className="nav-link" onNavigate={closeMenu}>
                {t.nav[link.key]}
              </SectionLink>
            ))}
          </div>

          <div className="controls">
            <div className="lang-switch" role="group" aria-label={t.langLabel}>
              {['pt', 'en'].map((code) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={lang === code}
                  onClick={() => setLang(code)}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={themeLabel}
              title={themeLabel}
            >
              {isDark ? <SunIcon /> : <MoonIcon />}
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              className="icon-btn menu-btn"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="menu-links"
              aria-label={menuOpen ? t.menuClose : t.menuOpen}
            >
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </nav>
    </header>
  )
}
