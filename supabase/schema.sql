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

-- ===== v26 complete audit migration (SAFE/ADDITIVE; run in SQL editor) =====
-- No data is deleted. Policy replacements below are config, not data loss.
-- STAGED: do NOT revoke profiles.email/phone until username login moves to a
-- server-side Edge Function (an RPC returning email would keep the leak).
create extension if not exists pgcrypto;
alter table public.profiles add column if not exists is_verified boolean not null default false;
alter table public.profiles add column if not exists role text not null default 'user';
alter table public.profiles add column if not exists is_private boolean not null default false;
alter table public.profiles add column if not exists bio text;
alter table public.profiles add column if not exists status text;
alter table public.profiles add column if not exists link text;
alter table public.profiles add column if not exists comment_permission text not null default 'everyone';
alter table public.profiles add column if not exists message_permission text not null default 'everyone';
alter table public.videos add column if not exists title text;
alter table public.videos add column if not exists video_url text;
alter table public.videos add column if not exists cover_url text;
alter table public.videos add column if not exists sound_name text;
alter table public.videos add column if not exists visibility text not null default 'public';
alter table public.videos add column if not exists client_id uuid;
alter table public.comments add column if not exists parent_id uuid references public.comments(id) on delete cascade;
alter table public.comments add column if not exists voice_url text;
alter table public.comments add column if not exists client_id uuid;
alter table public.messages add column if not exists client_id uuid;
alter table public.messages add column if not exists image_url text;
alter table public.messages add column if not exists read_at timestamptz;
alter table public.notifications add column if not exists actor_id uuid references public.profiles(id) on delete set null;
alter table public.notifications add column if not exists entity_type text;
alter table public.notifications add column if not exists entity_id uuid;
alter table public.notifications add column if not exists dedupe_key text;
alter table public.notifications add column if not exists read_at timestamptz;

create table if not exists public.profile_private (
  id uuid primary key references public.profiles(id) on delete cascade,
  email text, phone text, first_name text, last_name text,
  updated_at timestamptz not null default now());
create table if not exists public.blocks (
  blocker_id uuid not null references public.profiles(id) on delete cascade,
  blocked_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (blocker_id, blocked_id), check (blocker_id <> blocked_id));
