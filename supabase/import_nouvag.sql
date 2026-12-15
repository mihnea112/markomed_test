-- Import: Nouvag Dispenser DP 30 și DP 30 LipoPlus (produse la ofertă).
-- Rulează după 0001–0003. Poate fi rulat din nou fără duplicate.

insert into public.branduri (nume, slug) values ('Nouvag', 'nouvag') on conflict (nume) do nothing;

insert into public.produse (slug, nume, brand_id, tip, descriere_scurta, descriere, imagine_url, publicat) values
  ('nouvag-dispenser-dp-30', 'Dispenser DP 30', (select id from public.branduri where nume = 'Nouvag'), 'la_oferta',
   'Pompă de infiltrare fiabilă, universală și reglabilă, potrivită pentru aplicații tumescente în tratamentul venelor.',
   'Dispenser DP 30 este o pompă de infiltrare universală și controlabilă, foarte potrivită pentru aplicațiile tumescente în tratamentul venelor.

Caracteristici
• Ușor de utilizat, fără întreținere și cu zgomot redus
• Economisește timp față de injectarea manuală a volumului de infiltrare
• Putere de infiltrare reglabilă continuu și precisă
• Debit reglabil până la 230 ml/min
• Poate fi folosită cu pedală VARIO sau ON/OFF

Date tehnice
• Debit: 0 – 230 ml/min
• Tensiune de funcționare (comutabilă): 100 V~ / 115 V~ / 230 V~, 50 – 60 Hz
• Consum de putere: 40 VA
• Clasa de protecție: Clasa I
• Clasificarea părții aplicate: Tip BF (Body Floating)
• Siguranțe alimentare: 2 × T 1 A, 250 V AC
• Dimensiuni (L × A × Î): 260 × 250 × 110 mm
• Greutate: 2,4 kg',
   'https://nouvag.com/fileadmin/_processed_/e/f/csm_REF_4180_DP30_2800x1600_afea77cdcb.jpg', true),
  ('nouvag-dispenser-dp-30-lipoplus', 'Dispenser DP 30 LipoPlus', (select id from public.branduri where nume = 'Nouvag'), 'la_oferta',
   'Pompă de infiltrare fiabilă, cu debit mărit, dezvoltată pentru infiltrarea lichidului tumescent înainte de liposucție.',
   'Dispenser DP 30 LipoPlus a fost dezvoltată pentru infiltrarea lichidului tumescent și asigură un volum ideal în condiții optime de presiune.

Caracteristici
• Raport debit-presiune optimizat pentru infiltrarea tumescentă înainte de liposucție
• Zgomot redus și fără întreținere
• Înlocuire ușoară a setului de tuburi
• Debit reglabil continuu până la 480 ml/min
• Poate fi folosită cu pedală VARIO sau ON/OFF

Date tehnice
• Debit: 0 – 480 ml/min
• Tensiune de funcționare (comutabilă): 100 V~ / 115 V~ / 230 V~, 50 – 60 Hz
• Consum de putere: 120 VA
• Clasa de protecție: Clasa I
• Clasificarea părții aplicate: Tip BF (Body Floating)
• Siguranțe alimentare: 2 × T 1 A, 250 V AC
• Dimensiuni (L × A × Î): 260 × 250 × 110 mm
• Greutate: 3,4 kg',
   'https://nouvag.com/fileadmin/_processed_/6/2/csm_REF_4181_DP30LP_2800x1600_f23093954d.jpg', true)
on conflict (slug) do nothing;

-- Documente (linkuri către fișierele publice ale producătorului)
insert into public.documente_produs (produs_id, titlu, cale_fisier, nume_fisier, tip_mime, ordine)
select p.id, d.titlu, d.url, d.nume_fisier, 'application/pdf', d.ordine
from public.produse p
join (values
  ('nouvag-dispenser-dp-30', 'Broșură – Pompe de aspirație și infiltrare (EN)',
   'https://nouvag.com/fileadmin/user_upload/documents/flyer/BRO_67239_Suction-Infiltration-Pumps_V20260226_EN.pdf', 'BRO_67239_Suction-Infiltration-Pumps_EN.pdf', 0),
  ('nouvag-dispenser-dp-30', 'Instrucțiuni de utilizare – Dispenser DP 30 (EN)',
   'https://nouvag.com/fileadmin/user_upload/documents/IFU/IFU_31678_Dispenser-DP-30_V20261119_EN.pdf', 'IFU_31678_Dispenser-DP-30_EN.pdf', 1),
  ('nouvag-dispenser-dp-30-lipoplus', 'Broșură – Pompe de aspirație și infiltrare (EN)',
   'https://nouvag.com/fileadmin/user_upload/documents/flyer/BRO_67239_Suction-Infiltration-Pumps_V20260226_EN.pdf', 'BRO_67239_Suction-Infiltration-Pumps_EN.pdf', 0),
  ('nouvag-dispenser-dp-30-lipoplus', 'Instrucțiuni de utilizare – Dispenser DP 30 LipoPlus (EN)',
   'https://nouvag.com/fileadmin/user_upload/documents/IFU/IFU_31628_Dispenser-DP-30-LipoPlus_V20261119_EN.pdf', 'IFU_31628_Dispenser-DP-30-LipoPlus_EN.pdf', 1)
) as d(slug, titlu, url, nume_fisier, ordine) on d.slug = p.slug
where not exists (
  select 1 from public.documente_produs x where x.produs_id = p.id and x.cale_fisier = d.url
);
