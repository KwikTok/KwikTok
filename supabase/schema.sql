-- KwikTok free backend schema (Supabase free tier)
-- Run in Supabase SQL editor after creating a FREE project.
-- Auth: use Supabase Auth (email/Google). profiles.id = auth.users.id.

create extension if not exists pgcrypto;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  display_name text not null,
  avatar_url text,
  verified boolean not null default false,      -- blue-K badge, staff-set only
  role text not null default 'user' check (role in ('user','staff','admin')),
  language text not null default 'en',
  created_at timestamptz not null default now()
);

create table public.videos (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.profiles(id) on delete cascade,
  storage_path text not null,                    -- Supabase Storage bucket "videos"
  caption text default '',
  status text not null default 'published' check (status in ('published','hidden','removed')),
  allow_download boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.likes (
  user_id uuid not null references public.profiles(id) on delete cascade,
  video_id uuid not null references public.videos(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, video_id)                -- one like per user per video
);

create table public.comments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  video_id uuid not null references public.videos(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 300),
  status text not null default 'published' check (status in ('published','hidden','removed')),
  allow_download boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.follows (
  follower_id uuid not null references public.profiles(id) on delete cascade,
  following_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (follower_id, following_id),
  check (follower_id <> following_id)
);

create table public.reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid references public.profiles(id) on delete set null,
  video_id uuid references public.videos(id) on delete cascade,
  comment_id uuid references public.comments(id) on delete cascade,
  reason text not null,
  status text not null default 'open' check (status in ('open','reviewed','actioned','dismissed')),
  created_at timestamptz not null default now()
);

create table public.announcements (
  id uuid primary key default gen_random_uuid(),
  body text not null,
  active boolean not null default true,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

-- Row Level Security: enable everywhere, then policies.
alter table public.profiles enable row level security;
alter table public.videos enable row level security;
alter table public.likes enable row level security;
alter table public.comments enable row level security;
alter table public.follows enable row level security;
alter table public.reports enable row level security;
alter table public.announcements enable row level security;

-- Public read for published content; writes only as yourself.
create policy "profiles readable" on public.profiles for select using (true);
create policy "own profile update" on public.profiles for update using (auth.uid() = id);
create policy "own profile insert" on public.profiles for insert with check (auth.uid() = id);

create policy "published videos readable" on public.videos for select using (status = 'published');
create policy "own videos insert" on public.videos for insert with check (auth.uid() = author_id);
create policy "own videos update" on public.videos for update using (auth.uid() = author_id);
create policy "own videos delete" on public.videos for delete using (auth.uid() = author_id);

create policy "likes readable" on public.likes for select using (true);
create policy "own likes insert" on public.likes for insert with check (auth.uid() = user_id);
create policy "own likes delete" on public.likes for delete using (auth.uid() = user_id);

create policy "published comments readable" on public.comments for select using (status = 'published');
create policy "own comments insert" on public.comments for insert with check (auth.uid() = user_id);
create policy "own comments delete" on public.comments for delete using (auth.uid() = user_id);

create policy "follows readable" on public.follows for select using (true);
create policy "own follows insert" on public.follows for insert with check (auth.uid() = follower_id);
create policy "own follows delete" on public.follows for delete using (auth.uid() = follower_id);

create policy "own reports insert" on public.reports for insert with check (auth.uid() = reporter_id);
-- Staff/admin read + manage reports and announcements (role checked in profiles).
create policy "staff reports read" on public.reports for select using (
  exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('staff','admin')));
create policy "staff reports update" on public.reports for update using (
  exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('staff','admin')));

create policy "active announcements readable" on public.announcements for select using (active = true);
create policy "staff announcements write" on public.announcements for all using (
  exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('staff','admin')));

-- Storage: create a public-read bucket named "videos" in the dashboard.
-- Upload policy: authenticated users may upload only into their own folder
-- (path prefix = auth.uid()). Set that in Storage > Policies.
-- Free-tier note: storage/bandwidth quotas apply; compress uploads and
-- move to paid storage only when revenue exists. No card needed to start.

