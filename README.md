# DocuChase — Interactive Static Prototype

Passwordless client document collection portal (Magic-Link) and synchronized accountant review desk with simulated AI triage, instant `RO / RU / EN` language switching, and client-side archive & handover registry exports.

## Features

- **Passwordless Client Portal (Mobile-First):** Token-based Magic-Link view (`375x667` / `390x844` friendly), real file upload or quick demo actions (clear invoice AI extraction & auto-renaming vs. blurry receipt warning), and a no-activity toggle.
- **Accountant Desk:** Multi-company overview (6 demo clients), `All / Debtors / Awaiting review` filters, per-document approve & reject-with-comment actions synced in real time via `localStorage`.
- **Smart Reminders & Static Exports:** Missing-items-only reminder preview (`Telegram` / `Email`) and downloadable HTML samples for the monthly archive summary and Handover Act registry.
- **Trilingual UI:** Instant `RO / RU / EN` switching across all views and exported documents.

## Tech Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Lucide React (`lucide-react`)
- Playwright (`@playwright/test`)
- 100% static build (`dist/`) with zero backend dependencies

## Local Development

```bash
npm install
npm run dev
```

## Build & E2E Tests

```bash
npm run build
npx playwright install chromium
npx playwright test
```

## Static Deployment

Ready to deploy from `dist/` to Vercel (`vercel.json` included), Cloudflare Pages, or Netlify:

- **Build command:** `npm run build`
- **Output directory:** `dist`
