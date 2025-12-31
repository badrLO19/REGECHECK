# REGECHECK

Regulatory monitoring web application for Occupational Health, Safety, and Environment. MVP targets France with extendable design for additional regions.

## Repository layout
- `apps/web`: Next.js App Router frontend with Tailwind/shadcn-style UI and React Hook Form wizard.
- `apps/api`: NestJS API with Prisma/PostgreSQL and simple rules engine.
- `packages/shared`: Shared types and Zod schemas.
- `infra`: Docker Compose for db + api + web.
- `docs`: Architecture and assumptions.

## Prerequisites
- Node.js 18+
- npm (workspaces enabled)
- PostgreSQL 14+ (or use Docker)

## Setup
```bash
npm install
```

### Environment
- `apps/api/.env` copy from `.env.example` and set `DATABASE_URL` and `PORT`.
- `apps/web/.env` copy from `.env.example` and set `NEXT_PUBLIC_API_URL` (default `http://localhost:3001`).

### Database
```bash
cd apps/api
npx prisma generate
npx prisma migrate dev --name init
npx prisma db seed
```

### Run locally
Terminal 1 (API):
```bash
cd apps/api
npm run start:dev
```

Terminal 2 (Web):
```bash
cd apps/web
npm run dev
```

Or use root scripts:
```bash
npm run dev
```

### Docker Compose (local)
```bash
cd infra
docker compose up --build
```

### Tests
```bash
cd apps/api
npm test
```

### Lint
```bash
npm run lint --workspaces
```

## API highlights
- `POST /api/check` – run rules engine for a user context.
- `GET /api/items` – list/search regulatory items.
- `GET /api/items/:id` – fetch single item.
- `POST/PUT /api/items` – simple admin CRUD (dev only).

## UI highlights
- Hero landing page and “Check my obligations” wizard.
- Results tabs (Regulations / Obligations / Recommendations / Evidence / Why it applies).
- CSV export of obligations.
- Minimal admin listing.

## Notes
- Data is fictionalized and references public authorities only; no copyrighted scraping.
- Designed to extend to other countries, search providers, and authentication later.

