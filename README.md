# Secure Nest Realty

Freeware MVP scaffold for a verified real-estate discovery and CRM product in Visakhapatnam.

## What is included

- Next.js App Router frontend with property discovery, detail pages, seller onboarding, CRM dashboard, and freeware ops page.
- WhatsApp `wa.me` enquiry links instead of paid WhatsApp Business API.
- OpenStreetMap embeds instead of Google Maps.
- Local Vizag landing image at `public/images/vizag.png`.
- Supabase-ready schema covering the thirteen PRD entities.
- Lead API route that writes to Supabase when environment variables are present and mirrors to a Google Apps Script webhook.
- GitHub Actions workflows for Supabase keep-warm and nightly `pg_dump` backup.

## Local development

```bash
npm install
npm run dev
```

If PowerShell blocks `npm.ps1`, run `npm.cmd install` and `npm.cmd run dev`.

## Environment

Copy `.env.example` to `.env.local` and fill only the services you are ready to connect.

Required for a full backend run:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `GOOGLE_SHEETS_WEBHOOK_URL`
- `NEXT_PUBLIC_WHATSAPP_NUMBER`

## Supabase setup

1. Create a free Supabase project.
2. Run `supabase/schema.sql` in the SQL editor.
3. Create private storage buckets for seller documents and public or Cloudinary-backed image URLs for listing images.
4. Use email OTP or magic links. Avoid SMS OTP for the freeware MVP.

## Property photos

See `UPLOADS.md`. Use Cloudinary for public listing photos, Supabase Storage for documents, or `public/images/properties` for local static testing.

## Google Sheets mirror

1. Create a Google Sheet with a `Leads` tab.
2. Open Apps Script and paste `scripts/google-sheets-webhook.gs`.
3. Deploy as a web app with access set to receive webhook posts.
4. Add the deployment URL to `GOOGLE_SHEETS_WEBHOOK_URL`.

## Freeware operations

- Set `HEALTHCHECK_URL` in GitHub repo secrets to the deployed site health route or homepage.
- Set `DATABASE_URL` in GitHub repo secrets for nightly backups.
- Use Vercel Hobby for quickest Next.js deployment or Cloudflare Pages if bandwidth becomes the main concern.
- Buy a domain later; the app can launch on `*.vercel.app` first.

## Escape hatches

- Supabase can be migrated to any managed Postgres provider because the schema is plain SQL.
- Images can move between Supabase Storage and Cloudinary because listings store URLs, not provider-specific IDs.
- Maps can move from OSM iframe to Leaflet or MapLibre without changing the data model.
