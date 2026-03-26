# Arquitetura — Hazap Nexus

## Visão geral

A aplicação é uma **SPA** (Single Page Application) renderizada no cliente. O ponto de entrada é `src/main.tsx`, que monta a árvore React em `#root` e carrega estilos globais em `src/index.css`.

## Camadas

```mermaid
flowchart TB
  subgraph entry [Entrada]
    main[main.tsx]
    html[index.html]
  end
  subgraph app [Aplicação]
    App[App.tsx]
    Router[HashRouter]
    Pages[Pages]
  end
  subgraph shared [Compartilhado]
    Lib[lib/]
    Hooks[hooks/]
    UI[components/ui/]
  end
  main --> App
  html --> main
  App --> Router
  Router --> Pages
  Pages --> shared
```

### `App.tsx`

Orquestra provedores globais:

- **ThemeProvider** (`next-themes`): tema escuro padrão, sem detecção automática do sistema (`enableSystem={false}`).
- **QueryClientProvider**: cliente TanStack Query para eventual busca de dados.
- **TooltipProvider**: tooltips Radix.
- **Toaster** / **Sonner**: notificações.
- **HashRouter**: rotas sem dependência de servidor para histórico HTML5 em deploy estático.

### Rotas

| Caminho | Componente | Função |
|---------|------------|--------|
| `/` | `pages/Index.tsx` | Landing principal |
| `/whatsapp` | `pages/WhatsappRedirect.tsx` | Intermediário antes do WhatsApp |
| `*` | `pages/NotFound.tsx` | 404 |

Com HashRouter, as URLs públicas ficam no formato `https://domínio/#/caminho`.

### Página inicial (`Index.tsx`)

Compõe seções de marketing na ordem definida para o funil: `Navbar`, `HeroSection`, `DecisionSection`, `ProfessionsSection`, `DifferentialsSection`, `PainPointsSection`, `CTABanner`, `BenchmarkSection`, `TestimonialsSection`, `FAQSection`, `FinalCTASection`, `Footer`, `StickyMobileCTA`.

### Biblioteca de UI (`src/components/ui/`)

Componentes no estilo **shadcn/ui**: primitivos Radix, variantes com `class-variance-authority`, utilitário `cn()` em `src/lib/utils.ts`. Podem ser compostos em qualquer página.

### Constantes e integrações (`src/lib/constants.ts`)

- Prefixo de redirecionamento WhatsApp (`/#/whatsapp`).
- Funções para montar URLs com mensagens codificadas.
- Variante de animação Framer Motion reutilizável (`fadeUp`).

### Assets

Arquivos estáticos em `public/` (favicon, logos, imagens de OG, vídeos). Imports de imagem referenciados no código podem residir em `src/assets/` (ex.: mapa no componente de globo).

## Componentes não montados na landing atual

Alguns módulos existem para reutilização ou evolução futura da página e **não** são importados em `Index.tsx` neste momento, por exemplo: `MapSection`, `ShowcaseSection`, `SoftwareSection`, `SolutionSection`, `CustomWorkstationSection`, `ConfigurationExamplesSection`. A árvore de dependências da home deve ser obtida a partir de `Index.tsx` e dos imports diretos desses arquivos.

## Decisões técnicas relevantes

| Decisão | Motivo |
|---------|--------|
| **HashRouter** | Deploy como site estático com fallback único; evita 404 em rotas profundas sem configuração extra no servidor (além do que a Vercel já faz para SPA). |
| **Tema fixo escuro por padrão** | Alinhamento visual da marca na landing. |
| **WhatsApp via rota interna** | Permite mensagem customizada por query `msg` e UX de espera antes de abrir o app. |

## Segurança e dados

Não há backend neste repositório. Número de WhatsApp e textos padrão estão no código cliente; alterações de contato exigem deploy.
