## Implementation Plan — Rules → Tasks

### Phase 1 — Bootstrap & Shell
- Initialize Next.js 16 (TS, Tailwind, ESLint, App Router, React Compiler)
- Create base layout: `src/app/layout.tsx` with skip link, header, footer
- Establish theme tokens (deep blue, `#46C1BF`, neutrals) and focus‑visible styles

### Phase 2 — Strict IA Scaffolding
- Solutions:
  - `src/app/solutions/page.tsx` overview grid
  - `src/app/solutions/<slug>/page.tsx` for 22 subpages (exact slugs/order per PDF)
- Industries:
  - `src/app/industries/page.tsx` overview grid
  - `src/app/industries/<slug>/page.tsx` for 12 subpages (exact slugs/order per PDF)
- Add breadcrumb and contextual side‑nav on subpages

### Phase 3 — Product & Supporting Pages
- Product (Lucent): overview, features, how‑it‑works, architecture, integrations
- Trust: security, privacy, compliance
- Resources: blog, case studies, whitepapers
- Company: about, leadership, careers
- Contact and Legal: privacy, terms

### Phase 4 — Content Ingestion
- Extract structured sections from `LUCENT content.pdf`
- Preserve headings and order; populate content modules (`src/data/content.ts`) or route‑local content
- Ensure enterprise tone and clarity where gaps exist

### Phase 5 — Accessibility & Performance
- WCAG 2.2 AA audit: semantics, ARIA where needed, labels/errors, keyboard nav
- Performance: code‑splitting, lazy images via `next/image`, system fonts, CLS‑safe hero

### Phase 6 — SEO & Compliance
- Add per‑page metadata: titles, descriptions, canonical
- OG/Twitter cards; JSON‑LD (Organization + BreadcrumbList)
- robots.txt and sitemap guidance
- Verify no secrets in code; environment variables for configs

### Phase 7 — Testing & Docs
- Add acceptance tests (key routes render; a11y smoke); unit tests for utilities
- README: setup, scripts, theming, deployment steps (concise)

### Guardrails
- Keep files under 400 lines; refactor when needed
- Reuse hooks/utilities; remove duplicates
- Modify only relevant code; document fix rationale

