# vid-rag-yt — Question Protocol

Verbatim record of every specification question exactly as Primo read it, the clickable
options exactly as shown, Primo's answer verbatim, and the decision recorded from it.
DOCUMENTATION.md wins over this file on any conflict.

---

## Q-001 — What is vid-rag-yt, ultimately? (2026-12-31)

- **WDS first, architected to generalize later** *(my recommendation)* — launch focused on WDS, but data model and ingestion are source-agnostic, so adding another channel/blog later is configuration, not a rewrite.
- **Public product, WDS content only** — simpler and faster, but every generalization later means refactoring.
- **Personal tool just for me** — no public launch worries, rate limiting and abuse protection become almost unnecessary.
- **Platform for any channel/blog from day one** — biggest scope: multi-source ingestion, permissions, and legal questions from the start.

**Primo's answer:** Platform for any channel/blog from day one

**Recorded as D-001:** platform for any YouTube channel/blog from day one; WDS is seed
content, not a hardcoded special case; multi-source concerns are core requirements.

---

## Q-002 — Who can add a new source (channel/blog) to the platform? (2026-12-31)

- **Anyone can add, admin approves before ingestion** *(my recommendation)* — users suggest sources, you approve, then ingestion runs. Growth without surprise costs or junk content.
- **Only admin (me) adds sources** — full control over quality, rights and cost; growth depends entirely on you.
- **Anyone can add, ingestion starts immediately** — fastest growth, but anyone can burn your embedding/API budget and ingest content you may not want indexed.
- **Users add private sources to their own library** — each user builds their own searchable collection, invisible to others; this is a different product shape (personal libraries, per-user quotas).

**Primo's answer:** Anyone can add, admin approves before ingestion

**Recorded as D-002:** any logged-in user can propose a source; ingestion only after
admin approval (quality/rights/cost gate).

---

## Q-003 — What does the user search across? (2026-12-31)

- **Global search + source filter and source pages** *(my recommendation)* — one search across every approved source by default, with a filter to narrow to chosen source(s), and each source gets its own page (e.g. `/s/wds`) where search is scoped to it. Best discovery, and shareable per-creator links.
- **Global search across everything only** — simplest, matches your original single-page plan exactly; but as sources grow, results mix creators with no way to focus.
- **Search inside one chosen source only** — user picks a channel/blog first, then searches it. Clean and focused, but kills cross-source discovery, which is the platform's superpower.

**Primo's answer:** Global search + source filter and source pages

**Recorded as D-003:** global search by default, source filter, per-source pages with
scoped search.

---

## Q-004 — Which source types exist at launch? (2026-12-31)

- **YouTube channels + blogs, plus single videos/articles** *(my recommendation)* — a source is normally a channel or blog (kept in sync), but a single video or article URL can also be proposed/ingested through the same pipeline. Covers "just this one great video" without new architecture.
- **YouTube channels + blogs only** — exactly your original plan; cleanest model, single items wait until later.
- **Also playlists, podcasts/RSS and docs sites** — widest reach from day one, but each type adds its own ingestion, chunking and sync rules to specify and build.

**Primo's answer:** YouTube channels + blogs, plus single videos/articles

**Recorded as D-004:** channels + blogs kept in sync, plus single videos/articles via
the same pipeline.

---

## Q-005 — Who can search? (2026-12-31)

Your plan says GitHub login first, for tracking and rate limiting. The trade-off is growth: a login wall before the first search kills most casual visitors.

- **Guests get a few free searches, then login** *(my recommendation)* — e.g. 3–5 searches per day/IP, then GitHub login to continue. People feel the value before the wall; abuse is still capped (exact numbers decided later).
- **Login required for every search** — exactly your plan; maximum control and clean per-user rate limits, weakest first impression.
- **Search fully open, login only to propose sources** — maximum reach and SEO-friendly, but your embedding/search costs are exposed to bots and scrapers.

**Primo's answer:** Guests get a few free searches, then login

**Recorded as D-005:** a few free guest searches, then login required; exact allowance
decided with rate limits.

---

## Q-006 — Login methods? (2026-12-31)

Your plan says GitHub. That fits a dev audience (WDS), but a platform for *any* channel/blog will meet non-dev audiences too.

- **GitHub + Google login** *(my recommendation)* — covers developers and everyone else, no passwords to store or reset, both are one-tap OAuth.
- **GitHub only, as in the plan** — simplest, and GitHub accounts are harder to mass-create for abuse; but non-dev users hit a wall.
- **GitHub + Google + email/password** — maximum accessibility, but you own password security, resets, verification emails and credential-stuffing defense.

**Primo's answer:** GitHub only, as in the plan

**Recorded as D-006:** GitHub OAuth only at launch; user record kept provider-agnostic
for a possible later provider.

---

## Q-007 — Money: is there a paid tier? (2026-12-31)

Every search costs you an embedding call, every ingested video costs processing. This decides whether rate limits are just abuse protection or also a product boundary.

- **Free at launch, paid tier architected in** *(my recommendation)* — launch free with generous limits, but user plans/quotas exist in the data model from day one, so adding a paid tier (higher limits, priority ingestion of proposed sources, etc.) later is a switch, not a rebuild. No billing code at launch.
- **Completely free, no paid tier ever** — simplest product; you absorb all costs forever and limits exist only against abuse.
- **Paid tier from day one** — Stripe, plans, invoices, refunds and tax questions join the launch scope.

**Primo's answer:** Free at launch, paid tier architected in

**Recorded as D-007:** free at launch; plans/quotas in the data model from day one; no
billing code at launch.

---

## Q-008 — How fresh is the index? (2026-12-31)

When a channel uploads a new video or a blog publishes an article, how soon must it be searchable?

- **Check every source daily, plus manual re-sync** *(my recommendation)* — a scheduled daily sync per source catches new/changed/removed items; admin can force a re-sync anytime. Simple, cheap on API quota, fresh enough for learning content.
- **Near real-time: new video indexed within an hour** — polling every source hourly (or YouTube PubSubHubbub push where possible); more quota, more moving parts, fresher index.
- **Only manual: admin triggers every sync** — zero background cost, but the index silently goes stale whenever you forget.

