# Deploy: Vercel (demo) + painel com subpasta `/workstation/`

## Resumo rápido

| Onde vai o site | Comando | URL típica |
|----------------|---------|------------|
| **Vercel** (mostrar ao cliente) | `npm run build` (padrão no Git) | `https://teu-projeto.vercel.app/` |
| **Roasty / hazap.com.br/workstation/** | `npm run build:subpath` | `https://hazap.com.br/workstation/` |

O **`npm run build`** usa **`base: "/"`**. Os ficheiros em `dist/` referenciam `/assets/...` e `/favicon.png`: a Vercel serve isso diretamente, sem `/workstation` no caminho.

Para **subpasta no domínio**, o HTML tem de pedir `/workstation/assets/...`: usa **`npm run build:subpath`** antes de compactar o `dist/` e enviar para o painel.

### Build na Vercel falha com `vite: not found` ou `sh: vite: not found`

Em produção o `npm ci` pode **omitir** `devDependencies` (onde está o Vite). O `vercel.json` define **`npm ci --legacy-peer-deps --include=dev`** para o build encontrar o CLI do Vite.

---

## Vercel (recomendado para o cliente)

1. Liga o repositório; **Framework**: Vite; **Output**: `dist`.
2. **Build Command:** `npm run build` (já é o default).
3. **Não** defines `VITE_BASE_PATH=workstation` nas variáveis de ambiente da Vercel (isso forçaria paths `/workstation/...` num deploy que está na **raiz** do `*.vercel.app` e voltaria a dar **404** ou MIME errado).
4. O **`vercel.json`** só faz fallback da SPA: pedidos que **não** são `assets/`, `logos/`, `pcs/`, `media/` ou `software/` vão para `index.html`.
5. Depois de cada alteração: faz **Redeploy**. Se ainda vês versão antiga: **Deployments → … → Redeploy** e, no browser, **hard refresh** (Ctrl+Shift+R) ou janela anónima.

### Erro “MIME type text/html” no `.js`

Quase sempre: **HTML em cache** a apontar para um `index-XXXX.js` antigo que já não existe. Redeploy + limpar cache.

---

## Painel Roasty (subpasta `/workstation/`)

1. Na máquina local:

   ```bash
   npm ci
   npm run build:subpath
   ```

2. Compacta **o conteúdo** de **`dist/`** (ficheiros na raiz do zip, não a pasta `dist` vazia por cima).

3. No painel, coloca esses ficheiros na pasta pública que o host expõe como **`/workstation/`**.

4. Configura **fallback SPA** nesse caminho: qualquer rota tipo `/workstation/whatsapp` deve servir o mesmo `index.html` (o React Router trata no cliente).

---

## Desenvolvimento local

- **`npm run dev`** → **`http://localhost:8080/`** (base `/`).
- **`npm run dev:subpath`** → **`http://localhost:8080/workstation/`** (testar build de subpasta).
- **`npm run preview`** após `npm run build` → **`http://localhost:4173/`**.

---

## Variável `VITE_BASE_PATH` (avançado)

- **Não definir** ou **`/`** → `base: "/"`.
- **`workstation`** → `base: "/workstation/"` (igual a `build:subpath`).

No Windows (cmd), antes do zip para Roasty:

```bat
set VITE_BASE_PATH=workstation&& npm run build
```

---

## Outro segmento (ex.: `/vendas/`)

```bash
VITE_BASE_PATH=vendas npm run build
```

Confirma no `dist/index.html` que os `script` começam por `/vendas/assets/...`.

---

## Checklist antes de enviar ao cliente

- [ ] `npm run build` sem erros  
- [ ] Na Vercel: sem `VITE_BASE_PATH` a forçar subpasta  
- [ ] Abrir o URL de produção, `/` e `/whatsapp`, recarregar (sem 404)  
- [ ] Imagens e vídeo a carregar (rede → sem 404 em `/assets/`, `/logos/`, …)  
- [ ] Para Roasty: usaste **`build:subpath`** e não o build normal  
