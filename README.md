# Projeto1

Aplicação web construída com **Next.js 16** (App Router), **TypeScript** e **Tailwind CSS 4**.

> Estado atual: a página inicial (`src/app/page.tsx`) é uma landing page simples de um petshop fictício, a "PetAmigo", com header, hero, serviços, sobre, depoimentos, contato e rodapé.

## Stack

| Tecnologia | Versão |
|------------|--------|
| Next.js | 16.4.6 |
| React / React DOM | 19.3.0 |
| TypeScript | 5 |
| Tailwind CSS | 4.3.3 (via `@tailwindcss/turbopack`) |
| ESLint | 9 (flat config, `eslint-config-next`) |
| Gerenciador de pacotes | npm |

## Pré-requisitos

- Node.js compatível com Next.js 16 (use uma versão LTS recente)
- npm

## Como começar

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador. A página recarrega automaticamente ao editar os arquivos.

## Scripts

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Servidor de desenvolvimento em http://localhost:3000 |
| `npm run build` | Build de produção (também verifica os tipos) |
| `npm run start` | Serve o build de produção |
| `npm run lint` | Executa o ESLint |

Não há suíte de testes configurada.

## Estrutura do projeto

```
Projeto1/
├── src/
│   └── app/
│       ├── layout.tsx      # Layout raiz (fontes Geist, metadata)
│       ├── page.tsx        # Página inicial (rota "/")
│       ├── globals.css     # Estilos globais e import do Tailwind
│       └── favicon.ico
├── public/                 # Arquivos estáticos
├── next.config.ts          # Configuração do Next.js e do Tailwind
├── eslint.config.mjs       # Configuração do ESLint
├── tsconfig.json           # Alias @/* -> src/*
├── AGENTS.md               # Regras para agentes de IA (gerado pelo Next.js)
└── CLAUDE.md               # Orientações para o Claude Code
```

## Configuração

- **Alias de import:** `@/*` aponta para `src/*`.
- **`next.config.ts`:** habilita `cacheComponents` e `partialPrefetching`, que afetam como dados e cache funcionam em Server Components.
- **Tailwind:** integrado pelo `@tailwindcss/turbopack` no `next.config.ts` (não há `postcss.config.*`). Os estilos são importados em `src/app/globals.css`.
- **Fontes:** Geist e Geist Mono, carregadas com `next/font/google` em `layout.tsx`.

## Observações

- Esta versão do Next.js tem mudanças que quebram a compatibilidade. Antes de escrever código, consulte os guias em `node_modules/next/dist/docs/` (veja `AGENTS.md`).
- Com `cacheComponents` ligado, valores não determinísticos como `new Date()` em Server Components quebram o build. Use uma constante, `"use cache"` ou um Client Component.

## Links úteis

- [Documentação do Next.js](https://nextjs.org/docs)
- [Learn Next.js](https://nextjs.org/learn)
- [Documentação do Tailwind CSS](https://tailwindcss.com/docs)