**Primo's answer:** Near real-time: new video indexed within an hour

**Recorded as D-008:** new items searchable within one hour; mechanism decided in
architecture questions.

---

## Q-009 — Backfill depth (2026-12-31)

When a source is approved, how much of its history do we ingest? A big channel can mean thousands of videos and a serious embedding bill on day one.

- **Admin chooses depth per source at approval** *(my recommendation)* — at approval you pick: everything, last N items, or from a date. Full control of cost per source, default = everything.
- **Entire history, always — all videos/articles** — "all WDS videos" as your plan says, for every source. Complete index, unbounded first-ingestion cost.
- **Last 2 years / last 500 items per source** — predictable cost ceiling; older content simply never exists in search.

**Primo's answer:** Entire history, always — all videos/articles

**Recorded as D-009:** entire history ingested for every approved source; cost control
is the approval gate only.

---

## Q-010 — Video text source (2026-12-31)

Your plan chunks videos from captions, sentence by sentence. But captions vary: creator-uploaded (accurate), YouTube auto-captions (decent, messy punctuation), or none at all.

- **Captions first, Whisper transcription as fallback** *(my recommendation)* — prefer creator captions, then auto-captions; if a video has neither, download audio and transcribe with Whisper (local on your VPS or API — decided later). Complete coverage, cost only where needed.
- **Captions only — skip videos without them** — cheapest and simplest; caption-less videos are invisible in search (or indexed by title/description only).
- **Always transcribe with Whisper ourselves** — uniform quality and timestamps for every video, but you pay transcription for the entire history of every source, even when perfect captions exist.

**Primo's answer:** Captions first, Whisper transcription as fallback

**Recorded as D-010:** creator captions > auto-captions > Whisper transcription
fallback; Whisper hosting decided later.

---

## Q-011 — Languages (2026-12-31)

WDS is English, but a platform for any channel meets Bulgarian, German, Spanish… This choice directly constrains the embedding model.

- **Cross-language: BG query finds EN content** *(my recommendation)* — multilingual embedding model, so a question in Bulgarian retrieves the matching moment from an English video. This is a genuine superpower for your audience and costs nothing extra if chosen now; retrofitting means re-embedding everything.
- **Any language, search in the content's language** — sources in any language are welcome, but query and content must match languages to rank well.
- **English content and queries only** — simplest model choice, narrowest platform.

**Primo's answer:** Cross-language: BG query finds EN content

**Recorded as D-011:** cross-language retrieval required; embedding model must be
multilingual.

---

## Q-012 — When content changes or disappears (2026-12-31)

A video goes private/deleted, an article gets edited, a title changes. What does sync do?

- **Sync mirrors source: updates in, deletions out** *(my recommendation)* — edited items are re-chunked/re-embedded, deleted/private items and their chunks are removed from search. The index always reflects reality; also the legally safest posture.
- **Keep everything forever once ingested** — the index becomes an archive; results can point to dead videos and stale text.
- **Hide deleted, keep chunks for history** — deleted items vanish from search but data is retained (e.g. for restoring if the video returns); more states to manage.

**Primo's answer:** Sync mirrors source: updates in, deletions out

**Recorded as D-012:** sync mirrors the source; edits re-ingested, deletions removed.

---

## Q-013 — How do we discover a blog's articles? (2026-12-31)

YouTube has an API listing a channel's videos; blogs have no standard. This decides the crawler design.

- **Sitemap + RSS first, crawl as fallback** *(my recommendation)* — read `sitemap.xml` and the RSS/Atom feed for the article list and new-post detection; if neither exists, crawl internal links within the blog's domain/path. Works for almost every blog with minimal junk pages.
- **Crawl the blog from its homepage** — follow links like a search engine; no reliance on sitemap/feed, but tag pages, archives and pagination pollute the index unless filtered hard.
- **Admin provides the article list / URL pattern** — at approval you configure e.g. `blog.example.com/posts/*`; precise, but manual work per blog and new articles outside the pattern are missed.

**Primo's answer:** Sitemap + RSS first, crawl as fallback

**Recorded as D-013:** sitemap + RSS discovery, crawl fallback.

---

## Q-014 — Shorts, livestreams, premieres (2026-12-31)

"Entire history" (D-009) — does that include YouTube Shorts (under a minute, often no real captions), past livestreams (hours long, rambling), and premieres?

- **Include everything: Shorts, lives, premieres** — complete index, no exceptions; Shorts add many tiny chunks, long lives add expensive transcription/chunking.
- **Long-form videos only, skip Shorts** *(my recommendation)* — Shorts rarely contain searchable teaching depth and pollute results; finished livestreams/premieres count as normal videos once they're VODs with captions.
- **Admin toggles Shorts/lives per source** — at approval you decide per channel; flexible, one more setting to specify and build.

**Primo's answer:** Include everything: Shorts, lives, premieres

**Recorded as D-014:** all formats ingested, no exclusions.

---

## Q-015 — Video chunking (2026-12-31)

Your plan says sentence-by-sentence. A single sentence is often too little context to match a real question ("how do I center a div" vs. the sentence "…and then just use flexbox here"). Chunk size is the single biggest lever on search quality.

- **Sentence groups ~300 tokens with overlap** *(my recommendation)* — consecutive sentences merged into ~200–400-token chunks, snapped to sentence boundaries, small overlap between neighbors, each chunk keeps its start/end timestamps. Enough context to match, precise enough to deep-link.
- **Pure sentence-by-sentence chunks, as planned** — maximum timestamp precision, weakest semantic matching, and 10–20× more embeddings to pay for and search.
- **Fixed time windows, e.g. 60–90 seconds** — simple and predictable, but windows cut mid-thought and ignore topic boundaries.

**Primo's answer:** Sentence groups ~300 tokens with overlap

**Recorded as D-015:** ~300-token sentence-group chunks with overlap and timestamps.

---

## Q-016 — Article chunking (2026-12-31)

Your plan says chunk by heading hierarchy. Sections can be 50 words or 5,000 — and code blocks, lists and tables complicate splitting.

