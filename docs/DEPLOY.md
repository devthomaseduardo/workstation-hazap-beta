# Deploy da landing Workstation Hazap

Este projeto é uma **SPA** (**Vite + React**). O caminho público vem do **`base`** do Vite (`import.meta.env.BASE_URL`): assets, links internos e `BrowserRouter`.

## Vercel + URL `hazap.com.br/workstation/`

O **`vite build`** usa por defeito **`base: "/workstation/"`**. O HTML pede `/workstation/assets/...`, mas na Vercel os ficheiros ficam em **`/assets/...`** na raiz do `dist`. O **`vercel.json`**:

- Redireciona **`/`** → **`/workstation/`**.
- **Reescreve** `/workstation/assets/*` → `/assets/*` (e o mesmo para `logos`, `pcs`, `media`, `software`, `favicon`, etc.).
- Envia rotas SPA (`/workstation`, `/workstation/whatsapp`, …) para **`/index.html`**.

Liga o repo com framework **Vite** e output **`dist`**. Não precisas de `VITE_BASE_PATH` na Vercel para este modo.

**Se o mesmo domínio tiver outra app na raiz** (ex.: site principal em `/` e só o tráfego `/workstation` aponta para este projecto), **remove** o `redirect` de `/` → `/workstation/` em `vercel.json` e trata o encaminhamento no proxy / hosting principal.

**Raiz sem `/workstation` na URL** (ex.: `workstation.hazap.com.br` só para esta app): define na Vercel **`VITE_BASE_PATH=`** vazio ou **`/`** e remove/ajusta `redirects` + `rewrites` de `/workstation` nesse projeto.

---

## Build “clássico” em pasta no servidor

O **`npm run build`** já gera paths `/workstation/...`. Copia o conteúdo de **`dist/`** para a pasta que o host expõe como **`/workstation/`** e configura fallback para `index.html`.

---

## O que enviar para o painel (zip)

1. No computador, na raiz do repositório, gere apenas os ficheiros estáticos:

   ```bash
   npm ci
   npm run build
   ```

2. O resultado fica na pasta **`dist/`**. É **esta pasta** (ou o seu conteúdo compactado) que deve ir para o servidor: **não** o zip do repositório inteiro com `node_modules` e código-fonte, a menos que o painel peça explicitamente o projeto completo para CI.

3. No painel de hospedagem, o diretório público deste site deve corresponder à URL **`/workstation/`**:
   - Ou envia o **conteúdo** de `dist/` para a pasta que o servidor expõe como `/workstation/`;
   - Ou compactas `dist/*` num zip chamado, por exemplo, `workstation-dist.zip`, e indicas no painel que o documento raiz da app é essa extração dentro de `workstation`.

---

## URL e rotas

- **Página principal:** `https://hazap.com.br/workstation/`  
- **Intermediário WhatsApp (contagem + redirecionamento):** `https://hazap.com.br/workstation/whatsapp?msg=...`

O router deixa de usar **`#`** (hash). As rotas são **normais** (`/workstation`, `/workstation/whatsapp`), o que facilita partilhar links e configurar o painel.

---

## Regra obrigatória no servidor: “fallback” para `index.html`

Ao recarregar ou abrir diretamente uma rota como `/workstation/whatsapp`, o servidor pede esse caminho a um ficheiro. **Esse ficheiro não existe** (só existe `index.html` na raiz da app). É preciso dizer ao servidor:

> “Para qualquer pedido sob `/workstation/` que não seja um ficheiro real, devolve **`/workstation/index.html`**.”

Assim o **React Router** trata da rota no cliente.

Se o painel tiver opção do tipo **“SPA fallback”**, **“rewrite to index.html”** ou **“Angular/React hashless”**, ativa para o diretório `/workstation/`.

### Apache (`.htaccess` dentro da pasta publicada da app)

Coloca um `.htaccess` ao lado de `index.html` **dentro** da pasta equivalente a `dist/` (se o teu hosting permitir):

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /workstation/
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /workstation/index.html [L]
</IfModule>
```

Ajusta `RewriteBase` e a última linha se o segmento não for `workstation`.

### Nginx (referência)

```nginx
location /workstation/ {
  alias /var/www/hazap/workstation/;
  try_files $uri $uri/ /workstation/index.html;
}
```

(Ajusta o caminho do `alias` ao servidor real.)

---

## Outro segmento em vez de `workstation`

Para publicar noutro caminho (ex.: `/vendas/`):

```bash
VITE_BASE_PATH=vendas npm run build
```

O `vite.config.ts` normaliza o valor para `/vendas/`. Confirma no `dist/index.html` que os scripts começam por `/vendas/assets/...`.

---

## Desenvolvimento local

Com **`npm run dev`**, o **`base`** é **`/workstation/`** (igual ao projeto vendas): abre **`http://localhost:8080/workstation/`**. Para desenvolver na raiz: **`VITE_BASE_PATH=/ npm run dev`**.

Após **`npm run build`**, **`npm run preview`** em **`http://localhost:4173/workstation/`**.

---

## Checklist rápido

- [ ] `npm run build` sem erros  
- [ ] Conteúdo de `dist/` na pasta correta do painel para a URL `/workstation/`  
- [ ] Fallback/`try_files` para `index.html` em todas as rotas filhas  
- [ ] Testar: abrir `.../workstation/`, `.../workstation/whatsapp`, recarregar nessas URLs, imagens e vídeo a carregar  
- [ ] Colocar `og-image.png` em `public/` para bater com `https://hazap.com.br/workstation/og-image.png` (meta tags em `index.html`)
