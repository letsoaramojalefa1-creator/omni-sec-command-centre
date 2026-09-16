-- OmniSec Command Center — Supabase schema
--
-- Run this against a fresh Supabase project (SQL Editor -> New query) once
-- you're ready to move off the built-in demo accounts. It creates the core
-- tables from the app's data model and a starting set of Row Level
-- Security (RLS) policies that mirror src/services/rbac.ts.
--
-- This is a starting point, not a finished security review. Read every
-- policy before relying on it, and adjust to your actual org structure.

-- ---------------------------------------------------------------------------
-- Extensions
-- ---------------------------------------------------------------------------
create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Enums
-- ---------------------------------------------------------------------------
create type app_role as enum (
  'ADMIN', 'SECURITY_ADMIN', 'MANAGER', 'MARKETING_LEAD',
  'CONTENT_CREATOR', 'PUBLISHER', 'CASHIER', 'USER'
);

create type content_status as enum ('draft', 'review', 'approved', 'scheduled', 'published');
create type severity_level as enum ('critical', 'high', 'medium', 'low', 'informational');

-- ---------------------------------------------------------------------------
-- Core tables
-- ---------------------------------------------------------------------------

create table departments (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  manager_id uuid, -- FK added after profiles exists
  created_at timestamptz not null default now()
);

-- profiles mirrors auth.users 1:1 — Supabase Auth owns the credential,
-- this table owns everything the app needs to know about the person.
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null,
  email text not null,
  role app_role not null default 'USER',
  department_id uuid references departments(id) on delete set null,
  status text not null default 'active' check (status in ('active', 'disabled')),
  mfa_enabled boolean not null default false,
  last_login timestamptz,
  created_at timestamptz not null default now()
);

alter table departments add constraint departments_manager_fk
  foreign key (manager_id) references profiles(id) on delete set null;

create table employee_performance (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  department_id uuid references departments(id) on delete set null,
  performance_score numeric not null default 0,
  attendance_rate numeric not null default 0,
  recorded_at timestamptz not null default now()
);

create table cashier_activity (
  id uuid primary key default gen_random_uuid(),
  employee_id uuid not null references profiles(id) on delete cascade,
  activity_date date not null,
  transactions integer not null default 0,
  avg_transaction_seconds integer not null default 0,
  sales_vs_target_pct numeric not null default 0,
  exceptions integer not null default 0
);

create table training_modules (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  duration_minutes integer not null default 5
);

create table training_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  module_id uuid not null references training_modules(id) on delete cascade,
  status text not null default 'not_started' check (status in ('not_started', 'in_progress', 'completed')),
  score numeric,
  completed_at timestamptz,
  unique (user_id, module_id)
);

create table phishing_campaigns (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  template text not null,
  status text not null default 'draft' check (status in ('draft', 'running', 'completed')),
  launched_at timestamptz,
  target_department_id uuid references departments(id) on delete set null,
  created_by uuid references profiles(id) on delete set null
);

create table phishing_results (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid not null references phishing_campaigns(id) on delete cascade,
  recipient_id uuid references profiles(id) on delete set null,
  opened boolean not null default false,
  clicked boolean not null default false,
  data_submitted boolean not null default false,
  reported boolean not null default false
);

create table social_accounts (
  id uuid primary key default gen_random_uuid(),
  platform text not null unique,
  label text not null,
  url text not null,
  integration_status text not null default 'not_connected'
);

create table social_posts (
  id uuid primary key default gen_random_uuid(),
  caption text not null,
  platforms text[] not null default '{}',
  status content_status not null default 'draft',
  created_by uuid references profiles(id) on delete set null,
  approved_by uuid references profiles(id) on delete set null,
  campaign_tag text,
  scheduled_for timestamptz,
  published_at timestamptz,
  created_at timestamptz not null default now()
);

create table calendar_events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  event_date date not null,
  category text not null,
  department_id uuid references departments(id) on delete set null
);

create table alerts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  severity severity_level not null default 'informational',
  source text not null,
  status text not null default 'open' check (status in ('open', 'investigating', 'resolved')),
  created_at timestamptz not null default now()
);

create table audit_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete set null,
  action text not null,
  resource text not null,
  ip text,
  result text not null check (result in ('success', 'failure')),
  severity severity_level not null default 'informational',
  created_at timestamptz not null default now()
);

