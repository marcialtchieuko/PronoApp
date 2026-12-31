-- Les matchs VIP du jour ne sont lisibles que par les abonnés (à appliquer APRÈS le déploiement de l'app).
create or replace function public.can_read_combo(p_combo uuid)
returns boolean language sql stable security definer set search_path = public
as $$
  select exists (
    select 1 from public.combos c
    where c.id = p_combo and (
      c.date < (now() at time zone 'Africa/Douala')::date
      or (auth.jwt() ->> 'email') = 'tchieukomarcial@gmail.com'
      or exists (
        select 1 from public.profiles p
        where p.id = auth.uid() and p.vip_active
          and (p.vip_expires_at is null or p.vip_expires_at > now())
          and (c.kind <> 'exact' or p.vip_plan in ('weekly','monthly'))
      )
    )
  );
$$;
drop policy if exists "Tout le monde peut lire les matchs des combines" on public.combo_matches;
drop policy if exists "Matchs VIP reserves aux abonnes" on public.combo_matches;
create policy "Matchs VIP reserves aux abonnes" on public.combo_matches
  for select using (public.can_read_combo(combo_id));
