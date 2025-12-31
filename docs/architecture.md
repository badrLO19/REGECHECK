# REGECHECK Architecture

## Goals & scope
- MVP for French OHS/Environment, extendable to other jurisdictions.
- Traceable rules engine (why a regulation applies) with structured obligations and evidence.
- Modular monorepo with shared types and simple CI/testing.

## Assumptions
- Auth is deferred; dev mode is open. NextAuth magic links planned later.
- Data sources are public authority links only; seed data is fictionalized.
- UI calls API directly via `NEXT_PUBLIC_API_URL`; same-origin in Docker.

## High-level design
- **Frontend**: Next.js (App Router, TS) with Tailwind UI components, wizard form using React Hook Form + Zod. Tabs for results, CSV export, minimal admin list.
- **Backend**: NestJS with Config + Prisma. Modules: `PrismaModule`, `RegulatoryModule`, `RulesEngine`. Endpoints for check, search, and admin CRUD.
- **Shared**: `packages/shared` contains Zod schemas, enums, and shared types for end-to-end safety.
- **Data**: PostgreSQL via Prisma. Entities: RegulatoryItem, Obligation, Recommendation, Evidence, AuditLog. Seed contains 10+ representative items.
- **Rules engine**: Simple tag-based matching (jurisdiction, domain, activity, risk, role) returning matched criteria for explainability; designed for later expression-based rules.
- **Infra**: Docker Compose for db/api/web. Prisma migrations and seed scripts included. CI (placeholder) uses lint/test; extend with prisma validate and type-check.

## Extensibility notes
- Add jurisdictions by expanding enums and seed data; add `jurisdiction` filtering in UI.
- Swap search backend by adding repository interface in `RegulatoryService` and feature flag.
- Add auth by wrapping API routes with guards and wiring NextAuth session tokens.
- For PDF export, add `/api/export` and client download using headless Chrome or `pdfkit`.