- **Heading hierarchy + size cap, heading path kept** *(my recommendation)* — chunk within each heading section, splitting long sections at paragraph boundaries around ~300–500 tokens (never splitting a code block), and every chunk stores its heading path ("CSS > Flexbox > Centering") for context and deep-linking to the heading anchor.
- **Whole heading section = one chunk, any size** — pure hierarchy as planned; huge sections dilute matching and can exceed embedding input limits.
- **Fixed ~300 tokens, headings ignored** — uniform with videos, but throws away the article's own structure and anchor deep-links.

**Primo's answer:** Whole heading section = one chunk, any size

**Recorded as D-016:** one heading section = one chunk; oversize handling asked in
Q-017 because embedding models have a hard input limit.

---

## Q-017 — Oversize sections (2026-12-31)

Embedding models have a maximum input (typically 512–8,192 tokens depending on model). A 5,000-word section literally cannot be embedded as one chunk. What happens then?

- **Split only when it exceeds the model limit** *(my recommendation)* — your rule stands for 99% of sections; only a section larger than the model's limit is split at paragraph boundaries into the fewest possible pieces, all keeping the same heading path and anchor.
- **Embed an LLM summary of oversize sections** — the chunk stays "one", but what gets embedded is a generated summary, not the author's words; adds LLM cost and summary quality risk.
- **Truncate oversize sections to the limit** — embed only the beginning; everything past the limit is unsearchable.

**Primo's answer:** Embed an LLM summary of oversize sections

**Recorded as D-017:** oversize sections embed an LLM summary; an LLM is now part of
ingestion.

---

## Q-018 — Embedding model (2026-12-31)

Must be multilingual (D-011). This is the heart of search quality, and changing it later means re-embedding the entire index.

- **Local multilingual model on my VPS (e.g. bge-m3)** *(my recommendation)* — strong cross-language model, zero per-search/per-chunk API cost, data stays on your infrastructure, matches your local-AI direction on the other projects. Cost: your VPS CPU/GPU does the work, and backfilling a huge channel takes as long as it takes.
- **Embedding API (OpenAI / Voyage / Cohere)** — top quality, fast bulk ingestion, no hardware load; but every chunk and every search is a paid call forever, and a provider change = full re-embed.
- **Decide after a quality benchmark on WDS data** — ingest a sample of WDS, test both routes with real BG/EN queries, then pick with evidence. Slower start, best-grounded decision.

**Primo's answer:** Local multilingual model on my VPS (e.g. bge-m3)

**Recorded as D-018:** local multilingual embedding model on the VPS; exact model in
architecture questions.

---

## Q-019 — Vector database (2026-12-31)

Where chunks + embeddings live, alongside content, users, rate limits and search history from your plan.

- **PostgreSQL + pgvector on my VPS** *(my recommendation)* — one database for everything: relational data and vectors together, filters (source, date, type) in the same query as similarity, transactions keep chunks and content consistent. Same stack as your other projects. Scales fine to millions of chunks.
- **Dedicated vector DB (Qdrant) on my VPS** — faster pure vector search and richer vector features (hybrid sparse+dense built in), but now two systems to keep in sync: Postgres for users/content, Qdrant for chunks.
- **Managed vector DB (Pinecone / Turbopuffer)** — zero ops, scales effortlessly; monthly cost, data leaves your infrastructure, and filtering joins get awkward.

**Primo's answer:** (pasted the beginning of a Neon connection string — value not
recorded; he was told never to paste credentials in chat)

## Q-019 (continued) — Vector database

Reading your intent, though: you already have a **Neon** database ready for this project. That answers Q-019 in a fourth way I didn't list — managed PostgreSQL (Neon supports pgvector), instead of Postgres on your VPS. That also hints the app itself may live on Vercel, as your plan's Vercel Workflows suggest — we'll settle hosting in its own question.

Confirm for the record:

- **Yes — Neon PostgreSQL + pgvector** — managed Postgres, pgvector for embeddings, branching for dev/preview; data lives at Neon, and your local embedding model on the VPS would write to it over the network.
- **No — PostgreSQL + pgvector on my VPS** — everything self-hosted, as I recommended.
- **Dedicated vector DB (Qdrant) on my VPS** — separate vector system next to Postgres.

**Primo's answer:** Yes — Neon PostgreSQL + pgvector

**Recorded as D-019:** Neon PostgreSQL + pgvector for everything; connection string
only in env vars.

---

## Q-020 — Where does everything run? (2026-12-31)

Now the hosting picture has to fit together: Neon DB, local embeddings on your VPS (D-018), Whisper fallback, an LLM for summaries, and your plan's Vercel Workflows.

- **Hybrid: app on Vercel, AI workers on my VPS** *(my recommendation)* — Next.js app + Vercel Workflows for durable ingestion orchestration, as planned; heavy/local work (embeddings, Whisper, summary LLM) runs as workers on your VPS writing to Neon. Best of both, but two environments to deploy and secure.
- **Everything on my VPS, no Vercel** — app, workers and queues self-hosted like your other projects; Vercel Workflows replaced by a queue/worker system we specify; Neon stays as the DB.
- **Everything on Vercel, AI via APIs** — simplest ops, but it contradicts D-018 (local embeddings) and makes Whisper/LLM paid APIs.

**Primo's answer:** test on vercel so you can see them  - then migrate on my vps

**Recorded as D-020:** test on Vercel first, then migrate to Primo's VPS; Neon DB and
VPS-local AI either way; portability rules in Q-021.

---

## Q-021 — Portability rule (2026-12-31)

That raises the lock-in question, because your plan names **Vercel Workflows** for durable ingestion — that service does not exist on your VPS.

- **Portable from day one, no Vercel-only services** *(my recommendation)* — ingestion jobs run on a queue/worker design that works identically on Vercel (test) and your VPS (production); migration becomes a deploy change, not a rewrite. We give up Vercel Workflows' built-in durability and build retries/idempotency ourselves — which we need anyway for the VPS.
- **Use Vercel Workflows now, replace at migration** — fastest test phase with durable workflows as planned; the ingestion orchestration gets rewritten during migration.
- **Stay on Vercel if it works well** — migration is optional, decided by cost/performance after testing.

**Primo's answer:** Portable from day one, no Vercel-only services