-- ===== REQUIRED after the first schema run (actual live columns) =====
-- The live tables use: profiles(id,username,display_name,avatar_url,is_verified),
-- videos(author_id,title,video_url), comments(user_id,video_id,body,voice_url).
-- Run this block in the SQL editor so signed-in users can write, and create
-- the public "videos" storage bucket. Without it, RLS blocks all inserts.
create policy "own profile insert" on public.profiles for insert with check (auth.uid() = id);
create policy "own profile update" on public.profiles for update using (auth.uid() = id);
create policy "own videos insert" on public.videos for insert with check (auth.uid() = author_id);
create policy "own likes insert" on public.likes for insert with check (auth.uid() = user_id);
create policy "own likes delete" on public.likes for delete using (auth.uid() = user_id);
create policy "likes readable" on public.likes for select using (true);
create policy "own comments insert" on public.comments for insert with check (auth.uid() = user_id);
create policy "own follows insert" on public.follows for insert with check (auth.uid() = follower_id);
create policy "own follows delete" on public.follows for delete using (auth.uid() = follower_id);
create policy "follows readable" on public.follows for select using (true);
create policy "own reports insert" on public.reports for insert with check (auth.uid() = reporter_id);

insert into storage.buckets (id, name, public) values ('videos', 'videos', true)
  on conflict (id) do update set public = true;
create policy "videos public read" on storage.objects for select using (bucket_id = 'videos');
create policy "own folder upload" on storage.objects for insert to authenticated
  with check (bucket_id = 'videos' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "own folder delete" on storage.objects for delete to authenticated
  using (bucket_id = 'videos' and (storage.foldername(name))[1] = auth.uid()::text);

-- Optional phone on create account (SMS code login later; needs an SMS provider).
alter table public.profiles add column if not exists phone text;
alter table public.profiles add column if not exists email text;
alter table public.profiles add column if not exists first_name text;
alter table public.profiles add column if not exists last_name text;
-- Username-or-email login looks up profiles.email by profiles.username.
-- NOTE: profiles is public-read, so email/phone in profiles are readable via API;
-- restrict those columns (separate private table / column privileges) before launch.

-- ===== Inbox: messages + notifications (run in SQL editor) =====
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  sender_id uuid not null references public.profiles(id) on delete cascade,
  receiver_id uuid not null references public.profiles(id) on delete cascade,
  body text,
  voice_url text,
  created_at timestamptz not null default now()
);
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  kind text not null default 'system',
  body text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.messages enable row level security;
alter table public.notifications enable row level security;
create policy "own messages read" on public.messages for select using (auth.uid() = sender_id or auth.uid() = receiver_id);
create policy "own messages insert" on public.messages for insert with check (auth.uid() = sender_id);
create policy "own notifications read" on public.notifications for select using (auth.uid() = user_id);
create policy "own notifications update" on public.notifications for update using (auth.uid() = user_id);
-- Optional realtime: alter publication supabase_realtime add table public.messages, public.notifications;

-- ===== v20 profile/settings (run in SQL editor; app degrades gracefully until then) =====
alter table public.profiles add column if not exists bio text;
alter table public.profiles add column if not exists status text;
alter table public.profiles add column if not exists link text;
alter table public.profiles add column if not exists is_private boolean not null default false;
-- avatar_url already exists. Verified blue-K is computed in-app: followers >= 5000.
-- Founder badge is app-side for the founder account only (kwiktokapp@gmail.com / @kwiktokfounder).
create table if not exists public.saved_videos (
  user_id uuid not null references public.profiles(id) on delete cascade,
  video_id uuid not null references public.videos(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, video_id)
);
alter table public.saved_videos enable row level security;
create policy "own saved read" on public.saved_videos for select using (auth.uid() = user_id);
create policy "own saved insert" on public.saved_videos for insert with check (auth.uid() = user_id);
create policy "own saved delete" on public.saved_videos for delete using (auth.uid() = user_id);

-- ===== v21 download permission (run in SQL editor; app degrades gracefully until then) =====
alter table public.videos add column if not exists allow_download boolean not null default true;

-- ===== v21 KwikTok Shop products (run in SQL editor; app falls back to local listings) =====
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid not null references public.profiles(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 90),
  price numeric(12,2) not null check (price > 0),
  category text not null default 'Other',
  photo_url text,
  description text default '',
  stock integer not null default 0 check (stock >= 0),
  shipping_cost numeric(12,2) not null default 0 check (shipping_cost >= 0),
  shipping_method text not null default 'Standard',
  status text not null default 'published' check (status in ('published','hidden','removed')),
  created_at timestamptz not null default now()
);
alter table public.products enable row level security;
create policy "products readable" on public.products for select using (status = 'published');
create policy "own products insert" on public.products for insert with check (auth.uid() = seller_id);
create policy "own products update" on public.products for update using (auth.uid() = seller_id);
create policy "own products delete" on public.products for delete using (auth.uid() = seller_id);
-- Orders/checkout tables come with the payment provider; no fake orders before then.
