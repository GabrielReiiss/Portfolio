import { profile } from '../data/content'
import { SunIcon, MoonIcon } from './Icons'
import SectionLink from './SectionLink'

const LINKS = [
  { to: 'projetos', key: 'projects' },
  { to: 'sobre', key: 'about' },
  { to: 'habilidades', key: 'skills' },
  { to: 'formacao', key: 'edu' },
  { to: 'contato', key: 'contact' },
]

export default function Header({ t, lang, setLang, theme, toggleTheme }) {
  const isDark = theme === 'dark'
  const themeLabel = isDark ? t.themeToLight : t.themeToDark

  return (
    <header className="site-header">
      <nav className="container nav" aria-label={t.navLabel}>
        <SectionLink to="inicio" className="brand">{profile.shortName}</SectionLink>

        <div className="nav-right">
          {LINKS.map((link) => (
            <SectionLink key={link.key} to={link.to} className="nav-link">
              {t.nav[link.key]}
            </SectionLink>
          ))}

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
          </div>
        </div>
      </nav>
    </header>
  )
}
