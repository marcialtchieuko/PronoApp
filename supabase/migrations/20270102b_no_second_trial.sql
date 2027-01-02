-- Pas de second essai gratuit après suppression du compte.
-- On garde une empreinte chiffrée (HMAC) de l'e-mail pendant 24 mois, jamais l'e-mail.
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table if not exists private.secret (id int primary key default 1 check (id = 1), key text not null);
insert into private.secret (key) values (encode(extensions.gen_random_bytes(32), 'hex')) on conflict (id) do nothing;
create table if not exists private.deleted_emails (hash text primary key, deleted_at timestamptz not null default now());
revoke all on all tables in schema private from public, anon, authenticated;

create or replace function private.email_hash(p_email text)
returns text language sql stable security definer set search_path = private, extensions
as $$ select encode(hmac(lower(trim(p_email)), (select key from private.secret), 'sha256'), 'hex') $$;
revoke all on function private.email_hash(text) from public, anon, authenticated;

create or replace function public.grant_welcome_trial()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  if coalesce(new.trial_used, false) = false and coalesce(new.vip_active, false) = false and new.vip_expires_at is null then
    -- l'e-mail vient du compte, pas de ce que l'application envoie
    if exists (select 1 from auth.users u join private.deleted_emails d on d.hash = private.email_hash(u.email)
               where u.id = new.id and d.deleted_at > now() - interval '24 months') then
      new.trial_used := true;
    else
      new.vip_active := true;
      new.vip_plan := 'trial';
      new.vip_expires_at := now() + interval '1 day';
      new.trial_used := true;
    end if;
  end if;
  return new;
end; $$;

create or replace function public.delete_my_account(p_password text)
returns text language plpgsql security definer set search_path = public, extensions
as $$
declare me uuid := auth.uid(); v record;
begin
  if me is null then return 'auth'; end if;
  select email, encrypted_password into v from auth.users where id = me;
  if not found then return 'auth'; end if;
  if v.email = 'tchieukomarcial@gmail.com' then return 'admin'; end if;
  if coalesce(v.encrypted_password, '') = '' or crypt(coalesce(p_password, ''), v.encrypted_password) <> v.encrypted_password then
    return 'password';
  end if;
  delete from private.deleted_emails where deleted_at <= now() - interval '24 months';
  insert into private.deleted_emails (hash) values (private.email_hash(v.email))
    on conflict (hash) do update set deleted_at = now();
  delete from auth.users where id = me;
  return 'ok';
end; $$;
