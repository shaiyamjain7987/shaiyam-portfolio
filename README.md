# Shaiyam Jain — Developer Portfolio

Personal portfolio built with **React**, **Vite**, and **Framer Motion** featuring a **Carbon Noir / Archival Paper + Signal Vermilion** editorial telemetry design, interactive retrieval pipeline preview, custom reticle cursor, and 1-click PDF resume download.

## Stack

- **Frontend:** React 18, Vite 6, Framer Motion, Lucide React
- **Theme:** Carbon Dark (`#0b0b0c`) & Paper Light (`#f3efe6`) with Signal Vermilion (`#ff5a26`)
- **Deployment:** Vercel-ready (`vercel.json` SPA rewrites + static asset caching)

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Vercel automatically detects `vite` from `vercel.json` and deploys `dist/`.
