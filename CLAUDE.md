# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Next.js 16 app (App Router) with TypeScript and Tailwind CSS 4, using npm. Source lives in `src/app/` (`layout.tsx`, `page.tsx`, `globals.css`); static assets in `public/`. Import alias `@/*` maps to `src/*`.

`src/app/page.tsx` is a single-page pt-BR petshop landing page ("PetAmigo"): static content in constant arrays (`nav`, `servicos`, `galeria`, `numeros`, `depoimentos`, `chegada`), Tailwind utilities, and sections with anchor ids (`servicos`, `galeria`, `sobre`, `como-chegar`, `contato`; `scroll-mt-16`). Other files in `src/app/`:

- `layout.tsx` — `lang="pt-BR"`, page `metadata`, Nunito font via `next/font/google`, and the skip link targeting `#conteudo` (the `<main>` in `page.tsx`).
- `icons.tsx` — inline SVG icon set (`Icon`, `Paw`, `IconName`). Use it instead of emojis.
- `chat.tsx` — client component (`"use client"`) with the floating chat widget; replies come from a regex → answer table (`respostas`).
- `globals.css` — semantic color tokens (`background`, `foreground`, `muted`, `surface`, `card`, `line`, `brand`, `brand-dark`, `care`, `care-soft`), with dark mode via `prefers-color-scheme`. Keep text contrast at AA.

Pet photos live in `public/pets/`. `livros.csv` (50 books from books.toscrape.com) is unrelated to the site.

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
- Git repository, default branch `main`, remote `origin` = https://github.com/aeciocleysson/projeto_cc. Work happens on feature branches merged via PR.
- Contact data is duplicated; update all copies together:
  - Address: `endereco` in `page.tsx` and `respostas` in `chat.tsx` (the chat still has an old placeholder, "Rua dos Pets, 123").
  - Opening hours: `chegada` and the `contato` section in `page.tsx`, plus two replies in `chat.tsx`.
  - Phone/WhatsApp (placeholder `(11) 99999-9999`): the `whatsapp` constant, plus the `tel:` link and its label in the `contato` section.

## Custom commands and tooling

Project slash commands in `.claude/commands/`:

- `/verificar` — runs `npm run lint` and `npm run build`, summarizes errors and proposes fixes without applying them.
- `/secao <nome>` — creates a new landing-page section (pt-BR, content in a constants array, color tokens and `icons.tsx` icons, mobile/dark mode/keyboard support, adds to `nav` if relevant, then lint + build).
- `/publicar` — lint + build, branch if on `main`, commits by topic, push and PR to `main`; never merges. Only the user can invoke it (`disable-model-invocation`).

`.claude/settings.json` (not yet committed) has a `Stop` hook that beeps when Claude finishes. Design skills (`frontend-design`, `ui-ux-pro-max`) are in `.claude/skills/`; `skills-lock.json` pins the source of `frontend-design`.
