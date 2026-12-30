# YAVASA

Production-oriented hospitality marketplace foundation built with Next.js, TypeScript and Supabase.

## Stack

- Next.js 16 App Router
- TypeScript
- Supabase Postgres + Auth + Storage + RLS
- Vercel deployment target
- YAVASA editorial hospitality design direction

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Then open http://localhost:3000.

Supabase credentials come from the project's Connect panel. The browser and server clients use `@supabase/ssr` with cookie-backed sessions, following Supabase's current Next.js SSR guidance.
