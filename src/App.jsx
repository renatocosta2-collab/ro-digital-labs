import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './sections/Services'
import Portfolio from './sections/Portfolio'
import About from './sections/About'
import Process from './sections/Process'
import Faq from './sections/Faq'
import Contact from './sections/Contact'
import Footer from './sections/Footer'
import ChatPreview from './sections/ChatPreview'

function App() {
  const [chatOpen, setChatOpen] = useState(false)
  const openChat = () => setChatOpen(true)

  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header onOpenChat={openChat} />
      <main id="conteudo">
        <Hero />
        <Services />
        <Portfolio onOpenChat={openChat} />
        <About />
        <Process />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <ChatPreview open={chatOpen} onClose={() => setChatOpen(false)} />
    </>
  )
}

export default App
