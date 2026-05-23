# Prompts

User prompts used to build the **Flash Sale Reservation System**, in chronological order.  
Original wording is preserved; notes below each phase describe what was implemented.

---

## Table of contents

- [Phase 0 — Project setup](#phase-0--project-setup)
- [Phase 1 — Schema & domain](#phase-1--schema--domain)
- [Phase 2 — Backend](#phase-2--backend)
- [Phase 3 — Frontend](#phase-3--frontend)
- [Phase 4 — Tests](#phase-4--tests)
- [Verification](#verification)
- [Meta & docs](#meta--docs)

---

## Phase 0 — Project setup

> okay so were building a prototype for a flash sale reservation system this were doing this from scratch the goal here is not just to make it work i want it to be built clean with right design patterns and solid principles and testable code  
> before we touch anything i want to do the folder structure first create two folders one for front end(nextjs) and back end( nestjs) dont stat to code yet just give me the skeleton first

**Implemented:** `frontend/`, `backend/`, `docs/`, `scripts/`, [STRUCTURE.md](./STRUCTURE.md) — directories only, no app code.

---

## Phase 1 — Schema & domain

> now create a schema.prisma inside the backend folder then it has two entitites one is Product and another one is InventoryReservation which is created when someone reserves a unit and it expires after 10 mins  
> for Product it has limited stocks  
> and add a comment at top of the file explain why i choosed relational db for example if 100 people click reserve at the same time will have stock decrement problem

> the domain model create a typescript class Reservation in backend this class has to follow the business rule which is if the product stock is 0 it should throw an error called outofstock and it should calculate its own expiresAt which is now at +10 mins  
> no nestjs or no db imports this is pure typescript only  
> all properties readonly why we are putting this rules inside the class because there will be only one place that owns them

**Implemented:**

| Artifact | Path |
|----------|------|
| Prisma schema | `backend/prisma/schema.prisma` — `Product`, `InventoryReservation`, top comment on relational DB / concurrency |
| Domain entity | `backend/src/modules/reservations/domain/entities/reservation.ts` |
| `OutOfStock` error | `backend/src/modules/reservations/domain/exceptions/out-of-stock.error.ts` |
| TTL constants | `backend/src/modules/reservations/domain/constants/reservation.constants.ts` |

**Notes:** `Reservation.create()` receives `productStock` (not a `Product` entity). `OutOfStock` later gained `productId` in the message (Phase 4). Prisma `Product` has no `price`; price exists on the in-memory/domain `Product` in Phase 2.

---

## Phase 2 — Backend

> now the repository interface create one IReservationRepository in backend  
> it should have four async methods save, find by id ,find by userid and delete by id  
> use the reservation class we created just now as the contract the use case is going to depend on this interface not the actual implementation add a comment as well to explain why we did it

> now we are going to use in memory(InMemoryReservationRepository) that implements IReservationRepository  
> use a plain typescript array instead of real db  
> all methods async and add a clear() method for reset the state while in tests

> now the use case  
> create CreateReservationUseCase  
> the execute method should be able to find the product , create the reservation,save it,decrement the stock and return the result as well

> next is do the same thing what we did reservation now do for Product  
> IProductRepository interface and InMemoryProductRepository that implements it  
> pre seed one product so the app runs immediately without any setup  
> product_id-1,name Iphone15 stock =50 price is 7000  
> it needs three methods finbyId decrementStock and getAll

> now the nestjs controller add two endpoints one is GET/products so the frontend knows what to show and another one is POST/reservations which takes product id and user id  
> add error handling outofstock error maps to bad request  
> product not found error maps to not found exception  
> make sure the controller has no business logic in it all it just need to receive the request call the use case and map domain errors to http errors and return the response thats it

> now were gonna wire up the app module import reservation module and main  
> bootstrap on port 3001 also add cors for port 3000 for to prevent the frontend call fail

**Implemented:**

| Piece | Path |
|-------|------|
| `IReservationRepository` | `backend/src/modules/reservations/domain/ports/` |
| `InMemoryReservationRepository` | `backend/src/modules/reservations/infrastructure/persistence/` |
| `IProductRepository` | `backend/src/modules/inventory/domain/ports/` |
| `InMemoryProductRepository` | `backend/src/modules/inventory/infrastructure/persistence/` |
| `CreateReservationUseCase` | `backend/src/modules/reservations/application/use-cases/` |
| `GetAllProductsUseCase` | `backend/src/modules/inventory/application/use-cases/` |
| Controllers | `ProductsController` (`GET /products`), `ReservationsController` (`POST /reservations`) |
| Bootstrap | `backend/src/main.ts` — port **3001**, CORS **`http://localhost:3000`** |
| Modules | `InventoryModule`, `ReservationsModule`, `AppModule` |

**Notes:** `findByUserId` maps to `Reservation.holderId`. Persistence is in-memory only; Prisma schema is ready for a future adapter.

---

## Phase 3 — Frontend

> good lets move to the phase 3 frontend  
> create single nextjs page has minimal theme to make it look clean  
> it should show the product in a card style showing the name add some elements to show flash sale is going on add reserve now button  
> three states idle which is just the normal button loading which disables the button and shows something like reserving your unit or product success which starts a countdown from 10:00 and shows a confirmation  
> error which shows whatever message came back from the api with a way to retry  
>  
> pull the countdown into its own hook called useCountdown button posts to localhost 3001/reservation with product id and user id

**Implemented:**

| Piece | Path |
|-------|------|
| Single page | `frontend/src/app/page.tsx` |
| Countdown hook | `frontend/src/hooks/useCountdown.ts` |
| API client | `frontend/src/lib/api.ts` |
| Styling | **Tailwind CSS** (`tailwind.config.js`, `globals.css`) |

**Notes:**

- Prompt said `POST …/reservation` (singular); API is **`POST http://localhost:3001/reservations`** with `{ "productId", "userId" }`.
- States: `idle` | `loading` | `success` | `error` (+ page load / page error).
- Demo user: `user-demo-1` in `frontend/src/constants/api.ts`.
- Initial build used plain CSS; later updated to **Tailwind** during Phase 3 verification.

---

## Phase 4 — Tests

> now were in last phase which is Test phase  
> three jest unit tests in reservation testing the reservation domain class only no nest js no db no http just the class  
> test one stock is available reservation creates successfully and expiresat is around 10 mins from now on  
> test 2 stocks is zero it throws outofstockerror not just generic error test three the error message actually says something useful with the product id in it group them with describe blocks one group for when stock is available one for when its zero

**Implemented:**

| Piece | Path |
|-------|------|
| Spec file | `backend/src/modules/reservations/domain/entities/reservation.spec.ts` |
| Jest config | `backend/jest.config.js` |
| Run | `cd backend && npm test` |

**Structure:**

```
describe('Reservation.create')
  describe('when stock is available')
    ✓ creates successfully and sets expiresAt to about 10 minutes from now
  describe('when stock is zero')
    ✓ throws OutOfStock, not a generic Error
    ✓ includes the product id in the error message
```

---

## Verification

Prompts used to audit each phase after implementation:

> one final verification :  
> lets check all the phases 1 by 1  
> phase 1 schema and domain  
> does top of file has comments for why use relation was chosen  
> does it defines product and inventoryreservation  
> the reservation domain class is pure typscript  
> does the business logic has been enforced it should be check on creation auto calculates the expires at and throws error when stock is 0

> lets proceed with phase 2  
> check on repositories use case and controllers

> now phase 3  
> check the styling does it uses tailwind css  
> check the buttons  
> does the timer works  
> does it fetches the product on load and manages the four states  
> does it post the product id and userid  
> check all if not fix it

> now verify the phase 4

**Outcome:** Phases 1–4 verified; Phase 3 gaps fixed (Tailwind, countdown hook, loading UI).

---

## Meta & docs

> can you create readme and prompts.md i want you to extract my prompts to be there

> can you update the @prompts.md

**Artifacts:** [README.md](./README.md), this file.

---

## Quick reference — ports & URLs

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:3001 |
| `GET /products` | Catalog (pre-seeded iPhone 15) |
| `POST /reservations` | `{ "productId": "product_id-1", "userId": "…" }` |
