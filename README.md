# Vitraun VTO Quickstart — Vite + npm (vanilla)

Integration example with **Vite + TypeScript** (no React), installing `@vitraun/webar` via npm.

## Prerequisites

- Node.js ≥ 20
- **merchant-id** and **widget-id** from the Vitraun panel

## Setup

```bash
cp .env.example .env
# Edit .env with your keys and local Vitraun ports
npm install
```

All runtime values come from `.env` only — there are no hardcoded credentials in source files.

## Run

```bash
npm run dev
```

Open `http://localhost:3005`.

## Production build

```bash
npm run build
npm run preview
```

## Highlights

- `import '@vitraun/webar'` registers `<vitraun-vto>`
- `subscribeVitraunVTOEvents` for cart and checkout
- `VITE_*` variables in `.env` for public keys

## Next steps

- Implement `src/cart/handle-vitraun-cart-event.ts` with your Storefront API
- Pin `@vitraun/webar` in `package.json` (avoid floating versions in production)
