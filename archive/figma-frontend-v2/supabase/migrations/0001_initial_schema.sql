create extension if not exists pgcrypto;
create extension if not exists btree_gist;

do $$ begin
  create type public.property_kind as enum ('villa','cabin','apartment','heritage','house');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.property_status as enum ('draft','published','paused');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.booking_status as enum ('pending','confirmed','cancelled','completed');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.payment_status as enum ('pending','paid','refunded','failed');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.user_role as enum ('guest','host','admin');
exception when duplicate_object then null; end $$;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  avatar_url text,
  bio text,
  phone text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.user_roles (
  user_id uuid not null references public.profiles(id) on delete cascade,
  role public.user_role not null,
  created_at timestamptz not null default now(),
  primary key (user_id, role)
);

create table if not exists public.properties (
  id uuid primary key default gen_random_uuid(),
  host_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  slug text unique not null,
  description text not null default '',
  kind public.property_kind not null,
  status public.property_status not null default 'draft',
  address_line text,
  city text not null,
  state text not null,
  country text not null default 'India',
  latitude numeric(9,6),
  longitude numeric(9,6),
  guests integer not null check (guests > 0),
  bedrooms integer not null default 1 check (bedrooms > 0),
  beds integer not null default 1 check (beds > 0),
  baths numeric(3,1) not null default 1 check (baths > 0),
  price_per_night numeric(12,2) not null check (price_per_night >= 0),
  cleaning_fee numeric(12,2) not null default 0 check (cleaning_fee >= 0),
  service_fee_percent numeric(5,2) not null default 0 check (service_fee_percent >= 0),
  rating numeric(3,2),
  review_count integer not null default 0 check (review_count >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.property_images (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null references public.properties(id) on delete cascade,
  storage_path text not null,
  alt_text text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.amenities (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  icon_key text
);

create table if not exists public.property_amenities (
  property_id uuid not null references public.properties(id) on delete cascade,
  amenity_id uuid not null references public.amenities(id) on delete cascade,
  primary key (property_id, amenity_id)
);

create table if not exists public.availability_blocks (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null references public.properties(id) on delete cascade,
  start_date date not null,
  end_date date not null,
  reason text,
  check (end_date > start_date)
);

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null references public.properties(id) on delete restrict,
  guest_id uuid not null references public.profiles(id) on delete restrict,
  check_in date not null,
  check_out date not null,
  guests integer not null check (guests > 0),
  nightly_rate numeric(12,2) not null check (nightly_rate >= 0),
  cleaning_fee numeric(12,2) not null default 0 check (cleaning_fee >= 0),
  service_fee numeric(12,2) not null default 0 check (service_fee >= 0),
  total_amount numeric(12,2) not null check (total_amount >= 0),
  currency text not null default 'INR',
  status public.booking_status not null default 'pending',
  payment_status public.payment_status not null default 'pending',
  payment_reference text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (check_out > check_in)
);

create table if not exists public.booking_guests (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings(id) on delete cascade,
  full_name text not null,
  email text,
  phone text,
  age integer
);

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null references public.properties(id) on delete cascade,
  booking_id uuid unique references public.bookings(id) on delete set null,
  author_id uuid not null references public.profiles(id) on delete cascade,
  rating integer not null check (rating between 1 and 5),
  title text,
  body text,
  created_at timestamptz not null default now()
);

create table if not exists public.wishlists (
  user_id uuid not null references public.profiles(id) on delete cascade,
  property_id uuid not null references public.properties(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, property_id)
);

create table if not exists public.host_payouts (
  id uuid primary key default gen_random_uuid(),
  host_id uuid not null references public.profiles(id) on delete restrict,
  booking_id uuid not null references public.bookings(id) on delete restrict,
  gross_amount numeric(12,2) not null check (gross_amount >= 0),
  platform_fee numeric(12,2) not null default 0 check (platform_fee >= 0),
  payout_amount numeric(12,2) not null check (payout_amount >= 0),
  currency text not null default 'INR',
  status text not null default 'pending' check (status in ('pending','processing','paid','failed')),
  paid_at timestamptz,
  created_at timestamptz not null default now()
);

create or replace function public.current_user_is_host(target_host uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.user_roles
    where user_id = auth.uid() and role = 'host' and user_id = target_host
  );
$$;

create or replace function public.has_booking_conflict(
  target_property uuid,
  target_check_in date,
  target_check_out date,
  ignored_booking uuid default null
)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1
    from public.bookings b
    where b.property_id = target_property
      and b.status in ('pending','confirmed')
      and (ignored_booking is null or b.id <> ignored_booking)
      and daterange(b.check_in, b.check_out, '[)') && daterange(target_check_in, target_check_out, '[)')
  )
  or exists (
    select 1
    from public.availability_blocks a
    where a.property_id = target_property
      and daterange(a.start_date, a.end_date, '[)') && daterange(target_check_in, target_check_out, '[)')
  );
