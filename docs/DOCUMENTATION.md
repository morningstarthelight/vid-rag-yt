# vid-rag-yt — Specification

Status key: DECIDED = approved by Primo. PROPOSED = not yet approved. OPEN = unresolved.
This specification wins over QUESTIONS.md, TODO.md and memory on any conflict.
Nothing outside the approved decisions gets built or interpreted.

Source plan: `project-list.md` in the repo (branch `feature/update-project`, head `498a6ce`):
ingest all WDS videos and blog articles, chunk hierarchically (articles by headings,
videos sentence-by-sentence from captions), embed into a vector database, GitHub login
for tracking/rate limiting, single-page semantic search UI (image, title, description,
match %) opening the source at the covered location, durable ingestion via Vercel
Workflows, YouTube API + HTML processing, storing content/chunks/users/rate
limits/search history. Items from that plan are PROPOSED until confirmed by a decision.

## Decisions

### D-001 — Product scope: platform for any channel/blog from day one (2026-12-31)
vid-rag-yt is a platform that can ingest any YouTube channel and any blog from day one.
WDS is the first/seed content, not a hardcoded special case. Data model, ingestion and
search are source-agnostic from the start; multi-source concerns (who may add sources,
permissions/rights, per-source isolation, abuse and cost control) are core requirements,
not later additions.

### D-002 — Adding sources: anyone proposes, admin approves (2026-12-31)
Any logged-in user can propose a new source (YouTube channel or blog). Nothing is
ingested until an admin approves the proposal. Approval is the gate for quality,
rights and ingestion cost. (Proposal form fields, duplicate handling, rejection
reasons and notifications are decided in later questions.)

### D-003 — Search scope: global + source filter + source pages (2026-12-31)
Default search is global across all approved sources. The user can filter/narrow to
chosen source(s). Every source also has its own page (e.g. `/s/<slug>`) where search
is scoped to that source only, giving shareable per-creator links.

### D-004 — Source types at launch (2026-12-31)
Launch source types: YouTube channels and blogs (kept in sync), plus single
videos/articles ingested through the same pipeline. Playlists, podcasts/RSS and
documentation sites are out of launch scope unless a later decision adds them.

### D-005 — Guest searches, then login (2026-12-31)
Guests get a few free searches (exact allowance decided with rate limits), then must
log in to continue searching. Login exists for tracking and rate limiting against
abuse and cost, per the original plan.

### D-006 — Login: GitHub only (2026-12-31)
Authentication is GitHub OAuth only, as in the original plan. No Google, no
email/password at launch. The user record should still be provider-agnostic enough
that another provider can be added later without migration pain.

### D-007 — Monetization: free at launch, paid tier architected in (2026-12-31)
The product launches free. User plans/quotas exist in the data model from day one so a
paid tier (higher limits, priority ingestion, etc.) can be switched on later without a
rebuild. No billing code at launch.

### D-008 — Index freshness: near real-time, within an hour (2026-12-31)
A newly published video/article on an approved source must be searchable within one
hour. Implementation (hourly polling, YouTube PubSubHubbub push, RSS) is an
architecture decision; the one-hour freshness bound is the requirement.

### D-009 — Backfill: entire history, always (2026-12-31)
Approving a source ingests its entire history — all videos/articles, no date or count
cap. First-ingestion cost is controlled only by the admin approval gate (D-002).

### D-010 — Video text: captions first, Whisper fallback (2026-12-31)
Video text comes from captions first (creator-uploaded preferred over auto-captions).
A video with no usable captions is transcribed with Whisper as fallback. Where Whisper
runs (local VPS vs API) is an architecture decision.

### D-011 — Cross-language search (2026-12-31)
Search is cross-language: a query in one language (e.g. Bulgarian) retrieves matching
content in another (e.g. English). The embedding model must be multilingual; this is a
hard constraint on model choice.

### D-012 — Sync mirrors the source (2026-12-31)
Sync mirrors reality: edited items are re-chunked and re-embedded; deleted or
privated items and their chunks are removed from search.

### D-013 — Blog discovery: sitemap + RSS, crawl fallback (2026-12-31)
A blog's articles are discovered via `sitemap.xml` and RSS/Atom feed first; crawling
internal links within the blog's domain/path is the fallback when neither exists.

