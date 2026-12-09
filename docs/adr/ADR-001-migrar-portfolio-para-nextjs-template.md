# ADR-001 — Migrar portfólio de Vite/React para Next.js (template mini-portfolio)

| Campo | Valor |
| --- | --- |
| Status | Aceito |
| Data | 2026-12-09 |
| Contexto | RFC-001 |
| Decisores | Kaynnan Bardauil Lemes |

## Contexto

O portfólio em `kaynnan.github.io` usa Vite + React 19 + Tailwind 4 e é publicado na raiz via `app/scripts/publish.mjs`. O usuário pediu refactor total seguindo o template `usmanoffcom/mini-portfolio`, que usa Next.js 14, Tailwind 3, three.js e framer-motion, com `output: 'export'`.

## Decisão

Migrar o site para Next.js 14 dentro de `next/`, copiando a estrutura de componentes do template. Manter:

- Paleta verde/ciano já ativa: fundo `#080b08`, acento `#b6ff3c`, secundário `#5ef2ff`.
- Conteúdo real do Kaynnan (nome, bio, experiências, projetos, tecnologias, links).
- Export estático (`output: 'export'`) para GitHub Pages.

O diretório `app/` antigo fica no repo como histórico; o publish passa a ler `next/out`.

## Alternativas consideradas

1. **Reescrever em Vite**: mantém stack, mas perde fidelidade dos componentes do template.
2. **Manter Vite e adicionar libs do template**: mistura stacks e aumenta complexidade sem ganho.
3. **Não migrar**: não atende ao pedido.

## Consequências

### Positivas

- Fidelidade visual ao template de referência.
- Componentes prontos (floating nav, spotlights, bento grid, pin cards, moving borders, canvas reveal).
- Export estático compatível com GitHub Pages.

### Negativas

- Build mais pesado; dependências three.js/framer-motion adicionadas.
- `app/` antigo permanece como código morto até limpeza futura.
- Tailwind 3 substitui Tailwind 4 no site publicado.

## Riscos e mitigação

| Risco | Mitigação |
| --- | --- |
| Build de export falha por uso de `window`/Canvas em SSR | Componentes com efeitos marcados `"use client"`; validar `npm run build` |
| Sentry do template tenta upload sem token | Remover `withSentryConfig` e arquivos de instrumentação do template |
| Assets de terceiros (nome/logo do Renat) vazam | Substituir todos os dados e textos; revisar `public/` |
| Postagem do LinkedIn sem imagem local | Usar link externo com card de texto; foto pode ser adicionada depois |

## Verificação

- `npm install` e `npm run build` em `next/`.
- Conferir que `next/out` contém `index.html` e assets.
- Revisar `next/data` por nomes do template (`Renat`, `YappiX`, `Behance`).