create table if not exists public.follow_requests (
  requester_id uuid not null references public.profiles(id) on delete cascade,
  target_id uuid not null references public.profiles(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending','accepted','declined')),
  created_at timestamptz not null default now(), primary key (requester_id, target_id));
create table if not exists public.comment_likes (
  user_id uuid not null references public.profiles(id) on delete cascade,
  comment_id uuid not null references public.comments(id) on delete cascade,
  created_at timestamptz not null default now(), primary key (user_id, comment_id));
create table if not exists public.video_views (
  video_id uuid not null references public.videos(id) on delete cascade,
  viewer_id uuid references public.profiles(id) on delete cascade,
  session_hash text, viewed_on date not null default current_date,
  created_at timestamptz not null default now());
create unique index if not exists video_views_user_day on public.video_views(video_id, viewer_id, viewed_on) where viewer_id is not null;
create unique index if not exists video_views_session_day on public.video_views(video_id, session_hash, viewed_on) where session_hash is not null;
create unique index if not exists videos_client_id_uq on public.videos(author_id, client_id) where client_id is not null;
create unique index if not exists comments_client_id_uq on public.comments(user_id, client_id) where client_id is not null;
create unique index if not exists messages_client_id_uq on public.messages(sender_id, client_id) where client_id is not null;
create unique index if not exists notifications_dedupe_uq on public.notifications(user_id, dedupe_key) where dedupe_key is not null;
create index if not exists videos_feed_idx on public.videos(created_at desc);
create index if not exists videos_author_idx on public.videos(author_id, created_at desc);
create index if not exists comments_video_idx on public.comments(video_id, created_at);
create index if not exists comments_parent_idx on public.comments(parent_id);
create index if not exists likes_video_idx on public.likes(video_id);
create index if not exists follows_following_idx on public.follows(following_id);
create index if not exists messages_pair_idx on public.messages(sender_id, receiver_id, created_at);
create index if not exists messages_receiver_idx on public.messages(receiver_id, created_at desc);
create index if not exists notifications_user_idx on public.notifications(user_id, is_read, created_at desc);
create index if not exists products_feed_idx on public.products(created_at desc);

insert into public.profile_private (id, email, phone, first_name, last_name)
select id, email, phone, first_name, last_name from public.profiles
on conflict (id) do nothing;

alter table public.profile_private enable row level security;
alter table public.blocks enable row level security;
alter table public.follow_requests enable row level security;
alter table public.comment_likes enable row level security;
alter table public.video_views enable row level security;
drop policy if exists "own private profile" on public.profile_private;
create policy "own private profile" on public.profile_private for all to authenticated
  using (auth.uid() = id) with check (auth.uid() = id);
drop policy if exists "own blocks" on public.blocks;
create policy "own blocks" on public.blocks for all to authenticated
  using (auth.uid() = blocker_id) with check (auth.uid() = blocker_id);
drop policy if exists "follow requests involved" on public.follow_requests;
create policy "follow requests involved" on public.follow_requests for select to authenticated
  using (auth.uid() in (requester_id, target_id));
drop policy if exists "follow requests insert" on public.follow_requests;
create policy "follow requests insert" on public.follow_requests for insert to authenticated
  with check (auth.uid() = requester_id);
drop policy if exists "follow requests update" on public.follow_requests;
create policy "follow requests update" on public.follow_requests for update to authenticated
  using (auth.uid() = target_id) with check (auth.uid() = target_id);
drop policy if exists "comment likes read" on public.comment_likes;
create policy "comment likes read" on public.comment_likes for select to anon, authenticated using (true);
drop policy if exists "own comment likes insert" on public.comment_likes;
create policy "own comment likes insert" on public.comment_likes for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "own comment likes delete" on public.comment_likes;
create policy "own comment likes delete" on public.comment_likes for delete to authenticated using (auth.uid() = user_id);
drop policy if exists "record view" on public.video_views;
create policy "record view" on public.video_views for insert to anon, authenticated
  with check (viewer_id is null or viewer_id = auth.uid());
-- No SELECT policy on video_views: viewer lists never leak. Counts via RPC:
create or replace function public.video_view_count(p_video uuid) returns bigint
language sql security definer set search_path = public stable as
$$ select count(*) from public.video_views where video_id = p_video $$;
grant execute on function public.video_view_count(uuid) to anon, authenticated;

-- Privilege guard: users cannot self-set role/verified.
create or replace function public.guard_profile_privileges() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is not null and not exists (
       select 1 from public.profiles p where p.id = auth.uid() and p.role in ('staff','admin')) then
    if tg_op = 'INSERT' then new.role := 'user'; new.is_verified := false;
    else new.role := old.role; new.is_verified := old.is_verified; end if;
  end if;
  return new;
end $$;
drop trigger if exists guard_profile_privileges on public.profiles;
create trigger guard_profile_privileges before insert or update on public.profiles
  for each row execute function public.guard_profile_privileges();

-- Ownership WITH CHECK replacements (config only).
drop policy if exists "own videos update" on public.videos;
create policy "own videos update" on public.videos for update to authenticated
  using (auth.uid() = author_id) with check (auth.uid() = author_id);
drop policy if exists "own notifications update" on public.notifications;
create policy "own notifications update" on public.notifications for update to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "receiver marks read" on public.messages;
create policy "receiver marks read" on public.messages for update to authenticated
  using (auth.uid() = receiver_id) with check (auth.uid() = receiver_id);

-- Notification producer triggers (dedupe; never copy DM content).
create or replace function public.notify_event() returns trigger
language plpgsql security definer set search_path = public as $$
declare v_user uuid; v_kind text; v_actor uuid; v_entity uuid; v_body text;
begin
  if tg_table_name = 'likes' then
    select author_id into v_user from public.videos where id = new.video_id;
    v_kind := 'like'; v_actor := new.user_id; v_entity := new.video_id; v_body := 'Someone liked your video ❤️';
  elsif tg_table_name = 'follows' then
    v_user := new.following_id; v_kind := 'follow'; v_actor := new.follower_id; v_entity := new.follower_id; v_body := 'You have a new follower 👥';
  elsif tg_table_name = 'comments' then
    select author_id into v_user from public.videos where id = new.video_id;
    v_kind := 'comment'; v_actor := new.user_id; v_entity := new.id; v_body := 'New comment on your video 💬';
  elsif tg_table_name = 'messages' then
    v_user := new.receiver_id; v_kind := 'message'; v_actor := new.sender_id; v_entity := new.id; v_body := 'New message ✉️';
  end if;
  if v_user is not null and v_user <> v_actor then
    insert into public.notifications (user_id, kind, body, actor_id, entity_type, entity_id, dedupe_key)
    values (v_user, v_kind, v_body, v_actor, tg_table_name, v_entity,
            v_kind || ':' || v_actor || ':' || v_entity)
    on conflict (user_id, dedupe_key) where dedupe_key is not null do nothing;
  end if;
  return new;
end $$;
drop trigger if exists notify_like on public.likes;
create trigger notify_like after insert on public.likes for each row execute function public.notify_event();
drop trigger if exists notify_follow on public.follows;
create trigger notify_follow after insert on public.follows for each row execute function public.notify_event();
drop trigger if exists notify_comment on public.comments;
create trigger notify_comment after insert on public.comments for each row execute function public.notify_event();
drop trigger if exists notify_message on public.messages;
create trigger notify_message after insert on public.messages for each row execute function public.notify_event();

do $$ begin
  if not exists (select 1 from pg_publication_tables where pubname='supabase_realtime' and tablename='messages') then
    alter publication supabase_realtime add table public.messages; end if;
  if not exists (select 1 from pg_publication_tables where pubname='supabase_realtime' and tablename='notifications') then
    alter publication supabase_realtime add table public.notifications; end if;
end $$;

-- Wallet ledger: balance is derived, never client-writable.
create table if not exists public.gift_catalog (
  id text primary key, name text not null,
  coin_price bigint not null check (coin_price > 0),
  diamond_value bigint not null check (diamond_value >= 0),
  active boolean not null default true);
create table if not exists public.wallet_ledger (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  currency text not null check (currency in ('coins','diamonds')),
  amount bigint not null check (amount <> 0),
  kind text not null,
  counterparty_id uuid references public.profiles(id),
  gift_id text references public.gift_catalog(id),
  idempotency_key uuid,
  created_at timestamptz not null default now());
create unique index if not exists wallet_ledger_idem_uq
  on public.wallet_ledger(user_id, idempotency_key) where idempotency_key is not null;
alter table public.gift_catalog enable row level security;
alter table public.wallet_ledger enable row level security;
drop policy if exists "gift catalog read" on public.gift_catalog;
create policy "gift catalog read" on public.gift_catalog for select to anon, authenticated using (active);
drop policy if exists "own ledger read" on public.wallet_ledger;
create policy "own ledger read" on public.wallet_ledger for select to authenticated using (auth.uid() = user_id);
revoke insert, update, delete on public.wallet_ledger from anon, authenticated;
insert into public.gift_catalog (id, name, coin_price, diamond_value) values
  ('rose','Rose',1,1),('heart','Heart',5,5),('music','Music note',10,10),
  ('diamond','Diamond',30,30),('crown','Crown',50,50),('lion','Lion',299,299),
  ('rocket','Rocket',500,500),('castle','Castle',1000,1000)
on conflict (id) do nothing;

create or replace function public.send_gift(p_receiver uuid, p_gift text, p_idem uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_price bigint; v_diamonds bigint; v_balance bigint;
begin
  if auth.uid() is null then raise exception 'sign in required'; end if;
  if p_receiver = auth.uid() then raise exception 'cannot gift yourself'; end if;
  select coin_price, diamond_value into v_price, v_diamonds
    from public.gift_catalog where id = p_gift and active;
  if v_price is null then raise exception 'gift not available'; end if;
  perform pg_advisory_xact_lock(hashtext(auth.uid()::text));
  if exists (select 1 from public.wallet_ledger where user_id = auth.uid() and idempotency_key = p_idem) then
    return jsonb_build_object('ok', true, 'replayed', true);
  end if;
  select coalesce(sum(amount),0) into v_balance from public.wallet_ledger
    where user_id = auth.uid() and currency = 'coins';
  if v_balance < v_price then raise exception 'not enough coins'; end if;
  insert into public.wallet_ledger (user_id,currency,amount,kind,counterparty_id,gift_id,idempotency_key)
    values (auth.uid(),'coins',-v_price,'gift_sent',p_receiver,p_gift,p_idem);
  insert into public.wallet_ledger (user_id,currency,amount,kind,counterparty_id,gift_id)
    values (p_receiver,'diamonds',v_diamonds,'gift_received',auth.uid(),p_gift);
  return jsonb_build_object('ok', true, 'coins_spent', v_price);
end $$;
revoke execute on function public.send_gift(uuid,text,uuid) from anon;
grant execute on function public.send_gift(uuid,text,uuid) to authenticated;
-- Coin purchases: credit ONLY from payment-provider webhook (service role).
-- Private media bucket for DM voice/images + private videos (signed URLs):
insert into storage.buckets (id, name, public) values ('private-media','private-media',false)
  on conflict (id) do nothing;

-- v28 saved/reused sounds + filters metadata
alter table public.videos add column if not exists sound_id text;
alter table public.videos add column if not exists filter_name text;
alter table public.videos add column if not exists filter_css text;
create table if not exists public.saved_sounds (user_id uuid not null references public.profiles(id) on delete cascade, sound_key text not null, name text not null, author text, source_video_id uuid references public.videos(id) on delete set null, created_at timestamptz not null default now(), primary key(user_id,sound_key));
create table if not exists public.saved_filters (user_id uuid not null references public.profiles(id) on delete cascade, filter_key text not null, name text not null, css text not null, author text, created_at timestamptz not null default now(), primary key(user_id,filter_key));
alter table public.saved_sounds enable row level security;
alter table public.saved_filters enable row level security;
drop policy if exists "own saved sounds" on public.saved_sounds;
create policy "own saved sounds" on public.saved_sounds for all to authenticated using (auth.uid()=user_id) with check (auth.uid()=user_id);
drop policy if exists "own saved filters" on public.saved_filters;
create policy "own saved filters" on public.saved_filters for all to authenticated using (auth.uid()=user_id) with check (auth.uid()=user_id);

-- ===== v29 Support + Staff (founder controls access; staff support-only) =====
create table if not exists public.staff_members (
  email text primary key,
  role text not null default 'staff' check (role in ('staff','manager')),
  permissions jsonb not null default '{"support":true,"verify":true}'::jsonb,
  active boolean not null default true,
  added_by text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now());
insert into public.staff_members (email, role, permissions, active, added_by)
values ('davincci2022@gmail.com','manager','{"support":true,"verify":true}'::jsonb,true,'kwiktokapp@gmail.com')
on conflict (email) do update set role='manager', active=true,
  permissions='{"support":true,"verify":true}'::jsonb, updated_at=now();
create table if not exists public.support_tickets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  email text not null, category text not null default 'other',
  subject text not null, body text not null,
  status text not null default 'open' check (status in ('open','pending','closed')),
  assigned_to text, identity_verified boolean not null default false,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.support_messages (
  id uuid primary key default gen_random_uuid(),
  ticket_id uuid not null references public.support_tickets(id) on delete cascade,
  sender_id uuid references public.profiles(id) on delete set null,
  sender_email text, sender_role text not null default 'user' check (sender_role in ('user','staff','manager','founder')),
  body text not null, created_at timestamptz not null default now());
create table if not exists public.staff_presence (
  email text primary key, last_seen timestamptz not null default now());
create or replace function public.is_founder() returns boolean
language sql stable security definer set search_path=public as
$$ select coalesce(lower(auth.jwt()->>'email')='kwiktokapp@gmail.com',false) $$;
create or replace function public.is_staff() returns boolean
language sql stable security definer set search_path=public as
$$ select public.is_founder() or exists(select 1 from public.staff_members s
  where lower(s.email)=lower(coalesce(auth.jwt()->>'email','')) and s.active
  and coalesce((s.permissions->>'support')::boolean,false)) $$;
create or replace function public.can_verify() returns boolean
language sql stable security definer set search_path=public as
$$ select public.is_founder() or exists(select 1 from public.staff_members s
  where lower(s.email)=lower(coalesce(auth.jwt()->>'email','')) and s.active
  and coalesce((s.permissions->>'verify')::boolean,false)) $$;
alter table public.staff_members enable row level security;
alter table public.support_tickets enable row level security;
alter table public.support_messages enable row level security;
alter table public.staff_presence enable row level security;
drop policy if exists "staff list founder" on public.staff_members;
create policy "staff list founder" on public.staff_members for select to authenticated
  using (public.is_founder() or lower(email)=lower(coalesce(auth.jwt()->>'email','')));
-- No direct insert/update/delete on staff_members: founder RPCs only.
revoke insert,update,delete on public.staff_members from anon,authenticated;
create or replace function public.add_staff(p_email text,p_role text,p_permissions jsonb)
returns jsonb language plpgsql security definer set search_path=public as $$
begin
  if not public.is_founder() then raise exception 'founder only'; end if;
  if p_role not in ('staff','manager') then raise exception 'bad role'; end if;
  insert into public.staff_members(email,role,permissions,active,added_by,updated_at)
  values(lower(trim(p_email)),p_role,coalesce(p_permissions,'{"support":true,"verify":true}'::jsonb),true,auth.jwt()->>'email',now())
  on conflict(email) do update set role=excluded.role,permissions=excluded.permissions,active=true,updated_at=now();
  update public.profiles set role=p_role where lower(email)=lower(trim(p_email));
  return jsonb_build_object('ok',true,'email',lower(trim(p_email)),'role',p_role);
end $$;
create or replace function public.remove_staff(p_email text)
returns jsonb language plpgsql security definer set search_path=public as $$
begin
  if not public.is_founder() then raise exception 'founder only'; end if;
  update public.staff_members set active=false,updated_at=now() where lower(email)=lower(trim(p_email));
  update public.profiles set role='user' where lower(email)=lower(trim(p_email)) and role in ('staff','manager');
  return jsonb_build_object('ok',true);
end $$;
revoke execute on function public.add_staff(text,text,jsonb) from anon;
revoke execute on function public.remove_staff(text) from anon;
grant execute on function public.add_staff(text,text,jsonb) to authenticated;
grant execute on function public.remove_staff(text) to authenticated;
drop policy if exists "create ticket" on public.support_tickets;
create policy "create ticket" on public.support_tickets for insert to anon,authenticated
  with check (user_id is null or user_id=auth.uid());
drop policy if exists "read tickets" on public.support_tickets;
create policy "read tickets" on public.support_tickets for select to authenticated
  using (public.is_staff() or user_id=auth.uid()
    or lower(email)=lower(coalesce(auth.jwt()->>'email','')));
drop policy if exists "staff update tickets" on public.support_tickets;
create policy "staff update tickets" on public.support_tickets for update to authenticated
  using (public.is_staff()) with check (public.is_staff());
-- Staff may only change status/assignment/verification, never ticket content:
create or replace function public.guard_ticket_update() returns trigger
language plpgsql security definer set search_path=public as $$
begin
  if not public.is_founder() then
    new.user_id:=old.user_id; new.email:=old.email; new.category:=old.category;
    new.subject:=old.subject; new.body:=old.body; new.created_at:=old.created_at;
    if new.identity_verified is distinct from old.identity_verified and not public.can_verify() then
      raise exception 'verify permission required'; end if;
  end if;
  new.updated_at:=now(); return new;
end $$;
drop trigger if exists guard_ticket_update on public.support_tickets;
create trigger guard_ticket_update before update on public.support_tickets
  for each row execute function public.guard_ticket_update();
drop policy if exists "read support messages" on public.support_messages;
create policy "read support messages" on public.support_messages for select to authenticated
  using (public.is_staff() or exists(select 1 from public.support_tickets t where t.id=ticket_id
    and (t.user_id=auth.uid() or lower(t.email)=lower(coalesce(auth.jwt()->>'email','')))));
drop policy if exists "send support message" on public.support_messages;
create policy "send support message" on public.support_messages for insert to authenticated
  with check ((sender_id is null or sender_id=auth.uid()) and (
    public.is_staff() or exists(select 1 from public.support_tickets t where t.id=ticket_id
      and (t.user_id=auth.uid() or lower(t.email)=lower(coalesce(auth.jwt()->>'email',''))))));
drop policy if exists "presence read" on public.staff_presence;
create policy "presence read" on public.staff_presence for select to anon,authenticated using (true);
drop policy if exists "presence own" on public.staff_presence;
create policy "presence own" on public.staff_presence for all to authenticated
  using (public.is_staff() and lower(email)=lower(coalesce(auth.jwt()->>'email','')))
  with check (public.is_staff() and lower(email)=lower(coalesce(auth.jwt()->>'email','')));
-- Seed manager profile role if that account already exists:
update public.profiles set role='manager' where lower(email)='davincci2022@gmail.com';

-- ===== v31 reposts (run in SQL editor; app works locally until then) =====
create table if not exists public.reposts (
  user_id uuid not null references public.profiles(id) on delete cascade,
  video_id uuid not null references public.videos(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, video_id));
alter table public.reposts enable row level security;
drop policy if exists "reposts readable" on public.reposts;
create policy "reposts readable" on public.reposts for select using (true);
drop policy if exists "own repost insert" on public.reposts;
create policy "own repost insert" on public.reposts for insert with check (auth.uid() = user_id);
drop policy if exists "own repost delete" on public.reposts;
create policy "own repost delete" on public.reposts for delete using (auth.uid() = user_id);
create index if not exists reposts_video_idx on public.reposts(video_id);

-- ===== v34 verification (run in SQL editor; additive, no data deleted) =====
-- DOB lives only in own-row profile_private (teen safety follows the account):
alter table public.profile_private add column if not exists dob date;
-- Fresh installs: videos.storage_path was NOT NULL in the original head but the
-- app publishes with video_url; make it nullable where it exists (live DB has no such column):
do $$ begin
  if exists (select 1 from information_schema.columns
             where table_schema='public' and table_name='videos' and column_name='storage_path') then
    alter table public.videos alter column storage_path drop not null;
  end if;
end $$;
-- Server-side teen guard: under-18 accounts cannot create Shop listings.
-- Accounts with no DOB on file (existing founder) are unaffected.
drop policy if exists "own products insert" on public.products;
create policy "own products insert" on public.products for insert
  with check (auth.uid() = seller_id and not exists (
    select 1 from public.profile_private pp
    where pp.id = auth.uid() and pp.dob is not null
      and pp.dob > (current_date - interval '18 years')::date));

-- ===== v38 inbox tabs (run in SQL editor; additive, no data deleted) =====
-- LIVE tab: people live now (host heartbeat; stale rows filtered by app).
create table if not exists public.live_sessions (
  host_id uuid primary key references public.profiles(id) on delete cascade,
  title text,
  started_at timestamptz not null default now(),
  last_seen timestamptz not null default now(),
  ended_at timestamptz
);
alter table public.live_sessions enable row level security;
drop policy if exists "live sessions public read" on public.live_sessions;
create policy "live sessions public read" on public.live_sessions for select using (true);
drop policy if exists "own live session insert" on public.live_sessions;
create policy "own live session insert" on public.live_sessions for insert
  with check (auth.uid() = host_id);
drop policy if exists "own live session update" on public.live_sessions;
create policy "own live session update" on public.live_sessions for update
  using (auth.uid() = host_id) with check (auth.uid() = host_id);
drop policy if exists "own live session delete" on public.live_sessions;
create policy "own live session delete" on public.live_sessions for delete
  using (auth.uid() = host_id);

-- Activity tab: like / comment / reply / mention / follow / repost / message.
create or replace function public.notify_event() returns trigger
language plpgsql security definer set search_path = public as $$
declare v_user uuid; v_kind text; v_actor uuid; v_entity uuid; v_body text;
        v_parent_author uuid; m text;
begin
  if tg_table_name = 'likes' then
    select author_id into v_user from public.videos where id = new.video_id;
    v_kind := 'like'; v_actor := new.user_id; v_entity := new.video_id;
    v_body := 'Someone liked your video ❤️';
  elsif tg_table_name = 'follows' then
    v_user := new.following_id; v_kind := 'follow'; v_actor := new.follower_id;
    v_entity := new.follower_id; v_body := 'You have a new follower 👥';
  elsif tg_table_name = 'reposts' then
    select author_id into v_user from public.videos where id = new.video_id;
    v_kind := 'repost'; v_actor := new.user_id; v_entity := new.video_id;
    v_body := 'Someone reposted your video 🔁';
  elsif tg_table_name = 'messages' then
    v_user := new.receiver_id; v_kind := 'message'; v_actor := new.sender_id;
    v_entity := new.id; v_body := 'New message ✉️';
  elsif tg_table_name = 'comments' then
    v_actor := new.user_id; v_entity := new.id;
    if new.parent_id is not null then
      select user_id into v_parent_author from public.comments where id = new.parent_id;
      if v_parent_author is not null and v_parent_author <> v_actor then
        insert into public.notifications (user_id, kind, body, actor_id, entity_type, entity_id, dedupe_key)
        values (v_parent_author, 'reply', 'Someone replied to your comment ↩️',
                v_actor, 'comments', v_entity, 'reply:' || v_actor || ':' || v_entity)
        on conflict (user_id, dedupe_key) where dedupe_key is not null do nothing;
      end if;
    end if;
    select author_id into v_user from public.videos where id = new.video_id;
    if v_user is distinct from v_parent_author then
      v_kind := 'comment'; v_body := 'New comment on your video 💬';
    else
      v_user := null;
    end if;
    -- Mentions: @username in the comment body
    for m in select distinct lower(x[1]) from regexp_matches(coalesce(new.body,''), '@([A-Za-z0-9_.]+)', 'g') as x loop
      insert into public.notifications (user_id, kind, body, actor_id, entity_type, entity_id, dedupe_key)
      select p.id, 'mention', 'Someone mentioned you @', v_actor, 'comments', v_entity,
             'mention:' || v_actor || ':' || v_entity
      from public.profiles p
      where lower(p.username) = m and p.id <> v_actor
      on conflict (user_id, dedupe_key) where dedupe_key is not null do nothing;
    end loop;
  end if;
  if v_user is not null and v_actor is not null and v_user <> v_actor then
    insert into public.notifications (user_id, kind, body, actor_id, entity_type, entity_id, dedupe_key)
    values (v_user, v_kind, v_body, v_actor, tg_table_name, v_entity,
            v_kind || ':' || v_actor || ':' || v_entity)
    on conflict (user_id, dedupe_key) where dedupe_key is not null do nothing;
  end if;
  return new;
end $$;
drop trigger if exists notify_like on public.likes;
create trigger notify_like after insert on public.likes for each row execute function public.notify_event();
drop trigger if exists notify_follow on public.follows;
create trigger notify_follow after insert on public.follows for each row execute function public.notify_event();
drop trigger if exists notify_comment on public.comments;
create trigger notify_comment after insert on public.comments for each row execute function public.notify_event();
drop trigger if exists notify_message on public.messages;
create trigger notify_message after insert on public.messages for each row execute function public.notify_event();
drop trigger if exists notify_repost on public.reposts;
create trigger notify_repost after insert on public.reposts for each row execute function public.notify_event();


-- ===== v45 founder/staff verification review + private ID documents (run in SQL editor; additive, no data deleted) =====
-- Davincci rule: approval = verification eligibility only. Blue-K badge still
-- opens at 5,000 followers for everybody; nothing here grants the badge early.
create table if not exists public.verification_applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  email text, username text, display_name text,
  account_type text not null default 'Creator' check (account_type in ('Personal','Creator','Artist','Business')),
  reason text not null default '', links text not null default '',
  follower_count integer not null default 0,
  document_type text check (document_type in ('passport','drivers_license','id_card')),
  document_path text,
  status text not null default 'pending' check (status in ('pending','approved','declined')),
  reviewer_email text, review_note text, reviewed_at timestamptz,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now());
alter table public.verification_applications add column if not exists document_type text;
alter table public.verification_applications add column if not exists document_path text;
create unique index if not exists verification_one_pending
  on public.verification_applications(user_id) where status='pending';
create index if not exists verification_status_idx
  on public.verification_applications(status, created_at desc);
alter table public.verification_applications enable row level security;
drop policy if exists "verification read own or reviewer" on public.verification_applications;
create policy "verification read own or reviewer" on public.verification_applications
  for select to authenticated using (auth.uid()=user_id or public.can_verify());
-- No direct insert/update/delete: RPCs below only (apply + review).
revoke insert,update,delete on public.verification_applications from anon,authenticated;

-- Private ID documents: passport / driver's license / ID card. Never public.
insert into storage.buckets (id,name,public) values ('verification-docs','verification-docs',false)
on conflict (id) do update set public=false;
drop policy if exists "verification docs upload own" on storage.objects;
create policy "verification docs upload own" on storage.objects for insert to authenticated
  with check (bucket_id='verification-docs'
    and (storage.foldername(name))[1]=auth.uid()::text);
drop policy if exists "verification docs read own or reviewer" on storage.objects;
create policy "verification docs read own or reviewer" on storage.objects for select to authenticated
  using (bucket_id='verification-docs' and (
    (storage.foldername(name))[1]=auth.uid()::text or public.can_verify()));
drop policy if exists "verification docs delete own" on storage.objects;
create policy "verification docs delete own" on storage.objects for delete to authenticated
  using (bucket_id='verification-docs'
    and (storage.foldername(name))[1]=auth.uid()::text);
-- No public/anon policy on verification-docs: documents are never public.
-- Reviewers view via short-lived signed URLs only.

create or replace function public.apply_verification(
  p_account_type text, p_reason text, p_links text,
  p_document_type text, p_document_path text)
returns jsonb language plpgsql security definer set search_path=public as $$
declare v_uid uuid := auth.uid(); v_existing public.verification_applications;
  v_profile public.profiles; v_followers integer; v_id uuid;
begin
  if v_uid is null then raise exception 'sign in required'; end if;
  if p_account_type not in ('Personal','Creator','Artist','Business') then
    raise exception 'bad account type'; end if;
  if p_document_type not in ('passport','drivers_license','id_card') then
    raise exception 'choose passport, driver''s license, or ID card'; end if;
  if p_document_path is null or split_part(p_document_path,'/',1) <> v_uid::text then
    raise exception 'document must be uploaded to your private folder'; end if;
  select * into v_existing from public.verification_applications
    where user_id=v_uid and status in ('pending','approved')
    order by created_at desc limit 1;
  if found then
    return jsonb_build_object('ok',true,'id',v_existing.id,'status',v_existing.status,
      'note','existing application'); end if;
  select * into v_profile from public.profiles where id=v_uid;
  select count(*) into v_followers from public.follows where following_id=v_uid;
  insert into public.verification_applications
    (user_id,email,username,display_name,account_type,reason,links,follower_count,
     document_type,document_path)
  values (v_uid, auth.jwt()->>'email', v_profile.username, v_profile.display_name,
    p_account_type, left(coalesce(p_reason,''),1000), left(coalesce(p_links,''),1000),
    v_followers, p_document_type, p_document_path)
  returning id into v_id;
  return jsonb_build_object('ok',true,'id',v_id,'status','pending');
end $$;

create or replace function public.review_verification(
  p_id uuid, p_decision text, p_note text)
returns jsonb language plpgsql security definer set search_path=public as $$
declare v_app public.verification_applications;
begin
  if not public.can_verify() then raise exception 'verify permission required'; end if;
  if p_decision not in ('approved','declined') then raise exception 'bad decision'; end if;
  update public.verification_applications
    set status=p_decision, reviewer_email=lower(auth.jwt()->>'email'),
        review_note=left(coalesce(p_note,''),1000), reviewed_at=now(), updated_at=now()
    where id=p_id and status='pending' returning * into v_app;
  if not found then raise exception 'application not pending'; end if;
  insert into public.notifications (user_id, kind, body)
  values (v_app.user_id, 'system',
    case when p_decision='approved'
      then '✅ Verification approved — you are eligible. Blue-K badge opens at 5,000 followers.'
      else 'Verification application declined. You can apply again from Settings.' end);
  return jsonb_build_object('ok',true,'id',v_app.id,'status',v_app.status);
end $$;
revoke execute on function public.apply_verification(text,text,text,text,text) from anon;
revoke execute on function public.review_verification(uuid,text,text) from anon;
grant execute on function public.apply_verification(text,text,text,text,text) to authenticated;
grant execute on function public.review_verification(uuid,text,text) to authenticated;


-- ===== v46 payout gate (run in SQL editor; additive, no data deleted) =====
-- Earn/withdraw requires: (1) verification application APPROVED by
-- Founder/Staff, (2) PayPal/bank connected through the payment provider's
-- secure page, (3) payment provider live. Bank details are NEVER collected
-- or stored in KwikTok — only an opaque provider reference.
create table if not exists public.payout_connections (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  provider text, method text check (method in ('paypal','bank')),
  status text not null default 'pending' check (status in ('pending','connected','disconnected')),
  provider_ref text, connected_at timestamptz,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now());
alter table public.payout_connections enable row level security;
drop policy if exists "own payout connection read" on public.payout_connections;
create policy "own payout connection read" on public.payout_connections
  for select to authenticated using (auth.uid()=user_id);
-- No direct writes: only the provider webhook (service role) records a
-- connection after the user finishes on the provider's secure page.
revoke insert,update,delete on public.payout_connections from anon,authenticated;
create or replace function public.payout_eligibility()
returns jsonb language plpgsql stable security definer set search_path=public as $$
declare v_uid uuid := auth.uid(); v_verified boolean; v_payout boolean;
begin
  if v_uid is null then raise exception 'sign in required'; end if;
  select exists(select 1 from public.verification_applications
    where user_id=v_uid and status='approved') into v_verified;
  select exists(select 1 from public.payout_connections
    where user_id=v_uid and status='connected') into v_payout;
  -- provider_live stays false until Dah-Master Studios connects a real
  -- payment provider + webhook; flip only then. Withdraw stays disabled.
  return jsonb_build_object('verified_approved', v_verified,
    'payout_connected', v_payout, 'provider_live', false,
    'can_withdraw', v_verified and v_payout and false);
end $$;
revoke execute on function public.payout_eligibility() from anon;
grant execute on function public.payout_eligibility() to authenticated;

-- ===== v56 DM document/sticker messages (additive) =====
alter table public.messages add column if not exists document_url text;
alter table public.messages add column if not exists document_name text;
alter table public.messages add column if not exists sticker text;

-- ===== v57 founder/staff people controls (additive, no data deleted) =====
-- Remove / delete / restore accounts: Founder, or Staff with the 'people'
-- permission only. Backend RPCs enforce it (not just UI). Delete is a
-- soft-delete status so Founder/Staff can restore; no rows are destroyed.
-- Verification approve/decline stays on review_verification (can_verify).
alter table public.profiles add column if not exists account_status text
  not null default 'active' check (account_status in ('active','removed','deleted'));
alter table public.profiles add column if not exists account_status_reason text;
alter table public.profiles add column if not exists account_status_at timestamptz;
alter table public.profiles add column if not exists account_status_by text;
create table if not exists public.admin_actions (
  id uuid primary key default gen_random_uuid(),
  actor_email text, action text not null, target_user_id uuid,
  target_username text, reason text, created_at timestamptz not null default now());
alter table public.admin_actions enable row level security;
revoke insert,update,delete on public.admin_actions from anon,authenticated;
drop policy if exists "admin actions founder read" on public.admin_actions;
create policy "admin actions founder read" on public.admin_actions
  for select to authenticated using (public.is_founder());
create or replace function public.can_manage_people() returns boolean
language sql stable security definer set search_path=public as
$$ select public.is_founder() or exists(select 1 from public.staff_members s
  where lower(s.email)=lower(coalesce(auth.jwt()->>'email','')) and s.active
  and coalesce((s.permissions->>'people')::boolean,false)) $$;
create or replace function public.admin_people(p_search text default '')
returns table(id uuid, username text, display_name text, email text, role text,
  account_status text, account_status_reason text, created_at timestamptz)
language plpgsql stable security definer set search_path=public as $$
begin
  if not public.can_manage_people() then raise exception 'people permission required'; end if;
  return query select p.id,p.username,p.display_name,p.email,p.role,
    p.account_status,p.account_status_reason,p.created_at
    from public.profiles p
    where coalesce(p_search,'')='' or p.username ilike '%'||p_search||'%'
      or p.display_name ilike '%'||p_search||'%' or coalesce(p.email,'') ilike '%'||p_search||'%'
    order by p.created_at desc limit 200;
end $$;
create or replace function public.admin_set_account_status(
  p_user_id uuid, p_status text, p_reason text default '')
returns jsonb language plpgsql security definer set search_path=public as $$
declare v_target public.profiles;
begin
  if not public.can_manage_people() then raise exception 'people permission required'; end if;
  if p_status not in ('active','removed','deleted') then raise exception 'bad status'; end if;
  select * into v_target from public.profiles where id=p_user_id;
  if not found then raise exception 'account not found'; end if;
  if lower(coalesce(v_target.email,''))='kwiktokapp@gmail.com' then
    raise exception 'founder account cannot be removed or deleted'; end if;
  if p_user_id=auth.uid() and p_status<>'active' then
    raise exception 'you cannot remove or delete your own account here'; end if;
  update public.profiles set account_status=p_status,
    account_status_reason=left(coalesce(p_reason,''),500),
    account_status_at=now(), account_status_by=lower(auth.jwt()->>'email')
    where id=p_user_id;
  insert into public.admin_actions(actor_email,action,target_user_id,target_username,reason)
  values(lower(auth.jwt()->>'email'),
    case p_status when 'removed' then 'remove_account'
      when 'deleted' then 'delete_account' else 'restore_account' end,
    p_user_id, v_target.username, left(coalesce(p_reason,''),500));
  insert into public.notifications(user_id,kind,body) values(p_user_id,'system',
    case p_status when 'removed' then 'Your KwikTok account was removed by Founder/Staff. Contact Support to appeal.'
      when 'deleted' then 'Your KwikTok account was deleted by Founder/Staff. Contact Support to appeal.'
      else '✅ Your KwikTok account was restored. Welcome back!' end);
  return jsonb_build_object('ok',true,'user_id',p_user_id,'account_status',p_status);
end $$;
revoke execute on function public.can_manage_people() from anon;
revoke execute on function public.admin_people(text) from anon;
revoke execute on function public.admin_set_account_status(uuid,text,text) from anon;
grant execute on function public.can_manage_people() to authenticated;
grant execute on function public.admin_people(text) to authenticated;
grant execute on function public.admin_set_account_status(uuid,text,text) to authenticated;

-- ===== v58 add staff by username (founder only, additive) =====
create or replace function public.add_staff_by_username(
  p_username text, p_role text, p_permissions jsonb)
returns jsonb language plpgsql security definer set search_path=public as $$
declare v_profile public.profiles;
begin
  if not public.is_founder() then raise exception 'founder only'; end if;
  if p_role not in ('staff','manager') then raise exception 'bad role'; end if;
  select * into v_profile from public.profiles
    where lower(username)=lower(trim(both '@' from coalesce(p_username,'')));
  if not found then raise exception 'username not found'; end if;
  if coalesce(v_profile.email,'')='' then
    raise exception 'that account has no email on file — add by email instead'; end if;
  insert into public.staff_members(email,role,permissions,active,added_by,updated_at)
  values(lower(v_profile.email),p_role,
    coalesce(p_permissions,'{"support":true,"verify":true}'::jsonb),true,
    auth.jwt()->>'email',now())
  on conflict(email) do update set role=excluded.role,
    permissions=excluded.permissions,active=true,updated_at=now();
  update public.profiles set role=p_role where id=v_profile.id;
  return jsonb_build_object('ok',true,'username',v_profile.username,'role',p_role);
end $$;
revoke execute on function public.add_staff_by_username(text,text,jsonb) from anon;
grant execute on function public.add_staff_by_username(text,text,jsonb) to authenticated;

-- ===== v59 live agent request notifies Founder/Staff (additive) =====
-- New live-agent ticket -> System notification in Founder + support-Staff
-- Inbox, quick. Staff join from Support Inbox live chat.
create or replace function public.notify_live_agent() returns trigger
language plpgsql security definer set search_path=public as $$
begin
  if new.category='live-agent' then
    insert into public.notifications(user_id,kind,body)
    select distinct p.id,'system',
      '🎧 Live agent request from '||new.email||' — open Support to join the live chat.'
    from public.profiles p
    where lower(coalesce(p.email,''))='kwiktokapp@gmail.com'
       or exists(select 1 from public.staff_members s
         where lower(s.email)=lower(coalesce(p.email,'')) and s.active
           and coalesce((s.permissions->>'support')::boolean,false));
  end if;
  return new;
end $$;
drop trigger if exists notify_live_agent on public.support_tickets;
create trigger notify_live_agent after insert on public.support_tickets
  for each row execute function public.notify_live_agent();

-- ===== v66 For You real counts (additive, no data deleted) =====
-- Share counts: one row per completed share; record_share() lets guests
-- and signed-in users record a share without exposing other rows' owners.
create table if not exists public.video_shares (
  id uuid primary key default gen_random_uuid(),
  video_id uuid not null references public.videos(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);
alter table public.video_shares enable row level security;
drop policy if exists "video shares public read" on public.video_shares;
create policy "video shares public read" on public.video_shares
  for select using (true);
create index if not exists video_shares_video_idx on public.video_shares(video_id);
create or replace function public.record_share(p_video_id uuid)
returns void language plpgsql security definer set search_path = public as $$
begin
  insert into public.video_shares (video_id, user_id) values (p_video_id, auth.uid());
end $$;
revoke all on function public.record_share(uuid) from public;
grant execute on function public.record_share(uuid) to anon, authenticated;
-- Save counts: totals only (saved_videos rows stay private to their owner).
create or replace function public.video_save_counts()
returns table (video_id uuid, saves bigint)
language sql security definer set search_path = public as $$
  select video_id, count(*) from public.saved_videos group by video_id
$$;
revoke all on function public.video_save_counts() from public;
grant execute on function public.video_save_counts() to anon, authenticated;

-- ===== v67 comments photo / creator-like / dislikes (additive, no data deleted) =====
alter table public.comments add column if not exists image_url text;
alter table public.comments add column if not exists creator_liked boolean not null default false;
create table if not exists public.comment_dislikes (
  user_id uuid not null references public.profiles(id) on delete cascade,
  comment_id uuid not null references public.comments(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, comment_id));
alter table public.comment_dislikes enable row level security;
drop policy if exists "comment dislikes read" on public.comment_dislikes;
create policy "comment dislikes read" on public.comment_dislikes
  for select to anon, authenticated using (true);
drop policy if exists "own comment dislikes insert" on public.comment_dislikes;
create policy "own comment dislikes insert" on public.comment_dislikes
  for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "own comment dislikes delete" on public.comment_dislikes;
create policy "own comment dislikes delete" on public.comment_dislikes
  for delete to authenticated using (auth.uid() = user_id);
-- Creator may set creator_liked on comments under own videos.
drop policy if exists "creator marks comment" on public.comments;
create policy "creator marks comment" on public.comments
  for update to authenticated
  using (exists (select 1 from public.videos v
                 where v.id = comments.video_id and v.author_id = auth.uid()))
  with check (exists (select 1 from public.videos v
                 where v.id = comments.video_id and v.author_id = auth.uid()));

-- ===== Assistant Manager (2026-12-24) =====
-- davegerby21@gmail.com / @kwiktokmanagement: management/staff with
-- support + verify + people. Founder-only controls (add/remove staff,
-- announcements, owner tools) stay with kwiktokapp@gmail.com.
insert into public.staff_members (email, role, permissions, active, added_by)
values ('davegerby21@gmail.com','manager',
  '{"support":true,"verify":true,"people":true}'::jsonb,true,'kwiktokapp@gmail.com')
on conflict (email) do update set role='manager', active=true,
  permissions='{"support":true,"verify":true,"people":true}'::jsonb, updated_at=now();
update public.profiles
set role='manager', display_name='Kwiktok Assistant Manager'
where lower(email)='davegerby21@gmail.com';

-- ===== v121 private videos: only owner reads private rows =====
alter table public.videos add column if not exists visibility text not null default 'public';
drop policy if exists "published videos readable" on public.videos;
drop policy if exists "videos readable public or own" on public.videos;
create policy "videos readable public or own" on public.videos for select
  using (status = 'published' and (coalesce(visibility,'public') <> 'private' or auth.uid() = author_id));

-- ===== v123 role badges: profiles.role is the public badge source =====
-- Distinct badge roles: founder / manager (Staff Manager) /
-- assistant_manager / staff. Sync from staff_members (source of truth
-- for access) so every viewer sees the right badge; fixes kwiktokstaff
-- whose profile row was created after the manager seed (role='user').
alter table public.profiles drop constraint if exists profiles_role_check;
alter table public.profiles add constraint profiles_role_check
  check (role in ('user','staff','admin','manager','assistant_manager','founder'));
update public.profiles p set role = case
    when lower(p.email) = 'kwiktokapp@gmail.com' then 'founder'
    when lower(p.email) = 'davegerby21@gmail.com' then 'assistant_manager'
    when s.role = 'manager' then 'manager'
    when s.role = 'staff' then 'staff'
    else p.role end
  from public.staff_members s
  where lower(s.email) = lower(coalesce(p.email,''))
    and s.active;
update public.profiles set role='founder'
  where lower(email)='kwiktokapp@gmail.com' or lower(username)='kwiktokfounder';
update public.profiles set role='manager'
  where lower(email)='davincci2022@gmail.com' or lower(username)='kwiktokstaff';
update public.profiles set role='assistant_manager'
  where lower(email)='davegerby21@gmail.com' or lower(username)='kwiktokmanagement';

-- ===== v127 Shop Showcase (run in SQL editor; app works on-device until then) =====
create table if not exists public.showcase_products (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  title text not null, price numeric(12,2) not null check (price>0),
  sold_count integer not null default 0, condition text not null default 'New',
  store text not null default 'Affiliate', buy_url text not null check (buy_url like 'https://%'),
  created_at timestamptz not null default now());
alter table public.showcase_products enable row level security;
drop policy if exists "showcase readable" on public.showcase_products;
create policy "showcase readable" on public.showcase_products for select using (true);
drop policy if exists "showcase own write" on public.showcase_products;
create policy "showcase own write" on public.showcase_products for all
  using (auth.uid()=owner_id) with check (auth.uid()=owner_id);
create table if not exists public.video_products (
  video_id uuid not null references public.videos(id) on delete cascade,
  owner_id uuid not null references public.profiles(id) on delete cascade,
  product_key text not null, buy_url text not null check (buy_url like 'https://%'),
  primary key (video_id));
alter table public.video_products enable row level security;
drop policy if exists "video products readable" on public.video_products;
create policy "video products readable" on public.video_products for select using (true);
drop policy if exists "video products own write" on public.video_products;
create policy "video products own write" on public.video_products for all
  using (auth.uid()=owner_id) with check (auth.uid()=owner_id);

-- v134 own-product checkout orders (run in Supabase; webhook verifies payment)
create table if not exists public.shop_orders (
  id text primary key, items jsonb not null, total numeric not null,
  email text, phone text, shipping_address jsonb, billing_address jsonb,
  paypal_order_id text, status text default 'paid-pending-verification',
  created_at timestamptz default now());
alter table public.shop_orders enable row level security;

-- ===== v139 own-video delete policy + RPC (run in SQL editor) =====
-- Live tables predate the first schema block, whose REQUIRED section
-- omitted own-videos-delete, so owner deletes returned 0 rows.
drop policy if exists "own videos delete" on public.videos;
create policy "own videos delete" on public.videos for delete to authenticated
  using (auth.uid() = author_id);
create or replace function public.delete_own_video(p_video_id uuid)
returns boolean language plpgsql security definer set search_path = public as $$
declare n int;
begin
  delete from public.videos where id = p_video_id and author_id = auth.uid();
  get diagnostics n = row_count;
  return n > 0;
end $$;
grant execute on function public.delete_own_video(uuid) to authenticated;

-- v139b follows: readable + own insert/delete (idempotent)
drop policy if exists "follows readable" on public.follows;
create policy "follows readable" on public.follows for select using (true);
drop policy if exists "own follows insert" on public.follows;
create policy "own follows insert" on public.follows for insert to authenticated
  with check (auth.uid() = follower_id);
drop policy if exists "own follows delete" on public.follows;
create policy "own follows delete" on public.follows for delete to authenticated
  using (auth.uid() = follower_id);

-- ===== v140 staff moderation delete (run in SQL editor) =====
drop policy if exists "staff videos delete" on public.videos;
create policy "staff videos delete" on public.videos for delete to authenticated
  using (exists (select 1 from public.profiles p where p.id = auth.uid()
    and p.role in ('staff','admin','manager','assistant_manager','founder'))
    or exists (select 1 from public.staff_members s
      where lower(s.email) = lower(coalesce(auth.jwt()->>'email','')) and s.active));
create or replace function public.staff_delete_video(p_video_id uuid)
returns boolean language plpgsql security definer set search_path = public as $$
declare n int;
begin
  if not (exists (select 1 from public.profiles p where p.id = auth.uid()
      and p.role in ('staff','admin','manager','assistant_manager','founder'))
    or exists (select 1 from public.staff_members s
      where lower(s.email) = lower(coalesce(auth.jwt()->>'email','')) and s.active)) then
    raise exception 'staff only';
  end if;
  delete from public.videos where id = p_video_id;
  get diagnostics n = row_count;
  return n > 0;
end $$;
grant execute on function public.staff_delete_video(uuid) to authenticated;

-- ===== v141 audit: staff roles can manage announcements/reports (run in SQL editor) =====
drop policy if exists "staff announcements write" on public.announcements;
create policy "staff announcements write" on public.announcements for all to authenticated
  using (exists (select 1 from public.profiles p where p.id = auth.uid()
    and p.role in ('staff','admin','manager','assistant_manager','founder'))
    or exists (select 1 from public.staff_members s
      where lower(s.email) = lower(coalesce(auth.jwt()->>'email','')) and s.active))
  with check (exists (select 1 from public.profiles p where p.id = auth.uid()
    and p.role in ('staff','admin','manager','assistant_manager','founder'))
    or exists (select 1 from public.staff_members s
      where lower(s.email) = lower(coalesce(auth.jwt()->>'email','')) and s.active));
drop policy if exists "staff reports read" on public.reports;
create policy "staff reports read" on public.reports for select to authenticated
  using (exists (select 1 from public.profiles p where p.id = auth.uid()
    and p.role in ('staff','admin','manager','assistant_manager','founder'))
    or exists (select 1 from public.staff_members s
      where lower(s.email) = lower(coalesce(auth.jwt()->>'email','')) and s.active));
drop policy if exists "staff reports update" on public.reports;
create policy "staff reports update" on public.reports for update to authenticated
  using (exists (select 1 from public.profiles p where p.id = auth.uid()
    and p.role in ('staff','admin','manager','assistant_manager','founder'))
    or exists (select 1 from public.staff_members s
      where lower(s.email) = lower(coalesce(auth.jwt()->>'email','')) and s.active));