**Recorded as D-021:** no Vercel-only services; supersedes Vercel Workflows in the
original plan.

---

## Q-022 — Job queue for ingestion (2026-12-31)

Backfilling entire histories (D-009), hourly freshness (D-008), retries on failure — all of it runs as background jobs, on Vercel for testing and your VPS later.

- **Postgres job queue in Neon (pg-boss style)** *(my recommendation)* — jobs live in the same Neon Postgres: no new service, transactional with the data they process, identical on Vercel and VPS, built-in retries/scheduling. Workers poll the queue from wherever they run.
- **Redis + BullMQ** — battle-tested, richer features (rate limiting, priorities, dashboards); but another service to host and pay for in both environments, and job state lives apart from your data.
- **Custom jobs table, hand-rolled workers** — full control, zero dependencies; we re-implement locking, retries, backoff and dead-letter handling ourselves, and every bug is ours.

**Primo's answer:** Postgres job queue in Neon (pg-boss style)

**Recorded as D-022:** Postgres job queue in Neon.

---

## Q-023 — Ranking method (2026-12-31)

Your plan embeds the query and searches vectors. Pure vectors are great at meaning ("center a div") and weak at exact terms ("useEffect", error codes, names) — exactly what developers search.

- **Hybrid: vector + keyword, fused ranking** *(my recommendation)* — pgvector similarity plus Postgres full-text search over chunk text/titles, merged with reciprocal rank fusion. Meaning *and* exact terms, all inside Neon, no new service.
- **Pure vector similarity, as planned** — simplest; exact-term queries can miss the obvious result.
- **Hybrid + local reranker model** — retrieve top ~50 hybrid, rerank with a local cross-encoder on your VPS for the sharpest top-10; best quality, more latency and one more model to run.

**Primo's answer:** Hybrid: vector + keyword, fused ranking

**Recorded as D-023:** hybrid vector + keyword ranking with rank fusion.

---

## Q-024 — What is one result? (2026-12-31)

Search matches chunks, but your plan shows results with image, title, description, match %. One video can match in five places.

- **One card per video/article, best moment shown** *(my recommendation)* — results deduplicated by item; the card shows the best-matching moment (timestamp/heading + snippet) and opens there. Clean list, matches your plan.
- **One card per matching chunk/moment** — every matching moment is its own result; precise, but one long video can flood the whole first page.
- **Item cards, expandable to all matching moments** — deduplicated cards that expand to list every matching timestamp/heading in that item. Most informative, more UI to build.

**Primo's answer:** One card per video/article, best moment shown

**Recorded as D-024:** one card per item with best moment.

---

## Q-025 — Clicking a result (2026-12-31)

Your plan opens the result in a new page at the location where the topic is covered.

- **Open source at exact moment, new tab** *(my recommendation)* — YouTube link with `&t=` timestamp, article link with heading anchor, in a new tab. Zero legal grey area, creator gets the view, exactly your plan.
- **Embedded player / reader inside our site** — YouTube embed starting at the timestamp, article text rendered by us. Users stay on your platform; article re-rendering raises copyright questions.
- **Our detail page first, then source link** — an item page on vid-rag-yt with metadata, matching moments, transcript/sections, then out to the source. Richest experience and SEO surface, most to build.

**Primo's answer:** Open source at exact moment, new tab

**Recorded as D-025:** click opens source at exact moment in a new tab.

---

## Q-026 — Is there an AI answer, or search only? (2026-12-31)

The name says RAG, but your plan is pure search: query → ranked results → source. An LLM is already in ingestion for summaries (D-017), so generation is available if you want it.

- **Search only, no AI answer — as planned** *(my recommendation for launch)* — fast, cheap, no hallucination risk, creators get the traffic. The architecture doesn't block adding answers later.
- **AI answer summary above results, with citations** — a short generated answer grounded in the top chunks, each claim citing its moment; results below. The "wow" feature, but every search now costs an LLM call and needs quality guardrails.
- **Full chat with the library (RAG chat)** — conversational follow-ups over all sources; biggest build, biggest cost per user, furthest from the plan.

**Primo's answer:** Search only, no AI answer — as planned

**Recorded as D-026:** search only at launch; no AI answer/chat.

---

## Q-027 — Search allowances (2026-12-31)

Guests get a few free searches (D-005), logged-in users get more, paid tier later gets most (D-007). Since embeddings run locally (D-018), a search costs you compute, not API money — limits are mainly anti-abuse.

- **Guest 5/day, logged-in 100/day** *(my recommendation)* — enough to fall in love as a guest, generous for real users, still a hard ceiling against scrapers. Plus a per-minute burst limit on top (decided in architecture).
- **Guest 3/day, logged-in 50/day** — tighter; pushes login sooner, risks annoying power users.
- **Guest 10/day, logged-in unlimited** — maximum goodwill; a logged-in scraper can hammer your VPS embedding model without a daily cap.

**Primo's answer:** Guest 5/day, logged-in 100/day

**Recorded as D-027:** guest 5/day, logged-in 100/day, burst limit on top.

---

## Q-028 — Search history (2026-12-31)

Your plan stores "historical search information". Stored *how*, and who sees it?

- **History per user, visible and deletable** *(my recommendation)* — logged-in users see their past searches (re-run in one click) and can delete them; you get aggregate analytics (top queries, zero-result queries — gold for improving the index). Privacy-clean because users control it.
- **Anonymized analytics only, no per-user history** — queries stored without who asked; you still learn what people search, users get no history feature.
- **Store nothing about searches** — maximum privacy, zero insight into what users want or fail to find.

**Primo's answer:** History per user, visible and deletable

**Recorded as D-028:** per-user visible/deletable history plus aggregate analytics.

---

## Q-029 — Source proposal flow (2026-12-31)

Anyone proposes, you approve (D-002). What exactly does proposing look like?

- **URL + why, status tracked, duplicates merged** *(my recommendation)* — user pastes a channel/blog/video/article URL plus a short "why this source"; the system detects the type and shows a preview (name, avatar, item count estimate) before submit; proposing an already-known source merges into the existing proposal instead of duplicating; proposer sees status: pending → approved/ingesting → live, or rejected with reason.
- **URL only, admin sees a simple queue** — minimal form, minimal build; you research every proposal yourself, proposers hear nothing back.
- **URL + category/language, public voting** — proposals are public and users vote; you approve by demand. Community-driven, but adds public pages, vote abuse and moderation.

