# Marca

Guia de marca do portfólio: como o site se apresenta, o tom dos textos e a identidade visual. A parte
visual foi decidida na [ADR 0001](adr/0001-identidade-visual-contida.md); este guia a transforma em regras
do dia a dia. Os tokens ficam em `src/styles/global.css`.

## Posicionamento

O posicionamento é o próprio texto do início do site (`src/sections/Hero.jsx`), sem frase de marketing à
parte:

> Olá, eu sou Pablo Costa, desenvolvedor full stack. Trabalho com Ruby on Rails e Python no backend, e React
> e TypeScript no frontend. Estou aberto a oportunidades com outras linguagens e stacks.

- **Para quem:** recrutadores e pessoas de tecnologia que avaliam candidatos, muitas vezes pelo celular e em
  poucos segundos.
- **Regra:** só afirmar o que dá para conferir no site e nos projetos.

Os textos que apresentam o site fora da página seguem o início, resumidos conforme o espaço: `description`
e `og:description` do `index.html` e o subtítulo do README. O título continua "Pablo Costa | Desenvolvedor
Full Stack". Se o texto do início mudar, esses mudam junto.

## Tom de voz

**Direto, próximo e concreto.** Primeira pessoa, frases curtas, sem jargão de marketing.

| Situação | Assim | Não assim |
|---|---|---|
| Botão principal | "Conheça meus projetos" | "Explore meu universo de soluções" |
| Erro | "Não foi possível enviar agora. Tente de novo ou fale comigo pelo LinkedIn." | "Ops! Algo deu errado :(" |
| Sucesso | "Mensagem enviada! Respondo assim que possível." | "Sua solicitação foi processada com êxito." |

Regras:
- Diga o que o projeto faz e para quem, antes de dizer com o que foi feito.
- Sem "apaixonado por tecnologia", "soluções inovadoras" ou "o melhor". Números e fatos no lugar de adjetivos.
- Cargo sempre como "desenvolvedor full stack" (minúsculas no texto corrido, maiúsculas só no `<title>`).
- Nome sempre "Pablo Costa". Os usuários das redes (`pablosscosta`, `pablosilva013`) aparecem só nos links.

## Identidade visual

### Cores

Tema escuro único. O roxo é a única cor de destaque e aparece só em ações e marcações (ADR 0001).

| Token | Cor | Papel | Contraste no fundo |
|---|---|---|---|
| `--color-background` | `#101114` | Fundo da página, texto do botão principal | — |
| `--color-surface` | `#191b20` | Cards, campos do formulário | — |
| `--color-border` | `#30333b` | Bordas decorativas e divisórias | 1,5:1 (decorativo) |
| `--color-text` | `#f1f1f2` | Títulos e texto principal | 16,7:1 |
| `--color-text-secondary` | `#a1a1aa` | Texto de apoio, legendas, tecnologias | 7,4:1 |
| `--color-accent` | `#9b8afb` | Botão principal, links, foco, rótulo "Projeto principal", mensagem de sucesso | 6,7:1 |
| erro (sem token) | `#f87171` | Mensagem de erro do formulário | 6,8:1 |

O texto escuro sobre o botão roxo também tem 6,7:1. Todos os textos passam de 4,5:1, tanto no fundo quanto
na superfície.

Onde o roxo **não** entra: títulos, fundos de seção, ícones decorativos, texto corrido. Cor nova pede nova
ADR.

### Tipografia

- **Manrope** (Google Fonts, licença OFL), pesos 400 a 700, para tudo. Alternativa: `sans-serif` do sistema.
- Hierarquia por tamanho e peso, não por cor. Sem caixa alta em rótulos.

### Marca e ícone

- **Marca:** o nome "Pablo Costa." em Manrope 700, com o ponto final em roxo.
- **Favicon:** um "P" em traço roxo sobre quadrado arredondado `#101114` (`public/favicon.svg`), legível a 16 px
  e reconhecível em uma cor só.

### Movimento

- Só microinterações de hover e foco, de 150 a 200 ms. Sem animação de entrada.
- Com `prefers-reduced-motion`, nada se move sozinho: rolagem instantânea e vídeos parados.

## Apresentação

- **Prévia de link:** `public/og-image.png` (1200×630), gerada de `scripts/og-image/og-image.html` com as
  mesmas cores e fonte. Ao regerar, aumente o `?v=N` do `og:image`.
- **Vídeos dos projetos:** dados fictícios, cada um com as cores do próprio projeto; o portfólio não os
  recolore.
- **README:** o subtítulo segue o texto do início; badges no topo e os de contato no fim, em "Autor".
