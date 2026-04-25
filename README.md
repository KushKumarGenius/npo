# Tech Access Initiative

Production-style marketing site and internal admin for technology access requests: **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, **Supabase (Postgres + Auth)**, and **API routes** for secure writes.

## Prerequisites

- Node.js 20+
- A [Supabase](https://supabase.com/) project

## 1. Supabase setup

1. Create a project in the Supabase dashboard.
2. Open **SQL Editor** and run the script in `supabase/schema.sql`. It creates the `requests` table, indexes, and RLS policies so **authenticated** users can read and update rows.
3. Under **Authentication → Users**, create a user (email + password) for staff. That account is used at `/admin/login`.

Public submissions are inserted by the Next.js API route using the **service role** key (server-only), so you do not need an anonymous insert policy for production.

## 2. Environment variables

Copy `.env.example` to `.env.local` and fill in:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon (public) key — used by the browser for admin sign-in |
| `SUPABASE_SERVICE_ROLE_KEY` | Service role key — **server only**; used by `POST /api/requests` to insert rows |

Never expose `SUPABASE_SERVICE_ROLE_KEY` to the client or commit it to git.

## 3. Run locally

```bash
npm install
npm run dev
```

- Site: [http://localhost:3000](http://localhost:3000)
- Request form: [http://localhost:3000/request](http://localhost:3000/request)
- Admin: [http://localhost:3000/admin/login](http://localhost:3000/admin/login) (use the Supabase Auth user you created)

## 4. Production build

```bash
npm run build
npm start
```

Ensure the same environment variables exist in your hosting provider (e.g. Vercel).

## Project structure (high level)

- `src/app/(public)/` — Home, About, Request (marketing chrome via layout).
- `src/app/admin/` — Admin login (`(auth)`) and dashboard (`(dashboard)`) with sidebar shell.
- `src/app/api/requests` — Public `POST` to create a request (service role).
- `src/app/api/admin/requests` — Authenticated `GET`; `PATCH` on `[id]` for status updates.
- `src/middleware.ts` — Protects `/admin/*` except `/admin/login`; refreshes Supabase session cookies.
- `src/components/` — UI primitives, marketing sections, request form, admin views.

## Design notes

The palette follows the reference initiative (warm paper background, deep pine / teal greens, restrained borders and soft shadows). Typography uses **Inter** via `next/font`. Spacing favors an 8-based rhythm and `rounded-2xl` surfaces for a calm, product-like feel.
