import { profile, projects } from '../data/content'
import ProjectCard from './ProjectCard'

export default function Projects({ t, lang }) {
  return (
    <section id="projetos" className="container section" aria-labelledby="t-projetos">
      <p className="eyebrow">{t.projEyebrow}</p>
      <div className="section-head">
        <h2 id="t-projetos" className="h2 h2-lg">{t.projTitle}</h2>
        <a href={profile.github} className="link" target="_blank" rel="noopener noreferrer">
          {t.seeAll}
        </a>
      </div>

      <div className="projects">
        {projects.map((project, i) => (
          <ProjectCard key={i} project={project} index={i} t={t} lang={lang} />
        ))}
      </div>
    </section>
  )
}
