# Punggol “Green Miles” Demo – CDE2501

> **This repository contains a demo application used to visually present our Punggol “Green Miles” solution for Module CDE2501.**  
> It is not a production-ready system; the mobile experience and the analytics dashboard showcase the concept and planned capabilities.

## Overview

The solution is made up of two Expo/React Native and Next.js apps that work together to demonstrate how commuters in Punggol could earn “Green Miles” for sustainable travel and how government planners could analyse the resulting data.

- `apps/mobile`: Expo Go demo of the commuter application.  
- `apps/dashboard`: Next.js demo of the LTA/MOT analytics console.  
- `supabase`: Database schema, seed data, and placeholder edge functions to illustrate backend responsibilities.

## Planned Functionality – Mobile App

1. **Smart Activity Tracking**
   - Background GPS tracking with accuracy filters.
   - Automatic distance calculation per mode (walk, cycle, scooter, bus, MRT).
   - Polygon geo-fencing (Punggol Coast) so points accrue only within the target precinct.
   - Transit detection using Mapbox Map Matching and LTA DataMall feeds (planned integration).
2. **Green Miles Engine**
   - Points awarded based on distance, mode, time-of-day bonuses.
   - Challenge framework (weekly missions, streaks) and dynamic incentives.
   - Redemption flow producing voucher codes or partner QR claims (demo stubs today).
3. **Feedback & Reporting**
   - Structured feedback (UX, technical, transport issues) with optional geo-tagging and photo upload.
   - Offline demo mode and exaggerated UI to surface permissions state (GPS/Supabase connectivity).
4. **Future Enhancements**
   - Real-time trip persistence and sync when the device reconnects.
   - Push notifications for route nudges, reward reminders, and challenge completion.
   - Accessibility and localisation for multi-lingual commuters.

## Planned Functionality – Government Dashboard

1. **KPI Console**
   - Total trips, active commuters, CO₂ savings, reward redemption statistics.
   - Trend chart showing Green Miles accumulation by week; deep links to more detailed reports.
2. **Modal Split & Route Utilisation**
   - Recharts visualisation of mode share (rolling window).
   - Mapbox map overlay highlighting high-demand corridors, colour-coded by usage intensity.
   - Route side panel listing corridor frequency, distance, and share of total trips.
3. **Feedback Operations Console**
   - Categorised snapshot (UX, technical, transport service) with export capabilities for issue triage.
   - Planned integration with Supabase Edge Functions to refresh materialised analytics views.
4. **Future Enhancements**
   - Comparative analysis (e.g., before/after route adjustments, weather overlays, event impact).
   - Cohort segmentation (residents vs. workers, challenge participation rates).
   - Admin tooling to manage rewards, challenges, and partner performance.

## Getting Started (Demo)

```bash
# mobile demo (Expo Go)
cd apps/mobile
npm install          # first run only
npm run start -- --clear
```
Scan the QR with Expo Go. The **Quick preview (offline demo)** button keeps the experience available even when Supabase credentials are absent.

```bash
# dashboard demo (Next.js)
cd apps/dashboard
npm install
npm run dev
```
Visit the printed URL (usually `http://localhost:3000`). Install `pnpm` globally (`npm install -g pnpm`) if Next.js warns about missing workspace tools.

## Repository Structure

```
apps/
  mobile/        # Expo demo app
  dashboard/     # Next.js analytics console
docs/
  CONFIGURATION.md   # Environment variable setup guide
supabase/
  schema.sql         # Tables, policies, analytics views
  seed.sql           # Demo seeds (users, trips, challenges, rewards)
  functions/         # Placeholder edge functions
```

## Out of Scope (for the demo)

- Payment integration, real reward fulfilment, and identity verification.
- Production-grade authentication flows (magic link, SSO).
- Robust offline sync, analytics streaming, and infrastructure automation.

The goal of this repository is to **communicate the vision** of Punggol “Green Miles” with tangible prototypes, ready for stakeholder presentations and future development planning.

