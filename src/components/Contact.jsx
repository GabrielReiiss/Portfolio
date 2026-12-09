import { profile } from '../data/content'
import { MailIcon, LinkedInIcon, GitHubIcon } from './Icons'

export default function Contact({ t }) {
  const external = { target: '_blank', rel: 'noopener noreferrer' }

  return (
    <section id="contato" className="container section contact" aria-labelledby="t-contato">
      <h2 id="t-contato" className="contact-title">{t.contactTitle}</h2>
      <p className="contact-text">{t.contactText}</p>

      <div className="btn-row">
        <a href={`mailto:${profile.email}`} className="btn btn-primary btn-sm">
          <MailIcon />
          {profile.email}
        </a>
        <a href={profile.linkedin} className="btn btn-outline btn-sm" {...external}>
          <LinkedInIcon />
          LinkedIn
        </a>
        <a href={profile.github} className="btn btn-outline btn-sm" {...external}>
          <GitHubIcon />
          GitHub
        </a>
        {profile.whatsapp && (
          <a href={profile.whatsapp} className="btn btn-outline btn-sm" {...external}>WhatsApp</a>
        )}
      </div>
    </section>
  )
}
