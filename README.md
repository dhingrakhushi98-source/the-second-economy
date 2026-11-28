# The Second Economy

A React + Vite marketplace concept connecting businesses with unused resources to people and organisations ready to put them to work.

## Run locally

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Build and preview the production bundle with:

```bash
npm run build
npm run preview
```

## Included

- Responsive Home, Marketplace, List Resources, About, How It Works, Dashboard and Contact views.
- Search and category filters, sample resources, resource detail dialogs, listing submission, loading feedback and empty states.
- Optional Supabase email/password authentication and listing insert integration.
- Vercel SPA rewrite configuration.

The sample marketplace content is illustrative. New listing submissions are held in browser memory until a Supabase project is configured; contact form submissions are a front-end demo and are not transmitted. Impact values are not fabricated: the dashboard explicitly marks unavailable metrics instead of suggesting real activity.

## Supabase setup (optional)

1. Create a Supabase project.
2. Copy `.env.example` to `.env.local` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` using the project's public URL and anon/publishable key. Never use a `service_role` key in a browser app.
3. In Supabase Authentication, enable email/password sign-in and configure the allowed redirect URLs for local development and your deployed site.
4. Create a `listings` table for persistent listings. The current insert uses columns `title`, `category`, `description`, `quantity`, `location`, `condition`, `price`, and `image_url`; add an `id` and `created_at` as appropriate. Configure Row Level Security and policies before enabling writes. Do not expose listings or user data without an intentional access policy.
5. Run `npm run dev` again after changing environment variables.

Authentication helpers live in `src/lib/supabase.js`. Until the environment variables are set, the UI clearly indicates that account access is unavailable and marketplace examples remain local demo data.

## Deploy to Vercel

1. Import this GitHub repository into Vercel.
2. Use the Vite defaults: build command `npm run build`, output directory `dist`, install command `npm install`.
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Vercel project environment variables if using Supabase. Use only the public anon/publishable key in frontend variables; never add service-role or other secret keys.
4. Deploy. `vercel.json` includes an SPA rewrite so client-side routes resolve to the app.

## Notes

Resource photos use remote Unsplash image URLs. Replace them with owned or licensed assets before production. This repository provides a functional frontend foundation, not a production marketplace backend: payment processing, messaging, verification, image uploads and durable listing management require backend implementation and security review.
