<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# vid-rag-yt — Agent Rules

## Reading order (before writing any code)
1. `docs/DOCUMENTATION.md` — the specification. It wins over every other file on conflict.
2. `docs/TODO.md` — tasks by phase, each referencing its decision.
3. `docs/QUESTIONS.md` — the verbatim question/answer protocol behind each decision.
4. `README.md` and the code you are about to touch.

## Rules
- Nothing outside the approved decisions in `docs/DOCUMENTATION.md` gets built or
  interpreted. New decisions are numbered (D-###), recorded in DOCUMENTATION.md, and
  their question/options/answer recorded verbatim in QUESTIONS.md.
- Open items (OPEN-###) must be decided before the work that depends on them is built.
- Branch workflow: feature branches + pull requests into `main` (D-046). `main` is
  always deployable.
- Coding rules (D-055): TypeScript strict, no `any`, types in external files,
  mobile-first reusable components, Lucide icons only, Zod validation shared
  client+server, environment validated at boot, shadcn/ui components and theme
  tokens (no hand-rolled buttons/cards, no hardcoded palette colors).
- Every PR passes typecheck, lint, production build and core-flow tests (D-050).
- Secrets live only in environment variables — never in chat, docs, or the repo.
- YouTube data comes only from the official YouTube API (D-039); channels are
  indexed only when their owner connects via OAuth (D-040).
- The app must stay portable: no Vercel-only services (D-021).
