-- Import: Cremă Elicina 40 g cu extract de melc (https://markomed.ro/produs/crema-elicina-cu-extract-de-melc/).
-- Rulează după 0001–0003. Poate fi rulat din nou fără duplicate.
-- Stocul (64) și prețul (180 lei) sunt cele afișate pe site-ul vechi la data importului.

insert into public.branduri (nume, slug) values ('Elicina', 'elicina') on conflict (nume) do nothing;

insert into public.produse (slug, nume, brand_id, tip, descriere_scurta, descriere, imagine_url, pret, stoc, publicat) values
  ('crema-elicina-cu-extract-de-melc', 'Cremă Elicina 40 g cu 80% extract de melc',
   (select id from public.branduri where nume = 'Elicina'), 'de_cumparat',
   'Cremă naturală cu extract de melc pentru afecțiunile inestetice ale pielii de pe față și corp: cicatrici, pete, iritații, riduri.',
   'Crema Elicina tratează afecțiunile inestetice ale pielii de pe față și corp. Folosită corect, reduce cicatricele și petele de orice natură și calmează iritațiile pielii după epilare. Este recomandată imediat după producerea unei răni sau după o operație. Poate fi folosită și pentru a estompa ridurile, acneea, arsurile, petele provocate de soare, precum și vergeturile cauzate de sarcină sau de cure de slăbire.

Efectul cremei se datorează componentei sale principale: lichidul produs de melcul chilian „Helix Aspersa Müller". Studiile clinice au arătat că acest lichid are un efect puternic asupra pielii, datorită elementelor naturale pe care le conține: alantoină, elastină și colagen, antibiotice naturale, proteine și vitamine.

Elicina este „all in one", pentru întreaga familie, și este recomandată oricărui tip de piele.

Conținutul unei cutii: 40 de grame.',
   'https://markomed.ro/wp-content/uploads/2017/08/Elicina.jpg', 180.00, 64, true)
on conflict (slug) do nothing;

-- Produsul de probă „Elicina Eco” este înlocuit de cel real: îl ascundem, nu îl ștergem.
update public.produse set publicat = false where slug = 'elicina-eco-crema-cu-extract-melc';
