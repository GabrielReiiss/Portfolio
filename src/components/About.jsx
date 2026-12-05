import { profile } from '../data/content'
import { asset } from '../utils/asset'

export default function About({ t }) {
  return (
    <section id="sobre" className="container section about" aria-labelledby="t-sobre">
      <div className="about-side">
        <h2 id="t-sobre" className="h2">{t.aboutTitle}</h2>
        {profile.photo ? (
          <img className="avatar" src={asset(profile.photo)} alt={t.photoLabel} />
        ) : (
          <div className="avatar placeholder" role="img" aria-label={t.photoLabel}>
            {t.photoPh}
          </div>
        )}
      </div>

      <div className="about-text">
        {t.about.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>
    </section>
  )
}
