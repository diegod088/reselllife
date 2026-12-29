# Resellife Academy — Website & Quiz

Repositorio oficial con el código completo del ecosistema web de **Resellife Academy**:

- **[`reselllife.it/`](./reselllife.it)** — Sitio web principal en **Next.js 16 (App Router) + React 19 + Tailwind CSS v4**, incluyendo:
  - Landing principal (`/`): Hero con vídeo vertical, método operativo en 3 pasos, ecosistema Academy, demostración del Bot Vinted en Telegram, testimonios en vídeo, catálogo destacado y FAQ.
  - Catálogo completo de proveedores y *Manuale Vinted 2026* (`/fornitori`).
  - Quiz orientativo integrado (`/quiz`).
  - Páginas legales (`/condizioni-generali`, `/informativa-sulla-privacy`, `/informativa-sui-cookie`).
  - Todos los recursos visuales (`public/fornitori`, `public/ecosistema`, `public/bot`, `public/videos`).
- **[`reselllifequiz/`](./reselllifequiz)** — Aplicación independiente del **Quiz Orientativo Resellife** en **Vite + React 19**, lista para desplegarse en su propio subdominio (p. ej. Railway / Vercel / Netlify), junto con el script de integración para Google Sheets (`google-apps-script.js`).

---

## Requisitos

- **Node.js** `>= 20`
- **npm** `>= 10`

---

## 1. Sitio principal (`reselllife.it`)

```bash
cd reselllife.it
cp .env.local.example .env.local   # Opcional: configurar URLs personalizadas / analítica
npm install
npm run dev
```

Compilación y arranque en producción:

```bash
cd reselllife.it
npm run build
npm run start
```

---

## 2. Quiz independiente (`reselllifequiz`)

```bash
cd reselllifequiz
npm install
npm run dev
```

Compilación para producción:

```bash
cd reselllifequiz
npm run build
npm run preview
```
