import SectionTitle from './SectionTitle'

const questions = [
  {
    q: 'Como sei que não é golpe?',
    a: `Você fala direto com pessoas da equipe pelos canais oficiais desta
      página, sabe quem vai fazer o seu projeto e fecha tudo em contrato.`,
  },
  {
    q: 'Quanto custa?',
    a: `Cada negócio é diferente. A equipe conversa com você, entende o que
      precisa e apresenta uma proposta com valores, sem compromisso.`,
  },
  {
    q: 'Quanto tempo leva?',
    a: 'Depende do projeto. Na conversa inicial a equipe combina com você um prazo realista.',
  },
  {
    q: 'Preciso entender de tecnologia?',
    a: 'Não. Explicamos tudo em linguagem simples e cuidamos da parte técnica.',
  },
  {
    q: 'E depois que o site estiver no ar?',
    a: `A equipe segue disponível para ajustes e dúvidas. Como será o
      acompanhamento fica combinado na proposta.`,
  },
]

function Faq() {
  return (
    <section id="duvidas" className="site-section faq-section">
      <div className="section-container faq-container">
        <SectionTitle
          eyebrow="05 / DÚVIDAS COMUNS"
          title={
            <>
              Perguntas <span className="accent">frequentes.</span>
            </>
          }
          description="Se a sua dúvida não estiver aqui, fale direto com a equipe por e-mail."
        />
        {questions.map((item) => (
          <details key={item.q}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export default Faq