**Primo's answer:** URL + why, status tracked, duplicates merged

**Recorded as D-029:** URL + why, preview, duplicate merging, status tracking with
rejection reasons.

---

## Q-030 — Creator rights (2026-12-31)

We index other people's videos and articles (transcripts/chunks stored in Neon, snippets shown, clicks go to the source). What's the policy when a creator objects?

- **Index public content, clear creator opt-out** *(my recommendation)* — public content is indexed with attribution and traffic sent to the creator; a visible opt-out/takedown process removes a source and all its chunks promptly on verified request, and blocked sources can't be re-proposed. This is how search engines operate.
- **Creator permission required before ingestion** — safest legally, but growth crawls: every source needs outreach and a yes before it exists.
- **Index anything, handle complaints case by case** — no stated policy; first angry creator becomes a public fight with no process to point to.

**Primo's answer:** Index public content, clear creator opt-out

**Recorded as D-030:** index public content with attribution; verified opt-out removes
source + chunks; blocklist against re-proposal.

---

## Q-031 — Admin panel scope (2026-12-31)

You're the approver (D-002), so admin is your cockpit.

- **Full admin: proposals, sources, jobs, users, stats** *(my recommendation)* — proposal queue with preview/cost estimate, source management (pause, re-sync, remove, blocklist), ingestion job monitor with failures/retry, user list with usage and ban, search analytics (top/zero-result queries). Everything the decisions so far imply, in one place.
- **Minimal admin: approve/reject + source list** — just the gate; jobs and users managed by hand when something breaks.
- **No admin UI, I manage via database/scripts** — fastest to launch, painful the first time a backfill fails at 3 a.m.

(Primo asked how many questions there are; Muse estimated ~60 total, ~30 done, and
listed the remaining sections. Q-031 was then re-presented unchanged.)

**Primo's answer:** Full admin: proposals, sources, jobs, users, stats

**Recorded as D-031:** full admin panel.

---

## Q-032 — Who is admin? (2026-12-31)

- **Sole admin: me, via GitHub login allowlist** *(my recommendation for launch)* — your GitHub account (named in an env var) is the only admin; simple and safe.
- **Roles: admin + moderators** — you can grant moderator rights (approve proposals, manage sources) without giving away everything; useful once proposals grow.
- **Admin + AI agents via MCP/API** — like goldstandART: you and your AI agents administer through an MCP/API interface with full control. Powerful, and I can then run the proposal queue and job monitor with you.

**Primo's answer:** Sole admin: me, via GitHub login allowlist

**Recorded as D-032:** sole admin, GitHub allowlist env var.

---

## Q-033 — Notifications (2026-12-31)

A proposal waits for your approval, a backfill fails, a proposer's source goes live. Who hears about it, and how?

- **Email admin on proposals/failures, in-app for users** *(my recommendation)* — you get an email for new proposals and failed jobs (the two things only you can act on); proposers see status changes in-app (D-029). Needs a transactional email sender — small, standard.
- **In-app notifications only, no email** — everything waits until you open the admin panel; a proposal can sit for days unnoticed.
- **No notifications at all** — status pages exist, nobody is told anything.

**Primo's answer:** Email admin on proposals/failures, in-app for users

**Recorded as D-033:** admin email for proposals/failures; in-app for users.

---

## Q-034 — Homepage (2026-12-31)

Your plan is a single page with a search bar, results below. What else is on it before the first search?

- **Search hero + sources showcase + examples** *(my recommendation)* — big search box, example queries to tap ("how to center a div", in BG and EN to show off cross-language), and a showcase of indexed sources with item counts linking to source pages. Visitors instantly get what it is and what's inside.
- **Pure minimal: logo + search box only** — Google-style emptiness; elegant, but a first-time visitor has no idea what to type or what's indexed.
- **Search hero + trending searches + stats** — social proof from real usage; needs traffic before it looks alive, and trending queries need moderation thought.

**Primo's answer:** Search hero + sources showcase + examples

**Recorded as D-034:** search hero + examples + sources showcase.

---

## Q-035 — Filters and sorting (2026-12-31)

Beyond the source filter (D-003), what can users narrow by?

- **Filters: source, type, date, language + sort** *(my recommendation)* — source(s), videos/articles/both, published date range, content language; sort by relevance (default) or newest. Covers real needs without clutter.
- **Source filter only, relevance sort only** — minimal UI; a user who wants "recent videos only" is stuck.
- **Full filters + duration + saved filter presets** — adds video duration ranges and per-user saved presets; power-user territory, more UI and state.

**Primo's answer:** Filters: source, type, date, language + sort

**Recorded as D-035:** source/type/date/language filters; relevance/newest sort.

---

## Q-036 — Interface language (2026-12-31)

Search itself is cross-language (D-011) — what about the UI text?

- **English + Bulgarian UI** *(my recommendation)* — your two audiences from day one, `/en` + `/bg` routes like your other projects, language switcher in the nav. Every string translated twice, forever — manageable at this product's size.
- **English UI only** — one language to maintain; Bulgarian users still search in Bulgarian, UI stays English.
- **Auto-detect language, many UI languages** — browser-language detection with a growing translation list; each new language is a maintenance commitment.

**Primo's answer:** English + Bulgarian UI

**Recorded as D-036:** EN + BG UI, `/en` + `/bg` routes.

---

## Q-037 — Design system (2026-12-31)

The repo is a bare Next.js + Tailwind 4 scaffold — no components yet.

- **shadcn/ui + Tailwind, mobile-first, dark/light** *(my recommendation)* — your established pattern from BookoCash and goldstandART: shadcn components, theme tokens, Lucide icons, mobile-first, dark/light toggle. Fast, consistent, proven in your hands.
- **Custom design system from scratch** — a unique identity for vid-rag-yt, at the cost of building and maintaining every component yourself.
- **Minimal styling, function first** — ship the engine ugly, design later; risks "later" never coming and first impressions suffering.

