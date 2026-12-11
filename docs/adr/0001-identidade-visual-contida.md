# 0001. Identidade visual contida, com o roxo só em ações

- **Status:** aceita
- **Data:** 2026-12-11

## Contexto
- O site tinha cara de template de portfólio: roxo em todo lugar, uma parte do título pintada, rótulo em
  caixa alta acima de cada título, o mesmo layout em toda seção, animação de entrada em toda seção e o logo
  `</>`. Cada item isolado é aceitável; juntos, dizem "gerado por template".
- O conteúdo que importa são os projetos, e os vídeos deles já trazem cores próprias (âmbar no Jukebox Hub,
  laranja e verde-azulado no Guia, verde-azulado no WhatsApp Link Generator).
- É um site pessoal: uma identidade criada do zero seria mais trabalho do que o site precisa.

## Decisão
- O roxo `#9b8afb` continua como a única cor de destaque, mas só em ações e marcações: botão principal,
  links, foco, o rótulo "Projeto principal", os marcadores dos destaques e o ponto do nome.
- Saem os rótulos em caixa alta acima dos títulos, a palavra pintada no título do início, a animação de
  entrada das seções, as categorias dos cards e os textos de enchimento ("Em breve", "Todos os direitos
  reservados" etc.). Os títulos das seções ficam diretos: "Projetos", "Sobre", "Contato".
- O logo `</>` sai: a marca é o nome "Pablo Costa." com o ponto roxo, e o favicon é um "P" roxo.
- A seção Tecnologias sai; a stack vira uma linha no Sobre, e cada card mostra no máximo 4 tecnologias.
- Movimento só em microinterações (hover e foco, 150 a 200 ms), sem animação de entrada.
- Uma família de fonte (Manrope, pesos 400 a 700); a IBM Plex Mono sai.

## Alternativas
- **Identidade nova completa (paleta, fontes e guia de marca próprios):** mais autoral, mas é muito
  trabalho para um site pessoal. Pode vir depois, partindo da base já limpa.
- **Trocar o roxo por um neutro (creme `#f1ece2`):** deixaria os projetos como a única cor da página, mas
  ficou neutro demais, sem personalidade.
- **Trocar por lima, azul-gelo ou coral:** a lima chamaria mais atenção que os projetos; o azul-gelo é
  comum; o coral fica perto do âmbar do Jukebox Hub.
- **Só ajustar os textos:** barato, mas manteria os padrões visuais de template.

## Consequências
- A página fica mais curta e a hierarquia passa a depender de tipografia e espaço, não de cor.
- O JavaScript ficou menor (cerca de 25 KB a menos) sem os ícones da seção Tecnologias.
- Regra para o futuro: roxo novo só em elementos de ação; rótulo em caixa alta e animação de entrada não
  voltam. Mudanças nisso pedem uma nova ADR.
- Os testes garantem parte disso: o header não tem link para Tecnologias, só o card principal lista
  destaques e nenhum card passa de 4 tecnologias.
