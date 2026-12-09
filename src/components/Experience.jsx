export default function Experience({ t }) {
  return (
    <section id="experiencia" className="container section" aria-labelledby="t-exp">
      <h2 id="t-exp" className="h2 mb-40">{t.expTitle}</h2>
      <ol className="timeline">
        {t.exp.map((item, i) => (
          <li key={i}>
            <span className="timeline-period">{item.period}</span>
            <div className="timeline-body">
              <h3>{item.title}</h3>
              <p>{item.sub}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
