import SectionTitle from './SectionTitle'

const steps = [
  {
    n: 1,
    title: 'Conversa',
    description:
      'Você conta o que precisa e a equipe entende o seu negócio, sem termos técnicos.',
  },
  {
    n: 2,
    title: 'Proposta',
    description:
      `Você recebe a proposta com o que será feito, o prazo e os valores,
      para decidir com calma.`,
  },
  {
    n: 3,
    title: 'Entrega',
    description:
      'O projeto vai ao ar e a equipe segue disponível para ajustes e dúvidas.',
  },
]

function Process() {
  return (
    <section id="processo" className="site-section process-section">
      <div className="section-container">
        <SectionTitle
          eyebrow="04 / COMO FUNCIONA"
          title={
            <>
              Do primeiro contato <span className="accent">à entrega.</span>
            </>
          }
          description={
            `Um processo simples, sem termos técnicos: você acompanha cada etapa
            e decide com calma.`
          }
        />
        <ol className="steps-list">
          {steps.map((step) => (
            <li key={step.n}>
              <span className="step-number">{step.n}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Process