**Primo's answer:** shadcn/ui + Tailwind, mobile-first, dark/light

**Recorded as D-037:** shadcn/ui + Tailwind, mobile-first, dark/light, Lucide.

---

## Q-038 — ORM + auth library (2026-12-31)

GitHub OAuth only (D-006), Neon Postgres (D-019). Note: pgvector similarity queries are raw SQL in every ORM — that part is equal.

- **Prisma + Better Auth, like my other projects** *(my recommendation)* — BookoCash runs Better Auth, goldstandART runs Prisma; you know both, migrations and patterns carry over.
- **Drizzle + Better Auth** — lighter, SQL-close, excellent Neon serverless support and first-class pgvector types; a new ORM for you to learn.
- **Prisma + Auth.js (NextAuth)** — the classic Next.js pairing; Auth.js is mature but its adapter model is heavier than Better Auth for a single provider.

**Primo's answer:** Drizzle + Better Auth

**Recorded as D-038:** Drizzle + Better Auth.

---

## Q-039 — YouTube data access (2026-12-31)

A hard fact first — the official YouTube API **cannot download captions** for videos you don't own (caption download requires the channel owner's OAuth). Your plan says "YouTube API for videos", so this needs a real decision.

- **Hybrid: YouTube API for discovery, yt-dlp for captions** *(my recommendation)* — API lists channel uploads, metadata, thumbnails, durations within the 10,000 units/day free quota; yt-dlp fetches caption tracks (and audio for Whisper fallback). Each tool does what it's allowed/able to do.
- **Official YouTube API only** — clean and ToS-pure, but no captions for other people's videos means *every* video goes through Whisper transcription — slow and expensive at entire-history scale (D-009).
- **yt-dlp for everything, no API key** — no quota limits and captions included; but scraping breaks when YouTube changes things, and it's against YouTube's ToS.

**Primo's answer:** Official YouTube API only

**Recorded as D-039:** official YouTube API only. This contradicts D-010 (captions
first) because the API gives neither captions nor audio for non-owned videos;
resolution asked in Q-040.

---

## Q-040 — Where does video text come from, API-only? (2026-12-31)

**D-039 recorded:** official YouTube API only. But Primo, this collides head-on with **D-010** (captions first, Whisper fallback): the official API gives us **neither captions nor audio** for other people's videos. Without one of those, there is no transcript to chunk — the core of the product. This must be resolved now, not discovered during building.

- **Creators connect channel via OAuth to grant captions** — a channel becomes fully indexed only when its owner connects it and grants caption access through the official API. 100% ToS-clean and turns the platform into a creator tool; but WDS won't be indexed until Kyle connects, and "any channel" (D-001) becomes "any channel whose owner joins".
- **Reconsider: hybrid API + yt-dlp captions** — reverse D-039 to my original recommendation; captions work for any public channel today, with ToS grey area on the caption fetch.
- **Index metadata + description only, no transcripts** — title/description/tags search only; no moments, no timestamps, and the product loses its soul.

**Primo's answer:** Creators connect channel via OAuth to grant captions

**Recorded as D-040:** creator OAuth connection grants captions; amends D-001, D-002,
D-009, D-010 as written in DOCUMENTATION.md. Whisper audio source still open (Q-041).

---

## Q-041 — Videos without captions in a connected channel (2026-12-31)

**D-040 recorded** — and I've swept the amendments into the spec: "any channel" now means any channel whose owner connects; proposals become invitations needing your approval *and* creator connection; entire-history applies once connected. Blogs stay indexable without connection (opt-out per D-030).

One loose end from D-010: **Whisper fallback has no audio source** — the API doesn't give audio either, even to the owner.

- **No Whisper: caption-less = metadata only** *(my recommendation)* — those videos are indexed by title/description only and marked as such; everything stays 100% official-API. Most teaching channels have auto-captions at minimum, so this is a small minority.
- **Creator uploads audio/transcript for those videos** — the creator dashboard offers upload for caption-less items; complete coverage, extra creator friction.
- **Keep Whisper via yt-dlp audio for connected channels** — audio fetched with yt-dlp only for channels whose owner consented; consent makes it defensible, but it reintroduces the tool D-039 excluded.

**Primo's answer:** We decide later!

**Recorded as OPEN-001:** deferred by Primo; must be decided before ingestion build.

---

## Q-042 — What is indexed on launch day? (2026-12-31)

Channels need their owner to connect (D-040); blogs don't.

- **Launch with WDS blog + invite Kyle to connect** *(my recommendation)* — the WDS blog articles are indexable immediately; Kyle gets a personal invitation to connect the channel, with the blog results as proof it works. Launch doesn't wait on anyone.
- **Launch with blogs + my own channel connected** — you connect your own channel first as the reference creator, plus seed blogs; WDS invited after.
- **Wait for several creators before public launch** — private beta until a handful of channels are connected; strongest first impression, slowest launch, and creators join platforms that already look alive.

(Primo asked again how many questions there are; Muse reported 40 decisions + 1 open,
~60 total estimated, and re-presented Q-042 unchanged.)

**Primo's answer:** Launch with blogs + my own channel connected

**Recorded as D-041:** launch with seed blogs + Primo's own connected channel.

---

## Q-043 — Creator dashboard (2026-12-31)

After connecting, what does a creator get?

- **Creator dashboard: stats, sync status, controls** *(my recommendation)* — indexed items/chunks, last sync + freshness, searches and clicks their content received, pause/resume indexing, disconnect (removes everything), source-page preview. Enough to trust and value the platform.
- **Minimal: connect/disconnect + status only** — creators connect and forget; no reason to ever come back.
- **Full creator studio: analytics + customization** — top queries, click-through per video, source-page branding, featured items; a product inside the product.

**Primo's answer:** Creator dashboard: stats, sync status, controls

**Recorded as D-042:** creator dashboard with stats, sync status and controls.

---

## Q-044 — Exact embedding model (2026-12-31)

Local and multilingual (D-011, D-018). Changing later = re-embedding everything, so this one matters.

