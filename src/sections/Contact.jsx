import { CONTACT, whatsappLink } from '../config'

function Contact() {
  const emailSubject = 'Contato pelo site RO Digital Labs'
  const commercialSubject = 'Contato comercial - RO Digital Labs'

  return (
    <section id="contato" className="site-section contact-section">
      <div className="section-container contact-box">
        <p className="eyebrow">06 / VAMOS CONVERSAR?</p>
        <h2>
          Seu próximo projeto começa <span className="accent">aqui.</span>
        </h2>
        <p>
          Conte o que seu negócio precisa. Vamos avaliar a melhor solução
          digital para sua realidade.
        </p>
        <address className="contact-cards">
          <div className="contact-card contact-card-emails">
            <span className="contact-card-label">E-MAIL</span>
            <a
              className="contact-card-value contact-email"
              href={
                `mailto:${CONTACT.email}` +
                `?subject=${encodeURIComponent(emailSubject)}`
              }
            >
              {CONTACT.email}
              <span className="contact-email-tag">Principal</span>
            </a>
            <a
              className="contact-card-value contact-email"
              href={
                `mailto:${CONTACT.emailComercial}` +
                `?subject=${encodeURIComponent(commercialSubject)}`
              }
            >
              {CONTACT.emailComercial}
            </a>
          </div>
          <div className="contact-card contact-card-emails">
            <span className="contact-card-label">LINKEDIN</span>
            <a
              className="contact-card-value contact-email"
              href={CONTACT.linkedinEmpresaUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {CONTACT.linkedinEmpresaLabel}
            </a>
            <a
              className="contact-card-value contact-email"
              href={CONTACT.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {CONTACT.linkedinLabel}
            </a>
          </div>
          <a
            className="contact-card"
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="contact-card-label">WHATSAPP</span>
            <span className="contact-card-value">
              Chamar no WhatsApp <span aria-hidden="true">↗</span>
            </span>
          </a>
          <a
            className="contact-card"
            href={CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="contact-card-label">INSTAGRAM</span>
            <span className="contact-card-value">{CONTACT.instagramLabel}</span>
          </a>
        </address>
        <div className="contact-actions">
          <a
            className="button-primary"
            href={
              `mailto:${CONTACT.email}` +
              `?subject=${encodeURIComponent(emailSubject)}`
            }
          >
            Enviar e-mail <span aria-hidden="true">↗</span>
          </a>
          <a className="button-secondary" href="#solucoes">
            Explorar soluções <span aria-hidden="true">↗</span>
          </a>
        </div>
        <p className="contact-note">
          Respondemos por e-mail. Para orçamentos, conte o que seu negócio
          precisa e em quanto tempo quer começar.
        </p>
      </div>
    </section>
  )
}

export default Contact
