# Groceries

Tiny shared groceries list for two people. No accounts — one list, shared by URL.

- **Shop mode**: tap an item to mark it bought; bought items sink to the end. Reset clears all marks.
- **Edit mode**: add, edit, and delete items. Each item has a name and an optional quantity in pcs or kg.
- Changes sync between devices via polling (every 60s + on window focus).

## Stack

Next.js (App Router) · Prisma 6 · Postgres (Neon in prod) · TanStack Query · Tailwind v4

## Local development

```bash
docker compose up -d
npx prisma migrate dev
npm run dev
```

The dev database runs on port 5434 (`.env` has the connection string).

## Deploy

Deployed on Render via `render.yaml` (build runs `prisma migrate deploy`). Set `DATABASE_URL` to the Neon connection string.
