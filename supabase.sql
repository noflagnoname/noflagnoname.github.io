-- Сервер друзей для «Гита».
-- 1. Создайте проект на supabase.com. 2. SQL Editor → вставьте весь этот файл → Run.
-- 3. Скопируйте Project URL и Publishable key в FRIENDS_SERVER в src/app.js.
-- Secret key никуда не вставляйте: код сайта виден всем.
create table if not exists public.profiles (
  code text primary key,
  nick text not null,
  xp int not null default 0,
  done int not null default 0,
  updated_at timestamptz not null default now()
);
-- напрямую таблицу читать и менять нельзя, только через функции ниже
alter table public.profiles enable row level security;
revoke all on public.profiles from anon, authenticated;

create or replace function public.save_profile(p_secret text, p_nick text, p_xp int, p_done int)
returns text language plpgsql security definer set search_path = '' as $$
declare v_code text;
begin
  if p_secret is null or length(p_secret) < 32 then raise exception 'bad secret'; end if;
  v_code := upper(substr(md5(p_secret), 1, 10));
  insert into public.profiles (code, nick, xp, done)
  values (v_code, left(coalesce(nullif(trim(p_nick), ''), 'Без имени'), 28),
          greatest(0, least(p_xp, 100000)), greatest(0, least(p_done, 1000)))
  on conflict (code) do update set nick = excluded.nick, xp = excluded.xp, done = excluded.done, updated_at = now();
  return v_code;
end $$;

create or replace function public.get_profiles(p_codes text[])
returns table (code text, nick text, xp int, done int)
language sql stable security definer set search_path = '' as $$
  select p.code, p.nick, p.xp, p.done from public.profiles p where p.code = any (p_codes[1:100]);
$$;

create or replace function public.delete_profile(p_secret text)
returns void language sql security definer set search_path = '' as $$
  delete from public.profiles where code = upper(substr(md5(p_secret), 1, 10));
$$;

grant execute on function public.save_profile(text, text, int, int), public.get_profiles(text[]), public.delete_profile(text) to anon;
