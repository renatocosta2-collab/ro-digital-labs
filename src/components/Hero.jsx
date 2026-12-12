import PortraitDisintegration from './PortraitDisintegration'
import CircuitBackground from './CircuitBackground'
import { CONTACT, whatsappLink } from '../config'

function Hero() {
  const wa = whatsappLink()
  const emailHref = `mailto:${CONTACT.email}?subject=Contato pelo site RO Digital Labs`

  return (
    <section id="inicio" className="hero-section">
      <CircuitBackground />
      <div className="hero-grid section-container">
        <div className="hero-content">
          <p className="hero-eyebrow">
            <span className="eyebrow-line" aria-hidden="true" />
            TECNOLOGIA QUE GERA RESULTADOS
          </p>
          <h1>
            Seu negócio no próximo <span>nível.</span>
          </h1>
          <p className="hero-description">
            Criamos sites, atendimento 24h automatizado, automações e sistemas
            personalizados que conectam tecnologia ao crescimento do seu negócio.
          </p>
          <div className="hero-actions">
            <a className="button-primary" href="#solucoes">
              Conheça nossas soluções <span aria-hidden="true">↗</span>
            </a>
            {wa ? (
              <a
                className="button-secondary"
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
              >
                Chamar no WhatsApp <span aria-hidden="true">→</span>
              </a>
            ) : (
              <a className="button-secondary" href={emailHref}>
                Falar por e-mail <span aria-hidden="true">→</span>
              </a>
            )}
          </div>
          <p className="hero-caption">
            <span className="caption-dot" aria-hidden="true" />
            DESENVOLVIMENTO WEB
            <span className="caption-separator" aria-hidden="true">
              /
            </span>
            INTELIGÊNCIA ARTIFICIAL
          </p>
        </div>
        <figure className="hero-visual">
          <div className="hero-visual-frame">
            <PortraitDisintegration />
          </div>
          <figcaption className="hero-visual-label">
            <span>RO / DIGITAL LABS</span>
            <span>INOVAÇÃO EM MOVIMENTO</span>
          </figcaption>
          <p className="hero-visual-hint">
            Passe o cursor sobre a foto — ela se desintegra em partículas e se
            reconstrói. No celular, toque na foto.
          </p>
        </figure>
      </div>
      <a className="scroll-indicator" href="#solucoes">
        EXPLORE <span aria-hidden="true">↓</span>
      </a>
    </section>
  )
}

export default Hero
