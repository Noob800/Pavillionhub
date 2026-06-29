# Pavillion Hub — Kenya's Premier Technology Marketplace

## Overview
Full-stack premium technology marketplace AND business ERP for the Kenyan market. Features laptops, desktops, accessories, components, plus service offerings: repairs, upgrades, trade-ins, and business procurement. Includes an AI Smart Search as the primary UX layer. The admin panel is a full custom ERP / Business Operating System covering M-Pesa payments, cash, walk-in, WhatsApp sales flows, repairs job tracking, trade-in programme, procurement, warranties, leads pipeline, enhanced POS, and full website/product management — all in one system.

## Brand Identity
- **Name**: Pavillion Hub
- **Tagline**: Kenya's Premier Tech Destination
- **Logo**: Lightning bolt icon (dark square) + PAVILLION (black bold) + HUB (blue-600)
- **Currency**: KES (Kenyan Shillings) — usdToKes() converts DB USD prices at ×130 rate
- **Location**: Westlands, Nairobi, Kenya
- **Colors**: Blue-600 (primary CTAs/brand), Black/White (nav/text/bg), Emerald (trust signals only: warranty, in-stock, order confirm)
- **AI Assistant**: Mr.P — conversational AI layer, powered by OpenAI, floating on all pages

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
  api-zod/          — Generated Zod schemas + React Query hooks (orval output)
artifacts/
  techstore/        — React+Vite storefront + admin
  api-server/       — Express 5 REST API
