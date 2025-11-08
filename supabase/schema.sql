-- Enable required extensions
create extension if not exists "uuid-ossp";
create extension if not exists "pgcrypto";

-- Profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text,
  avatar_url text,
  commuter_type text,
  home_lat double precision,
  home_lng double precision,
  created_at timestamptz default timezone('utc', now())
);

alter table public.profiles enable row level security;

create policy "Users can view own profile" on public.profiles
  for select using (auth.uid() = id);

create policy "Users can update own profile" on public.profiles
  for update using (auth.uid() = id);

create policy "Service role has full access to profiles"
  on public.profiles for all using (auth.role() = 'service_role');

-- Trips
create table if not exists public.trips (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  mode text not null check (mode in ('Walk', 'Cycle', 'Bus', 'MRT', 'Scooter')),
  distance_km numeric(6,2) not null,
  duration_seconds integer not null,
  points_awarded integer not null,
  completed_at timestamptz not null default timezone('utc', now()),
  route_geojson jsonb,
  created_at timestamptz default timezone('utc', now())
);

create index if not exists trips_user_id_idx on public.trips(user_id);
create index if not exists trips_completed_at_idx on public.trips(completed_at desc);

alter table public.trips enable row level security;

create policy "Users can view own trips" on public.trips
  for select using (auth.uid() = user_id);

create policy "Users can insert own trips" on public.trips
  for insert with check (auth.uid() = user_id);

create policy "Service role full access trips"
  on public.trips for all using (auth.role() = 'service_role');

-- Trip Segments
create table if not exists public.trip_segments (
  id uuid primary key default gen_random_uuid(),
  trip_id uuid references public.trips(id) on delete cascade,
  mode_detected text,
  confidence numeric(3,2),
  path_geojson jsonb,
  created_at timestamptz default timezone('utc', now())
);

create index if not exists trip_segments_trip_id_idx on public.trip_segments(trip_id);

alter table public.trip_segments enable row level security;

create policy "Users view segments for own trips" on public.trip_segments
  for select using (
    exists (
      select 1
      from public.trips t
      where t.id = trip_id and t.user_id = auth.uid()
    )
  );

create policy "Service role full access trip_segments"
  on public.trip_segments for all using (auth.role() = 'service_role');

-- Points ledger
create table if not exists public.points_ledger (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  type text not null check (type in ('earn', 'redeem', 'bonus')),
  points integer not null,
  reference text,
  metadata jsonb,
  created_at timestamptz default timezone('utc', now())
);

create index if not exists points_ledger_user_idx on public.points_ledger(user_id);

alter table public.points_ledger enable row level security;

create policy "Users view own ledger" on public.points_ledger
  for select using (auth.uid() = user_id);

create policy "Service role full access ledger"
  on public.points_ledger for all using (auth.role() = 'service_role');

-- Challenges
create table if not exists public.challenges (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  target_value numeric(6,2) not null,
  metric text not null check (metric in ('distance_km', 'rides_count')),
  reward_points integer not null,
  start_at timestamptz not null,
  end_at timestamptz not null,
  created_at timestamptz default timezone('utc', now())
);

alter table public.challenges enable row level security;

create policy "Challenges readable by all authenticated users" on public.challenges
  for select using (true);

create policy "Service role manages challenges"
  on public.challenges for all using (auth.role() = 'service_role');

-- Challenge progress
create table if not exists public.challenge_progress (
  id uuid primary key default gen_random_uuid(),
  challenge_id uuid references public.challenges(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  progress_value numeric(6,2) not null default 0,
  completed boolean default false,
  updated_at timestamptz default timezone('utc', now()),
  unique(challenge_id, user_id)
);

alter table public.challenge_progress enable row level security;

create policy "Users view own progress" on public.challenge_progress
  for select using (auth.uid() = user_id);

create policy "Service role manages progress"
  on public.challenge_progress for all using (auth.role() = 'service_role');

-- Rewards
create table if not exists public.rewards (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  category text,
  cost_points integer not null,
  inventory integer,
  partner text,
  created_at timestamptz default timezone('utc', now())
);

alter table public.rewards enable row level security;

create policy "Rewards readable by all authenticated users" on public.rewards
  for select using (true);

create policy "Service role manages rewards"
  on public.rewards for all using (auth.role() = 'service_role');

-- Redemptions
create table if not exists public.redemptions (
  id uuid primary key default gen_random_uuid(),
  reward_id uuid references public.rewards(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  voucher_code text,
  status text default 'reserved',
  created_at timestamptz default timezone('utc', now())
);

alter table public.redemptions enable row level security;

create policy "Users view own redemptions" on public.redemptions
  for select using (auth.uid() = user_id);

create policy "Users create redemptions for self" on public.redemptions
  for insert with check (auth.uid() = user_id);

create policy "Service role manages redemptions"
  on public.redemptions for all using (auth.role() = 'service_role');

-- Feedback
create table if not exists public.feedback (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  category text,
  message text not null,
  photo_url text,
  latitude double precision,
  longitude double precision,
  created_at timestamptz default timezone('utc', now()),
  status text default 'open'
);

alter table public.feedback enable row level security;

create policy "Users submit feedback" on public.feedback
  for insert with check (auth.uid() = user_id);

create policy "Users view own feedback" on public.feedback
  for select using (auth.uid() = user_id);

create policy "Service role reviews feedback"
  on public.feedback for all using (auth.role() = 'service_role');

-- Analytics Views
create or replace view public.analytics_kpis as
select
  count(distinct trips.id) as total_trips,
  count(distinct trips.user_id) as active_users,
  coalesce(sum(trips.points_awarded) * 0.00075, 0) as co2_saved_kg,
  (select coalesce(sum(points), 0) from public.points_ledger where type = 'redeem') * -1
    as rewards_redeemed
from public.trips;

create or replace view public.analytics_mode_share as
select
  mode,
  round(100 * count(*)::numeric / greatest(count(*) over (), 1), 2) as percentage
from public.trips
group by mode;

create or replace view public.analytics_weekly_ridership as
select
  to_char(date_trunc('week', completed_at), '"Week" IW') as week_label,
  sum(points_awarded) as total_points
from public.trips
group by date_trunc('week', completed_at)
order by date_trunc('week', completed_at);

create or replace view public.analytics_feedback_summary as
select
  category,
  count(*) as reports
from public.feedback
group by category;

create or replace view public.analytics_hotspots as
select
  left(md5(id::text), 6) as hotspot_id,
  coalesce(route_geojson->'features'->0->'geometry'->'coordinates'->0->>0, '103.9')::double precision
    as longitude,
  coalesce(route_geojson->'features'->0->'geometry'->'coordinates'->0->>1, '1.40')::double precision
    as latitude,
  1 as intensity
from public.trips;

alter view public.analytics_kpis owner to postgres;
alter view public.analytics_mode_share owner to postgres;
alter view public.analytics_weekly_ridership owner to postgres;
alter view public.analytics_feedback_summary owner to postgres;
alter view public.analytics_hotspots owner to postgres;

-- Allow authenticated + anon users read-only access to analytics views
grant select on public.analytics_kpis to anon, authenticated;
grant select on public.analytics_mode_share to anon, authenticated;
grant select on public.analytics_weekly_ridership to anon, authenticated;
grant select on public.analytics_feedback_summary to anon, authenticated;
grant select on public.analytics_hotspots to anon, authenticated;

