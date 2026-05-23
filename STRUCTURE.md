# Flash Sale Reservation System — Folder Skeleton

Monorepo-style layout: `frontend/` (Next.js) and `backend/` (NestJS). No application code yet—directories only.

## Root

```
FlashSale/
├── frontend/          # Next.js UI
├── backend/           # NestJS API
├── docs/
│   ├── architecture/  # ADRs, diagrams, design notes
│   └── api/           # OpenAPI / contract docs
├── scripts/           # local dev, seed, deploy helpers
└── STRUCTURE.md       # this file
```

---

## Frontend (`frontend/`)

App Router, feature-oriented UI, thin pages with logic in hooks/services.

```
frontend/
├── public/assets/
├── src/
│   ├── app/
│   │   ├── (auth)/login/
│   │   ├── (auth)/register/
│   │   ├── (main)/sales/           # browse active flash sales
│   │   ├── (main)/reservations/    # user reservations
│   │   └── api/                    # optional BFF route handlers
│   ├── components/
│   │   ├── ui/                     # reusable primitives (buttons, inputs)
│   │   ├── layout/                 # shell, nav, headers
│   │   └── features/
│   │       ├── sales/
│   │       └── reservations/
│   ├── hooks/                      # client state & data-fetch hooks
│   ├── lib/
│   │   ├── api/                    # HTTP client, interceptors
│   │   └── utils/
│   ├── services/                   # calls to backend; maps DTOs → view models
│   ├── types/                      # shared TS types (aligned with API contract)
│   ├── constants/
│   ├── styles/
│   └── providers/                  # React context (theme, query client, etc.)
└── tests/
    ├── unit/
    ├── integration/
    └── e2e/
```

**Intent:** Pages stay thin; `services/` + `lib/api/` own backend communication; `components/features/*` colocate UI per domain.

---

## Backend (`backend/`)

NestJS modules with **hexagonal / clean layers** per bounded context. Dependencies point inward: `presentation` → `application` → `domain` ← `infrastructure`.

```
backend/
├── src/
│   ├── config/                     # env, app configuration
│   ├── common/                     # cross-cutting Nest concerns
│   │   ├── decorators/
│   │   ├── filters/
│   │   ├── guards/
│   │   ├── interceptors/
│   │   ├── pipes/
│   │   ├── exceptions/
│   │   └── interfaces/
│   ├── infrastructure/             # shared adapters (DB module, Redis, queue)
│   │   ├── persistence/
│   │   ├── cache/
│   │   └── messaging/
│   └── modules/
│       ├── health/presentation/
│       ├── sales/                  # flash sale events, windows, pricing
│       ├── inventory/              # stock, holds, availability
│       └── reservations/           # place / confirm / expire reservations
│           ├── domain/
│           │   ├── entities/
│           │   ├── value-objects/
│           │   └── ports/          # repository & service interfaces
│           ├── application/
│           │   ├── use-cases/        # one class per command/query
│           │   └── dto/
│           ├── infrastructure/
│           │   ├── persistence/    # implements domain ports
│           │   └── cache/          # e.g. idempotency, rate limits
│           └── presentation/
│               └── controllers/
└── test/
    ├── unit/                       # domain + use cases (no HTTP)
    ├── integration/                # adapters + DB
    ├── e2e/                        # full HTTP flows
    └── fixtures/
```

**Per-module layers (repeat for `sales`, `inventory`, `reservations`):**

| Layer            | Responsibility                                      | Test focus        |
|------------------|-----------------------------------------------------|-------------------|
| `domain`         | Entities, invariants, ports (no framework imports)  | Pure unit tests   |
| `application`    | Use cases orchestrate domain + ports                | Unit + mocks      |
| `infrastructure` | DB, cache, external APIs implement ports            | Integration tests |
| `presentation`   | HTTP controllers, request/response DTOs             | E2E / controller  |

---

## Bounded contexts (prototype scope)

| Module          | Role                                              |
|-----------------|---------------------------------------------------|
| **sales**       | Define flash sales, start/end times, item catalog |
| **inventory**   | Available quantity, atomic decrement / holds      |
| **reservations**| User holds a slot/item during the sale window     |

---

## Next steps (when you’re ready to code)

1. Scaffold Next.js in `frontend/` and NestJS in `backend/`.
2. Add root `package.json` workspaces or keep apps independent.
3. Define API contract in `docs/api/` before wiring `frontend/src/services/`.
4. Implement `reservations` use cases in `application/` with port mocks in `test/unit/`.