```

## SEO Architecture

- **Meta management**: `react-helmet-async` (HelmetProvider wraps App; SEOHead on all public pages)
- **Structured data**: JSON-LD via inline `<script type="application/ld+json">` — Organization+LocalBusiness, WebSite+SearchAction (site-wide in Layout), Product+Offer+AggregateRating (per product), BreadcrumbList, FAQPage
- **robots.txt**: `artifacts/techstore/public/robots.txt` — blocks /admin, /cart, /checkout; allows all SEO URLs
- **Sitemap**: `/api/sitemap.xml` served by Express — 27 static URLs + all product slug URLs from DB
- **Authority pages**: `/laptops`, `/desktops`, `/accessories`, `/repairs-nairobi`, `/it-upgrades`, `/business-it`
- **Collection pages**: `/collections/:slug` (gaming-laptops, student-laptops, business-laptops, budget-laptops, new-arrivals, bestsellers)
- **Programmatic pages**: `/best/:slug` (best-laptops-for-students-kenya, gaming-laptops-kenya, laptops-under-50000, etc.)
- **Comparison engine**: `/compare/:slug1-vs-:slug2` — URL-based SEO comparison with structured data
- **Admin SEO panel**: `/admin/seo` — shows all indexed pages, product meta editor, View Sitemap button
- **SEO components**: `artifacts/techstore/src/components/seo/` — SEOHead, BreadcrumbNav, FAQSection, InternalLinks, SEOPageLayout

## Key Frontend Files

### Layout
- `src/components/layout/Navbar.tsx` — 3-layer navbar: announcement bar + main (logo + AI search + icons) + dark category bar
- `src/components/layout/Footer.tsx` — Dark footer with Kenyan contact info
- `src/components/layout/Layout.tsx` — Wrapper; injects Organization + WebSite JSON-LD schemas site-wide
- `src/components/ai/AISearchBar.tsx` — Intent-aware AI search (primary UX layer)

### Currency
- `src/lib/currency.ts` — formatKES(), usdToKes() utilities
- `src/components/common/PriceDisplay.tsx` — KES price display with discount %

### Product Components
- `src/components/products/ProductCard.tsx` — Clean card: NO ratings, spec chips, warranty + trade-in badges, KES pricing
- `src/components/products/ProductGrid.tsx` — Responsive grid (2/3/4 cols)

### Cart & Checkout
- `src/components/cart/CartDrawer.tsx` — Slide-out cart from Navbar (right side, 440px). `CartDrawerProvider` mounts in Layout. Shows live items, qty controls, KES subtotal, free-delivery progress (KES 50,000 threshold), Checkout CTA + green "Order via WhatsApp" CTA (formats cart as message to wa.me/254700123456), and a "Track an order" link.
- `src/pages/cart.tsx` — Standalone cart page (still routed at `/cart`)
- `src/pages/track-order.tsx` — **Phone-only public tracking** at `/track-order`. No login, no order ID required. Strict Kenyan mobile validation (07/01/2547/2541/+254 forms). Renders status timeline + items + WhatsApp escalation.
- API: `GET /api/orders/track?phone=XXX` — normalizes input to canonical 254XXXXXXXXX, exact-matches against ordersTable.customerPhone (digit-stripped), returns sanitized order list (no shipping address/notes).

### Pages
- `src/pages/home.tsx` — Homepage with trust bar (Kenyan), categories, featured/new arrivals/bestsellers
- `src/pages/products.tsx` — Left nav panel (TechMarke-style): categories, services, brands, KES price range
- `src/pages/product-detail.tsx` — Trade-in CTA panel, compare button, KES pricing, Service & Warranty tab
- `src/pages/compare.tsx` — Dell-style multi-product comparison table with spec matrix
- `src/pages/services/repairs.tsx` — Repair booking + KES pricing + booking form
- `src/pages/services/upgrades.tsx` — RAM/SSD/battery upgrade packages + booking
- `src/pages/services/trade-in.tsx` — Trade-in estimator + 3-step guide
- `src/pages/services/business.tsx` — Business procurement + RFQ form

### Home Components
- `src/components/home/HeroSection.tsx` — "Premium Tech, Kenyan Prices." split hero
- `src/components/home/CategoryGrid.tsx` — Category grid with service cards (SERVICE badge)
- `src/components/home/FeaturedBanner.tsx` — Mid-page promotional banner
- `src/components/ai/AIRecommendWidget.tsx` — AI recommendation section (dark bg)

## API Routes

```
GET  /api/products              — list with filters (category, brand, minPrice, maxPrice, sortBy, q)
GET  /api/products/featured     — featured products
GET  /api/products/new-arrivals — new arrivals
GET  /api/products/bestsellers  — bestsellers
GET  /api/products/:id          — product detail
GET  /api/products/:id/related  — related products
GET  /api/products/:id/reviews  — reviews
POST /api/products/:id/reviews  — submit review
GET  /api/categories            — all categories
GET  /api/cart                  — get cart (session-based)
POST /api/cart/add              — add to cart
POST /api/orders                — place order
GET  /api/orders/:id            — order detail
POST /api/ai/recommend          — AI product recommendations
POST /api/ai/chat               — AI chat
POST /api/ai/quote              — AI quotation
GET  /api/analytics/dashboard   — admin stats
GET  /api/analytics/revenue     — revenue chart data
GET  /api/analytics/top-products
GET  /api/analytics/category-breakdown
GET  /api/quotations            — admin quotations
POST /api/quotations            — submit service booking/quotation
GET  /api/inventory             — inventory
GET  /api/promotions            — promotions
GET  /api/customers             — customers
GET  /api/pos/products          — POS product list
```

## Important Patterns

### Cart
- Session ID stored in localStorage key `ts_session_id`
- API base: `${import.meta.env.BASE_URL}api`

### Compare Feature
- Product IDs stored in localStorage key `compare_products` (max 4)
- Managed by product detail "+ Add to Compare" button
- Compare page reads and fetches each product

### KES Currency
- DB prices are in USD; use `usdToKes(price)` to convert for display
- `formatKES(amount)` formats as "KES 519,870" using en-KE locale

### AI Smart Search Routing (AISearchBar)
- repair/fix/broken → /services/repairs
- trade-in/sell/exchange → /services/trade-in
- compare/vs → /compare
- upgrade/ram/ssd → /services/upgrades
- business/procurement/bulk/quote → /services/business
- default → /products?q=...

### Admin
- Routes unprotected at /admin/*
- POS at /admin/pos
- `AdminLayout.tsx` — dark sidebar (zinc-950, 210px fixed), grouped nav (COMMAND / OPERATIONS / COMMERCE / FINANCE / SUPPLY / CATALOGUE), no collapse button
- All admin pages follow: `p-6 space-y-5 max-w-screen-xl` wrapper, `text-lg font-semibold` page title, `text-sm text-zinc-400` subtitle
- Status indicators: status dots (`h-1.5 w-1.5 rounded-full bg-{color}`) + text — NOT pill badges
- Table headers: `text-xs font-medium text-zinc-500 uppercase tracking-wide`
- KPI cards: plain white card, xs uppercase label, `text-2xl font-semibold` number, no colored icon boxes
- Filter chips: `rounded-md` pills, active = `bg-zinc-900 text-white`, inactive = `bg-white border-zinc-200`
- Primary CTA buttons: always `bg-blue-600 hover:bg-blue-700 text-white size="sm"`
- Dialog titles: `text-base font-semibold` — no icons, no font-extrabold
- ERP modules: repairs, trade-in, leads, mpesa, warranties, procurement (full CRUD)
- ERP DB tables: repairs, trade_ins, mpesa_transactions, whatsapp_leads, suppliers, purchase_orders, warranties

## Known Notes
- `lib/api-zod/src/index.ts` MUST remain as `export * from "./generated/api"` ONLY (orval duplicate exports)
- API server port 8080, frontend Vite port 23741
- Default theme: light (ThemeProvider defaultTheme="light" in App.tsx)
- tsx binary: `/home/runner/workspace/node_modules/.bin/tsx`
- Seed script: `lib/db/seed.ts`
