import { asset } from '../utils/asset'
import { TrophyIcon } from './Icons'

export default function ProjectCard({ project, index, t, lang }) {
  const text = project[lang]
  const number = String(index + 1).padStart(2, '0')
  const reversed = index % 2 === 1

  return (
    <article className={`project${reversed ? ' project--reverse' : ''}`}>
      <div
        className="project-media"
        style={project.background ? { background: project.background } : undefined}
      >
        {project.image ? (
          <img
            style={project.fit ? { objectFit: project.fit } : undefined}
            src={asset(project.image)}
            alt={`${t.imgLabel}: ${text.name}`}
            loading="lazy"
          />
        ) : (
          <span className="placeholder" role="img" aria-label={`${t.imgLabel} ${index + 1}`}>
            {t.imgPh}
          </span>
        )}
      </div>

      <div className="project-body">
        <div className="project-kicker">
          <span className="project-num">{number}</span>
          {text.tag && <span className="project-tag">{text.tag}</span>}
        </div>
        <h3 className="project-title">{text.name}</h3>
        <p className="project-desc">{text.desc}</p>

        {text.highlight && (
          <p className="project-highlight">
            <TrophyIcon />
            {text.highlight}
          </p>
        )}

        <p className="project-tech">{project.tech.join(' · ')}</p>
      </div>
    </article>
  )
}
