# RO Digital Labs — Landing Page

Landing page institucional da **RO Digital Labs Ltda.**, empresa de soluções digitais do Rio de Janeiro. Identidade azul escuro + azul neon. Prioridade: gerar contatos reais — não só mostrar efeitos.

> **Site:** https://www.rodigitallabs.com.br/

## Stacks

| Tecnologia | Uso no projeto |
| --- | --- |
| **React 19** | Interface em componentes (`src/components`, `src/sections`) |
| **Vite 8** | Build e servidor de desenvolvimento |
| **JavaScript (JSX)** | Toda a lógica — sem TypeScript |
| **HTML5 semântico** | `header`, `main`, `section`, `footer` e tags com sentido |
| **CSS** | Estilo próprio, responsivo e mobile first (sem framework de CSS) |
| **Canvas API** | Efeito de partículas da foto do hero |
| **oxlint** | Lint do código (`npm run lint`) |

Não há back-end, banco de dados, área de login nem TypeScript neste projeto — é um site estático.

## O que tem aqui

- **Hero com foto em partículas** (`src/components/PortraitDisintegration.jsx`): o retrato de Renato (`src/assets/renato-hero.jpeg`) é amostrado por canvas e reconstruído como partículas com as cores reais da foto. Na entrada, os fragmentos voam e se montam no retrato; ao passar o cursor (ou tocar), a foto se desintegra no ponto e se reconstrói sozinha, com retorno elástico. No celular, uma onda periódica atravessa o retrato. Com `prefers-reduced-motion`, o retrato aparece estático. Sem JavaScript, a `<img>` original continua visível.
- **Fundo de circuito** (`src/components/CircuitBackground.jsx`): nós que derivam, conexões e pulsos de brilho ao fundo do hero. Não bloqueia cliques.
- **Seções**: Hero, Soluções (sites e landing pages, atendimento 24h automatizado, sistemas personalizados e automações), Portfólio (mostruário de referências de terceiros, com aviso de que não são projetos da RO), Sobre, Como funciona (processo em 3 passos), Dúvidas comuns (FAQ) e Contato.
- **Assistente RO** (`src/sections/ChatPreview.jsx`): botão no cabeçalho (dentro do menu, no celular) que abre um painel com um **menu guiado** de 4 temas — site, atendimento 24h, valor do investimento e organização da empresa — com respostas prontas em tom humano e um botão "Falar com um humano" que abre o WhatsApp. O painel avisa com honestidade que as respostas por IA ainda não estão ativadas: não há chave de IA nem back-end neste projeto.
- **SEO**: meta description, Open Graph, Twitter Card, JSON-LD, `robots.txt` e `sitemap.xml` em `public/`. Indexação no Google depende de publicação, domínio apontado e envio do sitemap no Google Search Console.

## Contatos (reais, confirmados)

Os contatos vivem em `src/config.js`:

- **Site:** https://www.rodigitallabs.com.br/
- **E-mail comercial (ativo):** comercial.rodigitallabs@gmail.com
- **E-mail oficial:** contato@rodigitallabs.com.br — ainda não ativado (depende de hospedagem/e-mail; até lá, o Gmail comercial é o contato principal)
- **WhatsApp:** (21) 99751-5405 — https://wa.me/5521997515405
- **Instagram:** https://www.instagram.com/renato.costa2 (@renato.costa2)
- **LinkedIn:** https://www.linkedin.com/in/renato-costa-de-oliveira

## Estrutura do projeto

```text
├── index.html            # HTML base + SEO (meta, OG, JSON-LD)
├── public/               # favicon, logo, og-image, robots.txt, sitemap.xml
├── src/
│   ├── main.jsx          # entrada do React
│   ├── App.jsx           # monta as seções
│   ├── App.css           # estilos principais
│   ├── index.css         # estilos base
│   ├── config.js         # contatos reais (site, e-mails, WhatsApp, redes)
│   ├── assets/           # fotos e artes dos cards
│   ├── components/       # Header, Hero, efeitos de partículas e circuito
│   └── sections/         # Services, Portfolio, About, Process, Faq,
│                         # ChatPreview (Assistente RO), Contact, Footer
├── package.json
└── vite.config.js        # Vite + plugin React
```

## Como rodar

```bash
npm install   # ou: npm ci
npm run dev     # desenvolvimento em http://localhost:5173
npm run lint    # oxlint — deve ficar com 0 erros
npm run build   # gera a pasta dist/ (site pronto para publicar)
npm run preview # serve o build de produção para conferir
```

## Publicar (GitHub + Vercel)

1. Criar um repositório **público** no GitHub (portfólio), revisar o `.gitignore` e conferir que não há segredos no código.
2. `git init && git add . && git commit -m "Landing page RO Digital Labs" && git push`.
3. Na Vercel, importar o repositório: framework **Vite**, comando de build `npm run build`, pasta de saída `dist`.
4. Configurar o domínio `rodigitallabs.com.br` na Vercel e testar a URL pública em HTTPS, no celular de verdade, nos contatos e no console do navegador.

## Origem deste código

Base recuperada do ZIP `RO_Digital_Labs_Codigo_Recuperado_0_aten.zip` (ZIP original `Efeito_Foto_Melhorado`). A pasta local mais recente do notebook (`LP RO DIGITAL LABS REVISADO EFEITO`) não estava no ZIP — as últimas edições locais não foram recuperadas. Antes de subir, comparar com a pasta local e manter o que for mais recente. O Diário Mestre v2.0 (PDF, 08/12/2026) foi recebido apenas como prints, não como arquivo.

Referências visuais do projeto (não copiar layout, código ou identidade): Pedro Vyg (https://pedrovyg-dev.vercel.app/) e VERTEX Digital (https://lsf-vertexdigital.vercel.app/).