### D-014 — Include Shorts, livestreams, premieres (2026-12-31)
"Entire history" includes Shorts, finished livestreams and premieres. No format is
excluded from ingestion.

### D-015 — Video chunking: sentence groups ~300 tokens (2026-12-31)
Video transcripts are chunked as groups of consecutive sentences targeting ~300
tokens (200–400 range), snapped to sentence boundaries, with small overlap between
neighboring chunks. Each chunk stores start/end timestamps for deep-linking. This
refines the original sentence-by-sentence plan.

### D-016 — Article chunking: whole heading section = one chunk (2026-12-31)
Articles are chunked by heading hierarchy: one heading section is one chunk,
regardless of size, per the original plan. Oversize-section handling (embedding
models have a hard input limit) is decided in Q-017.

### D-017 — Oversize sections: embed an LLM summary (2026-12-31)
A heading section larger than the embedding model's input limit stays one chunk; an
LLM-generated summary of the section is what gets embedded. This introduces an LLM
into the ingestion pipeline (which LLM and where it runs are architecture decisions).

### D-018 — Embeddings: local multilingual model on the VPS (2026-12-31)
Embeddings are computed by a local multilingual model on Primo's VPS (e.g. bge-m3),
not a paid embedding API. Exact model/dimensions are an architecture decision under
the multilingual constraint (D-011).

### D-019 — Database: Neon PostgreSQL + pgvector (2026-12-31)
The database is Neon (managed PostgreSQL) with pgvector: content, chunks/embeddings,
users, rate limits and search history in one Postgres. Primo already has a Neon
database for the project; its connection string lives only in environment variables,
never in chat, docs or the repo.

### D-020 — Hosting: test on Vercel, then migrate to the VPS (2026-12-31)
The app is first deployed/tested on Vercel (so Muse and Primo can see it live), then
migrated to Primo's VPS for production. Database is Neon either way (D-019); local AI
(embeddings, Whisper, summary LLM) runs on the VPS (D-018). Portability rules for the
migration are decided in Q-021.

### D-021 — Portable from day one, no Vercel-only services (2026-12-31)
No Vercel-only services. Ingestion orchestration must run identically on Vercel (test)
and the VPS (production). This supersedes the original plan's Vercel Workflows;
durability, retries and idempotency are built into our own job system.

### D-022 — Job queue: Postgres in Neon (2026-12-31)
Background jobs (ingestion, sync, embedding, transcription, summaries) run on a
Postgres-based job queue in Neon (pg-boss style): retries, scheduling and
idempotency in the same database, identical on Vercel and the VPS.

### D-023 — Ranking: hybrid vector + keyword (2026-12-31)
Search ranking is hybrid: pgvector similarity fused with Postgres full-text keyword
search (reciprocal rank fusion), so meaning queries and exact-term queries both work.

### D-024 — Results: one card per item, best moment (2026-12-31)
Search results are deduplicated by item: one card per video/article showing image,
title, description, match % and the best-matching moment (timestamp/heading +
snippet).

### D-025 — Click opens the source at the exact moment (2026-12-31)
Clicking a result opens the original source in a new tab at the exact location:
YouTube timestamp link for videos, heading anchor for articles. No embedded player,
no re-rendered article text, no intermediate detail page at launch.

### D-026 — Search only, no AI answer at launch (2026-12-31)
Launch product is search only: query → ranked results → source at the exact moment.
No generated AI answer and no RAG chat at launch; architecture must not block adding
them later.

### D-027 — Search allowances: guest 5/day, logged-in 100/day (2026-12-31)
Guests: 5 searches/day. Logged-in free users: 100 searches/day. A per-minute burst
limit applies on top (exact value in architecture). Paid tier allowances come with
the paid tier (D-007).

### D-028 — Search history per user, visible and deletable (2026-12-31)
Logged-in users have a visible search history (one-click re-run) they can delete.
Aggregate analytics (top queries, zero-result queries) are kept for improving the
index.

### D-029 — Source proposal flow (2026-12-31)
Proposing a source = URL + short "why this source". The system detects the source
type and previews it (name, avatar, estimated item count) before submit. Duplicate
proposals merge into the existing one. The proposer tracks status:
pending → approved/ingesting → live, or rejected with a reason.

