-- Offre VIP : formule jour, pronos VIP, score exact, paiements comptés une seule fois.

-- Type de contenu VIP : combiné safe, combiné grosse cote, pronos VIP du jour, score exact.
alter table public.combos add column if not exists kind text not null default 'safe';
update public.combos set kind = 'exact' where title ilike '%score exact%';
update public.combos set kind = 'big' where title ilike '%gross%' and kind = 'safe';
alter table public.combos drop constraint if exists combos_kind_check;
alter table public.combos add constraint combos_kind_check check (kind in ('safe','big','picks','exact'));

-- Paiements déjà traités (inaccessible aux clients).
create table if not exists public.payments (
  reference text primary key,
  user_id uuid not null,
  plan text,
  days int not null,
  created_at timestamptz not null default now()
);
alter table public.payments enable row level security;
revoke all on public.payments from anon, authenticated;

create or replace function public.apply_payment(p_reference text, p_user uuid, p_plan text, p_days int)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  v_new timestamptz := now() + make_interval(days => p_days);
  v_rows int;
begin
  perform 1 from public.profiles where id = p_user for update;
  if not found then return false; end if;
  insert into public.payments (reference, user_id, plan, days)
  values (p_reference, p_user, p_plan, p_days)
  on conflict (reference) do nothing;
  get diagnostics v_rows = row_count;
  if v_rows = 0 then return true; end if;  -- déjà activé : on ne prolonge pas une 2e fois

  -- Un petit achat ne raccourcit jamais un abonnement plus long en cours.
  update public.profiles set
    vip_active = true,
    vip_plan = case when vip_active and vip_plan in ('weekly','monthly') and vip_expires_at > v_new
                    then vip_plan else p_plan end,
    vip_expires_at = case when vip_active and vip_expires_at > v_new then vip_expires_at else v_new end
  where id = p_user;
  return true;
end;
$$;
revoke all on function public.apply_payment(text, uuid, text, int) from public, anon, authenticated;
grant execute on function public.apply_payment(text, uuid, text, int) to service_role;

-- Parrainage : seuls les abonnements semaine et mois donnent la récompense.
drop trigger if exists trg_profiles_referral_reward on public.profiles;
create trigger trg_profiles_referral_reward
  after update of vip_plan, vip_expires_at, vip_active on public.profiles
  for each row
  when (new.vip_active and new.vip_plan in ('weekly','monthly')
        and new.vip_expires_at is distinct from old.vip_expires_at
        and new.vip_expires_at > now())
  execute function public.profiles_referral_reward();

-- Les statistiques des combinés ne comptent que les combinés.
create or replace function public.track_record(p_days integer default 30)
returns json language sql stable security definer set search_path to 'public'
as $$
  with since as (select now() - make_interval(days => greatest(p_days,1)) as t),
  free as (
    select count(*) filter (where result = 'won') w, count(*) filter (where result = 'lost') l
    from public.predictions, since where created_at >= since.t
  ),
  vip_picks as (
    select count(*) filter (where m.result = 'won') w, count(*) filter (where m.result = 'lost') l
    from public.combo_matches m join public.combos c on c.id = m.combo_id, since
    where c.created_at >= since.t and c.kind in ('safe','big')
  ),
  vip_combos as (
    select count(*) filter (where status = 'won') w, count(*) filter (where status = 'lost') l
    from public.combos, since where created_at >= since.t and kind in ('safe','big')
  )
  select json_build_object(
    'days', p_days,
    'free_picks', json_build_object('won', free.w, 'lost', free.l,
      'rate', case when free.w + free.l > 0 then round(100.0*free.w/(free.w+free.l),1) end),
    'vip_picks', json_build_object('won', vip_picks.w, 'lost', vip_picks.l,
      'rate', case when vip_picks.w + vip_picks.l > 0 then round(100.0*vip_picks.w/(vip_picks.w+vip_picks.l),1) end),
    'vip_combos', json_build_object('won', vip_combos.w, 'lost', vip_combos.l,
      'rate', case when vip_combos.w + vip_combos.l > 0 then round(100.0*vip_combos.w/(vip_combos.w+vip_combos.l),1) end)
  )
  from free, vip_picks, vip_combos;
$$;
