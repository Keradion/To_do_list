-- Services catalog + student service requests

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null default '',
  price_etb numeric(12, 2) not null check (price_etb >= 0),
  active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.service_requests (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles (id) on delete cascade,
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'rejected', 'completed')),
  student_note text not null default '',
  admin_note text not null default '',
  total_etb numeric(12, 2) not null default 0 check (total_etb >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.service_request_items (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references public.service_requests (id) on delete cascade,
  service_id uuid references public.services (id) on delete set null,
  service_name text not null,
  unit_price_etb numeric(12, 2) not null check (unit_price_etb >= 0)
);

create index if not exists services_active_sort_idx
  on public.services (active, sort_order, name);

create index if not exists service_requests_student_idx
  on public.service_requests (student_id, created_at desc);

create index if not exists service_requests_status_idx
  on public.service_requests (status, created_at desc);

create index if not exists service_request_items_request_idx
  on public.service_request_items (request_id);

drop trigger if exists services_set_updated_at on public.services;
create trigger services_set_updated_at
  before update on public.services
  for each row execute function public.set_updated_at();

drop trigger if exists service_requests_set_updated_at on public.service_requests;
create trigger service_requests_set_updated_at
  before update on public.service_requests
  for each row execute function public.set_updated_at();

alter table public.services enable row level security;
alter table public.service_requests enable row level security;
alter table public.service_request_items enable row level security;

drop policy if exists "Anyone authenticated can read active services" on public.services;
create policy "Anyone authenticated can read active services"
  on public.services for select
  using (active = true or public.is_admin());

drop policy if exists "Admins manage services" on public.services;
create policy "Admins manage services"
  on public.services for all
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Students read own requests" on public.service_requests;
create policy "Students read own requests"
  on public.service_requests for select
  using (auth.uid() = student_id or public.is_admin());

drop policy if exists "Students create own requests" on public.service_requests;
create policy "Students create own requests"
  on public.service_requests for insert
  with check (auth.uid() = student_id);

drop policy if exists "Admins update requests" on public.service_requests;
create policy "Admins update requests"
  on public.service_requests for update
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Students read own request items" on public.service_request_items;
create policy "Students read own request items"
  on public.service_request_items for select
  using (
    public.is_admin()
    or exists (
      select 1 from public.service_requests r
      where r.id = request_id and r.student_id = auth.uid()
    )
  );

drop policy if exists "Students insert own request items" on public.service_request_items;
create policy "Students insert own request items"
  on public.service_request_items for insert
  with check (
    exists (
      select 1 from public.service_requests r
      where r.id = request_id and r.student_id = auth.uid()
    )
  );

drop policy if exists "Admins manage request items" on public.service_request_items;
create policy "Admins manage request items"
  on public.service_request_items for all
  using (public.is_admin())
  with check (public.is_admin());

insert into public.services (name, description, price_etb, active, sort_order)
select * from (values
  (
    '1:1 DET preparation',
    'Structured one-to-one Duolingo English Test prep for your target score.',
    8000::numeric,
    true,
    1
  ),
  (
    'Official DET purchase support',
    'Help buying the official Duolingo English Test securely.',
    13500::numeric,
    true,
    2
  ),
  (
    'Secure exam room',
    'Quiet DET room in Addis Ababa with stable internet and power backup.',
    2500::numeric,
    true,
    3
  ),
  (
    'Lingua Package (DET + room + materials)',
    'Official DET, exam room, 24-hour results path, and prep materials.',
    13500::numeric,
    true,
    4
  )
) as v(name, description, price_etb, active, sort_order)
where not exists (select 1 from public.services limit 1);

do $$
begin
  alter publication supabase_realtime add table public.service_requests;
exception
  when duplicate_object then null;
end $$;
