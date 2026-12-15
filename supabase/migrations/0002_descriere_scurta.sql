-- Descriere scurtă (carduri din catalog + introducere în pagina produsului).
-- `descriere` rămâne descrierea lungă din pagina produsului.
alter table public.produse add column if not exists descriere_scurta text
  check (char_length(descriere_scurta) <= 300);

-- Produsele existente aveau o singură descriere: o folosim și ca descriere scurtă.
update public.produse set descriere_scurta = left(descriere, 300)
  where descriere_scurta is null and descriere is not null;
