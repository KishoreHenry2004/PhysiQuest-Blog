-- Supabase starter schema for PhysiQuest.
-- Run in the Supabase SQL editor, then adjust policies as your production roles mature.

create type public.user_role as enum ('reader', 'author', 'editor', 'admin');
create type public.post_status as enum ('draft', 'review', 'published');
create type public.comment_status as enum ('visible', 'pending', 'hidden');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'PhysiQuest Reader',
  role public.user_role not null default 'reader',
  bio text,
  created_at timestamptz not null default now()
);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  description text not null,
  color text not null default '#1d7a8c',
  created_at timestamptz not null default now()
);

create table public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  subtitle text not null,
  excerpt text not null,
  body jsonb not null default '[]'::jsonb,
  category_id uuid not null references public.categories(id),
  author_id uuid references public.profiles(id),
  status public.post_status not null default 'draft',
  featured boolean not null default false,
  reading_minutes integer not null default 4,
  image_url text,
  image_alt text,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.tags (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null
);

create table public.post_tags (
  post_id uuid references public.posts(id) on delete cascade,
  tag_id uuid references public.tags(id) on delete cascade,
  primary key (post_id, tag_id)
);

create table public.saved_posts (
  user_id uuid references public.profiles(id) on delete cascade,
  post_id uuid references public.posts(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, post_id)
);

create table public.comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid references public.posts(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete set null,
  author_name text not null,
  body text not null,
  status public.comment_status not null default 'pending',
  created_at timestamptz not null default now()
);

create table public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.posts enable row level security;
alter table public.tags enable row level security;
alter table public.post_tags enable row level security;
alter table public.saved_posts enable row level security;
alter table public.comments enable row level security;
alter table public.newsletter_subscribers enable row level security;

create policy "Published posts are public" on public.posts
  for select using (status = 'published');

create policy "Categories are public" on public.categories
  for select using (true);

create policy "Visible comments are public" on public.comments
  for select using (status = 'visible');

create policy "Users manage own saved posts" on public.saved_posts
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
