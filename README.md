# DiveSea - NFT Marketplace

Adaptive NFT marketplace page with infinite slider built from Figma design.

## Tech Stack

- **Next.js** (App Router, TypeScript)
- **Redux Toolkit** (state management, async thunk for API)
- **SCSS** (styling)
- **Framer Motion** (animations, drag-slider, mobile menu)
- **CoinGecko API** (NFT list)

## Features

- Sticky header with background on scroll
- Infinite NFT card slider (buttons + swipe/drag)
- Countdown timer on cards (client-side generated)
- Random Current Bid values
- Mobile fullscreen menu (top-down animation)
- Responsive: 375px / 1024px / 1440px / 1920px
- Content scaling for 2K and 4K screens

## Run Locally

```bash
npm install
npm run dev
```

App available at http://localhost:3000

## Build

```bash
npm run build
npm start
```

## Docker

```bash
docker build -t divesea .
docker run -p 3000:3000 divesea
```

## Estimation

- Estimated time: **10-12 hours**
- Expected delivery: **February 12, 2026**
