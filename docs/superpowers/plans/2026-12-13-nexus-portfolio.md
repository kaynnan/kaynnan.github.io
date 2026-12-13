# NEXUS SOLUTIONS Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the `next/` portfolio as a premium bilingual NEXUS SOLUTIONS B2B/SaaS/ERP site and push to main.

**Architecture:** Context-based i18n (`pt|en`, default `pt`) reading a `data/copy.ts` dictionary; all displayed strings move into the dictionary. Existing component structure and Tailwind/shadcn setup stay. Palette swaps to Obsidian/Gold/Cyan via CSS vars + Tailwind tokens.

**Tech Stack:** Next.js 14.1.4 App Router, React 18, Tailwind 3, framer-motion, react-icons, lucide-react. No new dependencies.

**Spec:** `docs/superpowers/specs/2026-12-13-nexus-portfolio-design.md`

## Global Constraints

- Palette exact: background `#07090e` / `222 33% 4%`, primary gold `#d4af37` / `45 64% 52%`, secondary cyan `#00f0ff` / `184 100% 50%`. Gold gradient in logo: `#F6D365 → #D4AF37 → #9E7B1C`, cyan `#00F0FF`.
- Metadata title exact: `Kaynnan Bardauil Lemes · NEXUS SOLUTIONS | Full Stack & Odoo Engineer`.
- Contact email `kaynnanx1@gmail.com`; GitHub `github.com/kaynnan`; LinkedIn `linkedin.com/in/kaynnanbardauil`; Workana link from existing data; CNPJ `64.001.620/0001-28`.
- Default language `PT`; `<html lang="pt">`.
- Keep config files, used assets, `global-error.jsx`, `next-env.d.ts`. Delete only unreferenced sources/assets per spec.
- `npm run build` must pass; repo pushed to `origin/main`.

## Review Focus

- Language toggle persistence + first paint: PT default, no flash of EN; verify localStorage read in effect, not render.
- All visible strings translated: grep components for hardcoded English after migration; every user-facing string comes from `copy`.
- Broken image paths: every `img` src in components/data resolves to an existing file; no delete of referenced assets.
- Project tags visible directly on card (not hover-only) and "similar project" CTA present on every project.
- Build under Next 14: no dangling imports from deleted UI files; Tailwind colors in config referenced by templates still resolve.

---

### Task 1: Remove unused files

**Files:**
- Delete: `next/components/ui/InfiniteCards.tsx`, `HoverBorder.tsx`, `LayoutGrid.tsx`
- Delete: unreferenced public assets per scan (hashed svgs/pngs, named template leftovers, `public/index-*.css/js`), and `next/data/confetti.json` only if no import found.
- Keep: all files in spec (D) + `public/k-symbol.svg` (will be replaced in Task 2).

- [ ] **Step 1: Confirm confetti.json has no importer**

Run: `grep -rn "confetti" next --include=*.ts --include=*.tsx --include=*.jsx --include=*.js -l`
Expected: only the original component that used it (if any) — if it is imported anywhere, keep it.

- [ ] **Step 2: Delete unused sources and assets**

Delete the three unused UI components and all unreferenced public assets listed in scan section B, except `k-symbol.svg` (kept for rewrite). Use a shell loop over exact filenames; do not delete build dirs `.next/`, `out/`, `node_modules/`.

- [ ] **Step 3: Verify no dangling imports**

Run: `grep -rn "InfiniteCards\|HoverBorder\|LayoutGrid" next --include=*.ts --include=*.tsx` and `npm run build`
Expected: no matches; build passes (or only fails later for expected missing content, which Task 3+ fixes).

- [ ] **Step 4: Commit**

`git add -A && git commit -m "chore: remove unused template components and assets"`

### Task 2: Palette, metadata, and logo

**Files:**
- Modify: `next/app/globals.css`, `next/tailwind.config.ts`, `next/app/layout.tsx`
- Replace: `next/public/assets/k-symbol.svg` (create `public/assets/` dir).

