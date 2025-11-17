## Project Rules — Quick Reference

### Clarity & Communication
- Explain changes and decisions plainly; summarize thoroughly
- Ask clarifying questions until 95% confident (document assumptions when proceeding)

### Simple, Clean Code
- Prefer the simplest solution that meets requirements
- Avoid new libraries/patterns unless clearly necessary
- Remove obsolete/duplicate logic when refactoring

### Structure & Organization
- Keep files under 400 lines; refactor as needed
- Follow existing folders, naming, and code style
- Keep root clean; store test artifacts in `dev_resources/`

### Environment‑Safe Practices
- Use environment variables; never hard‑code secrets
- Mock data only in tests
- No placeholders/stubs in main codebase

### Code Reuse & Non‑Duplication
- Reuse existing hooks/utilities; avoid repeated inline logic

### Safe Change Management
- Modify only code relevant to the request/issue
- Document why fixes work in commits/PRs
- Add targeted logging before speculative fixes
- Remove temporary/experimental flags after root issue is solved

### Commenting & Traceability
- Include file‑level and function‑level comments that capture intent

### Site Requirements (IA/UX/Tech)
- Next.js 16, React 19, TypeScript, Tailwind + SCSS; Styled Components if needed
- IA: Solutions (22) and Industries (12) as standalone child routes
- Accessibility: WCAG 2.2 AA; focus‑visible; skip links; ARIA where needed
- Performance: code‑splitting; lazy images; efficient fonts; CLS‑safe hero
- SEO: titles/meta/canonical; OG/Twitter; JSON‑LD (organization + breadcrumbs)

