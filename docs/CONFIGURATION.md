# Environment Setup

Use the sample values below to configure secrets locally. Store real credentials in `.env` (mobile) and `.env.local` (dashboard) files – never commit them.

## 1. Supabase

1. Create a Supabase project and note the **Project URL** and **Anon key**.
2. For the admin dashboard you also need the **Service Role key** (keep this private).
3. Add the following variables:

   ```bash
   EXPO_PUBLIC_SUPABASE_URL=
   EXPO_PUBLIC_SUPABASE_ANON_KEY=
   EXPO_PUBLIC_SUPABASE_STORAGE_BUCKET=feedback-images

   NEXT_PUBLIC_SUPABASE_URL=
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhtcGpyZG1wbW12aGVwdG1zeHp1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI1Nzk1NjcsImV4cCI6MjA3ODE1NTU2N30.sfSfdhiCi3k8I7oP9LV7oygvfZuOZwlTDuNbfQy4AUs
   SUPABASE_SERVICE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhtcGpyZG1wbW12aGVwdG1zeHp1Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjU3OTU2NywiZXhwIjoyMDc4MTU1NTY3fQ.lcrmd0dYF_p69JcbkLT9w3r0VXkgCELaCjceYisIZZA
   ```

4. In Supabase Storage create a bucket called `feedback-images` for uploaded reports.

## 2. Mapbox

1. Create an account at [mapbox.com](https://account.mapbox.com/).
2. Generate a **public access token** with default scopes.
3. Add it to both applications:

   ```bash
   EXPO_PUBLIC_MAPBOX_TOKEN=
   NEXT_PUBLIC_MAPBOX_TOKEN=pk.eyJ1IjoieWFuZ3poZW56aGFvIiwiYSI6ImNtaHB1dGM2NTBwdHgycnE0cDVmN3g3b28ifQ.NkDAyICVS5qDu8006azw4A
   ```

The mobile app uses the token for Map Matching API calls (coming implementation), while the dashboard renders the mobility heatmap.

## 3. LTA DataMall

1. Register at [LTA DataMall](https://datamall.lta.gov.sg/) and request an **Account Key** for GTFS feeds and real-time APIs.
2. Store the key in environment variables:

   ```bash
   EXPO_PUBLIC_LTA_API_KEY=
   NEXT_PUBLIC_LTA_API_KEY=6M5dNq6QSEOGYteK7Nn2vg==
   ```

The key will power public transport detections once backend integration is connected.

## 4. Running Locally

- **Mobile app (Expo):**

  ```bash
  npm install
  cd apps/mobile
  cp .env.example .env
  # fill values
  npm run start
  ```

- **Analytics dashboard (Next.js):**

  ```bash
  npm install
  cd apps/dashboard
  cp .env.example .env.local
  # fill values
  npm run dev
  ```

> ✅ Place mobile secrets in `apps/mobile/.env`.  
> ✅ Place dashboard secrets in `apps/dashboard/.env.local`.  
> ✅ Never commit real keys—only `.env.example` remains in version control.

## 5. Additional Notes

- Replace the demo credentials in `SignInScreen` once Supabase auth users are seeded.
- For production, configure Mapbox URL restrictions and move secrets into Expo/Vercel environment settings.
- Backend schemas and edge functions are planned in the next milestone.

