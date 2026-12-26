# CLAUDE.md

The VoyagerShell site (voyagershell.ai): a landing page with email signup, and docs. Next.js 14 on Vercel. The old Voyager web app is in this repository's history, not in the tree.

## Commands

```bash
npm run dev          # localhost:3000
npm run type-check
npm run lint
npm test
npm run build
```

## Where things are

- `app/page.tsx` landing page, with Sign up and Docs buttons. `app/signup/page.tsx` and `components/SignupForm.tsx` are the signup page.
- `app/docs/` docs routes. `content/docs/*.md` is the content. `lib/docs.ts` is the sidebar order.
- `app/api/subscribe/route.ts` calls `lib/subscribe.ts`, the only writer to the `subscribers` table.
- `supabase/migrations/` holds the full migration history. Migration 052 creates `subscribers`.

## Environment

`NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SECRET_KEY`. Never commit keys.

## Look

Dark `#050505` page, slate text, JetBrains Mono, the rainbow VOYAGER wordmark and the floating astronaut. Keep new pages in that style.
