# Supabase Setup

This folder contains SQL migrations and seed data so you can stand up the PGMP Green Miles backend quickly.

## Prerequisites

- [Supabase CLI](https://supabase.com/docs/guides/cli) installed locally.
- Supabase project created (free tier works).
- Service role and anon keys copied to your `.env` files (see `docs/CONFIGURATION.md`).

## Project Init

```bash
supabase link --project-ref <your-project-ref>
supabase db push --file supabase/schema.sql
supabase db seed --file supabase/seed.sql
```

Alternatively, open the Supabase dashboard → SQL Editor and paste the contents of `schema.sql`, followed by `seed.sql`.

## Row Level Security

RLS policies are included in the schema file. They enforce:

- Authenticated commuters can only read/write their own trips, redemptions, and feedback.
- Service role (used by the analytics dashboard) bypasses restrictions.
- Aggregated analytics views are read-only.

## Edge Functions

Skeleton edge functions live under `supabase/functions`. Deploy them once you flesh out the logic:

```bash
supabase functions deploy trip-complete
supabase functions deploy analytics-refresh
```

They’re referenced by the mobile app when completing a trip and by the dashboard for background aggregation.

## Next Steps

1. Create initial users via Supabase Auth (email/password) that match the demo credentials or your own.
2. Set up scheduled refresh for analytics materialized views if you move beyond demo data.
3. Extend policies when you introduce additional roles (e.g., field officers).

