-- Résultats réels séparés comme dans l'application.
create or replace function public.track_record(p_days integer default 30)
returns json language sql stable security definer set search_path to 'public'
as $$
  with since as (select now() - make_interval(days => greatest(p_days,1)) as t),
  r as (
    select 'free_picks' as k, p.result as res from public.predictions p, since where p.created_at >= since.t
    union all
    select 'picks', m.result from public.combo_matches m join public.combos c on c.id = m.combo_id, since
      where c.kind = 'picks' and c.created_at >= since.t
    union all
    select c.kind, c.status from public.combos c, since where c.kind in ('safe','big','exact') and c.created_at >= since.t
  )
  select (jsonb_build_object('days', p_days) || jsonb_object_agg(x.k, jsonb_build_object(
      'won', x.w, 'lost', x.l, 'rate', case when x.w + x.l > 0 then round(100.0*x.w/(x.w+x.l),1) end)))::json
  from (
    select n.k, count(*) filter (where r.res = 'won') w, count(*) filter (where r.res = 'lost') l
    from unnest(array['free_picks','picks','safe','big','exact']) as n(k)
    left join r on r.k = n.k
    group by n.k
  ) x;
$$;
