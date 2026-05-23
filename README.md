# Flash Sale Reservation System

A prototype flash-sale reservation app built in phases: clean architecture on the backend, a minimal Next.js UI, and domain-focused unit tests. Inventory is held for **10 minutes** after a successful reserve.

## Stack

| Layer    | Tech |
|----------|------|
| Frontend | Next.js 14 (App Router), React 18 |
| Backend  | NestJS 10, TypeScript |
| Data (schema) | PostgreSQL via Prisma (`schema.prisma` — adapters currently in-memory) |

## Project structure

```
FlashSale/
├── frontend/          # Next.js UI (port 3000)
├── backend/           # NestJS API (port 3001)
├── docs/              # Architecture & API notes (placeholder)
├── prompts.md         # Original build prompts (chronological)
├── STRUCTURE.md       # Initial folder skeleton reference
└── README.md
```

See [STRUCTURE.md](./STRUCTURE.md) for the intended hexagonal layout per module.

## Features

- **Product catalog** — pre-seeded iPhone 15 (`product_id-1`, stock 50, price 7000)
- **Reserve unit** — creates a pending hold, decrements stock
- **Domain rules** — `Reservation` enforces stock & 10-minute expiry in one place
- **Ports & adapters** — use cases depend on `IProductRepository` / `IReservationRepository`
- **UI states** — idle, loading, success (countdown), error with retry

## API

Base URL: `http://localhost:3001`

| Method | Path | Body | Description |
|--------|------|------|-------------|
| `GET` | `/products` | — | List products |
| `POST` | `/reservations` | `{ "productId", "userId" }` | Create reservation |

**Errors**

| Domain | HTTP |
|--------|------|
| `OutOfStock` | 400 Bad Request |
| `ProductNotFound` | 404 Not Found |

## Getting started

### Prerequisites

- Node.js 18+
- npm

### Backend

```bash
cd backend
npm install
npm run start:dev
```

API: http://localhost:3001

### Frontend

```bash
cd frontend
npm install
npm run dev
```

App: http://localhost:3000 (CORS allowed on the API for this origin)

### Tests

Domain unit tests only (no Nest/DB/HTTP):

```bash
cd backend
npm test
```

## Architecture (backend)

```
presentation  →  controllers, DTOs, HTTP error mapping
application   →  use cases (CreateReservation, GetAllProducts)
domain        →  entities, ports, domain errors (pure TS)
infrastructure →  InMemory* repositories (Prisma-ready schema exists)
```

**Example flow:** `POST /reservations` → `CreateReservationUseCase` → `Reservation.create()` → save → decrement stock.

## Architecture (frontend)

- Single page: product card + reserve button
- `useCountdown` — 10:00 → 0:00 after successful reserve
- `src/lib/api.ts` — `GET /products`, `POST /reservations`

## Phases completed

1. **Schema & domain** — Prisma schema, `Reservation` entity, `OutOfStock`
2. **Backend** — repositories, use cases, Nest controllers, in-memory stores
3. **Frontend** — flash-sale UI with reserve flow states
4. **Tests** — Jest specs for `Reservation.create()`

## Prompt history

Build instructions were captured phase-by-phase in [prompts.md](./prompts.md).

## License

Private prototype — no license specified.
