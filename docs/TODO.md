# vid-rag-yt — Task List

Work by phase, each task referencing the decision behind it. DOCUMENTATION.md wins on conflict.

## Phase 0 — Specification (current)
- [x] Question run covering product, ingestion, RAG core, search UX, auth, rate
      limits, admin, hosting, design, i18n, legal, analytics, testing, workflow
      (2026-12-31, D-001..D-056, OPEN-001..003).
- [x] Full-specification contradiction review (2026-12-31; findings in
      DOCUMENTATION.md).
- [ ] Decide OPEN-001 (caption-less videos), OPEN-002 (embedding model),
      OPEN-003 (summary LLM) before ingestion is built.
- [ ] Confirm Muse's write access to the repo; move docs into the repo under
      `docs/` via feature branch + PR (D-046, D-056).

## Phase 1 — Core search (D-051)
- [ ] Foundation: Next.js app, Drizzle + Neon schema, Better Auth GitHub login,
      shadcn/ui design system, EN/BG i18n (D-006, D-019, D-036..D-038).
- [ ] Blog ingestion: sitemap/RSS discovery, heading chunking, embeddings, job
      queue (D-013, D-015..D-018, D-022).
- [ ] Hybrid search UI: hero, examples, sources showcase, filters, result cards
      (D-023..D-025, D-034, D-035, D-052).
- [ ] Deploy to Vercel for testing (D-020, D-021).

## Phase 2 — Creator platform (D-051)
- [ ] YouTube OAuth channel connect + caption ingestion (D-039, D-040).
- [ ] Creator dashboard (D-042); connect Primo's channel (D-041).

## Phase 3 — Platform polish (D-051)
- [ ] Proposals, full admin, rate limits, history (D-002, D-027..D-033).

## Phase 4 — Launch (D-051)
- [ ] VPS migration, brand name + domain (D-020, D-049).
