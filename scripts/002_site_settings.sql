-- 002_site_settings.sql
-- إعدادات الموقع والباقات: صفحة الإعدادات في لوحة الكوتش بتكتب هنا،
-- والصفحات العامة بتقرأ من هنا بصلاحية anon (قراءة بس).
-- إضافي بالكامل: مفيش أي تغيير أو حذف في جداول أو بيانات موجودة.

create table if not exists public.site_settings (
  id             smallint primary key default 1 check (id = 1),
  name           text,
  title          text,
  bio            text,
  signature_svg  text,
  portrait_url   text,
  updated_at     timestamptz not null default now()
);

create table if not exists public.packages (
  slug          text primary key,
  name          text not null,
  price         numeric(10,2) not null default 0,
  discount_pct  numeric(5,2)  not null default 0 check (discount_pct >= 0 and discount_pct <= 90),
  enabled       boolean       not null default true,
  position      int           not null default 0,
  updated_at    timestamptz   not null default now()
);

alter table public.site_settings enable row level security;
alter table public.packages    enable row level security;

grant select on public.site_settings, public.packages to anon;
grant select, insert, update, delete on public.site_settings, public.packages to authenticated;

-- قراءة عامة للزوار
do $$ begin
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='site_settings' and policyname='site_settings_public_read') then
    create policy site_settings_public_read on public.site_settings for select to anon, authenticated using (true);
  end if;
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='packages' and policyname='packages_public_read') then
    create policy packages_public_read on public.packages for select to anon, authenticated using (true);
  end if;
end $$;

-- الكتابة لمستخدم الكوتش نفسه بس
do $$ begin
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='site_settings' and policyname='site_settings_coach_write') then
    create policy site_settings_coach_write on public.site_settings for all to authenticated
      using (auth.uid() = (select id from public.profiles where role = 'coach' order by created_at limit 1))
      with check (auth.uid() = (select id from public.profiles where role = 'coach' order by created_at limit 1));
  end if;
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='packages' and policyname='packages_coach_write') then
    create policy packages_coach_write on public.packages for all to authenticated
      using (auth.uid() = (select id from public.profiles where role = 'coach' order by created_at limit 1))
      with check (auth.uid() = (select id from public.profiles where role = 'coach' order by created_at limit 1));
  end if;
end $$;

-- التخزين: باكت عام للقراءة، والكتابة للكوتش بس
insert into storage.buckets (id, name, public) values ('site-assets','site-assets',true)
  on conflict (id) do nothing;

do $$ begin
  if not exists (select 1 from pg_policies where schemaname='storage' and tablename='objects' and policyname='site_assets_public_read') then
    create policy site_assets_public_read on storage.objects for select to anon, authenticated
      using (bucket_id = 'site-assets');
  end if;
  if not exists (select 1 from pg_policies where schemaname='storage' and tablename='objects' and policyname='site_assets_coach_write') then
    create policy site_assets_coach_write on storage.objects for all to authenticated
      using (bucket_id = 'site-assets' and auth.uid() = (select id from public.profiles where role = 'coach' order by created_at limit 1))
      with check (bucket_id = 'site-assets' and auth.uid() = (select id from public.profiles where role = 'coach' order by created_at limit 1));
  end if;
end $$;
