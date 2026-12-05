import { profile } from '../data/content'
import { asset } from '../utils/asset'
import { ArrowDownIcon } from './Icons'
import SectionLink from './SectionLink'

export default function Hero({ t }) {
  return (
    <section id="inicio" className="container hero">
      <p className="status">
        <span className="status-dot" aria-hidden="true" />
        {t.status}
      </p>

      <h1 className="hero-title">{profile.name}</h1>
      <p className="hero-line">{t.heroLine}</p>
      <p className="hero-place">{t.place}</p>

      <div className="btn-row">
        <SectionLink to="projetos" className="btn btn-primary">
          {t.ctaProjects}
          <ArrowDownIcon />
        </SectionLink>
        <SectionLink to="contato" className="btn btn-outline">{t.ctaContact}</SectionLink>
        <a href={asset(profile.cv)} className="btn-link" download>{t.cv}</a>
      </div>
    </section>
  )
}
