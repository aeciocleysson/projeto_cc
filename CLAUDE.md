# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Next.js 16 app (App Router) with TypeScript and Tailwind CSS 4, using npm. Source lives in `src/app/` (`layout.tsx`, `page.tsx`, `globals.css`); static assets in `public/`. Import alias `@/*` maps to `src/*`.

`src/app/page.tsx` is a single-page pt-BR petshop landing page ("PetAmigo"): static content in constant arrays, Tailwind utilities, emojis instead of images. The brand color (`brand`, `brand-dark`) is defined in `src/app/globals.css`.

## Commands 

- `npm run dev` — dev server at http://localhost:3000
- `npm run build` — production build (also type-checks)
- `npm run start` — serve the production build
- `npm run lint` — ESLint (flat config, `eslint-config-next` core-web-vitals + typescript)

There is no test suite.

## Notes

- Read `AGENTS.md`: this Next.js version has breaking changes. Check the guides in `node_modules/next/dist/docs/` before writing Next.js code.
- `next.config.ts` enables `cacheComponents` and `partialPrefetching`, which affect how data fetching and caching work in server components.
- Tailwind is wired through `@tailwindcss/turbopack` in `next.config.ts` (there is no `postcss.config.*`). Styles are imported via `src/app/globals.css`.
- With `cacheComponents`, non-deterministic values such as `new Date()` in a server component fail the build; use a constant, `"use cache"` or a client component.
- Git repository on branch `main`, remote `origin` = https://github.com/aeciocleysson/projeto_cc.
