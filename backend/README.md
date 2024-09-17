# Cryptelion Backend

Express + TypeScript + Prisma (PostgreSQL) API. Proxies CoinGecko (cached &
rate-limit-aware) and provides auth, watchlist, portfolio and price alerts.

## Setup

```bash
# from the repo root: start Postgres (host port 5441)
docker compose up -d db

cd backend
cp .env.example .env          # adjust JWT_SECRET for anything non-local
npm install                   # (or `npm install` at the repo root for all workspaces)
npm run prisma:migrate        # apply migrations
npm run seed                  # optional: demo@cryptelion.test / password123
npm run dev                   # http://localhost:4000
```

## Scripts

| Script | Purpose |
|--------|---------|
| `npm run dev` | Dev server with hot reload (tsx) |
| `npm run build` / `npm start` | Compile to `dist/` and run |
| `npm run prisma:migrate` | Run dev migrations |
| `npm run prisma:studio` | Prisma Studio (DB browser) |
| `npm run seed` | Seed a demo user + watchlist |
| `npm test` | Jest + supertest |

## Layout

```
src/
├── config/env.ts        env parsing
├── lib/                 prisma, cache, coingecko client, logger, errors
├── middleware/          auth, validate (zod), error handler, asyncHandler
├── modules/             market, auth, watchlist, portfolio, alerts
│   └── <module>/        *.routes.ts · *.controller.ts · *.service.ts · *.schema.ts
├── routes/index.ts      mounts modules under /api
├── app.ts               express app (helmet, cors, json, routes)
└── server.ts            bootstrap + alert scheduler + graceful shutdown
```

See [`../docs/api.md`](../docs/api.md) for the full endpoint reference.
