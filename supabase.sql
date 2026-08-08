-- Mirai Feedback table
-- Run this in Supabase: SQL Editor → New query → paste → Run

create table public.feedback (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  ratings jsonb,                -- e.g. {"chilli-garlic": 5, "peri-peri": 4}
  favourite_flavour text,       -- flavour id, e.g. "napa-kimchi"
  general_feedback text,
  new_product_ideas text,
  visitor_name text,
  source text default 'food-fest'
);

-- Lock the table down, then allow anonymous visitors to INSERT only.
-- Nobody can read/update/delete via the public API — you view data
-- in the Supabase dashboard (Table Editor).
alter table public.feedback enable row level security;

create policy "Anyone can submit feedback"
  on public.feedback
  for insert
  to anon
  with check (true);
