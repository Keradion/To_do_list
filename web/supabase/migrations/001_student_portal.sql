-- Lingua student portal: invites + profiles
-- Run this in the Supabase SQL editor (Dashboard → SQL).

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  role text not null default 'student' check (role in ('student', 'admin')),
  email text not null,
  first_name text,
  last_name text,
  phone text,
  target_score integer
    check (target_score is null or (target_score >= 10 and target_score <= 160)),
  expected_test_month text,
  expected_test_week integer
    check (expected_test_week is null or (expected_test_week between 1 and 4)),
  email_verified_at timestamptz,
  profile_completed_at timestamptz,
  invite_id uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.invite_links (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  status text not null default 'unused'
    check (status in ('unused', 'activated', 'profile_complete', 'revoked')),
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  activated_at timestamptz,
  used_by uuid references auth.users (id) on delete set null,
  student_email text,
  student_name text
);

alter table public.profiles
  drop constraint if exists profiles_invite_id_fkey;

alter table public.profiles
  add constraint profiles_invite_id_fkey
  foreign key (invite_id) references public.invite_links (id) on delete set null;

create index if not exists invite_links_status_idx on public.invite_links (status);
create index if not exists invite_links_code_idx on public.invite_links (code);
create index if not exists profiles_role_idx on public.profiles (role);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- Auto-create profile row when a user signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'role', 'student')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.invite_links enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.role = 'admin'
  );
$$;

-- Profiles policies
drop policy if exists "Users read own profile" on public.profiles;
create policy "Users read own profile"
  on public.profiles for select
  using (auth.uid() = id or public.is_admin());

drop policy if exists "Users update own profile" on public.profiles;
create policy "Users update own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

drop policy if exists "Admins update profiles" on public.profiles;
create policy "Admins update profiles"
  on public.profiles for update
  using (public.is_admin());

-- Invite policies
drop policy if exists "Admins manage invites" on public.invite_links;
create policy "Admins manage invites"
  on public.invite_links for all
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Anyone can read unused invite by code via RPC" on public.invite_links;
-- Public cannot select all invites; validation goes through security definer RPC / service role.

-- RPC: validate invite (safe for anonymous)
create or replace function public.get_invite_by_code(invite_code text)
returns table (
  id uuid,
  code text,
  status text
)
language sql
security definer
set search_path = public
as $$
  select i.id, i.code, i.status
  from public.invite_links i
  where upper(i.code) = upper(trim(invite_code))
  limit 1;
$$;

grant execute on function public.get_invite_by_code(text) to anon, authenticated;

-- Enable realtime for admin status updates
do $$
begin
  alter publication supabase_realtime add table public.invite_links;
exception
  when duplicate_object then null;
end $$;
