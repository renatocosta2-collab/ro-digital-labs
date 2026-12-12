const pillars = ['Estratégia', 'Desenvolvimento', 'Inovação']

function About() {
  return (
    <section id="sobre" className="site-section about-section">
      <div className="section-container about-grid">
        <div>
          <p className="eyebrow">03 / SOBRE A RO</p>
          <h2>
            O futuro digital começa com{' '}
            <span className="accent">soluções inteligentes.</span>
          </h2>
        </div>
        <div className="about-content">
          <p>
            A RO Digital Labs desenvolve experiências e ferramentas digitais
            para ajudar negócios a se apresentar melhor, atender com mais
            eficiência e organizar seus processos.
          </p>
          <p>
            Unimos desenvolvimento web, inteligência artificial e automação
            com uma abordagem prática: entender a necessidade antes de propor
            a tecnologia.
          </p>
          <ul className="about-pillars">
            {pillars.map((pillar) => (
              <li key={pillar}>
                <span>{pillar}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default About
