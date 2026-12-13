# Nexora International Exports

Next.js 15 website and admin CRM for garment manufacturing and export inquiries.

## Local development

1. Install Node.js 20.9 or newer and PostgreSQL (or create a Supabase project).
2. Copy `.env.example` to `.env` and replace the placeholders. Set `DATABASE_URL`, `DIRECT_URL`, `SESSION_SECRET`, `ADMIN_SEED_EMAIL`, and `ADMIN_SEED_PASSWORD`.
3. Install dependencies and prepare the database:

   ```bash
   npm ci
   npm run db:migrate
   npm run db:seed
   npm run dev
   ```

4. Open `http://localhost:3000`. The admin sign-in is at `/admin/login`; the seed email and password come from `ADMIN_SEED_EMAIL` and `ADMIN_SEED_PASSWORD`.

## Supabase database setup

1. Create a Supabase project and keep its database password private.
2. In **Connect**, copy a Transaction Pooler connection string for the app runtime. Use port `6543` and append `pgbouncer=true&connection_limit=1`; set it as `DATABASE_URL`.
3. Set `DIRECT_URL` to the project’s Direct connection (port `5432`) or Session Pooler connection string. Use this connection for Prisma schema migrations.
4. Run `npm run db:migrate` to apply the checked-in migrations, then `npm run db:seed` once to create the initial admin, catalogue, and CMS defaults. The seed command requires an explicitly configured email and a password at least 16 characters long.

If the database password contains URL-reserved characters, URL-encode them before placing the password in either connection string.

For a Vercel serverless runtime, Supabase’s Transaction Pooler is the pooled connection option. Do not expose either database URL to browser code or commit real credentials.

## Vercel deployment

1. Push this repository to GitHub, then import it into Vercel. Keep the project root as the Root Directory and select Next.js; Vercel detects the install and build configuration from `package.json`.
2. Add these **server-side** environment variables to Preview and Production in Vercel:

   - `DATABASE_URL` — Supabase Transaction Pooler URL.
   - `DIRECT_URL` — Supabase Direct or Session Pooler URL for migrations.
   - `SESSION_SECRET` — unique random value with at least 32 characters. Generate one with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`.
   - `ADMIN_SEED_EMAIL` and `ADMIN_SEED_PASSWORD` — unique administrator credentials; use at least 16 characters for the password.
   - `NEXT_PUBLIC_SITE_URL` — the canonical HTTPS URL for the deployment/domain.

3. Before the first production deployment, run `npm run db:migrate` and `npm run db:seed` from a trusted machine configured with the production database URLs and administrator credentials. The seed command will not use built-in default credentials. Do not run the production seed against a Preview database unless that is intentional.
4. Deploy from Vercel and check `/api/health`; it should report `database: "connected"`.
5. Add optional integrations only when configured: `RESEND_API_KEY` or SMTP variables plus `INQUIRY_NOTIFY_TO` for inquiry email; `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` for Cloudflare Turnstile; analytics variables are optional.

Vercel reads the `build` script (`prisma generate && next build`) automatically. Database migrations are intentionally a separate release step so preview builds do not migrate a production database.

## Useful commands

```bash
npm run typecheck
npm run build
npm run db:migrate   # apply checked-in Prisma migrations
npm run db:seed      # create initial admin and default content if absent
```

Admin-uploaded images and inquiry attachments are currently stored in PostgreSQL (`StoredFile`); Supabase Storage is not required by this implementation.
