# 0003. TypeScript em modo strict, conferido pelo `tsc` no CI

- **Status:** aceita
- **Data:** 2026-12-15

## Contexto
- O site diz "React e TypeScript no frontend", mas o próprio repositório estava em JavaScript. Como o
  repositório é vitrine, o código precisa mostrar o que o texto promete.
- Os projetos vêm de um arquivo de dados (`src/data/projects.ts`); um campo esquecido ou com nome errado só
  aparecia como card quebrado no navegador.
- O Vite compila TypeScript removendo os tipos, sem conferi-los.

## Decisão
- Todo o código de `src/` e o `vite.config.ts` em TypeScript com `strict: true`, sem `any` explícito.
- Tipos `Project` e `Profile` nos arquivos de dados; os componentes recebem props tipadas.
- Dois projetos de configuração: `tsconfig.app.json` (código do navegador, tipos do Vite) e
  `tsconfig.node.json` (`vite.config.ts`, tipos do Node). O `tsconfig.json` só aponta para os dois.
- A conferência é o script `typecheck` (`tsc --noEmit` nos dois projetos), que roda no CI ao lado do lint.
- ESLint com `typescript-eslint` nas regras com informação de tipo (`recommendedTypeChecked`).
- TypeScript 6.0, a versão mais nova aceita pelo `typescript-eslint` (que pede `< 6.1`).

## Alternativas
- **JavaScript com JSDoc e `checkJs`:** confere tipos sem mudar a extensão, mas fica mais verboso e não
  mostra TypeScript de verdade, que é o motivo da mudança.
- **Um `tsconfig` só:** mais simples, mas os tipos do Node valeriam também no código do navegador, e algo
  como `process.env` compilaria sem existir no site.
- **TypeScript 7 (compilador nativo):** mais rápido, mas ainda fora da faixa suportada pelo
  `typescript-eslint`; fica para quando o lint acompanhar.

## Consequências
- Um projeto com campo faltando ou errado em `projects.ts` não passa no CI.
- O build do Vite continua sem conferir tipos: quem roda local precisa do `npm run typecheck` (ou do editor)
  para ver o erro antes do PR.
- Os fakes de teste do jsdom (`IntersectionObserver`, `matchMedia`) passam a implementar as interfaces do
  navegador; quando a interface ganha um campo novo, o fake precisa acompanhar.
