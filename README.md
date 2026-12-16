<div align="center">

# 🏍️ Moto Parts

**English** · [Español](README.es.md)

**Inventory and point-of-sale system for a motorcycle parts store.**

### [▶ Try the demo](https://motoparts-demo.vercel.app)

One click to get in, no sign-up. It runs on sample data that resets every day: you can make sales, add products and try everything.

![Next.js](https://img.shields.io/badge/Next.js_16-000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232a?logo=react&logoColor=61dafb)
![Supabase](https://img.shields.io/badge/Supabase-1c1c1c?logo=supabase&logoColor=3ecf8e)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-0b1120?logo=tailwindcss&logoColor=38bdf8)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-000?logo=shadcnui&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000?logo=vercel&logoColor=white)

<img src="docs/capturas/panel.png" alt="Dashboard with today's sales, stock alerts and best sellers" width="100%">

</div>

I built it as a custom solution so a motorcycle parts business can run the store without hassle: solid under the hood and simple to use day to day. **It is in production and used daily by the business.** That version is private; the [demo](https://motoparts-demo.vercel.app) is the same system with its own database and sample data.

> The user interface is in Spanish, since it was built for a business in Argentina.

## ✨ Features

- **Dashboard:** today's sales, inventory value, low-stock alerts, best sellers and products per supplier.
- **Point of sale:** fast search, barcode scanner support, cart with discounts and payment methods, and stock checks on every sale.
- **Inventory:** search and filters, create and edit products with margin calculation, bulk price increases and supplier price-list imports from Excel, using the day's dollar exchange rate and automatic name translation.
- **Restock from your phone:** find the part, tap it and enter how many arrived (or how many are on the shelf): the app does the math. Quick product creation with just name, price and quantity.
- **Stock movements:** every change (restocks, counts, sales, imports and edits) is logged with who made it and when, and mistaken restocks can be undone.
- **Sales history:** summary by period (total, average ticket and breakdown by payment method), receipts to print or send via WhatsApp, and voiding sales with stock restored.
- **Supplier invoices:** upload the PDF and the system reads the number, supplier, dates and total, then tracks the payment status with due-date alerts.
- **Installable app (PWA)** on desktop or mobile, with a layout adapted to each screen.

## 📸 Screenshots

<table>
  <tr>
    <td width="50%"><img src="docs/capturas/punto-de-venta.png" alt="Point of sale with cart and payment methods"><br><sub>Point of sale</sub></td>
    <td width="50%"><img src="docs/capturas/inventario.png" alt="Inventory with search, filters and stock status"><br><sub>Inventory</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/capturas/historial.png" alt="Sales history with today's summary"><br><sub>Sales history</sub></td>
    <td width="50%" align="center"><img src="docs/capturas/celular.png" alt="Point of sale on a phone" width="45%"><br><sub>On mobile</sub></td>
  </tr>
</table>

## 🛠️ Tech stack

| Layer | Technology |
| --- | --- |
| Frontend and API | **Next.js 16** (App Router, Route Handlers, Proxy) + React 19 |
| UI | **Tailwind CSS v4** + **shadcn/ui** components (Radix) and **Lucide** icons |
| Database | **Supabase** (Postgres) with Row Level Security and SQL functions for transactional logic |
| File storage | **Supabase Storage** (private bucket for invoice PDFs) |
| Authentication | **Supabase Auth** (email and password, cookie-based session with `@supabase/ssr`) |
| Cron jobs | **Vercel Cron** (daily) and **GitHub Actions** (every 2 days) → `/api/cron/keepalive` so Supabase doesn't pause the project |
| CI/CD | **GitHub Actions** (lint, build and migration checks) + deploys on **Vercel** |

## 📁 Project structure

```
src/
├── app/
│   ├── (panel)/            # Protected pages: dashboard, inventory, restock, POS, history, invoices
│   ├── login/              # Sign-in screen
│   ├── api/                # Route Handlers (they replace the former .NET API)
│   │   ├── productos/      # CRUD, import, bulk price increase, rename supplier, stats
│   │   ├── ventas/         # create, list and void sales (restores stock)
│   │   ├── facturas/       # CRUD, PDF parsing (extract) and file link
│   │   ├── stock/          # add or count stock, quick create, movements and undo
│   │   ├── cotizacion/     # Dollar exchange rate (dolarapi.com) for importing USD price lists
│   │   ├── admin/          # Data reset (administrators only)
│   │   ├── demo/           # One-click demo sign-in (demo only)
│   │   └── cron/           # keepalive and daily demo reset
│   ├── layout.js
│   └── manifest.js         # PWA manifest
├── components/             # App screens
│   ├── app/                # Shared pieces (header, empty state, fields, file upload)
│   └── ui/                 # shadcn/ui base components
├── lib/
│   ├── api.js              # Functions the components use to call the API
│   ├── http.js             # Route Handler helpers (auth, errors)
│   ├── facturas/           # Invoice PDF parser (+ tests)
│   ├── demo/               # Public demo: sample data and daily reset
│   └── supabase/           # Supabase clients (browser and server)
└── proxy.js                # Refreshes the session and protects routes
supabase/
├── config.toml             # Local environment config (Supabase CLI)
└── migrations/             # Schema, RLS and SQL functions
.github/workflows/
├── ci.yml                  # Lint + build + migration checks on every push/PR
├── keepalive.yml           # Cron every 2 days
└── supabase-migrations.yml # Applies migrations to production on push to main
```

## ⚙️ Local development

Requirements: Node.js 20.9+ and (optional, for the local database) Docker.

```bash
npm install
```

```bash
cp .env.example .env.local
```

### Option A: Local Supabase (recommended for development)

```bash
npx supabase start
```

The command applies the migrations and prints the `API URL` and the `Publishable key`: copy them into `.env.local`. Public sign-up is disabled, so create your user from Supabase Studio (http://127.0.0.1:54323 → Authentication → Add user).

### Option B: Cloud Supabase project

Use your project's URL and publishable key (see "Deploying to production").

### Run the app

```bash
npm run dev
```

Go to http://localhost:3000 and sign in with your email and password.

Unit tests (invoice parser, receipts, demo data and exchange rate):

```bash
npm test
```

## 🚢 Deploying to production

### 1. Supabase

1. Create a project at [supabase.com](https://supabase.com).
2. Apply the schema with the CLI (`npx supabase link --project-ref <id>` and `npx supabase db push --remote`), or paste each file in `supabase/migrations/` **in order** into the **SQL Editor**. The invoices migration also creates the private `facturas` bucket in Storage.
3. In **Authentication → Sign In / Providers**, turn off **Allow new users to sign up** (only users you create should get in).
4. In **Authentication → Users → Add user**, create the users. To make one an **administrator** (able to reset the data from their user menu), run this in the **SQL Editor**:
   ```sql
   update auth.users set raw_app_meta_data = raw_app_meta_data || '{"rol":"admin"}' where email = 'you@example.com';
   ```
   To remove it: `raw_app_meta_data - 'rol'`. The change applies on the next sign-in.
5. In **Authentication → URL Configuration**, set the Vercel URL as the *Site URL*.

### 2. Vercel

1. Import the GitHub repository at [vercel.com](https://vercel.com) (Next.js is detected automatically).
2. Add the environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
   - `CRON_SECRET` (generate it with `openssl rand -hex 32`)
3. Every push to `main` deploys to production and every PR gets a preview.

### 3. GitHub (Settings → Secrets and variables → Actions)

| Secret | Purpose |
| --- | --- |
| `APP_URL` | Production URL on Vercel (e.g. `https://motoparts.vercel.app`) |
| `CRON_SECRET` | Same value as in Vercel |
| `SUPABASE_ACCESS_TOKEN` | Supabase personal access token (Account → Access Tokens) |
| `SUPABASE_DB_PASSWORD` | Project database password |
| `SUPABASE_PROJECT_ID` | Project reference ID |

The last three are only needed if you want new migrations to be applied automatically on push to `main`.

## ⏰ Cron jobs

Supabase pauses free projects after 7 days of inactivity. To prevent that, two independent cron jobs call `GET /api/cron/keepalive` with the header `Authorization: Bearer <CRON_SECRET>`, and that endpoint runs a database query:

- **Vercel Cron** (`vercel.json`): every day at 11:23 (Argentina time). Vercel sends the `CRON_SECRET` automatically, taken from the project's environment variables. You can see it in Vercel → project → **Settings → Cron Jobs**.
- **GitHub Actions** (`keepalive.yml`): every 2 days. It can be triggered manually from **Actions → Keepalive Supabase → Run workflow**.

> GitHub only runs scheduled workflows on the default branch, and disables them on public repositories after 60 days without commits. That's why there's also the Vercel cron, which has no such limitation.

## 🎮 Public demo

To showcase the app in a portfolio there is a **separate demo**: the same code deployed to another Vercel project, connected to another Supabase project with sample data. The business's real data is never exposed.

- The sign-in screen shows an **Entrar a la demo** button: it signs in a demo user on the server, with no password needed.
- Inside the app there's a notice that it's a demo, and the email and password can't be changed.
- Every day at 12:07 (Argentina time), `GET /api/cron/reset-demo` (Vercel cron) wipes everything and reloads the data from `src/lib/demo/datos.js`, with dates relative to the current day and sales only during store hours. It also creates the demo user if it doesn't exist, or resets its password.
- If a visitor changes the demo user's password or email (possible from the browser console even though the app doesn't offer it), the next **Entrar a la demo** restores the user and signs in anyway.
- Receipts in the demo show an example business, not the real store's details.
- Everything is enabled with `DEMO_MODE=true`. In production that variable doesn't exist and the demo routes return 404.

Environment variables for the demo's Vercel project:

| Variable | Value |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | The ones from the **demo** Supabase project |
| `SUPABASE_SERVICE_ROLE_KEY` | Secret key (service_role) of the demo project. Only used for the reset |
| `DEMO_MODE` / `NEXT_PUBLIC_DEMO_MODE` | `true` |
| `DEMO_EMAIL` / `DEMO_PASSWORD` | Demo user (created automatically on the first reset) |
| `CRON_SECRET` | Any long random value |

To reset it manually: Vercel → demo project → **Settings → Cron Jobs → `/api/cron/reset-demo` → Run**.

## 🔐 Security

- Every table has **Row Level Security**: only authenticated users can read or write; the anonymous role has no access.
- Critical operations (recording/voiding sales, imports, bulk price increases) are **Postgres functions** that run in a single transaction and lock the stock rows to prevent concurrent sales of the same product.
- SKUs are unique, case-insensitive.
- Sales store the product's name and SKU: if the product is deleted later, the history is preserved.
- **Reset data** (deletes products, sales, invoices and movements; keeps users) is only shown to administrators, requires typing `BORRAR TODO`, and the database checks the role again: a regular user can't run it even by calling the API directly. The role lives in `app_metadata`, which users can't modify.

---
*Built with care to make everyday work simpler.*
