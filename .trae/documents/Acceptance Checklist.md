## Acceptance Checklist — WCAG, Performance, SEO, Compliance

### WCAG 2.2 AA

* Semantic HTML (landmarks, headings hierarchy)

* Labels and errors for all form inputs

* Keyboard navigation for interactive elements

* Focus‑visible styles and skip‑to‑content link

* ARIA used only where necessary and valid

### Performance

* Code‑splitting and tree‑shaking

* `next/image` with responsive sizes and lazy loading

* System font stack by default; avoid blocking font loads

* CLS‑safe hero (reserved dimensions, overlays)

### SEO

* Page titles and meta descriptions per route

* Canonical links; OG/Twitter tags

* JSON‑LD: Organization and BreadcrumbList

* robots.txt and sitemap generation guidance

### Compliance & Environment Safety

* No secrets or API keys in code; use environment variables

* No placeholder/stub logic in production code paths

* Mock data limited to tests

* File sizes kept under 400 lines; refactor when larger

