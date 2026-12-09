-- 001_payments.sql
-- Real payments ledger for the coach dashboard.
--
-- Why this exists: the dashboard had no payments table and the anon/publishable
-- key cannot run DDL, so the first payment was recorded in public.coach_notes
-- with a stable marker:  PAY|<amount>|<YYYY-MM-DD>|<months>|<client name>
-- The dashboard reads those marker rows today (coach-desk.js, pays()).
-- Run this file once you have SQL access; it creates the real table and moves
-- the marker rows into it. Nothing is deleted from coach_notes.
--
-- client_id is nullable here on purpose: a payer does not have to have a
-- trainee account (the first entry, محمد أبو حلاوه, does not). The interim
-- rows had to borrow a uuid because coach_notes.client_id is NOT NULL.

create extension if not exists pgcrypto;

create table if not exists public.payments (
  id          uuid primary key default gen_random_uuid(),
  client_id   uuid references public.profiles(id) on delete set null,
  client_name text        not null,
  amount      numeric     not null check (amount > 0),
  currency    text        not null default 'EGP',
  paid_on     date        not null,
  months      int         not null default 1 check (months > 0),
  package     text,
  note        text,
  created_at  timestamptz not null default now()
);

create index if not exists payments_paid_on_idx on public.payments (paid_on desc);

alter table public.payments enable row level security;

-- Only the coach can read or write the ledger.
drop policy if exists "payments coach all" on public.payments;
create policy "payments coach all" on public.payments
  for all to authenticated
  using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'coach'))
  with check (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'coach'));

-- Backfill every interim marker row exactly once.
insert into public.payments (client_id, client_name, amount, paid_on, months, note)
select
  case when cn.client_id in (select id from public.profiles where role = 'trainee')
       then cn.client_id else null end,
  nullif(trim(split_part(cn.note, '|', 5)), ''),
  (split_part(cn.note, '|', 2))::numeric,
  (split_part(cn.note, '|', 3))::date,
  coalesce(nullif(split_part(cn.note, '|', 4), '')::int, 1),
  cn.note
from public.coach_notes cn
where cn.note like 'PAY|%'
  and not exists (select 1 from public.payments p where p.note = cn.note);
