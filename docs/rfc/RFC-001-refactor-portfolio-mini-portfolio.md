# RFC-001 — Refactor do portfólio para o layout mini-portfolio

| Campo | Valor |
| --- | --- |
| Status | Aceito |
| Data | 2026-12-09 |
| Autor | Kaynnan Bardauil Lemes |
| Aprovador | Kaynnan Bardauil Lemes |
| Impacto | Médio |
| Tipo | Técnico / Frontend |
| Relacionado | ADR-001, TDD-001 |

## Contexto

O repositório `kaynnan.github.io` publica hoje um portfólio estático gerado por Vite + React 19 + Tailwind 4. O layout atual foi construído a partir de um sistema Figma próprio: header sticky, hero com retrato, cards de experiência com órbitas, "skill universe" com planetas e dois projetos. As cores ativas no CSS são verde-limão (`#b6ff3c`) e ciano (`#5ef2ff`) sobre fundo `#080b08`. O `DESIGN.md` descreve uma versão antiga em roxo e está desatualizado em relação ao CSS publicado.

O usuário pediu um refactor "totalmente seguindo" o projeto `https://github.com/usmanoffcom/mini-portfolio`, mantendo as cores atuais e o conteúdo real do Kaynnan. Na conversa, confirmou duas decisões: usar a paleta verde/ciano atual e migrar para Next.js, stack do template de referência. Também pediu uma seção de postagens reais, tendo fornecido uma publicação do LinkedIn sobre o IntegraMais.

## Problema

- O layout atual não segue a estrutura pedida: falta floating nav, hero central com grid e spotlights, bento grid, cards de projetos no estilo Pin, timeline de experiência, seção "approach" e footer com CTA.
- Manter Vite exige reescrever à mão os componentes do template (spotlights, bento, moving borders, canvas reveal), o que não entrega "exatamente o mesmo design".
- O conteúdo de referência (Renat Usmanov, projetos e depoimentos alheios) precisa ser substituído por conteúdo real do Kaynnan.

## Premissas

1. O repositório de referência é o template `usmanoffcom/mini-portfolio`, fork de `yappix-llc/mini-portfolio` (Next.js 14 + Tailwind 3 + three.js + framer-motion). Confiança: alta — foi lido diretamente do GitHub.
2. GitHub Pages aceita site estático exportado; o template já usa `output: 'export'`. Confiança: alta.
3. As dependências do template (`three`, `@react-three/*`, `framer-motion`) podem ser instaladas no ambiente. Confiança: média — validar no build.
4. A postagem do LinkedIn é a única fornecida até agora; mais posts podem ser adicionados depois. Confiança: alta.

## Critérios de decisão

| Critério | Peso |
| --- | --- |
| Fidelidade visual ao template de referência | 40% |
| Manter conteúdo real do Kaynnan e cores atuais | 30% |
| Compatibilidade com GitHub Pages (export estático) | 20% |
| Custo de migração e risco operacional | 10% |

## Opções consideradas

### Opção 1 — Clonar o template Next.js e adaptar conteúdo (recomendada)

Copiar a estrutura do `mini-portfolio`, trocar paleta para verde/ciano e substituir todos os dados (`data/index.ts`), textos e assets pelos do Kaynnan. Manter `output: 'export'`.

- Prós: fidelidade máxima ao design; componentes prontos; mesmo stack do template.
- Contras: troca stack do repo (Vite → Next); mais dependências; build mais pesado.
- Custos: ~1 dia de trabalho.

### Opção 2 — Reescrever o layout em Vite/React mantendo componentes próprios

Recriar visualmente as seções no stack atual, sem three.js/framer.

- Prós: mantém stack e build atuais; menos dependências.
- Contras: não é "exatamente o mesmo design"; componentes complexos (CanvasRevealEffect, Pin, MovingBorders) ficariam simplificados.
- Custos: ~1 dia de trabalho, com perda de fidelidade.

### Opção 3 — Não alterar (status quo)

- Prós: zero custo e zero risco.
- Contras: não atende ao pedido explícito de refactor.
- Custos: nenhum; benefício nenhum.

## Avaliação

| Opção | Fidelidade (40%) | Conteúdo/cores (30%) | Pages (20%) | Custo/risco (10%) | Total |
| --- | --- | --- | --- | --- | --- |
| 1 — Clonar Next.js | 10 | 10 | 10 | 7 | **9.7** |
| 2 — Reescrever em Vite | 6 | 10 | 10 | 9 | 8.1 |
| 3 — Não alterar | 1 | 5 | 10 | 10 | 4.4 |

## Decisão

Adotar a **Opção 1**. O critério dominante é fidelidade visual ao template, e o próprio usuário escolheu Next.js. A paleta verde/ciano e os dados reais do Kaynnan são preservados.

## Consequências

- O diretório `app/` antigo (Vite) permanece no repo como histórico, mas deixa de ser a fonte publicada; `publish.mjs` será ajustado para publicar `next/out`.
- `DESIGN.md` será atualizado para refletir o novo sistema.
- Novas postagens exigem apenas editar `next/data/posts.ts`.

## Plano de ação

- [x] Clonar template e remover `.git`.
- [x] Escrever RFC, ADR e TDD.
- [ ] Substituir dados, textos e assets.
- [ ] Trocar paleta roxa por verde/ciano.
- [ ] Adicionar seção de postagens com a publicação do LinkedIn.
- [ ] Ajustar export/publish e validar build.

## Resultado

Pendente de implementação. Preencher após validação do build e deploy.
