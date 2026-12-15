-- MARKO MED: produse, branduri, documente, lead-uri (CRM)
-- Rulează în Supabase SQL editor sau cu `supabase db push`.

-- ───────────────────────── Tipuri enumerate ─────────────────────────
create type public.tip_produs as enum ('de_cumparat', 'la_oferta');
-- de_cumparat = are preț + stoc, intră în coș
-- la_oferta   = produs personalizat, vizitatorul cere ofertă (devine lead)

create type public.stare_lead as enum
  ('nou', 'contactat', 'oferta_trimisa', 'negociere', 'castigat', 'pierdut');

-- ───────────────────────── Administratori ─────────────────────────
-- Pentru a face pe cineva admin: creează utilizatorul în Auth, apoi
--   insert into public.administratori (utilizator_id) values ('<uuid utilizator>');
create table public.administratori (
  utilizator_id uuid primary key references auth.users (id) on delete cascade,
  creat_la      timestamptz not null default now()
);

create or replace function public.este_admin()
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.administratori where utilizator_id = auth.uid());
$$;

-- ───────────────────────── Utilitare ─────────────────────────
create or replace function public.seteaza_actualizat_la()
returns trigger language plpgsql as $$
begin
  new.actualizat_la = now();
  return new;
end;
$$;

-- ───────────────────────── Branduri ─────────────────────────
create table public.branduri (
  id        uuid primary key default gen_random_uuid(),
  nume      text not null unique check (char_length(nume) between 1 and 80),
  slug      text not null unique,
  logo_url  text,
  creat_la  timestamptz not null default now()
);

-- ───────────────────────── Produse ─────────────────────────
create table public.produse (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique,
  nume          text not null check (char_length(nume) between 1 and 200),
  brand_id      uuid not null references public.branduri (id) on delete restrict,
  tip           public.tip_produs not null default 'de_cumparat',
  descriere     text,
  imagine_url   text,
  eticheta      text,                          -- insignă, ex. „Nou", „-15%"
  -- doar pentru produsele de cumpărat
  pret          numeric(12, 2) check (pret >= 0),
  pret_vechi    numeric(12, 2) check (pret_vechi >= 0),
  moneda        text not null default 'RON',
  stoc          integer check (stoc >= 0),
  marimi        text[] not null default '{}',
  culori        jsonb  not null default '[]',
  publicat      boolean not null default false,
  creat_la      timestamptz not null default now(),
  actualizat_la timestamptz not null default now(),
  -- Un produs de cumpărat trebuie să aibă preț și stoc.
  constraint de_cumparat_are_pret_si_stoc
    check (tip <> 'de_cumparat' or (pret is not null and stoc is not null))
);

create index produse_brand_idx on public.produse (brand_id);
create index produse_publicat_idx on public.produse (publicat, tip);
create trigger produse_actualizat_la before update on public.produse
  for each row execute function public.seteaza_actualizat_la();

-- ───────────────────────── Documente produs ─────────────────────────
create table public.documente_produs (
  id             uuid primary key default gen_random_uuid(),
  produs_id      uuid not null references public.produse (id) on delete cascade,
  titlu          text not null check (char_length(titlu) between 1 and 200),
  cale_fisier    text not null,   -- calea în bucket-ul `documente-produse`
  nume_fisier    text not null,
  tip_mime       text,
  marime_octeti  bigint,
  ordine         integer not null default 0,
  creat_la       timestamptz not null default now()
);
create index documente_produs_produs_idx on public.documente_produs (produs_id, ordine);

-- ───────────────────────── Lead-uri (CRM) ─────────────────────────
create table public.leaduri (
  id            uuid primary key default gen_random_uuid(),
  produs_id     uuid references public.produse (id) on delete set null,
  nume_produs   text,            -- copie, rămâne după ștergerea produsului
  nume          text not null check (char_length(nume) between 1 and 120),
  email         text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' and char_length(email) <= 254),
  mesaj         text not null check (char_length(mesaj) between 1 and 5000),
  stare         public.stare_lead not null default 'nou',
  creat_la      timestamptz not null default now(),
  actualizat_la timestamptz not null default now()
);
create index leaduri_stare_idx on public.leaduri (stare, actualizat_la desc);
create index leaduri_produs_idx on public.leaduri (produs_id);
create trigger leaduri_actualizat_la before update on public.leaduri
  for each row execute function public.seteaza_actualizat_la();