- [ ] **Step 1: Update CSS HSL vars**

In `globals.css`, set `.dark` vars: `--background: 222 33% 4%`, `--foreground: 0 0% 98%`, `--card: 222 30% 7%`, `--primary: 45 64% 52%`, `--primary-foreground: 222 33% 4%`, `--secondary: 184 100% 50%`, `--muted: 222 25% 12%`, `--border: 222 20% 16%`, `--ring: 184 100% 50%`. Also set `:root` to the same dark values (site is dark-only). Add `.text-gold`, `.text-cyan`, `.bg-obsidian` utility classes using `@apply text-primary`, `text-secondary`, `bg-background`.

- [ ] **Step 2: Update Tailwind tokens**

In `tailwind.config.ts`: `black` `{DEFAULT:"#07090e",100:"#07090e",200:"rgba(10,14,22,0.75)",300:"rgba(212,175,55,0.15)"}`; `neon: "#d4af37"`, `purple: "#d4af37"`, `cyan: "#00f0ff"`, `blue.100:"#00f0ff"`. Keep all keyframes/animations/plugins unchanged.

- [ ] **Step 3: Update layout metadata + lang**

Set metadata.title and description per spec; `<html lang="pt">`. Keep favicon link and ThemeProvider (defaultTheme dark).

- [ ] **Step 4: Write Anubis logo SVG**

Create `next/public/assets/k-symbol.svg`: vector viewBox 0 0 64 64, geometric jackal head silhouette with ear triangles and circuit-line details, linear gradient gold `#F6D365 → #D4AF37 → #9E7B1C`, cyan `#00F0FF` circuit dots/traces on transparent/dark background. Must be valid SVG.

- [ ] **Step 5: Verify**

Run: `npm run build`
Expected: PASS. Confirm no `#b6ff3c` / `#5ef2ff` remains in `globals.css`, `tailwind.config.ts`, `layout.tsx`.

- [ ] **Step 6: Commit**

`git commit -am "feat: apply NEXUS Obsidian/Gold/Cyan palette, metadata and logo"`

### Task 3: i18n dictionary + provider + language switch

**Files:**
- Create: `next/data/copy.ts`, `next/components/LanguageProvider.tsx`
- Modify: `next/app/layout.tsx` (wrap with LanguageProvider), `next/components/ui/FloatingNavbar.tsx` (add language switch + logo/wordmark), `next/data/index.ts` (nav labels localized via copy keys).

- [ ] **Step 1: Create copy dictionary**

`data/copy.ts` exports `type Lang = "pt" | "en"`, `copy: Record<Lang, CopyShape>` with keys: nav (about, projects, posts, contact), hero (eyebrow, founderBadge, availability, title, intro, ctaQuote, ctaProjects), grid (all card titles/descriptions), experience (heading + 4 cards), solutions (heading + 3 pillars with title/des/tags), projects (heading + ctaSimilar + per-project title/des/tags), footer (heading, intro, cta, email, copyright, signature), clients (heading), posts (heading). All PT/EN strings per spec intent. Use exact CNPJ/company/email strings.

- [ ] **Step 2: Create LanguageProvider**

`components/LanguageProvider.tsx`: `"use client"`, context `{ lang, setLang, t }`, `t = copy[lang]`. `useState<Lang>("pt")`, `useEffect` reads `localStorage.getItem("nexus-lang")` and applies if `pt|en`; `setLang` persists. Export `useI18n()` hook.

- [ ] **Step 3: Wire provider in layout**

Wrap `children` with `<LanguageProvider>` inside `ThemeProvider`.

- [ ] **Step 4: Add logo, wordmark, and PT/EN switch in navbar**

In `FloatingNavbar.tsx`, import `useI18n`; render `<img src="/assets/k-symbol.svg">` + `NEXUS SOLUTIONS` text before nav links; render two buttons `PT` / `EN` calling `setLang`, active one styled gold. Nav links show `t.nav.*` via `navItem.key` instead of fixed names. Keep `navItems` shape in `data/index.ts` using keys (`about`, `projects`, `posts`, `contact`).

