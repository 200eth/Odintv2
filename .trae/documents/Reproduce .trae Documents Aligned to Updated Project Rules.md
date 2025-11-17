## Goal
- Regenerate and align `.trae/documents` to reflect the freshly restarted project and the current rules in `.trae/rules/project_rules.md`.

## Inputs
- `c:\Users\User\Documents\trae_projects\Odint\.trae\rules\project_rules.md`
- Existing doc: `c:\Users\User\Documents\trae_projects\Odint\.trae\documents\Odint Lucent Enterprise Website (Next.js).md`

## Deliverables (Docs in `.trae/documents/`)
- `Odint Lucent Enterprise Website (Next.js).md` (updated)
  - Strict IA overview (Solutions 22, Industries 12), routing model, content ingestion source mapping
  - Post‑restart baseline (Next.js 16, React 19, TS, Tailwind, React Compiler)
  - Phases and acceptance criteria aligned to rules (WCAG/SEO/performance/legal)
- `Project Rules Quick Reference.md` (new)
  - Concise, actionable checklist mirroring the rules: clarity, simplicity, structure, environment safety, reuse, change management, commenting
  - Links to implementation steps and verification points
- `Implementation Plan.md` (new)
  - Step‑by‑step mapping from rules → concrete tasks (IA scaffolding, content ingestion from PDF, accessibility patterns, SEO metadata, performance safeguards)
  - File paths to create/edit (app router pages, components, data), with size limits (<400 lines) and reuse guidance
- `Acceptance Checklist.md` (new)
  - WCAG 2.2 AA checks (semantics, labels, focus-visible, skip links, keyboard nav)
  - Performance checks (code-splitting, lazy images, font strategy, CLS-safe hero)
  - SEO checks (titles/meta/canonical/OG/Twitter, JSON-LD org + breadcrumbs)
  - Compliance notes (no secrets, environment-aware configs)

## Structure & Tone
- Professional, clear, executive-ready; short bullets; concrete paths and outcomes
- No new libraries introduced; reflects minimal, rules-compliant approach

## Process
- Update the existing doc and add three concise docs under `.trae/documents/`
- Keep changes documentation-only; no code or configuration edits
- Share a summary of added/updated files after completion for traceability

## Request
- Confirm the deliverables and filenames. On approval, I’ll generate/update the four documents in `.trae/documents/` exactly as outlined above.