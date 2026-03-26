# Desenvolvimento, testes e deploy

## Ambiente local

1. Instale dependências: `npm install`
2. Suba o dev server: `npm run dev`
3. Acesse `http://localhost:8080`

### Variáveis de ambiente

Não há arquivo `.env` obrigatório para a landing atual. Novas integrações (APIs, analytics) devem documentar variáveis aqui e usar `import.meta.env` no Vite quando aplicável.

## Qualidade de código

```bash
npm run lint
```

Regras principais em `eslint.config.js`: TypeScript recomendado, React Hooks, aviso em `react-refresh/only-export-components`.

## Testes

### Vitest

Configuração em `vitest.config.ts`. Testes em `src/**/*.{test,spec}.{ts,tsx}` com setup em `src/test/setup.ts`.

```bash
npm test
npm run test:watch
```

### Playwright

Configuração em `playwright.config.ts`: base URL `http://localhost:8080`, projeto Chromium, servidor iniciado com `npm run dev`.

```bash
npx playwright test
```

Em CI, defina `CI=true` para retries e worker único conforme o config.

## Build de produção

```bash
npm run build
```

Saída em `dist/`. Pré-visualização local:

```bash
npm run preview
```

## Deploy (Vercel)

O arquivo `vercel.json` define:

- Comando de build e diretório de saída (`dist`)
- `installCommand` com `npm install --legacy-peer-deps` (resolução de peer dependencies no ambiente da plataforma)
- Rewrites para SPA
- Headers de cache para `/assets/*`, imagens e vídeos

Ajuste domínio e variáveis no painel da Vercel. Metadados sociais e URL canônica em `index.html` devem refletir o domínio de produção.

## Estrutura de pastas (referência rápida)

| Pasta | Conteúdo |
|-------|----------|
| `src/pages/` | Rotas de página |
| `src/components/` | Seções da landing e blocos reutilizáveis |
| `src/components/ui/` | Primitivos de interface |
| `src/hooks/` | Hooks React |
| `src/lib/` | Utilitários e constantes |
| `public/` | Assets servidos na raiz |
