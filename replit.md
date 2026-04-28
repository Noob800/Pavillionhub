# TechStore — Premium Tech Ecommerce

## Overview
Full-stack premium ecommerce website for tech products (laptops, desktops, accessories, components). Features an AI sales assistant, full admin dashboard with POS, analytics, inventory management, and quotation system.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React + Vite (wouter router, shadcn/ui, TanStack Query, Zustand)
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **AI**: OpenAI via Replit AI Integrations (AI_INTEGRATIONS_OPENAI_BASE_URL + AI_INTEGRATIONS_OPENAI_API_KEY)
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

- `artifacts/techstore` — React+Vite frontend (port 23741, preview path `/`)
- `artifacts/api-server` — Express 5 API server (port 8080)

## Package Structure

```
lib/
  db/               — Drizzle ORM schema + PostgreSQL client
  api-spec/         — OpenAPI spec (openapi.yaml)
  api-zod/          — Generated Zod schemas from OpenAPI
  api-client-react/ — Generated TanStack Query hooks from OpenAPI
  integrations-openai-ai-server/ — OpenAI server SDK wrapper
  integrations-openai-ai-react/  — OpenAI React hooks (voice)
artifacts/
  api-server/       — Express API server
  techstore/        — React+Vite frontend
```

## Frontend Pages
- `/` — Home (hero, categories, featured products, AI recommend widget)
- `/products` — Products listing with filters, sorting, pagination
- `/products/:id` — Product detail (gallery, specs, reviews, add to cart)
- `/cart` — Shopping cart (promo codes, quantities)
- `/checkout` — Checkout form + order placement
- `/order-confirmation/:orderId` — Order confirmation
- `/search` — Search results
- `/compare` — Product comparison table
- `/deals` — Deals/sales page with countdown timer
- `/admin` — Admin dashboard (stats, recent orders)
- `/admin/products` — Product management (CRUD)
- `/admin/orders` — Order management
- `/admin/customers` — Customer management
- `/admin/inventory` — Inventory control
- `/admin/quotations` — Quotation management
- `/admin/promotions` — Promotion/discount management
- `/admin/analytics` — Analytics with recharts
- `/admin/pos` — Point of Sale system

## API Endpoints (base: /api)
Products, categories, search, compare, cart, orders, customers, quotations, inventory, promotions, reviews, analytics, POS, AI chat/recommendations/quote-generation

## AI Routes
- `POST /api/ai/chat` — AI sales assistant chat (GPT-5.4)
- `POST /api/ai/recommend` — Product recommendations by use case + budget
- `POST /api/ai/generate-quote` — Auto-generate quotation from conversation

## Database Schema
Tables: categories, products, customers, orders, quotations, cart_items, reviews, promotions, pos_sales, conversations, messages

## Color Palette
- Primary: black/white
- Secondary (emerald): `142 71% 45%`
- Accent (blue): `217 91% 60%`
- Font: Inter

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/db run push-force` — force push (resolves column conflicts)
- `/home/runner/workspace/node_modules/.bin/tsx lib/db/seed.ts` — re-seed sample products

## Important Notes
- `lib/api-zod/src/index.ts` must remain as `export * from "./generated/api"` ONLY (not types) — orval generates both and causes TS2308 duplicate export errors
- Cart uses localStorage key `ts_session_id` for anonymous session persistence
- API server runs on port 8080, frontend Vite on port 23741
- Admin routes are currently unprotected (no auth)
- OpenAI env vars auto-provisioned via Replit AI Integrations
