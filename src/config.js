export const CONTACT = {
  site: 'https://www.rodigitallabs.com.br/',
  siteLabel: 'rodigitallabs.com.br',
  email: 'contato@rodigitallabs.com.br',
  emailComercial: 'comercial.rodigitallabs@gmail.com',
  linkedinEmpresaUrl: 'https://www.linkedin.com/company/rodigitallabs',
  linkedinEmpresaLabel: 'company/rodigitallabs',
  linkedinUrl: 'https://www.linkedin.com/in/renato-costa-de-oliveira',
  linkedinLabel: 'in/renato-costa-de-oliveira',
  whatsappNumber: '5521997515405',
  instagramUrl: 'https://www.instagram.com/renato.costa2',
  instagramLabel: '@renato.costa2',
}

export const whatsappLink = (
  message = 'Olá! Vim pelo site da RO Digital Labs e quero conversar.'
) =>
  CONTACT.whatsappNumber
    ? `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`
    : null