### D-030 — Creator rights: index public content, opt-out (2026-12-31)
Public content is indexed with attribution; clicks send traffic to the creator. A
visible creator opt-out/takedown process removes a source and all its chunks promptly
on verified request; opted-out sources are blocklisted against re-proposal.

### D-031 — Full admin panel (2026-12-31)
Full admin: proposal queue with preview/cost estimate, source management (pause,
re-sync, remove, blocklist), ingestion job monitor with failures/retry, user list
with usage and ban, search analytics (top and zero-result queries).

### D-032 — Sole admin via GitHub allowlist (2026-12-31)
Primo is the sole administrator, identified by a GitHub login allowlist in an
environment variable. No moderator roles and no MCP/API admin at launch.

### D-033 — Notifications (2026-12-31)
Admin gets email on new proposals and failed jobs. Users get in-app status
notifications only. A transactional email sender is part of the stack.

### D-034 — Homepage (2026-12-31)
Homepage = search hero, tappable example queries (including Bulgarian examples
showing cross-language search), and a showcase of indexed sources with item counts
linking to source pages. Results appear below the search bar, per the original plan.

### D-035 — Filters and sorting (2026-12-31)
Filters: source(s), type (videos/articles/both), published date range, content
language. Sort: relevance (default) or newest.

### D-036 — Interface languages: English + Bulgarian (2026-12-31)
UI in English and Bulgarian with `/en` + `/bg` routes and a language switcher.
Search queries themselves are cross-language regardless of UI language (D-011).

### D-037 — Design system (2026-12-31)
shadcn/ui + Tailwind, mobile-first, dark/light theme with toggle, Lucide icons —
same pattern as Primo's other projects. Reusable components; no hand-rolled
buttons/cards or hardcoded palette colors.

### D-038 — ORM + auth: Drizzle + Better Auth (2026-12-31)
Drizzle ORM (Neon serverless driver, pgvector types, raw SQL where needed) and
Better Auth with GitHub OAuth (D-006).

### D-039 — YouTube access: official API only (2026-12-31)
YouTube data comes only from the official YouTube API — no yt-dlp, no scraping.
OPEN CONTRADICTION with D-010: the API cannot download captions (or audio) for
videos we don't own, so "captions first, Whisper fallback" has no text source.
Resolution decided in Q-040.

### D-040 — Creators connect their channel via OAuth (2026-12-31)
A YouTube channel is fully indexed only when its owner connects it via Google/YouTube
OAuth and grants caption access through the official API. This amends earlier
decisions: D-001 "any channel" becomes any channel whose owner connects (blogs remain
indexable without connection, D-030 opt-out applies); D-002 proposals become
requests/invitations — ingestion needs admin approval AND creator connection; D-009
entire history applies once connected; D-010 captions come through the owner's OAuth
grant. Whisper fallback still has no audio source via the API — decided in Q-041.

### OPEN-001 — Caption-less videos / Whisper fate (deferred 2026-12-31)
Primo deferred Q-041 ("We decide later!"). Options on record: metadata-only indexing,
creator upload of audio/transcript, or Whisper via yt-dlp audio for connected
channels only. Must be decided before ingestion is built.

### D-041 — Launch content: blogs + Primo's own channel (2026-12-31)
Launch index = seed blogs (including WDS blog) plus Primo's own YouTube channel
connected via OAuth as the reference creator. Other creators (including WDS channel)
are invited after launch. (From Q-042; Q-041 was deferred as OPEN-001.)

### D-042 — Creator dashboard (2026-12-31)
Connected creators get a dashboard: indexed items/chunks, sync status/freshness,
searches and clicks received, pause/resume indexing, disconnect (removes all their
content and chunks), source-page preview.

### OPEN-002 — Exact embedding model (deferred 2026-12-31)
Primo deferred Q-044 ("we decide later!"). Candidates on record: bge-m3
(recommended), multilingual-e5-large, or benchmark both on WDS blog data first.
Must be decided before ingestion is built; changing later means re-embedding all.

### OPEN-003 — Summary LLM runtime (deferred 2026-12-31)
Decided together with the embedding model (OPEN-002). Candidates: local llama.cpp on
the VPS (recommended) or an LLM API for summaries only.

### D-043 — No public API/MCP at launch (2026-12-31)
No public search API and no MCP server at launch ("not now"). The internal API stays
cleanly separated so either can be added later with keys/quotas.

