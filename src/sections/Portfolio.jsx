import SectionTitle from './SectionTitle'
import mostruarioVr from '../assets/mostruario-mulher-vr.jpg'

const projects = [
  {
    art: 'project-art-one',
    symbol: '◈',
    artLabel: 'RO / DIGITAL EXPERIENCE',
    artHeadline: 'Seu negócio merece ser encontrado.',
    mock: ['CLIENTES', 'SERVIÇOS', 'TAREFAS'],
    type: 'PROJETO INSTITUCIONAL',
    title: 'RO Digital Labs',
    description:
      `Experiência digital da nossa marca: seu negócio merece ser
      encontrado — sites que apresentam a empresa e facilitam pedidos
      de orçamento.`,
  },
  {
    art: 'project-art-two',
    symbol: '✳',
    artLabel: 'RO / ATENDIMENTO 24H',
    artHeadline: 'Seu cliente não precisa esperar você abrir.',
    mock: ['DÚVIDAS', 'CONTATOS', 'OPORTUNIDADES'],
    type: 'ATENDIMENTO 24H',
    title: 'RO Assistente Virtual',
    description:
      `Atendimento consultivo e qualificação comercial, para responder
      dúvidas, organizar contatos e encaminhar oportunidades —
      24 horas por dia.`,
    opensChat: true,
  },
]

const references = [
  {
    symbol: '◈',
    artLabel: 'REFERÊNCIA ARENA',
    artHeadline: 'Bares que unem pessoas.',
    type: 'REFERÊNCIA — BAR',
    title: 'Mandacaru',
    description:
      `Site de referência para bar — "Bares que unem pessoas".`,
    url: 'https://01a13787-952f-7adc-a93d-8bdda9c015ce.arena.site/',
  },
  {
    symbol: '✦',
    artLabel: 'REFERÊNCIA',
    artHeadline: 'Energético Vexion.',
    type: 'REFERÊNCIA — PRODUTO',
    title: 'Energético Vexion',
    description: `Exemplo de site para divulgar um energético.`,
    url: 'https://energetico.vexion.site/',
  },
  {
    symbol: '▦',
    artLabel: 'REFERÊNCIA ARENA',
    artHeadline: 'Catálogo com várias lojas de cosméticos.',
    type: 'REFERÊNCIA — CATÁLOGO',
    title: 'Vexion Catálogo',
    description:
      `Exemplo de plataforma de catálogo online com várias lojas
      de cosméticos.`,
    url: 'https://01a1276d-bac8-7c2e-8edd-e30ff0456cc6.arena.site/',
  },
  {
    symbol: '✳',
    artLabel: 'REFERÊNCIA',
    artHeadline: 'Cardápio digital e delivery.',
    type: 'REFERÊNCIA — HAMBURGUERIA',
    title: 'Bigue Burguer',
    description:
      `Exemplo de cardápio digital com delivery: hambúrgueres
      artesanais, combos e pedidos online.`,
    url: 'https://bigueburguer.ai.studio',
  },
  {
    symbol: '⌘',
    artLabel: 'REFERÊNCIA',
    artHeadline: 'Café do João.',
    type: 'REFERÊNCIA — CAFÉ',
    title: 'Café do João',
    description: `Exemplo de site para café.`,
    url: 'https://cafedojao.ai.studio',
  },
  {
    symbol: '◇',
    artLabel: 'REFERÊNCIA',
    artHeadline: 'Redes sociais com IA.',
    type: 'REFERÊNCIA — REDES SOCIAIS',
    title: 'Social IA Pro',
    description:
      `Exemplo de página para divulgar um serviço de redes
      sociais com IA.`,
    url: 'https://social-ia-pro-landing-page.ai.studio',
  },
]

function Portfolio({ onOpenChat }) {
  return (
    <section id="portfolio" className="site-section portfolio-section">
      <div className="section-container">
        <SectionTitle
          eyebrow="02 / PORTFÓLIO"
          title={
            <>
              Tecnologia com <span className="accent">propósito.</span>
            </>
          }
          description={
            `Uma seleção das frentes de desenvolvimento e dos produtos que estamos
            construindo.`
          }
        />
        <div className="project-grid">
          {projects.map((project) => (
            <article
              className={
                project.opensChat
                  ? 'project-card project-card-clickable'
                  : 'project-card'
              }
              key={project.title}
            >
              <div className={`project-art ${project.art}`}>
                <span className="project-symbol" aria-hidden="true">
                  {project.symbol}
                </span>
                <span className="project-art-label">{project.artLabel}</span>
                <p className="project-art-headline">{project.artHeadline}</p>
                <ul className="project-mock" aria-hidden="true">
                  {project.mock.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="project-copy">
                <p className="project-type">{project.type}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                {project.state && (
                  <span className="project-state">{project.state}</span>
                )}
                {project.opensChat && (
                  <button
                    type="button"
                    className="project-card-action"
                    onClick={onOpenChat}
                  >
                    Abrir Assistente RO <span aria-hidden="true">↗</span>
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
        <h3 className="reference-title">Mostruário de referências</h3>
        <p className="reference-intro">
          Selecionamos 6 sites como referências de qualidade visual,
          criatividade e modernidade. O tipo de site que podemos entregar: algo
          semelhante, mais simples ou totalmente personalizado, conforme o seu
          negócio.
        </p>
        <figure className="reference-art">
          <img
            src={mostruarioVr}
            alt="Mulher usando óculos de realidade virtual com efeitos de tecnologia"
          />
        </figure>
        <div className="project-grid">
          {references.map((reference) => (
            <article className="project-card" key={reference.title}>
              <div className="project-art project-art-ref">
                <span className="project-symbol" aria-hidden="true">
                  {reference.symbol}
                </span>
                <span className="project-art-label">
                  {reference.artLabel}
                </span>
                <p className="project-art-headline">
                  {reference.artHeadline}
                </p>
              </div>
              <div className="project-copy">
                <p className="project-type">{reference.type}</p>
                <h3>{reference.title}</h3>
                <p>{reference.description}</p>
                <span className="project-state">Referência</span>
                <a
                  className="project-link"
                  href={reference.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  Ver referência ↗
                </a>
              </div>
            </article>
          ))}
        </div>
        <p className="portfolio-note">
          Projetos e soluções da RO Digital Labs. Novas demonstrações
          entram conforme novos projetos são entregues.
        </p>
      </div>
    </section>
  )
}

export default Portfolio
