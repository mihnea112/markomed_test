-- Import: Vitalymed Flexi Plus (Invitalis) — 1099 Lei, 3 culori.
-- Rulează după 0001–0003. Poate fi rulat din nou fără duplicate.
-- ATENȚIE: stocul nu e public; fiecare culoare pornește cu stoc 10 (substituent) — ajustează-l în admin.

insert into public.branduri (nume, slug) values ('Invitalis', 'invitalis') on conflict (nume) do nothing;

insert into public.produse (slug, nume, brand_id, tip, descriere_scurta, descriere, imagine_url, pret, publicat) values
  ('vitalymed-flexi-plus', 'Vitalymed Flexi Plus', (select id from public.branduri where nume = 'Invitalis'), 'de_cumparat',
   'Aparat de masaj Shiatsu cu căldură infraroșie, 3 trepte de viteză și 5 ani garanție.',
   'Vitalymed Flexi Plus este un aparat de masaj Shiatsu prin frământare, cu căldură infraroșie profundă.

Caracteristici
• Masaj Shiatsu prin frământare
• 2 direcții de masaj
• 3 trepte de viteză
• Căldură infraroșie profundă care încălzește bilele de masaj
• 5 ani garanție
• Siguranță testată TÜV

Disponibil în culorile negru, alb și bej.',
   'https://cdn.shopify.com/s/files/1/0691/7393/6185/files/VM-Flexi_Plus_schwarz_-_1_trans_0e73021c-853b-41f9-978a-b215a7e56d0a.png?v=1733739920',
   1099.00, true)
on conflict (slug) do nothing;

insert into public.variante_produs (produs_id, culoare_nume, culoare_hex, stoc, ordine)
select p.id, v.nume, v.hex, 10, v.ordine
from public.produse p
join (values
  ('Negru', '#111827', 0),
  ('Alb',   '#f8fafc', 1),
  ('Bej',   '#d6c3a3', 2)
) as v(nume, hex, ordine) on true
where p.slug = 'vitalymed-flexi-plus'
on conflict do nothing;