$$;

alter table public.bookings
  drop constraint if exists bookings_no_overlap;

alter table public.bookings
  add constraint bookings_no_overlap
  exclude using gist (
    property_id with =,
    daterange(check_in, check_out, '[)') with &&
  ) where (status in ('pending','confirmed'));

alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.properties enable row level security;
alter table public.property_images enable row level security;
alter table public.amenities enable row level security;
alter table public.property_amenities enable row level security;
alter table public.availability_blocks enable row level security;
alter table public.bookings enable row level security;
alter table public.booking_guests enable row level security;
alter table public.reviews enable row level security;
alter table public.wishlists enable row level security;
alter table public.host_payouts enable row level security;

create policy "published properties are public" on public.properties
for select to anon, authenticated using (status = 'published' or host_id = auth.uid());

create policy "published property images are public" on public.property_images
for select to anon, authenticated using (exists (select 1 from public.properties p where p.id = property_id and (p.status = 'published' or p.host_id = auth.uid())));

create policy "amenities are public" on public.amenities
for select to anon, authenticated using (true);

create policy "property amenities are public" on public.property_amenities
for select to anon, authenticated using (exists (select 1 from public.properties p where p.id = property_id and (p.status = 'published' or p.host_id = auth.uid())));

create policy "users can read own profile" on public.profiles
for select to authenticated using (id = auth.uid());

create policy "users can update own profile" on public.profiles
for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

create policy "hosts can insert own properties" on public.properties
for insert to authenticated with check (host_id = auth.uid());

create policy "hosts can update own properties" on public.properties
for update to authenticated using (host_id = auth.uid()) with check (host_id = auth.uid());

create policy "hosts can manage own property images" on public.property_images
for all to authenticated using (exists (select 1 from public.properties p where p.id = property_id and p.host_id = auth.uid())) with check (exists (select 1 from public.properties p where p.id = property_id and p.host_id = auth.uid()));

create policy "hosts can manage own availability" on public.availability_blocks
for all to authenticated using (exists (select 1 from public.properties p where p.id = property_id and p.host_id = auth.uid())) with check (exists (select 1 from public.properties p where p.id = property_id and p.host_id = auth.uid()));

create policy "guests can read own bookings" on public.bookings
for select to authenticated using (guest_id = auth.uid());

create policy "hosts can read bookings for own properties" on public.bookings
for select to authenticated using (exists (select 1 from public.properties p where p.id = property_id and p.host_id = auth.uid()));

create policy "guests can create bookings" on public.bookings
for insert to authenticated with check (guest_id = auth.uid() and not public.has_booking_conflict(property_id, check_in, check_out, null));

create policy "guests can update pending own bookings" on public.bookings
for update to authenticated using (guest_id = auth.uid() and status = 'pending') with check (guest_id = auth.uid());

create policy "booking guests visible to booking owner" on public.booking_guests
for select to authenticated using (exists (select 1 from public.bookings b where b.id = booking_id and (b.guest_id = auth.uid() or exists (select 1 from public.properties p where p.id = b.property_id and p.host_id = auth.uid()))));

create policy "booking guests created by guest" on public.booking_guests
for insert to authenticated with check (exists (select 1 from public.bookings b where b.id = booking_id and b.guest_id = auth.uid()));

create policy "reviews public readable" on public.reviews
for select to anon, authenticated using (true);

create policy "guests can create reviews for own completed bookings" on public.reviews
for insert to authenticated with check (
  author_id = auth.uid() and
  exists (select 1 from public.bookings b where b.id = booking_id and b.guest_id = auth.uid() and b.status = 'completed')
);

create policy "users manage own wishlists" on public.wishlists
for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy "hosts read own payouts" on public.host_payouts
for select to authenticated using (host_id = auth.uid());

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name) values (new.id, coalesce(new.raw_user_meta_data->>'full_name','')) on conflict (id) do nothing;
  insert into public.user_roles (user_id, role) values (new.id, 'guest') on conflict do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();

insert into public.amenities (name, icon_key) values
('Private pool','pool'),('Wi-Fi','wifi'),('Kitchen','kitchen'),('Air conditioning','ac'),('Garden','garden'),('Parking','parking'),('Workspace','desk'),('Essentials','sparkles')
on conflict (name) do nothing;
