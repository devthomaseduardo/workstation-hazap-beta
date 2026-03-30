# Hazap Nexus

[![Node](https://img.shields.io/badge/node-20.x-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)

Site institucional da [Hazap](https://hazap.com.br): workstations personalizadas de alta performance para arquitetura, engenharia, inteligência artificial e desenvolvimento de software. Este repositório contém o front-end da landing page: uma SPA focada em conversão, servida em subpasta (**`/workstation/`** por defeito; exemplo: `hazap.com.br/workstation/`), com `BrowserRouter`, tema escuro e integração com WhatsApp.

**Deploy:** ver [`docs/DEPLOY.md`](docs/DEPLOY.md). **Vercel:** build por defeito na raiz (`base: /`); só uses `VITE_BASE_PATH=workstation` se publicares mesmo em subpasta.

## Propósito

Apresentar a proposta de valor da Hazap (consultoria técnica, montagem sob medida e suporte), qualificar o visitante por perfil profissional, reduzir objeções com provas e benchmarks e direcionar o contato comercial via WhatsApp com mensagens pré-contextualizadas.

## Funcionalidades

| Área | Descrição |
|------|-----------|
| **Landing em página única** | Fluxo de seções otimizado para narrativa comercial (hero, decisão, profissões, diferenciais, dores, CTA, benchmark, depoimentos, FAQ, fechamento). |
| **Navegação** | Barra fixa com âncoras (`#solucoes`, `#produtos`, `#trust`, `#faq`), menu mobile e ocultação ao scroll. |
| **Tema** | Modo escuro padrão com `next-themes`, persistência em `localStorage` (`hazap-theme`). |
| **WhatsApp** | URLs centralizadas em `src/lib/constants.ts` com mensagens por contexto; rota `/workstation/whatsapp` (relativa ao `base` do Vite) com contagem regressiva e redirecionamento para `wa.me`. |
| **Acessibilidade e SEO** | Metadados Open Graph e Twitter Card em `index.html`, `robots.txt`, conteúdo em português (pt-BR). |
| **Animações** | Framer Motion em seções-chave; utilitários de animação em `src/lib/constants.ts` (`fadeUp`). |
| **Componentes de apoio** | Biblioteca UI (Radix + shadcn), gráficos (Recharts), carrosséis (Embla), globo/mapa estilizado (`Globe3D`, `MapSection`) para reutilização em outras páginas. |
| **Testes** | Vitest para testes unitários; Playwright para E2E (servidor de dev na porta 8080). |
| **Deploy** | Build estático Vite; configuração Vercel em `vercel.json` (SPA rewrite, cache de assets). |

## Stack utilizada

| Categoria | Tecnologias |
|-----------|-------------|
| **Linguagens** | TypeScript, HTML5, CSS3 |
| **Runtime** | Node.js 20.x |
| **Framework UI** | React 18 |
| **Build** | Vite 8 |
| **Estilo** | Tailwind CSS 3, PostCSS, Autoprefixer |
| **Componentes** | Radix UI, shadcn/ui (padrão), class-variance-authority, tailwind-merge |
| **Roteamento** | react-router-dom (`BrowserRouter` + `basename` alinhado a `import.meta.env.BASE_URL`) |
| **Estado / dados** | TanStack Query (React Query) |
| **Formulários** | react-hook-form, Zod, @hookform/resolvers |
| **Animação** | Framer Motion |
| **Ícones** | lucide-react, react-icons |
| **Gráficos** | Recharts |
| **Globo 3D (opcional)** | three, react-globe.gl |
| **Testes** | Vitest, Testing Library, Playwright |
| **Lint** | ESLint 9 (typescript-eslint, react-hooks) |

## Requisitos

- [Node.js](https://nodejs.org/) 20.x (recomendado: usar o arquivo `.nvmrc` com [nvm](https://github.com/nvm-sh/nvm))

## Instalação e desenvolvimento

```bash
npm install
npm run dev
```

O servidor de desenvolvimento usa a porta **8080** (ver `vite.config.ts`).

## Scripts

| Comando | Função |
|---------|--------|
| `npm run dev` | Servidor Vite com HMR |
| `npm run build` | Build de produção em `dist/` |
| `npm run build:dev` | Build em modo development |
| `npm run preview` | Pré-visualização do build |
| `npm run lint` | ESLint no projeto |
| `npm test` | Vitest em modo run único |
| `npm run test:watch` | Vitest em modo watch |

## Documentação técnica

- [Arquitetura e estrutura do código](docs/ARCHITECTURE.md)
- [Desenvolvimento, testes e deploy](docs/DEVELOPMENT.md)

## Repositório

- **Código:** [github.com/devthomaseduardo/workstation-hazap-beta](https://github.com/devthomaseduardo/workstation-hazap-beta)
- **Site:** [hazap.com.br](https://hazap.com.br)

## Licença

Projeto privado: uso restrito à organização Hazap.
