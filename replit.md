# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Frontend**: React + Vite + Tailwind CSS + shadcn/ui

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Artifacts

### Toko Online (toko-online)
- **Preview path**: `/`
- **Type**: React + Vite web app
- **Purpose**: Indonesian online store (e-commerce)
- **Features**: Product listing, product detail, shopping cart (localStorage), checkout, order confirmation

### API Server (api-server)
- **Preview path**: `/api`
- **Type**: Express 5 API server
- **Endpoints**:
  - `GET /api/products` — list products with optional category/search filter
  - `GET /api/products/featured` — featured products
  - `GET /api/products/categories` — distinct categories
  - `GET /api/products/:id` — single product
  - `GET /api/orders` — all orders
  - `POST /api/orders` — create order
  - `GET /api/orders/summary` — order stats
  - `GET /api/orders/:id` — single order

## Database Schema

- `products` — products table (id, name, description, price, category, image_url, stock, featured)
- `orders` — orders table (id, customer_name, customer_email, customer_phone, customer_address, total, status)
- `order_items` — order line items (id, order_id, product_id, product_name, quantity, price)
