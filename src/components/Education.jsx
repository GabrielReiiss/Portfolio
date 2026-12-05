export default function Education({ t }) {
  return (
    <section id="formacao" className="container section" aria-labelledby="t-form">
      <h2 id="t-form" className="h2 mb-40">{t.eduTitle}</h2>
      <ol className="timeline">
        {t.edu.map((item, i) => (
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
