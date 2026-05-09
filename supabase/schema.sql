create extension if not exists "uuid-ossp";

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'buyer' check (role in ('buyer', 'seller', 'admin', 'legal_partner', 'field_executive')),
  phone text,
  created_at timestamptz not null default now()
);

create table public.sellers (
  id uuid primary key default uuid_generate_v4(),
  profile_id uuid references public.profiles(id),
  display_name text not null,
  phone text not null,
  verification_status text not null default 'pending',
  created_at timestamptz not null default now()
);

create table public.properties (
  id uuid primary key default uuid_generate_v4(),
  seller_id uuid references public.sellers(id),
  title text not null,
  slug text unique not null,
  locality text not null,
  city text not null default 'Visakhapatnam',
  property_type text not null,
  bhk text,
  area_sqft integer not null,
  price_inr bigint not null,
  status text not null,
  description text,
  latitude numeric(10, 7),
  longitude numeric(10, 7),
  verified boolean not null default false,
  featured boolean not null default false,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.property_images (
  id uuid primary key default uuid_generate_v4(),
  property_id uuid references public.properties(id) on delete cascade,
  url text not null,
  alt text,
  sort_order integer not null default 0
);

create table public.property_documents (
  id uuid primary key default uuid_generate_v4(),
  property_id uuid references public.properties(id) on delete cascade,
  storage_path text not null,
  document_type text not null,
  uploaded_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table public.verification_reviews (
  id uuid primary key default uuid_generate_v4(),
  property_id uuid references public.properties(id) on delete cascade,
  reviewer_id uuid references public.profiles(id),
  status text not null default 'pending',
  notes text,
  created_at timestamptz not null default now()
);

create table public.leads (
  id uuid primary key default uuid_generate_v4(),
  property_id uuid references public.properties(id),
  property_title text,
  name text not null,
  phone text not null,
  email text,
  intent text not null default 'Callback',
  source text not null default 'Website',
  referrer_code text,
  status text not null default 'New',
  created_at timestamptz not null default now()
);

create table public.site_visits (
  id uuid primary key default uuid_generate_v4(),
  lead_id uuid references public.leads(id) on delete cascade,
  property_id uuid references public.properties(id),
  executive_id uuid references public.profiles(id),
  scheduled_at timestamptz not null,
  status text not null default 'scheduled',
  notes text
);

create table public.registration_tasks (
  id uuid primary key default uuid_generate_v4(),
  lead_id uuid references public.leads(id),
  property_id uuid references public.properties(id),
  status text not null default 'open',
  due_date date,
  notes text
);

create table public.marketing_campaigns (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  channel text not null default 'WhatsApp Manual Broadcast',
  utm_code text unique,
  created_at timestamptz not null default now()
);

create table public.referrals (
  id uuid primary key default uuid_generate_v4(),
  referrer_code text unique not null,
  referrer_name text,
  phone text,
  created_at timestamptz not null default now()
);

create table public.audit_logs (
  id uuid primary key default uuid_generate_v4(),
  actor_id uuid references public.profiles(id),
  action text not null,
  entity_type text not null,
  entity_id uuid,
  metadata jsonb not null default '{}',
  created_at timestamptz not null default now()
);

create table public.settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.sellers enable row level security;
alter table public.properties enable row level security;
alter table public.property_images enable row level security;
alter table public.property_documents enable row level security;
alter table public.verification_reviews enable row level security;
alter table public.leads enable row level security;
alter table public.site_visits enable row level security;
alter table public.registration_tasks enable row level security;
alter table public.marketing_campaigns enable row level security;
alter table public.referrals enable row level security;
alter table public.audit_logs enable row level security;
alter table public.settings enable row level security;

create policy "Published properties are public" on public.properties for select using (published = true);
create policy "Property images are public for published listings" on public.property_images for select using (
  exists (select 1 from public.properties p where p.id = property_id and p.published = true)
);
create policy "Authenticated users can create leads" on public.leads for insert with check (true);
create policy "Admins can manage all leads" on public.leads for all using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);
create policy "Admins can manage properties" on public.properties for all using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);
