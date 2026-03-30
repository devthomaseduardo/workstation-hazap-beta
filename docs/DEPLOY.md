# Deploy da landing Workstation Hazap

Este projeto é uma **SPA (Single Page Application)** feita com **Vite + React**. Em produção ele fica numa **subpasta do domínio**, no mesmo estilo de `hazap.com.br/vendas`: o endereço público previsto é **`https://hazap.com.br/workstation/`**.

Tudo o que importa para o caminho público está ligado ao **`base`** do Vite (ver comentários em `vite.config.ts`). Esse valor vira `import.meta.env.BASE_URL` no código (assets em `public/`, links para `/whatsapp`, `BrowserRouter`).

---

## O que enviar para o painel (zip)

1. No computador, na raiz do repositório, gere apenas os ficheiros estáticos:

   ```bash
   npm ci
   npm run build
   ```

2. O resultado fica na pasta **`dist/`**. É **esta pasta** (ou o seu conteúdo compactado) que deve ir para o servidor — **não** o zip do repositório inteiro com `node_modules` e código-fonte, a menos que o painel peça explicitamente o projeto completo para CI.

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

Com a configuração atual, o **`base`** padrão é `/workstation/`. Abre:

`http://localhost:8080/workstation/`

(se a porta for outra, mantém o mesmo sufixo `/workstation/`.)

---

## Checklist rápido

- [ ] `npm run build` sem erros  
- [ ] Conteúdo de `dist/` na pasta correta do painel para a URL `/workstation/`  
- [ ] Fallback/`try_files` para `index.html` em todas as rotas filhas  
- [ ] Testar: abrir `.../workstation/`, `.../workstation/whatsapp`, recarregar nessas URLs, imagens e vídeo a carregar  
- [ ] Colocar `og-image.png` em `public/` para bater com `https://hazap.com.br/workstation/og-image.png` (meta tags em `index.html`)