### D-044 — Abuse protection: rate limits only (2026-12-31)
Rate limits (daily allowances D-027 plus per-minute burst limits) and admin bans are
the abuse defense. No captcha/bot-check service at launch.

### D-045 — Legal minimum: privacy page only (2026-12-31)
Launch legal surface is a privacy page only. Account/data deletion is handled
manually by the admin on request. Terms page and self-service deletion are later.

### D-046 — Branch workflow: feature branches + PRs (2026-12-31)
Work happens on feature branches merged into `main` via pull requests. `main` is the
deployable branch (Vercel test deploy, later VPS).

### D-047 — Repo stays public, open source (2026-12-31)
The repository remains public as an open-source project, unlike Primo's other two
(private) products. License decided in Q-051.

### D-048 — License: MIT (2026-12-31)
The project is MIT-licensed: anyone may use, modify and redistribute it, including
commercially and closed-source.

### D-049 — Working name, brand later (2026-12-31)
"vid-rag-yt" is a working/repo name. Product name and domain are decided before
public launch; no brand is hardcoded in code or UI strings structure.

### D-050 — Testing and CI (2026-12-31)
Every PR runs typecheck, lint, production build and core-flow integration tests
(chunking, hybrid ranking, rate limits, proposal approval) in CI. The workflow file
under `.github/workflows/` is committed by Primo (GitHub App cannot write it).

### D-051 — Build phases (2026-12-31)
Phased build, core first. Phase 1: foundation (auth, DB, design system, i18n) + blog
ingestion + hybrid search UI on Vercel with seed blogs. Phase 2: creator connect
(YouTube OAuth, captions, dashboard) + Primo's channel. Phase 3: proposals, admin,
rate limits/history polish. Phase 4: VPS migration + brand/launch. Each phase is
testable live before the next.

### D-052 — Results count and match % (2026-12-31)
20 results per page with a load-more button. Match % is the best chunk's vector
similarity scaled to percent; ranking itself remains hybrid (D-023).

### D-053 — SEO (2026-12-31)
Homepage and source pages (`/s/<slug>`) are indexable with metadata/OG images.
Search-result URLs are noindex.

### D-054 — Analytics: privacy-first (2026-12-31)
Cookieless privacy analytics (Plausible/Umami style, self-hostable on the VPS later).
No consent banner, no Vercel Analytics.

### D-055 — Coding rules: same as goldstandART (2026-12-31)
TypeScript strict, no `any`, types in external files, mobile-first reusable
components, Lucide icons only, Zod validation shared client+server, environment
validated at boot.

### D-056 — Full documentation in the repo (2026-12-31)
`docs/DOCUMENTATION.md` (specification, wins on conflict), `docs/QUESTIONS.md`
(verbatim protocol), `docs/TODO.md` (tasks by phase with decision references) and
agent rules with reading order live in the public repo.

## Specification review (2026-12-31, after D-056)

Contradictions/gaps found reading the full specification back:
1. D-004 single videos vs D-040: a single video from an unconnected channel has no
   caption source. Needs a decision (connected channels only, or metadata-only).
2. Creator identity: users log in with GitHub (D-006), creators connect Google/YouTube
   OAuth (D-040). How the two identities link is undecided (Q-060).
3. D-029 proposal status needs an "awaiting creator connection" state between
   approved and ingesting.
4. D-008 hourly freshness vs YouTube API quota (10,000 units/day): polling many
   channels hourly is quota-expensive; push (PubSubHubbub) + RSS must carry it.
5. D-018/D-020: embeddings run on the VPS while the app tests on Vercel, so search
   queries need an authenticated embedding-service call from Vercel to the VPS.
6. Creator OAuth tokens at rest: encryption/storage rules unspecified.
7. D-010/D-022 still mention Whisper/transcription pending OPEN-001.
8. Guest rate-limit identity (IP-based) with no captcha (D-044) is a known abuse
   risk accepted at launch.

### OPEN-004 — Creator identity linking (deferred to Phase 2, 2026-12-31)
How a creator's Google/YouTube OAuth identity links to the GitHub-login user account
is decided in Phase 2. Candidates: GitHub account + connected Google channel
(recommended), or separate Google login for creators.
