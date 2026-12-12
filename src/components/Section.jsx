import '../styles/section.css'

function Section({ title, children }) {
  return (
    <section className="section" aria-label={title}>
      <h2 className="section-title">{title}</h2>
      {children}
    </section>
  )
}

export default Section
