# 0002. Hospedagem estática no Netlify, com build só quando o site muda

- **Status:** aceita
- **Data:** 2026-12-15

## Contexto
- O portfólio é uma SPA estática (o `vite build` gera `dist/`), sem back-end próprio nem banco. O formulário
  de contato vai direto para o Formspree.
- Precisa estar sempre no ar e rápido para quem abre o link no currículo, sem custo.
- O plano Free do Netlify funciona por créditos, e cada build consome créditos. Esses créditos são
  compartilhados com outros projetos publicados na mesma conta.

## Decisão
- Hospedar no Netlify, com deploy automático a cada push na `main`.
- A configuração de build fica versionada em `netlify.toml`: comando, pasta publicada (`dist`) e Node 24.
- A regra `ignore` só deixa o build rodar quando muda algo que afeta o site (`src`, `public`, `index.html`,
  `package*.json`, `vite.config.ts`, `tsconfig*.json`, `netlify.toml`). Mudanças só em docs ou no CI não geram deploy.
- Lint, testes e build de conferência rodam no GitHub Actions, que é gratuito para repositório público, e
  não no Netlify.

## Alternativas
- **GitHub Pages:** gratuito e sem créditos, mas exige um workflow de deploy próprio. A integração do
  Netlify com o GitHub e o selo de status de deploy já atendiam, e a hospedagem estava no ar antes do CI.
- **Vercel:** equivalente para site estático. Não havia ganho que justificasse trocar.
- **Rodar os testes no build do Netlify:** deixaria cada deploy mais longo e gastaria créditos com algo que o
  GitHub Actions faz de graça.

## Consequências
- Site estático em CDN, sem servidor que "durma", e o deploy não depende de configuração no painel.
- Um PR com testes quebrados ainda gera um deploy se for mergeado: o portão é o CI do PR, então mergear só
  com o CI verde.
- Quem adicionar uma pasta ou arquivo que afeta o build precisa incluí-lo na regra `ignore`, ou o deploy não
  roda. Antes de merge ou deploy, seguir a skill `/netlify`.
