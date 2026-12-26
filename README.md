# VoyagerShell site

The site at [voyagershell.ai](https://voyagershell.ai): a landing page with an email signup, and the docs.

- `/` is the landing page. Sign up opens `/signup`, where an email is stored for VoyagerShell updates. Docs opens the docs.
- `/docs` and `/docs/<slug>` are rendered from the Markdown files in `content/docs`. The sidebar order is the list in `lib/docs.ts`.
- `POST /api/subscribe` validates the email and writes it to the `subscribers` table. A repeat signup succeeds and adds no row.

## Run it

Needs Node.js 24.x and npm.

```sh
npm install
cp .env.example .env.local   # then fill in the two values
npm run dev                  # http://localhost:3000
```

Signup needs `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SECRET_KEY`. Without them `POST /api/subscribe` answers 500 "Signup is not set up yet." The docs need neither.

## Checks

```sh
npm run type-check
npm run lint
npm test
npm run build
```

## Database

`supabase/migrations/052_subscribers.sql` creates `subscribers`. Apply it to the Supabase project before signup can work. Row level security is on and there are no policies, so only the service role key can read or write the table.

## Adding a doc

Put `<slug>.md` in `content/docs`, starting with a `# Title` line, and add the slug and sidebar title to `DOCS` in `lib/docs.ts`. `npm test` fails if a file and the list disagree or a link points nowhere.
