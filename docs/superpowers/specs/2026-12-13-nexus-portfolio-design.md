# NEXUS SOLUTIONS Portfolio Redesign — Design

## Intent

Reformulate the `next/` portfolio to represent NEXUS SOLUTIONS (Kaynnan Bardauil Lemes) and increase B2B / SaaS / ERP conversions. Deliver a premium dark brand (Obsidian, Gold, Cyan), a NEXUS Anubis logo, bilingual PT/EN content, and clear CTAs.

## Goals

- New palette: background #07090e (222 33% 4%), primary gold #d4af37 (45 64% 52%), secondary cyan #00f0ff (184 100% 50%).
- Metadata and `<html lang>` updated to the NEXUS title/description; default language PT.
- `next/public/assets/k-symbol.svg`: geometric Anubis with tech circuits, gold gradient (#F6D365 → #D4AF37 → #9E7B1C) + cyan (#00F0FF) detail.
- Header shows logo + NEXUS SOLUTIONS wordmark; PT/EN language switch at top.
- Hero: founder identity, availability badge, two CTAs (Solicitar Orçamento → #contact, Ver Projetos → #projects).
- Sobre/Experiência: real roles (NEXUS founder, TIS senior Odoo, Escodoo full stack Odoo, Colégio Objetivo robotics), production delivery in Brazil + Angola, Odoo v14–v18, Python, PostgreSQL, React, Next.js, Node.js, AWS, Docker.
- Three solution pillars: SaaS & PWA; Odoo ERP & Fiscal Compliance; Automation, APIs & AI.
- Project cards: visible tech tags + "Solicitar projeto similar" CTA.
- Footer: email, GitHub, LinkedIn, Workana, corporate signature with CNPJ.
- Remove unused source files and unreferenced public assets; `npm run build` passes.

## Non-goals

- No new dependencies.
- No full i18n routing / middleware (single page, context-based toggle).
- No backend, forms, or analytics.

## Constraints

- Next.js 14.1.4 App Router, React 18, Tailwind 3, shadcn CSS variables.
- Existing component structure and file layout stay; reuse helpers (`cn`, `MagicButton`, UI primitives).
- All displayed strings move into a copy dictionary keyed by locale.

## Approaches

1. **Context i18n (chosen)** — `LanguageProvider` with `pt|en`, persisted in localStorage, `useCopy()` hook reading a `data/copy.ts` dictionary. Small, no routing changes, one page. Tradeoff: all strings must be moved to the dictionary.
2. **Route i18n (`/pt`, `/en`)** — better SEO, much larger change and build risk. Rejected as overkill.

## Decisions (builder calls)

- The 3 solution pillars REPLACE the current "My approach" section, not added beside it.
- `Approach.tsx` is repurposed into the pillars section (new file `Solutions.tsx`; old `Approach.tsx` and its canvas dependency removed if unused).
- Generated folders `.next/` and `out/` are left untouched unless explicitly confirmed.
- Deletion: unused source files + unreferenced public assets only; config files and used assets kept.

## Files

- Modify: `app/globals.css`, `app/layout.tsx`, `tailwind.config.ts`, `app/page.tsx`.
- Create: `data/copy.ts`, `components/LanguageProvider.tsx` (or `app/provider.tsx` extended), `components/Solutions.tsx`, `components/Navbar.tsx`/modify FloatingNavbar, `public/assets/k-symbol.svg`.
- Modify: `components/Hero.tsx`, `components/Experience.tsx`, `components/RecentProjects.tsx`, `components/Footer.tsx`, `components/Grid.tsx`, `data/index.ts`.
- Delete: unused source files + unreferenced public assets per scan.

## Validation

- `npm run build` passes with no TypeScript/CSS errors.
- Manual grep: no old green `#b6ff3c` / `#5ef2ff` colors remain in theme-critical files, no broken image paths, no dangling imports.
