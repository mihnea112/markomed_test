-- Pagini de brand + specialități medicale (ex. Biolitec: flebologie, ORL, urologie…).
-- Rulează după 0001–0003. Poate fi rulat din nou fără probleme.

-- 1) Conținut pentru brand
alter table public.branduri add column if not exists tara             text;
alter table public.branduri add column if not exists descriere_scurta text check (char_length(descriere_scurta) <= 300);
alter table public.branduri add column if not exists descriere        text;     -- pagina brandului (paragrafe separate prin rând gol)
alter table public.branduri add column if not exists imagine_url      text;     -- imagine de copertă
alter table public.branduri add column if not exists site_web         text;
alter table public.branduri add column if not exists partener         boolean not null default true;  -- apare în pagina Furnizori
alter table public.branduri add column if not exists ordine           integer not null default 0;

-- 2) Specialități (pagini în pagina brandului)
create table if not exists public.specialitati (
  id               uuid primary key default gen_random_uuid(),
  brand_id         uuid not null references public.branduri (id) on delete cascade,
  slug             text not null,
  nume             text not null check (char_length(nume) between 1 and 80),   -- ex. „Flebologie"
  titlu            text,                                                       -- titlul paginii
  rezumat          text,                                                       -- text scurt (card + introducere)
  cum_functioneaza text,                                                       -- explicația principală
  beneficii        text[] not null default '{}',
  videouri         text[] not null default '{}',                               -- linkuri YouTube
  intrebari        jsonb  not null default '[]',                               -- [{ "intrebare": "...", "raspuns": "..." }]
  brosura_url      text,
  imagine_url      text,
  ordine           integer not null default 0,
  publicat         boolean not null default false,
  creat_la         timestamptz not null default now(),
  actualizat_la    timestamptz not null default now(),
  unique (brand_id, slug)
);
create index if not exists specialitati_brand_idx on public.specialitati (brand_id, ordine);

drop trigger if exists specialitati_actualizat_la on public.specialitati;
create trigger specialitati_actualizat_la before update on public.specialitati
  for each row execute function public.seteaza_actualizat_la();

-- 3) Ce produse se folosesc în ce specialitate (many-to-many)
create table if not exists public.specialitate_produse (
  specialitate_id uuid not null references public.specialitati (id) on delete cascade,
  produs_id       uuid not null references public.produse (id) on delete cascade,
  ordine          integer not null default 0,
  primary key (specialitate_id, produs_id)
);
create index if not exists specialitate_produse_produs_idx on public.specialitate_produse (produs_id);

-- 4) Securitate
alter table public.specialitati        enable row level security;
alter table public.specialitate_produse enable row level security;

drop policy if exists "public citește specialitățile publicate" on public.specialitati;
create policy "public citește specialitățile publicate" on public.specialitati
  for select using (publicat or public.este_admin());
drop policy if exists "adminii gestionează specialitățile" on public.specialitati;
create policy "adminii gestionează specialitățile" on public.specialitati
  for all using (public.este_admin()) with check (public.este_admin());

drop policy if exists "public citește legăturile specialitate-produs" on public.specialitate_produse;
create policy "public citește legăturile specialitate-produs" on public.specialitate_produse
  for select using (
    public.este_admin()
    or exists (select 1 from public.specialitati s where s.id = specialitate_id and s.publicat)
  );
drop policy if exists "adminii gestionează legăturile" on public.specialitate_produse;
create policy "adminii gestionează legăturile" on public.specialitate_produse
  for all using (public.este_admin()) with check (public.este_admin());
