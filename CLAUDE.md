# Pablo Costa — Portfólio

## Objetivo

Site pessoal (página única) que apresenta Pablo Costa como desenvolvedor full stack: projetos, trajetória e
contato, para recrutadores. No ar em https://portfolio-pablosscosta.netlify.app/.

## Stack

- React 19 + Vite 8, JavaScript (TypeScript strict está no ROADMAP).
- CSS puro, um arquivo por componente. Sem framework de CSS nem biblioteca de componentes.
- Ícones: lucide-react e react-icons.
- Vitest + Testing Library (jsdom); ESLint.
- Formulário de contato pelo Formspree (endpoint público em `src/data/profile.js`). Não há variáveis de ambiente.

## Comandos

- `npm run dev`: servidor local em http://localhost:5173
- `npm run lint`
- `npm test` (modo watch) · `npm run test:coverage` (uma vez, com piso de 70%)
- `npm run build` · `npm run preview`

## Arquitetura

- `src/App.jsx` monta as seções em ordem; a navegação é por âncora (`#projects`), sem roteador.
- `src/sections/`: Hero, Projects, About, Contact (com `ContactForm`).
- `src/components/`: Header, Footer e `ProjectVideo` (prévia em loop + player com `<dialog>`).
- `src/data/`: `projects.js` e `profile.js`. Adicionar um projeto é editar só `projects.js`; o primeiro com
  `featured: true` vira o card principal.
- `src/test/`: o mínimo que o jsdom não tem (`<dialog>`, mídia, `IntersectionObserver`).
- `public/projects/`: vídeos e pôsteres das demos (dados fictícios).
- `scripts/og-image/`: gera a imagem de compartilhamento; ao regerar, aumente o `?v=N` do `og:image`.

## Regras do projeto

- Identidade visual contida ([ADR 0001](docs/adr/0001-identidade-visual-contida.md)): roxo só em ações;
  nada de rótulo em caixa alta nem animação de entrada. Mudar isso pede nova ADR.
- Netlify Free com créditos compartilhados: siga a skill `/netlify` antes de merge ou deploy. A regra `ignore`
  do `netlify.toml` pula o build quando só docs ou CI mudam.

## Docs

- `docs/ROADMAP.md`: próximos passos com critérios de aceite.
- `docs/adr/`: decisões de arquitetura.
- `docs/marca.md`: posicionamento, tom de voz e identidade visual.
- CI: `.github/workflows/ci.yml` (lint, testes com cobertura e build em todo PR).
