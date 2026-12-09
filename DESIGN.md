# DESIGN.md — Kaynnan Bardauil Lemes

Portfólio seguindo o layout do template `usmanoffcom/mini-portfolio`, com as cores do Kaynnan e conteúdo real.

## Stack

- Next.js 14 (`output: 'export'`) em `next/`.
- Tailwind CSS 3 + framer-motion + three.js.
- Publicado na raiz por `next/scripts/publish.mjs` (copia `next/out`).

## Tokens

| Token | Valor |
| --- | --- |
| Fundo (`black-100`) | `#080b08` |
| Acento (`neon` / `purple`) | `#b6ff3c` |
| Secundário (`blue-100` / `cyan`) | `#5ef2ff` |
| Texto (`white-100`) | `#ccd6f6` |

## Seções

1. Floating nav (sobre, projetos, posts, contato).
2. Hero com spotlights e grid, manchete gerada e CTA.
3. Bento grid com dados do Kaynnan.
4. Projetos em cards PinContainer (ARSEG, CBS/IBS, IntegraMais, migrações Odoo).
5. Postagens (publicação do LinkedIn sobre IntegraMais).
6. Tecnologias.
7. Experiência em moving borders.
8. Approach em 3 fases com canvas reveal.
9. Footer com CTA, email e sociais.

## Assets

Assets do template e do portfólio anterior em `next/public`. A foto de perfil é `profile.jpeg`. Assets com nomes do autor original (`rent-logo.png`, `yappix.svg`) foram removidos.

## Decisões

Ver `docs/rfc/RFC-001-refactor-portfolio-mini-portfolio.md`, `docs/adr/ADR-001-migrar-portfolio-para-nextjs-template.md` e `docs/tdd/TDD-001-refactor-portfolio.md`.
