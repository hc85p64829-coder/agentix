create table public.agents (
  id text primary key,
  name text not null,
  description text not null,
  category text not null,
  published boolean not null default false,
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

alter table public.agents enable row level security;
alter table public.agent_runs enable row level security;
create policy "Published agents are public" on public.agents for select using (published);
create policy "Users access own runs" on public.agent_runs for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