-- Istoric: note interne + schimbări de etapă (automate)
create table public.activitati_lead (
  id           uuid primary key default gen_random_uuid(),
  lead_id      uuid not null references public.leaduri (id) on delete cascade,
  tip          text not null check (tip in ('nota', 'schimbare_stare')),
  continut     text,
  din_stare    public.stare_lead,
  in_stare     public.stare_lead,
  autor_id     uuid references auth.users (id) on delete set null,
  autor_email  text,
  creat_la     timestamptz not null default now()
);
create index activitati_lead_lead_idx on public.activitati_lead (lead_id, creat_la desc);

create or replace function public.logheaza_schimbare_stare()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if new.stare is distinct from old.stare then
    insert into public.activitati_lead (lead_id, tip, din_stare, in_stare, autor_id, autor_email)
    values (new.id, 'schimbare_stare', old.stare, new.stare, auth.uid(),
            (select email from auth.users where id = auth.uid()));
  end if;
  return new;
end;
$$;
create trigger leaduri_log_stare after update on public.leaduri
  for each row execute function public.logheaza_schimbare_stare();

-- Punctul public de intrare „cere ofertă". Site-ul îl apelează cu cheia anon;
-- anon NU are acces direct la tabelul leaduri.
create or replace function public.trimite_lead(
  p_nume      text,
  p_email     text,
  p_mesaj     text,
  p_produs_id uuid default null
)
returns uuid
language plpgsql security definer set search_path = ''
as $$
declare
  v_nume_produs text;
  v_id uuid;
begin
  if p_produs_id is not null then
    select nume into v_nume_produs
      from public.produse where id = p_produs_id and publicat;
    if v_nume_produs is null then
      raise exception 'Produs necunoscut';
    end if;
  end if;

  insert into public.leaduri (produs_id, nume_produs, nume, email, mesaj)
  values (p_produs_id, v_nume_produs, trim(p_nume), trim(p_email), trim(p_mesaj))
  returning id into v_id;
  return v_id;
end;
$$;
revoke all on function public.trimite_lead(text, text, text, uuid) from public;
grant execute on function public.trimite_lead(text, text, text, uuid) to anon, authenticated;

-- ───────────────────────── Row Level Security ─────────────────────────
alter table public.administratori    enable row level security;
alter table public.branduri          enable row level security;
alter table public.produse           enable row level security;
alter table public.documente_produs  enable row level security;
alter table public.leaduri           enable row level security;
alter table public.activitati_lead   enable row level security;

create policy "adminii citesc administratorii" on public.administratori
  for select using (public.este_admin());

create policy "public citește brandurile" on public.branduri
  for select using (true);
create policy "adminii gestionează brandurile" on public.branduri
  for all using (public.este_admin()) with check (public.este_admin());

create policy "public citește produsele publicate" on public.produse
  for select using (publicat or public.este_admin());
create policy "adminii gestionează produsele" on public.produse
  for all using (public.este_admin()) with check (public.este_admin());

create policy "public citește documentele produselor publicate" on public.documente_produs
  for select using (
    public.este_admin()
    or exists (select 1 from public.produse p where p.id = produs_id and p.publicat)
  );
create policy "adminii gestionează documentele" on public.documente_produs
  for all using (public.este_admin()) with check (public.este_admin());

create policy "adminii gestionează lead-urile" on public.leaduri
  for all using (public.este_admin()) with check (public.este_admin());
create policy "adminii gestionează activitățile" on public.activitati_lead
  for all using (public.este_admin()) with check (public.este_admin());

-- ───────────────────────── Storage ─────────────────────────
insert into storage.buckets (id, name, public) values
  ('imagini-produse',   'imagini-produse',   true),
  ('documente-produse', 'documente-produse', true),
  ('logo-branduri',     'logo-branduri',     true)
on conflict (id) do nothing;

-- Citire publică (linkuri directe); doar adminii pot scrie.
create policy "adminii scriu fișiere" on storage.objects
  for all
  using (bucket_id in ('imagini-produse', 'documente-produse', 'logo-branduri') and public.este_admin())
  with check (bucket_id in ('imagini-produse', 'documente-produse', 'logo-branduri') and public.este_admin());
