-- Agentix data model. Apply in the Supabase SQL editor on a fresh project.

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  name text,
  role text not null default 'user' check (role in ('user', 'developer', 'admin')),
  avatar_url text,
  banned boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.categories (
  id text primary key,
  name text not null,
  created_at timestamptz not null default now()
);

create table public.agents (
  id text primary key,
  developer_id uuid references auth.users(id),
  category_id text references public.categories(id),
  name text not null,
  description text not null,
  features text[] not null default '{}',
  screenshots text[] not null default '{}',
  color text not null default '#2563eb',
  price_cents integer not null default 0,
  version text not null default '1.0.0',
  docs_url text,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.purchases (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id),
  agent_id text not null references public.agents(id),
  stripe_session_id text,
  amount_cents integer not null default 0,
  created_at timestamptz not null default now(),
  unique (user_id, agent_id)
);

create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  agent_id text not null references public.agents(id),
  user_id uuid not null references auth.users(id),
  rating integer not null check (rating between 1 and 5),
  comment text not null default '',
  created_at timestamptz not null default now(),
  unique (agent_id, user_id)
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id),
  type text not null,
  message text not null,
  read boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.agent_runs (
  id uuid primary key default gen_random_uuid(),
  agent_id text not null references public.agents(id),
  user_id uuid references auth.users(id),
  status text not null check (status in ('queued', 'running', 'completed', 'failed')),
  input jsonb not null default '{}'::jsonb,
  output jsonb,
  created_at timestamptz not null default now()
);

-- Auto-create a profile row whenever a new auth user signs up.
create function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, name)
  values (new.id, new.email, new.raw_user_meta_data->>'name');
  return new;
end;
$$ language plpgsql security definer set search_path = public;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.agents enable row level security;
alter table public.purchases enable row level security;
alter table public.reviews enable row level security;
alter table public.notifications enable row level security;
alter table public.agent_runs enable row level security;

create policy "Profiles are viewable by everyone" on public.profiles for select using (true);
create policy "Users update own profile" on public.profiles for update using (auth.uid() = id);

create policy "Categories are public" on public.categories for select using (true);

create policy "Approved agents are public" on public.agents for select using (
  status = 'approved' or developer_id = auth.uid()
);
create policy "Developers create agents" on public.agents for insert with check (developer_id = auth.uid());
create policy "Developers update own agents" on public.agents for update using (developer_id = auth.uid());

create policy "Users view own purchases" on public.purchases for select using (auth.uid() = user_id);
create policy "Developers view purchases of own agents" on public.purchases for select using (
  exists (select 1 from public.agents where agents.id = purchases.agent_id and agents.developer_id = auth.uid())
);

create policy "Reviews are public" on public.reviews for select using (true);
create policy "Buyers review purchased agents" on public.reviews for insert with check (
  auth.uid() = user_id
  and exists (
    select 1 from public.purchases
    where purchases.user_id = auth.uid() and purchases.agent_id = reviews.agent_id
  )
);
create policy "Users update own reviews" on public.reviews for update using (auth.uid() = user_id);
create policy "Users delete own reviews" on public.reviews for delete using (auth.uid() = user_id);

create policy "Users view own notifications" on public.notifications for select using (auth.uid() = user_id);
create policy "Users update own notifications" on public.notifications for update using (auth.uid() = user_id);

create policy "Users access own runs" on public.agent_runs for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Seed data
insert into public.categories (id, name) values
  ('real-estate', 'Real Estate'),
  ('productivity', 'Productivity'),
  ('sales', 'Sales'),
  ('support', 'Support'),
  ('marketing', 'Marketing'),
  ('development', 'Development')
on conflict (id) do nothing;

insert into public.agents (id, developer_id, category_id, name, description, features, color, price_cents, version, status)
values (
  'immoflow',
  null,
  'real-estate',
  'ImmoFlow',
  'KI-Chatbot für Immobilienmakler: beantwortet Objektfragen auf einer personalisierten Demo-Seite und speichert jede Konversation als Lead.',
  array[
    'Beantwortet Objektfragen automatisch auf einer personalisierten Seite',
    'Speichert jede Konversation als qualifizierten Lead',
    'Konfigurierbarer Kontext pro Objekt und Makler'
  ],
  '#0f766e',
  2900,
  '1.0.0',
  'approved'
)
on conflict (id) do nothing;
