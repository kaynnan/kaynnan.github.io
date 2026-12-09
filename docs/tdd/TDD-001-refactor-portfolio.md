# TDD-001 — Refactor do portfólio para o layout mini-portfolio

| Campo | Valor |
| --- | --- |
| Owner | Kaynnan Bardauil Lemes |
| Status | Aprovado |
| Data | 2026-12-09 |
| Decisão | RFC-001, ADR-001 |
| Tamanho | Pequeno (< 1 semana) |

## Contexto

Site estático de portfólio publicado em GitHub Pages. Stack atual: Vite + React 19 + Tailwind 4 em `app/`. Usuário pediu refactor total seguindo `usmanoffcom/mini-portfolio`, com as cores verde/ciano atuais e conteúdo real.

## Problema e motivação

- Layout atual diverge do design pedido (floating nav, hero com grid, bento, pin cards, timeline, approach, footer CTA).
- Reescrever componentes complexos à mão não entrega fidelidade.
- Template de referência contém dados de outra pessoa; precisam ser trocados.

## Escopo

### Dentro

- Copiar estrutura Next.js do template para `next/`.
- Substituir `data/index.ts` por dados do Kaynnan: navegação, bento grid, projetos, experiências, empresas, sociais.
- Adicionar `data/posts.ts` com a postagem do LinkedIn sobre IntegraMais.
- Trocar paleta: `--purple` → `#b6ff3c`, acento secundário → `#5ef2ff`, fundo → `#080b08`.
- Ajustar `layout.tsx`, `page.tsx`, `Footer`, `Hero`, `Grid`, componentes de UI para conteúdo e cores novos.
- Ajustar publicação para `next/out` e atualizar `DESIGN.md`, `README.md`, `index.html` raiz.
- Validar build de export.

### Fora

- Mais postagens além da fornecida.
- Mudanças no conteúdo profissional (nome, cargos, projetos, links).
- Backend, CMS ou hospedagem diferente de GitHub Pages.
- Remoção do diretório `app/` antigo.

## Solução técnica

### Componentes

- `app/page.tsx`: FloatingNav → Hero → Grid (bento) → RecentProjects → Posts → Experience → Approach → Footer.
- `data/index.ts`: dados estáticos do Kaynnan no mesmo formato do template.
- `data/posts.ts`:Array de postagens com `title`, `excerpt`, `url`, `tags`, `cover` opcional.
- `components/Posts.tsx`: seção de postagens no estilo "recent projects" do template, reaproveitando `PinContainer` e `MagicButton`.
- `tailwind.config.ts`: trocar `purple` por `lime`/`neon` e `blue` por `cyan`, mantendo nomes de classe? Não — atualizar referências para `text-neon`.
- `next.config.mjs`: manter `output: 'export'`, remover Sentry.

### Fluxo de dados

1. `data/index.ts` e `data/posts.ts` exportam arrays tipados.
2. Componentes consomem os arrays diretamente (sem API, sem fetch).
3. Build gera HTML estático em `next/out`.
4. `publish.mjs` copia `next/out` para a raiz.

### Diagrama

```mermaid
graph LR
    D[next/data] --> C[Componentes Next.js]
    C --> O[next/out estático]
    O --> P[GitHub Pages]
```

## Riscos

| Risco | Impacto | Probabilidade | Mitigação |
| --- | --- | --- | --- |
| Build de export falha por componentes client | Alto | Médio | Marcar componentes com estado/efeito como `"use client"` |
| Sentry sem token quebra build | Médio | Alta | Remover `withSentryConfig` |
| Dados do template vazam no site | Médio | Média | Grep por `Renat`, `YappiX`, `Behance` antes do build |
| `next/out` não publicado na raiz | Alto | Média | Ajustar `publish.mjs` e validar `index.html` |

## Plano de implementação

| Fase | Tarefa | Estimativa |
| --- | --- | --- |
| 1 | Copiar template e remover Sentry | 0.5h |
| 2 | Substituir dados e textos | 2h |
| 3 | Trocar paleta e assets | 1h |
| 4 | Adicionar seção de posts | 1h |
| 5 | Ajustar publish, docs e build | 1h |

## Estratégia de testes

- `npm install` em `next/`.
- `npm run build` — deve gerar `next/out/index.html`.
- Grep por strings do template (`Renat`, `YappiX`, `Behance`, `purple`) nos fontes.
- Inspeção visual via servidor local (`npx serve out` ou `python -m http.server`).

## Rollback

Reverter para o commit anterior do Vite; `app/scripts/publish.mjs` volta a publicar `app/dist`. O diretório `app/` é mantido intacto até que a migração seja validada em produção.
