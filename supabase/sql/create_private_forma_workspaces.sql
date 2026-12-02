create table public.forma_workspaces (
user_id uuid primary key references auth.users(id) on delete cascade,
data jsonb not null default '{}'::jsonb check (jsonb_typeof(data)='object'),
revision bigint not null default 1 check (revision>0),
updated_at timestamptz not null default now()
);
alter table public.forma_workspaces enable row level security;
revoke all on public.forma_workspaces from anon;
grant select,insert,update,delete on public.forma_workspaces to authenticated;
grant all on public.forma_workspaces to service_role;
create policy forma_read_own on public.forma_workspaces for select to authenticated using ((select auth.uid())=user_id);
create policy forma_insert_own on public.forma_workspaces for insert to authenticated with check ((select auth.uid())=user_id);
create policy forma_update_own on public.forma_workspaces for update to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
create policy forma_delete_own on public.forma_workspaces for delete to authenticated using ((select auth.uid())=user_id);
