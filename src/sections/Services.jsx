import { Fragment } from 'react'
import SectionTitle from './SectionTitle'
import { whatsappLink } from '../config'
import tecnologiaArt from '../assets/sites-homem-tecnologia.jpg'
import atendimentoImage from '../assets/atendimento-24h.webp'
import sistemasImage from '../assets/sistemas-seguranca.jpg'
import fluxoWhatsapp from '../assets/fluxo-whatsapp.jpg'
import fluxoAgenda from '../assets/fluxo-agenda.jpg'
import fluxoPlanilha from '../assets/fluxo-planilha.jpg'

const services = [
  {
    n: '01',
    icon: '◈',
    art: 'service-art-one',
    artImage: true,
    artLabel: 'SITES E LANDING PAGES',
    title: 'Seu negócio merece ser encontrado.',
    description:
      `Sites e landing pages que apresentam a empresa e facilitam pedidos
      de orçamento.`,
    ctaLabel: 'Vamos conversar',
    ctaMessage: 'Olá! Vi os exemplos de landing pages e quero um site assim.',
    tags: ['Design estratégico', 'Performance', 'Conversão'],
  },
  {
    n: '02',
    artLabel: 'ATENDIMENTO COM IA',
    title: 'Atendimento 24h automatizado',
    image: atendimentoImage,
    imageAlt:
      'Mão segurando um celular com conversa de atendimento automático no WhatsApp',
    description:
      `Seu cliente não precisa esperar você abrir. Atendimento que responde
      dúvidas, organiza contatos e encaminha oportunidades 24 horas,
      7 dias por semana.`,
    checklist: [
      'Responde dúvidas na hora, a qualquer hora',
      'Organiza seus contatos',
      'Encaminha quem quer comprar',
    ],
    ctaLabel: 'Quero atender 24h',
    ctaMessage: 'Olá! Quero atender 24h.',
    tags: ['Atendimento', 'Qualificação', 'Automação'],
  },
  {
    n: '03',
    artLabel: 'SISTEMAS PERSONALIZADOS',
    title: 'Menos tarefas manuais. Mais controle do negócio.',
    image: sistemasImage,
    imageAlt:
      'Homem de terno com cadeado e rede de segurança digital: proteção de dados, cibersegurança e segurança de rede',
    description:
      `Um sistema simples, feito do seu jeito, para organizar clientes,
      serviços, agendamentos e tarefas. Você para de anotar tudo no papel
      ou em planilhas soltas e passa a enxergar tudo num só lugar.`,
    checklist: [
      'Clientes e agendamentos organizados',
      'Tudo da empresa num só lugar',
      'Feito sob medida para a sua rotina',
    ],
    ctaLabel: 'Quero organizar minha empresa',
    ctaMessage: 'Olá! Quero organizar minha empresa.',
    tags: ['MVP', 'CRM', 'Agendamentos'],
  },
  {
    n: '04',
    artLabel: 'TAREFAS AUTOMÁTICAS',
    title: 'Menos trabalho repetido. Mais tempo para vender.',
    description:
      `Ligamos o WhatsApp, a agenda, as planilhas e os programas que você já
      usa, para que as tarefas repetidas aconteçam sozinhas. Menos digitação,
      menos esquecimento, mais tempo para atender seus clientes.`,
    flow: [
      {
        title: 'WhatsApp',
        image: fluxoWhatsapp,
        imageAlt: 'Logo do WhatsApp em verde',
        subtitle: 'cliente chama',
      },
      {
        title: 'Agenda',
        image: fluxoAgenda,
        imageAlt:
          'Caderno agenda 2027 de contabilidade, preto com detalhes dourados',
        subtitle: 'horário marcado',
      },
      {
        title: 'Planilha',
        image: fluxoPlanilha,
        imageAlt:
          'Notebook exibindo uma planilha de Excel com gráficos e valores',
        subtitle: 'tudo registrado',
      },
    ],
    checklist: [
      'Menos digitação e menos esquecimento',
      'Avisos e registros automáticos',
      'Mais tempo para atender e vender',
    ],
    ctaLabel: 'Quero ganhar tempo',
    ctaMessage:
      'Olá! Vim pelo site da RO Digital Labs e quero saber mais sobre automações para ganhar tempo.',
  },
]

function Services() {
  return (
    <section id="solucoes" className="site-section solutions-section">
      <div className="section-container">
        <SectionTitle
          eyebrow="01 / O QUE FAZEMOS"
          title={
            <>
              Soluções que conectam <span className="accent">ideias a resultados.</span>
            </>
          }
          description={
            `Tecnologia aplicada aos desafios reais do seu negócio — do primeiro
            contato à operação do dia a dia.`
          }
        />
        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.n}>
              {service.flow ? (
                <div className="service-head">
                  <p className="service-art-label">{service.artLabel}</p>
                  <h3>{service.title}</h3>
                </div>
              ) : service.image ? (
                <>
                  <div className="service-head">
                    <p className="service-art-label">{service.artLabel}</p>
                    <h3>{service.title}</h3>
                  </div>
                  <figure className="service-art service-art-image">
                    <img src={service.image} alt={service.imageAlt} />
                  </figure>
                  {service.subtitle && (
                    <p className="service-subtitle">{service.subtitle}</p>
                  )}
                </>
              ) : service.artImage ? (
                <figure className="service-art service-art-image">
                  <img
                    src={tecnologiaArt}
                    alt="Homem de óculos trabalhando no computador em site de tecnologia"
                  />
                  <figcaption>Exemplos de landing pages</figcaption>
                </figure>
              ) : (
                <div className={`service-art ${service.art}`}>
                  <div className="service-top">
                    <span className="service-icon" aria-hidden="true">
                      {service.icon}
                    </span>
                    <span className="service-number">{service.n}</span>
                  </div>
                  <p className="service-art-label">{service.artLabel}</p>
                  <h3>{service.title}</h3>
                </div>
              )}
              <div className="service-body">
                {service.artImage && <h3>{service.title}</h3>}
                <p>{service.description}</p>
                {service.flow && (
                  <ol className="service-flow">
                    {service.flow.map((step, index) => (
                      <Fragment key={step.title}>
                        <li className="flow-step">
                          <p className="flow-step-title">{step.title}</p>
                          <figure className="flow-step-art">
                            <img src={step.image} alt={step.imageAlt} />
                          </figure>
                          <p className="flow-step-sub">{step.subtitle}</p>
                        </li>
                        {index < service.flow.length - 1 && (
                          <li className="flow-arrow" aria-hidden="true">
                            →
                          </li>
                        )}
                      </Fragment>
                    ))}
                  </ol>
                )}
                {service.checklist && (
                  <ul className="service-checklist">
                    {service.checklist.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {service.ctaLabel && (
                  <a
                    className="button-primary service-cta"
                    href={whatsappLink(service.ctaMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {service.ctaLabel} <span aria-hidden="true">→</span>
                  </a>
                )}
                {service.tags && (
                  <ul className="tag-row">
                    {service.tags.map((tag) => (
                      <li key={tag}>
                        <span>{tag}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
