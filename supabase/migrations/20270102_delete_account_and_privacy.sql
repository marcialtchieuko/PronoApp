-- Date d'acceptation de la politique de confidentialité (heure du serveur à l'inscription)
alter table public.profiles add column if not exists privacy_accepted_at timestamptz;

create or replace function public.profiles_set_privacy()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  select case when u.raw_user_meta_data->>'privacy_accepted' = 'true' then u.created_at end
    into new.privacy_accepted_at from auth.users u where u.id = new.id;
  return new;
end; $$;

create or replace function public.profiles_lock_privacy()
returns trigger language plpgsql
as $$
begin
  if current_user in ('anon', 'authenticated') then new.privacy_accepted_at := old.privacy_accepted_at; end if;
  return new;
end; $$;

drop trigger if exists trg_profiles_set_privacy on public.profiles;
create trigger trg_profiles_set_privacy before insert on public.profiles
  for each row execute function public.profiles_set_privacy();
drop trigger if exists trg_profiles_lock_privacy on public.profiles;
create trigger trg_profiles_lock_privacy before update on public.profiles
  for each row execute function public.profiles_lock_privacy();

-- Suppression de son propre compte, avec le mot de passe.
-- Le profil et les notifications partent avec (cascade). La table payments reste (sans nom ni e-mail).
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
  delete from auth.users where id = me;
  return 'ok';
end; $$;

revoke all on function public.delete_my_account(text) from public, anon;
grant execute on function public.delete_my_account(text) to authenticated;
