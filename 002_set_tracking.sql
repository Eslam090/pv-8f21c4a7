-- 002_set_tracking.sql — طبقة تتبّع المجموعات والجلسات لصفحة التمارين الجديدة
-- إضافي بالكامل: مفيش أي تعديل أو حذف على set_logs / workout_logs / plan_exercises.
-- شغّله في Supabase SQL Editor مرة واحدة.

-- 1) تتبّع كل مجموعة لوحدها
create table if not exists public.set_entries (
  id          uuid primary key default gen_random_uuid(),
  client_id   uuid not null references auth.users(id) on delete cascade,
  plan_id     uuid,
  section     text,                       -- مفتاح اليوم داخل الخطة (نفس plan_exercises.section)
  exercise_id uuid,                       -- نفس plan_exercises.id
  log_date    date not null,
  set_index   int  not null check (set_index >= 1),
  weight      numeric,
  reps        int,
  done        boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  unique (client_id, exercise_id, log_date, set_index)
);
create index if not exists set_entries_client_date_idx on public.set_entries (client_id, log_date);
create index if not exists set_entries_exercise_idx    on public.set_entries (exercise_id, log_date);

-- 2) جلسة اليوم المنتهية (ملخص الحصة)
create table if not exists public.workout_sessions (
  id             uuid primary key default gen_random_uuid(),
  client_id      uuid not null references auth.users(id) on delete cascade,
  plan_id        uuid,
  section        text,
  log_date       date not null,
  started_at     timestamptz,
  finished_at    timestamptz not null default now(),
  duration_min   int,
  total_exercises int,
  done_exercises  int,
  total_sets     int,
  done_sets      int,
  volume         numeric,                 -- مجموع (وزن × تكرارات) للمجموعات المكتملة
  note           text,
  unique (client_id, plan_id, section, log_date)
);
create index if not exists workout_sessions_client_date_idx on public.workout_sessions (client_id, log_date);

-- 3) الحماية: كل متدرب يشوف ويكتب بياناته هو بس
alter table public.set_entries       enable row level security;
alter table public.workout_sessions  enable row level security;

drop policy if exists set_entries_own on public.set_entries;
create policy set_entries_own on public.set_entries
  for all using (client_id = auth.uid()) with check (client_id = auth.uid());

drop policy if exists workout_sessions_own on public.workout_sessions;
create policy workout_sessions_own on public.workout_sessions
  for all using (client_id = auth.uid()) with check (client_id = auth.uid());

-- 4) الكوتش يقرأ بيانات عملائه (لو جدول profiles فيه عمود coach_id — عدّل الشرط لو اسمه مختلف)
-- create policy set_entries_coach_read on public.set_entries for select
--   using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'coach'));

-- 5) تحديث updated_at تلقائيًا
create or replace function public.touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;
drop trigger if exists set_entries_touch on public.set_entries;
create trigger set_entries_touch before update on public.set_entries
  for each row execute function public.touch_updated_at();
