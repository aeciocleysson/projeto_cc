# PetAmigo — Projeto1

Landing page de um petshop fictício, a **PetAmigo**, construída com **Next.js 16** (App Router), **TypeScript** e **Tailwind CSS 4**.

Repositório: [github.com/aeciocleysson/projeto_cc](https://github.com/aeciocleysson/projeto_cc)

## Sobre a página

A rota `/` (`src/app/page.tsx`) é uma página única em português com as seções:

- **Header** fixo com navegação por âncoras
- **Hero** com o botão "Agendar banho e tosa"
- **Serviços** (`#servicos`) — banho e tosa, veterinário, hotelzinho, loja e rações
- **Sobre** (`#sobre`) com números da loja (anos de história, pets atendidos, nota dos clientes)
- **Depoimentos** de clientes
- **Contato** (`#contato`)
- **Rodapé**

O conteúdo é estático, definido em arrays constantes no próprio `page.tsx`. A página usa emojis no lugar de imagens e tem suporte a modo escuro.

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

- Node.js compatível com o Next.js 16 (use uma versão LTS recente)
- npm
- Git

## Como começar

```bash
git clone https://github.com/aeciocleysson/projeto_cc.git
cd projeto_cc
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador. A página recarrega sozinha quando você edita os arquivos.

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
projeto_cc/
├── src/
│   └── app/
│       ├── layout.tsx      # Layout raiz (lang pt-BR, fontes Geist, metadata)
│       ├── page.tsx        # Landing page da PetAmigo (rota "/")
│       ├── globals.css     # Estilos globais, Tailwind e cores da marca
│       └── favicon.ico
├── public/                 # Arquivos estáticos
├── .claude/skills/         # Skills do Claude Code (frontend-design)
├── .agents/skills/         # Cópia das skills para outros agentes
├── skills-lock.json        # Versão travada das skills instaladas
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
- **Cores da marca:** `brand` (`#ea580c`) e `brand-dark` (`#c2410c`), definidas em `globals.css` e usadas como `bg-brand`, `text-brand` etc.
- **Fontes:** Geist e Geist Mono, carregadas com `next/font/google` em `layout.tsx`.

## Observações

- Esta versão do Next.js tem mudanças que quebram a compatibilidade. Antes de escrever código, consulte os guias em `node_modules/next/dist/docs/` (veja `AGENTS.md`).
- Com `cacheComponents` ligado, valores não determinísticos como `new Date()` em Server Components quebram o build. Use uma constante, `"use cache"` ou um Client Component.

## Links úteis

- [Documentação do Next.js](https://nextjs.org/docs)
- [Learn Next.js](https://nextjs.org/learn)
- [Documentação do Tailwind CSS](https://tailwindcss.com/docs)
