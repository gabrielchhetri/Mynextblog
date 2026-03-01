-- Create the connections table
create table public.connections (
  id uuid not null default gen_random_uuid (),
  user_id uuid not null references auth.users (id) on delete cascade,
  platform text not null check (platform in ('wordpress', 'medium')),
  credentials jsonb not null,
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now(),
  constraint connections_pkey primary key (id),
  constraint connections_user_id_platform_key unique (user_id, platform)
);

-- Enable Row Level Security
alter table public.connections enable row level security;

-- Create Policies
create policy "Users can view their own connections" on public.connections
  for select
  using (auth.uid() = user_id);

create policy "Users can insert their own connections" on public.connections
  for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own connections" on public.connections
  for update
  using (auth.uid() = user_id);

create policy "Users can delete their own connections" on public.connections
  for delete
  using (auth.uid() = user_id);

-- Performance index for fast per-user connection lookups
create index if not exists idx_connections_user_id on public.connections (user_id);

-- Updated_at auto-update trigger
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger connections_updated_at
  before update on public.connections
  for each row execute function public.handle_updated_at();
