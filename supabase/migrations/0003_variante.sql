-- Variante de produs: fiecare combinație mărime + culoare are stocul (și opțional prețul) ei.
-- Rulează după 0001 și 0002. Poate fi rulat din nou fără probleme dacă a eșuat la jumătate.

-- 1) Regula nouă înainte de orice modificare de date:
--    un produs de cumpărat are nevoie de preț; stocul e pe produs (fără variante) sau pe variante.
alter table public.produse drop constraint if exists de_cumparat_are_pret_si_stoc;
alter table public.produse drop constraint if exists de_cumparat_are_pret;
alter table public.produse add constraint de_cumparat_are_pret
  check (tip <> 'de_cumparat' or pret is not null);

-- 2) Tabelul de variante
create table if not exists public.variante_produs (
  id            uuid primary key default gen_random_uuid(),
  produs_id     uuid not null references public.produse (id) on delete cascade,
  marime        text check (char_length(marime) between 1 and 40),
  culoare_nume  text check (char_length(culoare_nume) between 1 and 60),
  culoare_hex   text check (culoare_hex ~* '^#[0-9a-f]{6}$'),
  stoc          integer not null default 0 check (stoc >= 0),
  pret          numeric(12, 2) check (pret >= 0),   -- gol = prețul produsului
  ordine        integer not null default 0,
  creat_la      timestamptz not null default now(),
  constraint varianta_are_optiune check (marime is not null or culoare_nume is not null)
);
create unique index if not exists variante_produs_unica
  on public.variante_produs (produs_id, coalesce(marime, ''), coalesce(culoare_nume, ''));
create index if not exists variante_produs_produs_idx on public.variante_produs (produs_id, ordine);

alter table public.variante_produs enable row level security;

drop policy if exists "public citește variantele produselor publicate" on public.variante_produs;
create policy "public citește variantele produselor publicate" on public.variante_produs
  for select using (
    public.este_admin()
    or exists (select 1 from public.produse p where p.id = produs_id and p.publicat)
  );
drop policy if exists "adminii gestionează variantele" on public.variante_produs;
create policy "adminii gestionează variantele" on public.variante_produs
  for all using (public.este_admin()) with check (public.este_admin());

-- 3) Copiem mărimile/culorile existente în variante (stocul produsului devine stocul fiecărei variante).
insert into public.variante_produs (produs_id, marime, culoare_nume, culoare_hex, stoc, ordine)
select p.id, m.marime, c.nume, c.hex, coalesce(p.stoc, 0), 0
from public.produse p
cross join lateral (
  select unnest(case when cardinality(p.marimi) = 0 then array[null]::text[] else p.marimi end) as marime
) m
cross join lateral (
  select null::text as nume, null::text as hex where jsonb_array_length(p.culori) = 0
  union all
  select e ->> 'nume', e ->> 'hex' from jsonb_array_elements(p.culori) e
) c
where p.tip = 'de_cumparat' and (cardinality(p.marimi) > 0 or jsonb_array_length(p.culori) > 0)
on conflict do nothing;

-- 4) Produsele cu variante nu mai folosesc stocul de pe produs.
update public.produse set stoc = null
  where id in (select produs_id from public.variante_produs);

-- 5) Coloanele vechi nu mai sunt necesare.
alter table public.produse drop column if exists marimi;
alter table public.produse drop column if exists culori;
