# REGECHECK Task Plan

## Milestones
- **P0**: Scaffold, seed, and MVP flow (this commit).
- **P1**: Auth, admin CRUD UI, richer reasoning, pagination.
- **P2**: Multi-country, Elasticsearch, PDF export, analytics.

## Work Breakdown

### MVP (P0)
- [x] Repo structure (web/api/shared/infra/docs)
- [x] Docker Compose for web + api + db
- [x] Prisma schema and seed data (10–20 items)
- [x] Rules engine MVP + POST `/api/check`
- [x] GET `/api/items` + `/api/items/:id`
- [x] Next.js wizard + results tabs + CSV export
- [x] Admin listing (dev-only)
- [x] README + architecture doc + tasks
- [x] Unit test for rules engine

### V1 (P1)
- [ ] Email magic-link auth (NextAuth) and session-aware API calls
- [ ] Admin CRUD UI with forms + validation
- [ ] Pagination and full-text search in PostgreSQL
- [ ] Role-based reasoning (per actor) and richer explanations
- [ ] CI: lint + test + typecheck + prisma validate
- [ ] Error handling and empty states in UI
- [ ] Secrets management and config validation

### V2 (P2)
- [ ] Multi-country support with i18n and jurisdiction tagging
- [ ] External search provider (Elasticsearch/Meilisearch switch)
- [ ] PDF export with branding
- [ ] Audit log viewer and dashboards
- [ ] Observability (logging, tracing, metrics)
- [ ] Data quality workflows (review/approval states)

## Acceptance Criteria (per epic)
- **Rules engine & data**: Given a valid user context, API returns at least one matching regulation with obligations and reasoning; seed data loads via `prisma db seed`.
- **API surface**: Endpoints `/api/check`, `/api/items`, `/api/items/:id` respond with JSON and HTTP 200 for happy paths; validation errors return 400.
- **UI wizard**: User can complete steps, submit, and see tabs with populated data; CSV export downloads without errors.
- **Infra**: `docker compose up` starts db, api, web; migrations apply; env examples exist.
- **Quality**: Lint and unit tests pass locally; types come from `@regecheck/shared`.

