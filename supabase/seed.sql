-- Demo users (replace with real accounts in production)
insert into auth.users (id, email, encrypted_password, email_confirmed_at, raw_app_meta_data, raw_user_meta_data)
values
  (
    '11111111-2222-3333-4444-555555555555',
    'demo@greenmiles.app',
    crypt('greenmiles-demo', gen_salt('bf')),
    now(),
    jsonb_build_object('provider', 'email', 'providers', array['email']),
    jsonb_build_object('full_name', 'Kimly Commuter')
  )
on conflict (id) do nothing;

insert into public.profiles (id, full_name, commuter_type, home_lat, home_lng)
values
  ('11111111-2222-3333-4444-555555555555', 'Kimly Commuter', 'Food Stall Worker', 1.405, 103.902)
on conflict (id) do nothing;

-- Rewards
insert into public.rewards (id, title, description, category, cost_points, partner)
values
  ('aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeee1', '$5 Public Transport Voucher', 'Redeemable on bus & MRT rides in Punggol Coast', 'Transport', 400, 'TransitLink'),
  ('aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeee2', 'Eco-Cafe Discount', '10% off sustainable meals at Punggol Coast Eco-Cafe', 'Food', 350, 'Eco-Cafe Collective'),
  ('aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeee3', 'Green Grocer Bundle', '$8 off curated local produce', 'Retail', 520, 'Neighborhood Grocer')
on conflict (id) do nothing;

-- Challenges
insert into public.challenges (id, title, description, target_value, metric, reward_points, start_at, end_at)
values
  ('bbbbbbbb-cccc-dddd-eeee-fffffffffff1', 'Walk Punggol Promenade', 'Log 10 km on foot this week.', 10, 'distance_km', 120, now() - interval '3 days', now() + interval '4 days'),
  ('bbbbbbbb-cccc-dddd-eeee-fffffffffff2', 'Off-Peak MRT Champion', 'Take 5 MRT rides between 10am-4pm.', 5, 'rides_count', 160, now() - interval '2 days', now() + interval '5 days')
on conflict (id) do nothing;

-- Demo trips
insert into public.trips (id, user_id, mode, distance_km, duration_seconds, points_awarded, completed_at)
values
  ('cccccccc-dddd-eeee-ffff-111111111111', '11111111-2222-3333-4444-555555555555', 'Walk', 2.4, 1800, 24, now() - interval '6 hours'),
  ('cccccccc-dddd-eeee-ffff-222222222222', '11111111-2222-3333-4444-555555555555', 'Bus', 5.8, 2400, 35, now() - interval '5 hours'),
  ('cccccccc-dddd-eeee-ffff-333333333333', '11111111-2222-3333-4444-555555555555', 'Cycle', 4.2, 1500, 42, now() - interval '1 day 3 hours'
  )
on conflict (id) do nothing;

-- Ledger entries
insert into public.points_ledger (id, user_id, type, points, reference)
values
  ('dddddddd-eeee-ffff-0000-111111111111', '11111111-2222-3333-4444-555555555555', 'earn', 24, 'trip:walk'),
  ('dddddddd-eeee-ffff-0000-222222222222', '11111111-2222-3333-4444-555555555555', 'earn', 35, 'trip:bus'),
  ('dddddddd-eeee-ffff-0000-333333333333', '11111111-2222-3333-4444-555555555555', 'earn', 42, 'trip:cycle')
on conflict (id) do nothing;

-- Feedback
insert into public.feedback (id, user_id, category, message, status, created_at)
values
  ('eeeeeeee-ffff-0000-1111-222222222222', '11111111-2222-3333-4444-555555555555', 'Transport Service', 'LRT intervals are long after 10pm near Northshore Plaza.', 'open', now() - interval '2 days'),
  ('eeeeeeee-ffff-0000-1111-333333333333', '11111111-2222-3333-4444-555555555555', 'User Experience', 'Would love an easier way to plan multi-modal trips.', 'open', now() - interval '1 day')
on conflict (id) do nothing;

