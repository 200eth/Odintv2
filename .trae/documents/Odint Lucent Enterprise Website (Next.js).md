## Strict IA and Post‑Restart Baseline
- Follow `LUCENT page structure1.pdf` exactly for information architecture.
- Solutions: 22 standalone subpages (child routes under `/solutions`) including:
  - 1. Business Continuity & Resilience
  - 2–21. Per PDF, exact names and order
  - 22. Physical Security Threat Signals & Event Safety
- Industries: 12 standalone subpages (child routes under `/industries`):
  - 1. Financial Services
  - 2–11. Per PDF, exact names and order
  - 12. Other Industries
- Each subpage is a child of its header category and remains a standalone page with breadcrumb and contextual side‑nav.

## Architecture
- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS and SCSS Modules; optional Styled Components (only if needed)
- React Compiler enabled; performance via Turbopack
- Accessibility and SEO‑first; `next/image` for responsive, lazy‑loaded images

## Navigation & Routing
- Header top‑level: Home, Product (Lucent), Solutions (22), Industries (12), Trust, Resources, Company, Contact
- Pages:
  - `app/solutions/page.tsx` — Overview grid linking to 22 subpages
  - `app/solutions/<slug>/page.tsx` — 22 standalone pages
  - `app/industries/page.tsx` — Overview grid linking to 12 subpages
  - `app/industries/<slug>/page.tsx` — 12 standalone pages

## Content Ingestion
- Source: `LUCENT content.pdf` (structured headings and sections)
- Preserve PDF headings, order, and section semantics; populate `content.ts` or route‑local content modules
- Fill minor gaps with concise, enterprise‑grade copy for cybersecurity audiences

## Layout & UX
- Clean, spacious sections, clear CTAs
- Card‑based grids for Solutions and Industries overview
- Trust bands with certifications, partner logos, and metrics
- Sticky CTAs: `Request Demo`, `Contact Sales`

## Branding & Footer
- Theme: primary deep blue, accent `#46C1BF`, neutrals, semantic states
- Footer: `© 2025 Odint Technologies Sdn Bhd`

## Accessibility, Performance, SEO (Acceptance)
- WCAG 2.2 AA: semantic HTML, ARIA where needed, focus‑visible, skip links, keyboard nav, labeled forms/errors
- Performance: code‑splitting, lazy images, efficient fonts (system stack), CLS‑safe hero
- SEO: titles, meta descriptions, canonical, OG/Twitter, JSON‑LD (organization + breadcrumbs), robots.txt, sitemap guidance

## Implementation Phases
1) Bootstrap, base layout, header/footer, theme
2) Solutions overview + 22 subpages scaffolds (exact slugs per PDF) and content wiring
3) Industries overview + 12 subpages scaffolds and content wiring
4) Product (Lucent), Trust, Resources, Company, Contact, Legal pages
5) Accessibility/SEO pass; performance tuning; tests
6) README with setup, scripts, theming, deployment

## Current State
- Fresh Next.js 16 app created and verified; `.trae` rules preserved after restart
- Ready to proceed with IA scaffolding and content ingestion per PDFs
