# Deploy da landing Workstation Hazap

Este projeto é uma **SPA** (**Vite + React**). O caminho público vem do **`base`** do Vite (`import.meta.env.BASE_URL`): assets, links internos e `BrowserRouter`.

## Vercel (raiz do domínio)

O build **por defeito** usa **`base: "/"`**, adequado a `https://teu-projeto.vercel.app/` ou domínio custom na raiz. **Não** envies `VITE_BASE_PATH=workstation` nesse caso: o HTML referenciaria `/workstation/assets/...` enquanto a Vercel serve ficheiros em `/assets/...`, o JS não carregava e a página ficava **em branco**.

1. Liga o repositório na Vercel (Framework Preset: **Vite**, Output: **`dist`**).
2. Garante que **não** há variável de ambiente `VITE_BASE_PATH` definida para builds na raiz (ou deixa vazia).
3. O ficheiro **`vercel.json`** usa um rewrite que **não** cobre `/assets/`, `/logos/`, etc., para o JavaScript e CSS **nunca** serem substituídos por `index.html` (evita o erro *Expected a JavaScript module… MIME type text/html*). O `index.html` em cache a pedir um chunk antigo (`index-XXXX.js` que já não existe) também provoca o mesmo sintoma: faz **redeploy** e **hard refresh** (ou purga de cache na Vercel).

**Subpasta só na Vercel:** não é o caso típico; se um dia precisares de `dominio.com/workstation` na mesma app, define `VITE_BASE_PATH=workstation` e configura o projeto para publicar essa app nesse caminho (ou usa outro projeto / reverse proxy).

---

## Subpasta no domínio próprio (ex.: `hazap.com.br/workstation/`)

Quando o site **não** está na raiz, o endereço pode ser **`https://hazap.com.br/workstation/`**. Aí o build deve ser:

```bash
VITE_BASE_PATH=workstation npm run build
```

(Ou define `VITE_BASE_PATH=workstation` no painel de CI / hospedagem.)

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

Com o **`base`** padrão **`/`**, abre:

`http://localhost:8080/`

Para testar como em subpasta: `VITE_BASE_PATH=workstation npm run dev` e abre `http://localhost:8080/workstation/`.

---

## Checklist rápido

- [ ] `npm run build` sem erros  
- [ ] Conteúdo de `dist/` na pasta correta do painel para a URL `/workstation/`  
- [ ] Fallback/`try_files` para `index.html` em todas as rotas filhas  
- [ ] Testar: abrir `.../workstation/`, `.../workstation/whatsapp`, recarregar nessas URLs, imagens e vídeo a carregar  
- [ ] Colocar `og-image.png` em `public/` para bater com `https://hazap.com.br/workstation/og-image.png` (meta tags em `index.html`)