- [ ] **Step 5: Verify**

Run: `npm run build`
Expected: PASS. PT visible by default; toggle flips all navbar labels.

- [ ] **Step 6: Commit**

`git commit -am "feat: add PT/EN context i18n and NEXUS navbar branding"`

### Task 4: Migrate sections to copy + content

**Files:**
- Modify: `components/Hero.tsx`, `Grid.tsx`, `Experience.tsx`, `RecentProjects.tsx`, `Footer.tsx`, `Clients.tsx`, `Posts.tsx`.

- [ ] **Step 1: Hero**

Replace hardcoded strings with `t.hero.*`. Add availability badge (`t.hero.availability`) near eyebrow, founder identity line, two CTAs: `Solicitar Orçamento` → `mailto:kaynnanx1@gmail.com?subject=...` (anchor with MagicButton), `Ver Projetos` → `#projects`. Keep Spotlight/TextGenerateEffect visuals.

- [ ] **Step 2: Grid**

Replace strings with `t.grid.*`; keep images.

- [ ] **Step 3: Experience**

Replace heading and `workExperience` descriptions with `t.experience.*`. Data in `data/index.ts` becomes keys or keep static strings but render from copy. Roles: Fundador NEXUS SOLUTIONS, Odoo Sênior TIS, Full Stack Odoo Escodoo, Instrutor Robótica Colégio Objetivo. Include BR + Angola and Odoo v14–v18, Python, PostgreSQL, React, Next.js, Node.js, AWS, Docker.

- [ ] **Step 4: Solutions pillars**

Replace `Approach.tsx` usage in `page.tsx` with new `components/Solutions.tsx` reading `t.solutions`. Three cards: SaaS & PWA (React/Next/Node/PostgreSQL, LGPD isolation, recurring payments); Odoo ERP & Compliance Fiscal (custom modules, migrations, NF-e/NFS-e/CNAB, PostgreSQL tuning); Automações, APIs & IA (n8n, AI agents, scraping, webhooks, real-time). Do not keep old `Approach.tsx` in page. Delete `Approach.tsx` if no longer imported.

- [ ] **Step 5: Projects**

In `RecentProjects.tsx`, replace strings with `t.projects.*`. Render tech tags as visible text chips directly on each card (use `item.tags` from `t.projects.list`), plus a clear "Solicitar projeto similar" anchor to mailto with prefilled subject. Keep PinContainer wrapper. Remove old iconLists rendering if replaced by text chips.

- [ ] **Step 6: Footer**

Replace strings with `t.footer.*`. Add email link, GitHub/LinkedIn/Workana links (from `socialMedia`), and corporate signature line `NEXUS SOLUTIONS LICENCIAMENTO DE SOFTWARES LTDA · CNPJ 64.001.620/0001-28` (exact). Keep social icons.

- [ ] **Step 7: Clients + Posts**

Replace heading strings with `t.clients.heading` / `t.posts.heading`; keep existing logic.

- [ ] **Step 8: Verify content**

Run: `grep -rn "text-neon\|#b6ff3c\|#5ef2ff" next/components next/app` — expect only gold/cyan. Run `npm run build` → PASS.

- [ ] **Step 9: Commit**

`git commit -am "feat: bilingual NEXUS content, solution pillars and visible project tags"`

### Task 5: Final validation + push

**Files:** none (verification only).

- [ ] **Step 1: Build**

Run `npm run build`. Expected: PASS, no TS/CSS errors. If build writes `.next`/`out`, those are ignored.

- [ ] **Step 2: Path/import audit**

Run `grep -rn "src=\"/\|href=\"/" next/components next/app | grep -v "http"` and verify each local path resolves (no deleted asset referenced).

- [ ] **Step 3: Push**

Run `git status --short` (expect clean), `git push origin main`. Report commit hashes and build result.
