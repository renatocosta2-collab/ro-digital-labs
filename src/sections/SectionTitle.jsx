function SectionTitle({ eyebrow, title, description }) {
  return (
    <header className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p className="section-description">{description}</p>
    </header>
  )
}

export default SectionTitle
