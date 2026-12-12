import { useState } from 'react'
import logoRO from '../assets/logo-ro.png'

const links = [
  { href: '#inicio', label: 'Início' },
  { href: '#solucoes', label: 'Soluções' },
  { href: '#portfolio', label: 'Portfólio' },
  { href: '#sobre', label: 'Sobre' },
]

function Header({ onOpenChat }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const close = () => setMenuOpen(false)
  const toggle = () => setMenuOpen((open) => !open)
  const openChat = () => {
    close()
    onOpenChat()
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <a
          className="brand"
          href="#inicio"
          onClick={close}
          aria-label="RO Digital Labs - Início"
        >
          <img src={logoRO} alt="RO Digital Labs" />
        </a>
        <button
          type="button"
          className="menu-button"
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          onClick={toggle}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
        <nav
          id="main-nav"
          className={menuOpen ? 'nav-open' : ''}
          aria-label="Navegação principal"
        >
          {links.map((link) => (
            <a key={link.href} onClick={close} href={link.href}>
              {link.label}
            </a>
          ))}
          <a onClick={close} className="nav-contact" href="#contato">
            Contato <span aria-hidden="true">↗</span>
          </a>
          <button type="button" className="nav-chat" onClick={openChat}>
            <span aria-hidden="true">✦</span> Assistente RO
          </button>
        </nav>
        <button
          type="button"
          className="header-chat"
          onClick={onOpenChat}
          aria-label="Abrir prévia do Assistente RO"
        >
          <span aria-hidden="true">✦</span> Assistente RO
        </button>
      </div>
    </header>
  )
}

export default Header