- **bge-m3 (1024-dim, multilingual, hybrid-ready)** *(my recommendation)* — top-tier cross-language retrieval, 8,192-token input (helps those whole-section article chunks, D-016), dense + sparse + multi-vector in one model if we ever want it, runs well on CPU for query-time and in batches for ingestion.
- **multilingual-e5-large** — also strong and proven, 512-token input limit (oversize sections hit D-017 summaries far more often), needs query/passage prefixes handled correctly.
- **Benchmark both on WDS blog, then decide** — embed a WDS sample with each, run real BG/EN test queries, pick by measured quality. A day of work for the most permanent decision in the system.

**Primo's answer:** we decide later!

**Recorded as OPEN-002:** deferred by Primo; candidates preserved.

---

## Q-045 — Summary LLM runtime (2026-12-31)

Oversize article sections get an LLM summary embedded (D-017). Where does that LLM run?

- **Local LLM on my VPS (llama.cpp)** *(my recommendation)* — consistent with local embeddings (D-018) and your goldstandART direction; summaries are batch work, latency doesn't matter, zero per-call cost.
- **LLM API for summaries only** — best summary quality, tiny volume (only oversize sections); a paid dependency and content leaves your infrastructure.
- **Decide together with embedding model** — park it in the same later decision session as OPEN-002.

**Primo's answer:** Decide together with embedding model

**Recorded as OPEN-003:** deferred, linked to OPEN-002.

---

## Q-046 — Public API / MCP (2026-12-31)

Can others build on vid-rag-yt search?

- **No public API at launch, architected for later** *(my recommendation)* — internal API cleanly separated so a public one can be exposed with keys/quotas later (fits the paid-tier architecture, D-007); launch scope stays focused.
- **Public search API with API keys at launch** — developers integrate your search into their apps; adds key management, docs, abuse surface and support from day one.
- **MCP server so AI agents can search the library** — any AI assistant can query your index as a tool; very 2026, and a differentiator, but a new surface to secure and rate-limit.

**Primo's answer:** not now!

**Recorded as D-043:** no public API/MCP at launch; internal API kept separable.

---

## Q-047 — Abuse protection (2026-12-31)

Guest searches (5/day) and proposal forms are bot magnets; every fake search burns your VPS embedding compute.

- **Bot protection + burst limits + ban tools** *(my recommendation)* — invisible bot check (e.g. Turnstile) on guest search and proposals, per-minute burst limits on top of daily allowances (D-027), IP/account bans in admin (D-031). Strong without annoying real users.
- **Rate limits only, no captcha** — simplest; determined bots rotate IPs and eat guest quota/compute.
- **Full anti-abuse: captcha, fingerprinting, WAF** — maximum defense; more friction, more services, more false positives blocking real users.

**Primo's answer:** Rate limits only, no captcha

**Recorded as D-044:** rate limits + bans only; no captcha.

---

## Q-048 — Privacy/legal basics (2026-12-31)

You store GitHub identities, search history (D-028), creator OAuth tokens, and other people's content chunks. You're in the EU.

- **Privacy/terms pages + account deletion at launch** *(my recommendation)* — privacy policy and terms in EN+BG, self-service account deletion (removes user, history, proposals; creator disconnect removes content per D-042), data export on request. The minimum credible posture, built once.
- **Minimal: privacy page only** — a policy page, deletion handled manually by you on request.
- **Legal pages later, after launch** — fastest, but the first creator you invite will look for exactly these pages before connecting their channel.

**Primo's answer:** Minimal: privacy page only

**Recorded as D-045:** privacy page only at launch; manual deletion on request.

---

## Q-049 — Branch workflow (2026-12-31)

You're currently on `feature/update-project`. How do we work in this repo? (Each of your projects has its own rule, so I'm not assuming.)

- **Work only on main, like goldstandART** — everything lands on `main`, Vercel deploys it for testing, you pull and test locally. Fastest loop; `main` must always build.
- **Feature branches + PRs into main** — each piece on its own branch, merged via pull request; cleaner history and review, more ceremony for a two-person team.
- **Test branches, merge when ready, like BookoCash** — I build on `test/*` branches, you test, we merge to `main` together when a piece is proven.

**Primo's answer:** Feature branches + PRs into main

**Recorded as D-046:** feature branches + PRs into main.

---

## Q-050 — Repo visibility (2026-12-31)

It's public right now — the only public repo on your account. Your other two products are private.

- **Make the repo private** *(my recommendation)* — consistent with BookoCash/goldstandART; spec, prompts and architecture stay yours while the product is unlaunched. (Also proves my GitHub App access the moment I can still read it.)
- **Keep it public, open source** — transparency as marketing, community contributions possible; competitors read your roadmap in `docs/`.
- **Private now, open source after launch** — build in private, open it when there's a product to show.

**Primo's answer:** Keep it public, open source

**Recorded as D-047:** public open-source repo.

---

## Q-051 — License (2026-12-31)

Public without a license legally means "all rights reserved" — nobody may reuse it. Pick the terms:

- **AGPL-3.0 — forks must stay open** *(my recommendation)* — anyone can self-host and modify, but if they run a modified version as a public service, they must publish their changes. Protects your hosted product from a closed-source clone while staying truly open.
- **MIT — anyone can use it for anything** — maximum adoption, including a company launching your exact product closed-source.
- **Apache-2.0 — permissive + patent grant** — MIT-like freedom with explicit patent protection; same clone risk.

**Primo's answer:** MIT — anyone can use it for anything

**Recorded as D-048:** MIT license.

---

## Q-052 — Name and domain (2026-12-31)

"vid-rag-yt" describes the tech, not the benefit — and since D-040 it's not only YouTube and not only RAG-search either.

- **vid-rag-yt is a working name, brand later** *(my recommendation)* — repo keeps the name; product name/domain decided before public launch, when we know what creators respond to. Nothing in code hardcodes the brand.
- **Keep vid-rag-yt as the product name** — honest, developer-flavored, matches the repo; domain would be something like vid-rag-yt.com.
- **Brainstorm name + domain now** — we spend a round on names and check domain availability before building, so branding is baked in from the first screen.

**Primo's answer:** vid-rag-yt is a working name, brand later

**Recorded as D-049:** working name; brand/domain before public launch.

