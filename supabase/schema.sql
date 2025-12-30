-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Create Enum Types
create type user_role as enum ('member', 'instructor', 'admin');
-- 'intro' = Happiness Path, 'academy' = Wonli Academy
create type lecture_category as enum ('intro', 'academy');

-- 1. profiles: 사용자 정보 (ID, 닉네임, 권한)
create table public.profiles (
  id uuid references auth.users on delete cascade not null primary key,
  nickname text,
  role user_role default 'member'::user_role,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- 2. lectures: 강의 데이터
create table public.lectures (
  id uuid default uuid_generate_v4() primary key,
  category lecture_category not null,
  title text not null,
  description text,
  section text, -- e.g. '제1장 창조원리', 'Part 1'
  video_url text,
  order_index integer default 0,
  thumbnail_url text, -- Optional but useful
  duration integer, -- Optional but useful (seconds)
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- 3. progress: 사용자별 진도율
create table public.progress (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  lecture_id uuid references public.lectures(id) on delete cascade not null,
  is_completed boolean default false,
  last_position integer default 0, -- Seconds watched
  updated_at timestamp with time zone default timezone('utc'::text, now()),
  unique(user_id, lecture_id)
);

-- RLS Policies
alter table public.profiles enable row level security;
alter table public.lectures enable row level security;
alter table public.progress enable row level security;

-- Profiles policies
create policy "Users can view their own profile" on public.profiles
  for select using (auth.uid() = id);
create policy "Users can update their own profile" on public.profiles
  for update using (auth.uid() = id);

-- Lectures policies (Readable by everyone)
create policy "Lectures are viewable by everyone" on public.lectures
  for select using (true);

-- Progress policies (Users can view/update their own)
create policy "Users can view their own progress" on public.progress
  for select using (auth.uid() = user_id);
create policy "Users can insert/update their own progress" on public.progress
  for all using (auth.uid() = user_id);

-- Enable vector extension (Keep for future RAG usage)
create extension if not exists vector;

-- Documents Table (Keep for future RAG usage)
create table public.documents (
  id uuid default uuid_generate_v4() primary key,
  content text,
  metadata jsonb,
  embedding vector(1536)
);

-- Document Search Function
create or replace function match_documents (
  query_embedding vector(1536),
  match_threshold float,
  match_count int
)
returns table (
  id uuid,
  content text,
  metadata jsonb,
  similarity float
)
language plpgsql
as $$
begin
  return query
  select
    documents.id,
    documents.content,
    documents.metadata,
    1 - (documents.embedding <=> query_embedding) as similarity
  from
    documents
  where
    1 - (documents.embedding <=> query_embedding) > match_threshold
  order by
    similarity desc
  limit
    match_count;
end;
$$;
