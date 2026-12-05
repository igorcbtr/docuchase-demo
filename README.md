# DocuChase — Static Interactive Prototype

Клиентский портал без пароля (Magic-Link) и синхронизированный кабинет бухгалтера с симуляцией AI-триажа, мгновенной сменой языка `RO / RU / EN` и экспортом образцов архива и Акта приёма-передачи.

## Стек

- React 19 + TypeScript + Vite
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Playwright (`@playwright/test`)
- 100% статическая сборка (`dist/`) без бэкенда (`localStorage` sync)

## Локальный запуск

```bash
npm install
npm run dev
```

## Сборка и E2E-проверка

```bash
npm run build
npx playwright install chromium
npx playwright test
```

## Статический деплой

Готово к мгновенному деплою из `dist/` на Vercel (`vercel.json` включён), Cloudflare Pages или Netlify:

- Build command: `npm run build`
- Output directory: `dist`
