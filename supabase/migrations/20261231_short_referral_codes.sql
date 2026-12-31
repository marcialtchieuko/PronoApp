-- Codes de parrainage à 6 caractères, sans 0, O, 1, I, L.
create or replace function public.gen_referral_code()
returns text language plpgsql volatile security definer set search_path = public as $$
declare
  abc constant text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  v text;
begin
  loop
    select string_agg(substr(abc, 1 + floor(random() * length(abc))::int, 1), '') into v from generate_series(1, 6);
    exit when not exists (select 1 from public.profiles where referral_code = v);
  end loop;
  return v;
end; $$;
do $$
declare r record;
begin
  for r in select id from public.profiles where length(referral_code) <> 6 loop
    update public.profiles set referral_code = public.gen_referral_code() where id = r.id;
  end loop;
end $$;
