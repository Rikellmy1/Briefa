create table if not exists public.proposals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  client_name text not null,
  service_type text not null,
  template_label text not null,
  professional_name text not null,
  form_data jsonb not null,
  proposal_data jsonb not null,
  status text not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.proposals enable row level security;

create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists set_proposals_updated_at on public.proposals;
create trigger set_proposals_updated_at
before update on public.proposals
for each row
execute function public.set_updated_at();

drop policy if exists "Users can view own proposals" on public.proposals;
create policy "Users can view own proposals"
on public.proposals
for select
to authenticated
using (auth.uid() = user_id);

drop policy if exists "Users can insert own proposals" on public.proposals;
create policy "Users can insert own proposals"
on public.proposals
for insert
to authenticated
with check (auth.uid() = user_id);

drop policy if exists "Users can update own proposals" on public.proposals;
create policy "Users can update own proposals"
on public.proposals
for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "Users can delete own proposals" on public.proposals;
create policy "Users can delete own proposals"
on public.proposals
for delete
to authenticated
using (auth.uid() = user_id);

create index if not exists proposals_user_created_idx
on public.proposals (user_id, created_at desc);