---

## Q-053 — Testing and CI (2026-12-31)

Feature branches + PRs (D-046) beg the question what a PR must pass. Note: I can't push `.github/workflows/` files through the GitHub App — you'd commit the CI workflow file yourself, like on goldstandART.

- **Typecheck+lint+build+core-flow tests in CI** *(my recommendation)* — every PR runs typecheck, lint, production build, plus integration tests for the core flows (ingestion chunking, hybrid search ranking, rate limits, proposal approval). The goldstandART D-251 lesson, applied from day one.
- **Typecheck+lint+build only** — fast CI, no test maintenance; regressions in ranking/chunking ship silently.
- **Full test suite incl. e2e before launch** — browser end-to-end tests on top; strongest safety, slowest build-out.

**Primo's answer:** Typecheck+lint+build+core-flow tests in CI

**Recorded as D-050:** CI with typecheck/lint/build/core-flow tests.

---

## Q-054 — Build phases (2026-12-31)

How do we sequence the build?

- **Phased: core search first, then platform** *(my recommendation)* — Phase 1: foundation (auth, DB, design system, i18n) + blog ingestion + hybrid search UI on Vercel with seed blogs. Phase 2: creator connect (YouTube OAuth, captions, dashboard) + your channel. Phase 3: proposals, admin, rate limits/history polish. Phase 4: VPS migration + brand/launch. Each phase testable live.
- **Build everything, then launch once** — complete product before anyone sees it; longest time to first feedback, biggest integration risk at the end.
- **MVP blogs-only, creators in phase 2** — public launch on blogs alone first; creator platform follows once search is proven.

**Primo's answer:** Phased: core search first, then platform

**Recorded as D-051:** four phases, core search first.

---

## Q-055 — Results count and match % (2026-12-31)

Your plan shows a match % on every result. With hybrid ranking (D-023), that number needs an honest definition.

- **Top 20, load-more button, match % = similarity** *(my recommendation)* — 20 cards, "load more" for the next 20; match % is the best chunk's vector similarity scaled to percent (ranking itself stays hybrid). Honest, explainable, matches your plan.
- **Top 10 only, no pagination** — search-engine confidence: if it's not in the top 10, it doesn't exist. Simpler, but deep results are unreachable.
- **Infinite scroll, no match % shown** — modern feed feel, drops the match % from your plan; harder to share/bookmark a results position.

**Primo's answer:** Top 20, load-more button, match % = similarity

**Recorded as D-052:** top 20 + load more; match % = best-chunk similarity.

---

## Q-056 — SEO (2026-12-31)

Source pages (D-003) are shareable creator links — should Google index them?

- **Source pages indexable, search results noindex** *(my recommendation)* — homepage and `/s/<slug>` pages are public, indexable, with proper metadata/OG images (creator avatar, item counts); search-result URLs stay noindex to avoid thin/duplicate pages. Creators get discoverability, you get clean SEO.
- **Everything indexable incl. search pages** — maximum surface; Google may index junk query pages and it can look spammy.
- **Nothing indexable until brand launch** — invisible during Vercel testing and early phases; flip the switch at Phase 4 launch (D-051).

**Primo's answer:** Source pages indexable, search results noindex

**Recorded as D-053:** source pages indexable; search noindex.

---

## Q-057 — Product analytics (2026-12-31)

Beyond search analytics in admin (D-031), do we track visits/funnels?

- **Privacy analytics (Plausible/Umami style)** *(my recommendation)* — cookieless pageview/referrer stats, no consent banner needed, portable to your VPS later (self-hostable). Fits the open-source, privacy-page-only posture.
- **Vercel Analytics while on Vercel** — one-click during testing; another thing to replace at VPS migration (D-020/D-021 portability says avoid).
- **No analytics beyond our own DB stats** — searches, clicks, proposals and users are already in Neon; pageviews stay unknown.

**Primo's answer:** Privacy analytics (Plausible/Umami style)

**Recorded as D-054:** privacy analytics, self-hostable.

---

## Q-058 — Coding rules (2026-12-31)

What standards does code in this repo follow?

- **Same rules as goldstandART** *(my recommendation)* — TypeScript strict, no `any`, types in external files, mobile-first reusable components, Lucide icons only, Zod validation shared client+server, env validated at boot. Proven rules, zero new decisions needed.
- **Relaxed: strict TS only, rest flexible** — faster writing, less consistency; open-source contributors face fewer barriers.
- **Stricter: + Zod everywhere + toast system** — goldstandART rules plus its top-right toast-with-progress-bar directive for every user action.

**Primo's answer:** Same rules as goldstandART

**Recorded as D-055:** goldstandART coding rules apply.

---

## Q-059 — Documentation in the repo (2026-12-31)

I've been recording specification, verbatim protocol and TODO locally. The repo is public open source (D-047) — do the docs live there?

- **Full docs in repo: spec, protocol, TODO, agent rules** *(my recommendation)* — `docs/DOCUMENTATION.md`, `docs/QUESTIONS.md`, `docs/TODO.md`, plus agent rules with reading order and "specification wins" precedence, exactly like goldstandART. Open-source contributors (and future AI agents) see not just what, but why.
- **Specification only in repo** — decisions public, question protocol and TODO stay local.
- **Keep docs outside the public repo** — code is open, thinking is private; contributors guess at intent.

**Primo's answer:** Full docs in repo: spec, protocol, TODO, agent rules

**Recorded as D-056:** full docs in the public repo.

---

## Q-060 — Creator identity (2026-12-31)

Users log in with GitHub (D-006), creators connect Google OAuth (D-040). How they link is undecided.

- **Creator = GitHub account + connected Google channel** *(my recommendation)* — one account type; a logged-in user connects their YouTube channel to it and becomes a creator. Simple model, dashboard lives in the same account.
- **Creators log in with Google, users with GitHub** — two login paths by role; creators without GitHub are welcome, but account linking/merging questions follow.
- **Decide in Phase 2** — Phase 1 is blogs + search, creators arrive in Phase 2 anyway.

**Primo's answer:** Decide in Phase 2

**Recorded as OPEN-004:** deferred to Phase 2.
