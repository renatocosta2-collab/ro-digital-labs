import { useState } from 'react'
import { whatsappLink } from '../config'

const OPTIONS = [
  {
    id: 'site',
    label: 'Quero um site',
    answer:
      'Que bom que você veio! 😊 A gente cria sites e páginas de venda que mostram a sua empresa com carinho e profissionalismo — do jeito que ela merece. Quem procurar pelo seu serviço no Google te encontra, e o cliente pede orçamento facinho, no celular ou no computador. Se quiser, fala com a gente no WhatsApp que a gente te ajuda a pensar no melhor para o seu negócio.',
  },
  {
    id: 'atendimento',
    label: 'Quero atendimento 24h',
    answer:
      'Imagina só: seu cliente manda mensagem de madrugada ou no domingo e já é atendido na hora, sem precisar esperar você abrir. É o atendimento 24h automatizado — ninguém fica sem resposta e você não perde nenhum pedido. Se quiser, fala com a gente no WhatsApp que a gente te ajuda a colocar isso no seu negócio.',
  },
  {
    id: 'preco',
    label: 'Qual o valor do investimento?',
    answer:
      'Olha, o valor depende do que o seu negócio precisa — cada projeto é feito sob medida para você, então não tem um preço único. Mas fica tranquilo: é só pedir um orçamento no WhatsApp, sem compromisso. A gente conversa, entende o que você precisa e monta uma proposta com carinho.',
  },
  {
    id: 'organizar',
    label: 'Quero organizar minha empresa',
    answer:
      'A gente sabe como é: cliente aqui, serviço ali, papel pra todo lado... A gente cria sistemas feitos para o seu negócio, que organizam clientes, serviços e processos num lugar só. Menos tarefa manual, mais controle e mais tempo para você cuidar do que realmente importa. Se quiser, fala com a gente no WhatsApp que a gente te ajuda a organizar tudo.',
  },
]

const WHATSAPP_TEXT = 'Olá! Vim pelo site da RO Digital Labs e quero conversar.'

function ChatPreview({ open, onClose }) {
  const [selected, setSelected] = useState(null)

  if (!open) {
    return null
  }

  const current = OPTIONS.find((option) => option.id === selected)
  const humanLink = whatsappLink(WHATSAPP_TEXT)

  function close() {
    setSelected(null)
    onClose()
  }

  return (
    <aside className="chat-shell" aria-label="Assistente RO">
      <section className="chat-panel" aria-label="Assistente RO">
        <div className="chat-panel-head">
          <span className="status-dot" aria-hidden="true" /> Assistente RO
          <button type="button" onClick={close} aria-label="Fechar janela">
            ×
          </button>
        </div>
        <div className="chat-panel-body">
          {current ? (
            <>
              <p>{current.answer}</p>
              <button
                type="button"
                className="chat-back"
                onClick={() => setSelected(null)}
              >
                ← Voltar ao menu
              </button>
              <a
                className="chat-whatsapp"
                href={humanLink}
                target="_blank"
                rel="noreferrer"
              >
                Falar com um humano no WhatsApp ↗
              </a>
            </>
          ) : (
            <>
              <p>Olá! 👋 Escolha uma opção e eu te explico:</p>
              <ul className="chat-menu">
                {OPTIONS.map((option) => (
                  <li key={option.id}>
                    <button
                      type="button"
                      onClick={() => setSelected(option.id)}
                    >
                      {option.label}
                    </button>
                  </li>
                ))}
                <li>
                  <a href={humanLink} target="_blank" rel="noreferrer">
                    Falar com um humano ↗
                  </a>
                </li>
              </ul>
            </>
          )}
          <p className="chat-note">
            Menu guiado — as respostas por IA ainda não estão ativadas.
          </p>
        </div>
      </section>
    </aside>
  )
}

export default ChatPreview
