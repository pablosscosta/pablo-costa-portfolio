# Roadmap

## Concluído

### Refinamento de design (`feat/design-refinamento`)
Tira os padrões de template e deixa o roxo só em ações ([ADR 0001](adr/0001-identidade-visual-contida.md)).

Critérios de aceite:
- [x] Nenhum rótulo em caixa alta acima de título, nenhuma palavra pintada em título e nenhuma animação de
      entrada de seção.
- [x] O roxo aparece só em ações, links, foco, no rótulo "Projeto principal" e nos marcadores.
- [x] Sem a seção Tecnologias, e o header destaca corretamente Projetos, Sobre e Contato ao rolar.
- [x] Cards da grade sem lista de destaques, e no máximo 4 tecnologias por card.
- [x] Logo e favicon sem `</>`, e a imagem de compartilhamento regerada.
- [x] Desktop (1440 px) e celular (375 px) sem rolagem horizontal, e o contraste dos textos mantido.
- [x] Lint, testes e build passando.

### Jukebox Hub como projeto principal (`feat/jukebox-principal`)
O Jukebox Hub passa a ser o projeto principal do portfólio, e o perfil passa de backend para full stack.

Critérios de aceite:
- [x] O Jukebox Hub aparece primeiro, como único card de destaque, com o rótulo "Projeto principal".
- [x] Guia de Promoções e WhatsApp Link Generator ficam lado a lado na grade no desktop e empilhados no
      celular, cada um com vídeo e player ampliado.
- [x] O vídeo do Jukebox Hub mostra a marca nova, e o texto não usa "integrada ao Spotify".
- [x] O botão do início continua levando à seção de projetos ("Conheça meus projetos").
- [x] Nenhuma ocorrência de "desenvolvedor backend" no início, nas meta tags, na imagem de
      compartilhamento ou no README.
- [x] Com `prefers-reduced-motion`, a rolagem pelos links é instantânea.
- [x] Lint, testes e build passando.

### Onboarding no padrão do portfólio (`chore/onboarding`)
O projeto passa a seguir o padrão dos outros: documentação para quem chega, conferência automática e
licença.

Critérios de aceite:
- [x] `CLAUDE.md` com objetivo, stack, comandos e arquitetura, em até ~60 linhas.
- [x] CI no GitHub Actions com lint, testes com cobertura e build em todo PR e push na `main`.
- [x] Cobertura medida com piso de 70% (linhas, funções, branches e statements), e o formulário de contato
      testado.
- [x] Licença MIT e badges de CI e licença no README.
- [x] ADR 0002 registra a hospedagem no Netlify.
- [x] Lint, testes e build passando.

### Guia de marca (`docs/marca`)
O posicionamento, o tom de voz e a identidade visual da ADR 0001 ficam num guia só.

Critérios de aceite:
- [x] `docs/marca.md` com o posicionamento (o texto do início do site), o tom de voz com exemplos e as cores com papel e
      contraste conferido (texto acima de 4,5:1).
- [x] O guia não contradiz a ADR 0001.

## Próximos
- Migrar para TypeScript em modo strict.
- Página "Ver todos os projetos" quando houver mais projetos.
