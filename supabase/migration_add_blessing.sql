-- Migration: Blessing (축복) promotion + prep curriculum feature
-- Run this against a database that already has schema.sql applied.
-- (If you're setting up a brand new database, just run schema.sql — it already
-- includes everything below — and you can ignore this file.)
--
-- IMPORTANT: Run the first statement (ALTER TYPE ... ADD VALUE) by itself /
-- in its own transaction before running the rest of this file. Postgres does
-- not allow a new enum value to be used in the same transaction it was added in.

alter type lecture_category add value if not exists 'blessing';

-- ---- Run everything below AFTER the statement above has committed ----

do $$ begin
  create type blessing_item_category as enum ('education', 'counseling', 'document', 'pledge');
exception
  when duplicate_object then null;
end $$;

create table if not exists public.blessing_checklist_items (
  id uuid default uuid_generate_v4() primary key,
  category blessing_item_category not null,
  title text not null,
  description text,
  order_index integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists public.blessing_progress (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  item_id uuid references public.blessing_checklist_items(id) on delete cascade not null,
  is_completed boolean default false,
  completed_at timestamp with time zone,
  note text,
  updated_at timestamp with time zone default timezone('utc'::text, now()),
  unique(user_id, item_id)
);

alter table public.blessing_checklist_items enable row level security;
alter table public.blessing_progress enable row level security;

do $$ begin
  create policy "Blessing checklist items are viewable by everyone" on public.blessing_checklist_items
    for select using (true);
exception
  when duplicate_object then null;
end $$;

do $$ begin
  create policy "Users can view their own blessing progress" on public.blessing_progress
    for select using (auth.uid() = user_id);
exception
  when duplicate_object then null;
end $$;

do $$ begin
  create policy "Users can insert/update their own blessing progress" on public.blessing_progress
    for all using (auth.uid() = user_id);
exception
  when duplicate_object then null;
end $$;
