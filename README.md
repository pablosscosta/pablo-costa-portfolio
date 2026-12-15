# Pablo Costa — Portfólio

Site pessoal de Pablo Costa, desenvolvedor full stack: trajetória, tecnologias e projetos, para recrutadores
e quem quiser conhecer meu trabalho.

[![CI](https://github.com/pablosscosta/pablo-costa-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/pablosscosta/pablo-costa-portfolio/actions/workflows/ci.yml)
[![Netlify Status](https://api.netlify.com/api/v1/badges/6ba33790-fb29-48e6-afd6-00bad06080cc/deploy-status)](https://app.netlify.com/projects/portfolio-pablosscosta/deploys)
[![Licença: MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-blue)](LICENSE)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)

## Demonstração
No ar em **[portfolio-pablosscosta.netlify.app](https://portfolio-pablosscosta.netlify.app/)**.

## Funcionalidades
- Página única com as seções Início, Projetos, Sobre e Contato.
- Header fixo que destaca a seção visível no momento e menu responsivo no celular.
- Rolagem suave pelos links, desligada para quem prefere menos movimento (`prefers-reduced-motion`).
- Projetos vindos de um arquivo de dados (`src/data/projects.ts`): o projeto principal (hoje o Jukebox Hub)
  num card grande, com os destaques técnicos, e os demais numa grade; todos com vídeo de demonstração
  (dados fictícios), até 4 tecnologias e links para o repositório e a demo.
- Vídeo de demonstração em loop no card, que só carrega e toca enquanto aparece na tela; o clique abre o
  vídeo ampliado num player com controles e tela cheia. Para quem prefere menos movimento, nada toca
  sozinho.
- Layout responsivo para desktop, tablet e celular.

## Tecnologias
| Tecnologia | Por quê |
| --- | --- |
| React 19 | Componentes pequenos e reutilizáveis para as seções e os cards de projeto |
| Vite 8 | Dev server e build rápidos, sem configuração extra |
| TypeScript (strict) | Tipos para os dados dos projetos e as props: um projeto com campo errado não compila |
| CSS puro (um arquivo por componente) | O site é pequeno; não justifica framework de CSS nem CSS-in-JS |
| lucide-react / react-icons | Ícones como componentes, sem carregar fontes de ícones |
| ESLint (typescript-eslint) + Prettier | ESLint aponta erros, inclusive com as informações de tipo; o Prettier cuida só da formatação |
| Vitest + Testing Library | Testes do que o visitante vê e faz, como abrir e fechar o player |
| GitHub Actions | Lint, tipos, formatação, testes com cobertura e build em todo PR, de graça para repositório público |
| Netlify | Hospedagem estática gratuita com deploy automático a cada push na `main` |

## Arquitetura
```mermaid
flowchart LR
  Data[src/data/projects.ts] --> Projects[Seção Projetos]
  App[App.tsx] --> Header & Hero & Projects & About & Contact & Footer
  Repo[GitHub main] -- push --> Netlify[Netlify build<br/>npm run build] --> Site[dist/ estático]
```

É uma SPA estática de página única: o `App.tsx` monta as seções em ordem, e a navegação usa âncoras
(`#projects`), então não há roteador. Os projetos ficam separados da apresentação em `src/data/projects.ts`:
adicionar um projeto é editar só esse arquivo, e o tipo `Project` garante que nenhum campo obrigatório falte. O build e a versão do Node estão versionados em
`netlify.toml`, para o deploy não depender de configuração no painel.

## Como rodar localmente
Pré-requisitos: Node.js 20.19+ ou 22.12+ (exigência do Vite 8; o deploy usa Node 24). Não há variáveis de
ambiente.

```bash
npm ci
npm run dev        # http://localhost:5173
npm run lint
npm run typecheck  # tsc --noEmit, em modo strict
npm run format     # formata com o Prettier (format:check só confere)
npm test           # testes em modo watch
npm run test:coverage  # testes uma vez, com cobertura
npm run build      # gera dist/
npm run preview    # serve o build de produção
```

## Testes
```bash
npm test                # modo watch
npm run test:coverage   # uma vez, com cobertura (piso de 70%)
```

- **Projetos (`src/sections/Projects.test.tsx`)**: guiados pelos dados, então um projeto novo já entra
  testado. Cada um mostra a descrição, os links para o GitHub e a demo, a legenda do vídeo e no máximo 4
  tecnologias; só o card principal tem o rótulo e a lista de destaques.
- **Início e header (`Hero.test.tsx`, `Header.test.tsx`)**: o título com o cargo, o botão para os projetos,
  os links do header só para seções que existem e o menu do celular.
- **Player (`src/components/ProjectVideo.test.tsx`)**: a prévia só toca enquanto aparece na tela; o player
  abre ao clicar nela, fecha pelo botão e pelo fundo e pausa ao fechar. Também confere o aviso no console
  quando o vídeo não pode começar sozinho e o respeito a `prefers-reduced-motion`.
- **Formulário de contato (`src/sections/ContactForm.test.tsx`)**: envia ao Formspree e limpa os campos,
  bloqueia o botão durante o envio e mostra o erro sem apagar o que foi digitado, tanto quando o Formspree
  recusa quanto quando a rede falha. O `fetch` é simulado; nada sai do teste.

O jsdom não implementa `<dialog>`, reprodução de mídia, `matchMedia` nem `IntersectionObserver`:
`src/test/setup.ts` tem só o mínimo para abrir e fechar o player, `src/test/matchMedia.ts` deixa o teste
escolher a preferência de movimento e `src/test/intersectionObserver.ts` deixa o teste dizer quando a
prévia entra ou sai da tela. Foco preso e Esc ficam a cargo do navegador real.

O CI (`.github/workflows/ci.yml`) roda lint, checagem de tipos (`typecheck`), formatação (`format:check`), testes com cobertura e build em todo PR e push na `main`. O
build falha se a cobertura de linhas, funções, branches ou statements cair abaixo de 70%.

## Decisões e aprendizados
- **Identidade visual contida ([ADR 0001](docs/adr/0001-identidade-visual-contida.md)):** o roxo aparece
  só em ações (botão principal, links, foco, rótulo do projeto principal). Saíram os rótulos em caixa alta,
  a palavra pintada no título, a animação de entrada das seções, o logo `</>` e a seção Tecnologias, que
  juntos davam cara de template.
- **Dados separados da apresentação:** os projetos vivem em `src/data/projects.ts`, tipados por `Project`; os componentes só
  renderizam o que existe (links reais ou "em breve").
- **Um projeto principal, o resto em grade:** o primeiro projeto com `featured: true` ganha o card
  horizontal e o rótulo "Projeto principal"; os outros vão para a grade, dois por linha. Com três cards
  horizontais iguais, nada dizia qual era o principal e a seção passava de três telas. Sem nenhum
  `featured`, todos vão para a grade.
- **Player com `<dialog>` nativo:** o navegador já prende o foco, fecha com Esc, deixa o resto da página
  inerte e devolve o foco à prévia ao fechar, sem biblioteca de modal. A tela cheia vem dos controles do
  próprio `<video>`.
- **Vídeo só quando aparece:** vídeos e pôsteres são mais de 90% do peso da página, e com `autoplay` o
  navegador baixava os vídeos assim que ela abria, mesmo fora da tela. A prévia usa `preload="none"`, e um
  `IntersectionObserver` a toca quando o card aparece e pausa quando sai. O `loading="lazy"` não serve: só
  existe para `<img>` e `<iframe>`.
- **Hero na altura do conteúdo:** o hero tinha a altura da tela (`100vh`) com metade dela vazia; agora a
  altura vem do conteúdo, e em telas a partir de ~900 px de altura o início da seção de projetos aparece
  sem rolar.
- **Imagem de compartilhamento versionada:** o `og:image` leva `?v=N`, porque LinkedIn e WhatsApp guardam a
  prévia pela URL. Ao regerar a imagem, aumente o número.
- **Grade em vez de carrossel:** com poucos projetos, a grade mostra tudo de uma vez, é só CSS e funciona
  bem no celular.
- **Netlify só publica, o GitHub Actions confere ([ADR 0002](docs/adr/0002-hospedagem-netlify.md)):**
  `netlify.toml` fixa o build, a pasta publicada e a versão do Node, e a regra `ignore` pula o deploy quando
  só docs ou CI mudam, para não gastar créditos do plano gratuito. Lint e testes rodam no CI, de graça.
- **TypeScript strict, conferido no CI ([ADR 0003](docs/adr/0003-typescript-strict.md)):** o Vite só remove os tipos ao compilar; quem confere é o
  `tsc --noEmit` no CI. São dois `tsconfig`: um para o código do navegador (`src`) e outro para o
  `vite.config.ts`, que roda no Node, para que tipos do Node não vazem para o código do site.
- **Prettier separado do ESLint:** o `eslint-config-prettier` desliga as regras de estilo do ESLint, então
  cada ferramenta tem um papel só e as duas não brigam.

## Próximos passos
- Página "Ver todos os projetos" quando houver mais projetos.

## Licença
Código sob a licença [MIT](LICENSE). O currículo, os textos sobre mim e os vídeos dos projetos são
conteúdo pessoal e não entram na licença.

## Autor

**Pablo Costa**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-pablosilva013-0A66C2)](https://www.linkedin.com/in/pablosilva013)
[![GitHub](https://img.shields.io/badge/GitHub-pablosscosta-181717?logo=github&logoColor=white)](https://github.com/pablosscosta)
[![Portfólio](https://img.shields.io/badge/Portf%C3%B3lio-acessar-0F766E?logo=netlify&logoColor=white)](https://portfolio-pablosscosta.netlify.app/)