create table system_health (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  status text not null check (status in ('healthy', 'degraded', 'down')),
  detail text,
  last_check timestamptz not null default now()
);

create table backups (
  id uuid primary key default gen_random_uuid(),
  target text not null,
  started_at timestamptz not null default now(),
  status text not null check (status in ('success', 'failed', 'running')),
  size_gb numeric,
  destination text
);

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
-- These mirror src/services/rbac.ts. If you change permissions there,
-- change the matching policy here too — the frontend check is a UX
-- convenience, this is the actual security boundary.

alter table profiles enable row level security;
alter table departments enable row level security;
alter table employee_performance enable row level security;
alter table cashier_activity enable row level security;
alter table training_progress enable row level security;
alter table social_posts enable row level security;
alter table audit_logs enable row level security;

-- Helper: current user's role, read once per statement.
create or replace function current_role_name() returns app_role as $$
  select role from profiles where id = auth.uid();
$$ language sql stable security definer;

create or replace function current_department() returns uuid as $$
  select department_id from profiles where id = auth.uid();
$$ language sql stable security definer;

-- profiles: everyone can read their own row; admins can read/write everyone.
create policy profiles_self_select on profiles for select
  using (id = auth.uid() or current_role_name() in ('ADMIN', 'SECURITY_ADMIN'));
create policy profiles_admin_write on profiles for all
  using (current_role_name() = 'ADMIN');

-- employee_performance: admin sees all, manager sees their department, user sees self.
create policy perf_admin_all on employee_performance for select
  using (current_role_name() in ('ADMIN', 'SECURITY_ADMIN'));
create policy perf_manager_dept on employee_performance for select
  using (current_role_name() = 'MANAGER' and department_id = current_department());
create policy perf_self on employee_performance for select
  using (user_id = auth.uid());

-- cashier_activity: same shape as employee_performance, scoped via the employee's profile.
create policy cashier_admin_all on cashier_activity for select
  using (current_role_name() in ('ADMIN', 'SECURITY_ADMIN'));
create policy cashier_manager_dept on cashier_activity for select
  using (
    current_role_name() = 'MANAGER'
    and employee_id in (select id from profiles where department_id = current_department())
  );
create policy cashier_self on cashier_activity for select
  using (employee_id = auth.uid());

-- training_progress: admins/security admins see all, everyone sees their own.
create policy training_admin_all on training_progress for select
  using (current_role_name() in ('ADMIN', 'SECURITY_ADMIN'));
create policy training_self on training_progress for select
  using (user_id = auth.uid());
create policy training_self_write on training_progress for insert
  with check (user_id = auth.uid());
create policy training_self_update on training_progress for update
  using (user_id = auth.uid());

-- social_posts: creators manage their own drafts, marketing/publisher/admin see and act on all.
create policy social_read_all on social_posts for select
  using (current_role_name() in ('ADMIN', 'MARKETING_LEAD', 'CONTENT_CREATOR', 'PUBLISHER'));
create policy social_creator_insert on social_posts for insert
  with check (current_role_name() in ('ADMIN', 'MARKETING_LEAD', 'CONTENT_CREATOR'));
create policy social_approve_publish_update on social_posts for update
  using (current_role_name() in ('ADMIN', 'MARKETING_LEAD', 'PUBLISHER'));

-- audit_logs: admins and security admins only, and never editable.
create policy audit_admin_read on audit_logs for select
  using (current_role_name() in ('ADMIN', 'SECURITY_ADMIN'));
create policy audit_insert_only on audit_logs for insert
  with check (true); -- inserts happen via a service role from server-side code, not directly from clients

-- departments: admins/security admins see all; managers see their own.
create policy departments_admin_all on departments for select
  using (current_role_name() in ('ADMIN', 'SECURITY_ADMIN'));
create policy departments_own on departments for select
  using (id = current_department());

-- ---------------------------------------------------------------------------
-- Seed a first admin (replace the UUID with a real auth.users id after
-- creating your first account through Supabase Auth, then run this once).
-- ---------------------------------------------------------------------------
-- insert into profiles (id, name, email, role) values
--   ('00000000-0000-0000-0000-000000000000', 'Your Name', 'you@tfsgroupfs.co.za', 'ADMIN');
