-- Tarix marafoni: qurilmalararo sinxronlash. Jadvalga to‘g‘ridan-to‘g‘ri kirish yo‘q,
-- faqat 16 belgili kod orqali ikkita funksiya ishlaydi. Kodning o‘zi emas, xeshi saqlanadi.
create table if not exists public.tarix_progress (
  code_hash text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.tarix_progress enable row level security;
revoke all on public.tarix_progress from anon, authenticated;

create or replace function public.tarix_get(p_code text) returns jsonb
language sql stable security definer set search_path = '' as $$
  select data from public.tarix_progress
  where p_code ~ '^[A-Z0-9]{16}$'
    and code_hash = encode(sha256(convert_to(p_code, 'UTF8')), 'hex')
$$;

create or replace function public.tarix_put(p_code text, p_data jsonb) returns void
language plpgsql security definer set search_path = '' as $$
declare h text := encode(sha256(convert_to(p_code, 'UTF8')), 'hex');
begin
  if p_code is null or p_code !~ '^[A-Z0-9]{16}$' then raise exception 'bad code'; end if;
  if p_data is null or jsonb_typeof(p_data) <> 'object' or octet_length(p_data::text) > 400000 then raise exception 'bad data'; end if;
  if not exists (select 1 from public.tarix_progress where code_hash = h)
     and (select count(*) from public.tarix_progress) >= 500 then raise exception 'full'; end if;
  insert into public.tarix_progress (code_hash, data) values (h, p_data)
  on conflict (code_hash) do update set data = excluded.data, updated_at = now();
end $$;

revoke all on function public.tarix_get(text) from public;
revoke all on function public.tarix_put(text, jsonb) from public;
grant execute on function public.tarix_get(text) to anon;
grant execute on function public.tarix_put(text, jsonb) to anon;
