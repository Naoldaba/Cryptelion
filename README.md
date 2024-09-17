# Cryptelion

A full-stack crypto tracking platform: browse the market, open coin details with
charts, and — once signed in — keep a persistent watchlist, track a portfolio with
live profit/loss, and set price alerts.

## Monorepo layout

```
Cryptelion/
├── frontend/   Next.js + TypeScript app (feature-first structure)
├── backend/    Express + TypeScript + Prisma API (PostgreSQL)
├── docs/       implementation plan + API reference
└── docker-compose.yml   local Postgres (host port 5441)
```

## Tech stack

- **Frontend:** Next.js 13, TypeScript, Redux Toolkit, Chakra UI, Tailwind + daisyUI, Chart.js
- **Backend:** Node, Express, TypeScript, Prisma, PostgreSQL, JWT auth, zod
- **Data:** CoinGecko, proxied and cached through the backend

## Features

- Market list with search, category filter, pagination, sorting and currency switch
- Trending coins, global market stats bar, coin detail page with price chart
- Accounts (register / login, JWT)
- Persistent **watchlist** (server-backed when signed in; local for guests)
- **Portfolio** tracking with live valuation and P/L
- **Price alerts** evaluated server-side every minute

## Getting started

```bash
# 1. install everything (npm workspaces)
npm install

# 2. start Postgres
docker compose up -d db          # or: npm run db:up

# 3. backend env + database
cd backend && cp .env.example .env && npm run prisma:migrate && cd ..

# 4. frontend env
#    frontend/.env.local already points NEXT_PUBLIC_API_URL at http://localhost:4000/api

# 5. run both apps together
npm run dev
```

- Frontend: http://localhost:3000
- Backend:  http://localhost:4000 (health at `/health`)

Run apps individually with `npm run dev:frontend` / `npm run dev:backend`.

## Documentation
- [docs/api.md](docs/api.md) — API endpoint reference
