import { profile } from '../data/content'
import { asset } from '../utils/asset'

export default function About({ t }) {
  return (
    <section id="sobre" className="container section" aria-labelledby="t-sobre">
      <h2 id="t-sobre" className="h2 mb-40">{t.aboutTitle}</h2>

      <div className="about">
        {profile.photo ? (
          <img className="avatar" src={asset(profile.photo)} alt={t.photoLabel} />
        ) : (
          <div className="avatar placeholder" role="img" aria-label={t.photoLabel}>
            {t.photoPh}
          </div>
        )}

        <div className="about-text">
          {t.about.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  )
}
