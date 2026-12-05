export default function Skills({ t }) {
  return (
    <section id="habilidades" className="container section" aria-labelledby="t-hab">
      <h2 id="t-hab" className="h2 mb-40">{t.skillsTitle}</h2>
      <div className="skills">
        {t.skills.map((group) => (
          <div key={group.title} className="skill">
            <h3 className="skill-title">{group.title}</h3>
            <p>{group.items}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
