Odint Lucent — Enterprise website built with Next.js 16, React 19, TypeScript, and Tailwind CSS.

## Prerequisites
- Node.js 18.18+ (recommend 20 LTS)
- npm (or pnpm/yarn)

## Install Dependencies
```bash
npm install
```

## Scripts
- `npm run dev` — start local dev server at `http://localhost:3000`
- `npm run build` — production build
- `npm run start` — run the built app
- `npm run lint` — run ESLint

## Theming & UI
- Tailwind CSS v4 is enabled via `@import "tailwindcss"` in `src/app/globals.css`
- Inline theme tokens are defined using `@theme inline` in `src/app/globals.css`
- Gradient heroes, breadcrumbs, and Bento grids are reusable components:
  - `src/components/Hero.tsx`
  - `src/components/Breadcrumbs.tsx`
  - `src/components/BentoGrid.tsx`
- Icons: `lucide-react` (see component props `icon` for Bento items)
- Path alias `@/*` is configured in `tsconfig.json`

## Development
```bash
npm run dev
```
Open `http://localhost:3000` and edit files under `src/app/**`. Hot reload is enabled.

## Deployment (Vercel)
Option A: GitHub → Vercel
- Push the repo to GitHub
- Import the repo in Vercel and use defaults (Next.js 16)

Option B: CLI
```bash
npm run build
npm run start
```
Deploy the output on any Node-compatible host.

## Notes
- No environment variables are currently required
- Do not hard-code secrets; use environment variables when adding integrations
- Images used in hero sections source from Unsplash; replace with your assets for production

## Troubleshooting
- Ensure Node 18.18+ if dev server fails to start
- If CSS isn’t applying, verify `src/app/globals.css` is imported in `src/app/layout.tsx`
