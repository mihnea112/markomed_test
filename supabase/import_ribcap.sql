-- Import: produsele Ribcap de pe https://markomed.ro/ribcap/ (9 produse).
-- Rulează după 0001–0003. Poate fi rulat din nou fără duplicate.
-- ATENȚIE: stocul de pe site-ul vechi nu e public; fiecare variantă pornește cu stoc 10 (substituent) — ajustează-l în admin.

insert into public.branduri (nume, slug) values ('Ribcap', 'ribcap') on conflict (nume) do nothing;

insert into public.produse (slug, nume, brand_id, tip, descriere_scurta, descriere, imagine_url, pret, publicat) values
  ('ribcap-baseball-cap-kids-navy-blue', 'Baseball Cap Kids Navy Blue', (select id from public.branduri where nume = 'Ribcap'), 'de_cumparat', 'Sapca medicala de protectie pentru cap pentru copii', 'Sapca medicala de protectie este primul echipament medical de protectie pentru cap din lume. Este un concept nou, creat special pentru copiii predispusi la un accident in urma caruia pot aparea leziuni sau lovituri ale capului.

Sapca ofera protectie 360 in jurul capului cu un stil aparte, la moda. Ofera o independenta frumoasa, incredere in propia persoana, fericire si fashion. Este recomandata cu incredere de experti.

Este conceputa cu mare atentie, in functie de trei mari caracteristici: FASHION, CONFORT si PROTECTIE:

Fashion:

Spuma lichida se solidifica dupa forma curburii naturale a capului, oferind astfel un aspect mai organic, care se muleaza pe aspectul natural al corpului.

Confort:

Acestea contin spuma microperforata, care faciliteaza respirabilitatea si comoditatea. Ofera o ventilatie suplimentara prin captuseala si asigura confort scalpului.

Protectie

Tehnologia spumei a fost creata si patentata in mod special pentru a asigura rezistenta ridicata impotriva impactelor puternice si repetate. Astfel, confera o protectie viguroasa prin tehnologie de ultima generatie.

Sapca medicala de protectie pentru cap este un produs medical inregistrat cu succes la ANMDMR si la Ministerul Sanatatii recomandat cu incredere de numeroase asociatii europene de neurologie.', 'https://markomed.ro/wp-content/uploads/2021/09/Baseball-Cap-Extra-Protective-Kids_Navy_Medical-Grade-Fashionable-Helmet_Kid-Female_Studio_Web-selection_1-1.png', 910.00, true),
  ('ribcap-baseball-cap-navy-blue', 'Baseball Cap Navy Blue', (select id from public.branduri where nume = 'Ribcap'), 'de_cumparat', 'Sapca medicala de protectie pentru cap navy blue', 'Sapca medicala de protectie este primul echipament medical de protectie pentru cap din lume. Este un concept nou, creat special pentru persoanele predispusi la un accident in urma caruia pot aparea leziuni sau lovituri ale capului.

Sapca ofera protectie 360 in jurul capului cu un stil aparte, la moda. Ofera o independenta frumoasa, incredere in propia persoana, fericire si fashion. Este recomandata cu incredere de experti.

Este conceput cu mare atentie, in functie de trei mari caracteristici: FASHION, CONFORT si PROTECTIE:

Fashion:

Spuma lichida se solidifica dupa forma curburii naturale a capului, oferind astfel un aspect mai organic, care se muleaza pe aspectul natural al corpului.

Confort:

Acestea contin spuma microperforata, care faciliteaza respirabilitatea si comoditatea. Ofera o ventilatie suplimentara prin captuseala si asigura confort scalpului.

Protectie

Tehnologia spumei a fost creata si patentata in mod special pentru a asigura rezistenta ridicata impotriva impactelor puternice si repetate. Astfel, confera o protectie viguroasa prin tehnologie de ultima generatie.

Sapca medicala de protectie pentru cap este un produs medical inregistrat cu succes la ANMDMR si la Ministerul Sanatatii recomandat cu incredere de numeroase asociatii europene de neurologie.', 'https://markomed.ro/wp-content/uploads/2021/09/Basesball-Cap_Web-selection5.png', 650.00, true),
  ('ribcap-baseball-cap-platin', 'Baseball Cap Platin', (select id from public.branduri where nume = 'Ribcap'), 'de_cumparat', 'Sapca medicala de protectie pentru cap platin', 'Sapca medicala de protectie este primul echipament medical de protectie pentru cap din lume. Este un concept nou, creat special pentru persoanele predispusi la un accident in urma caruia pot aparea leziuni sau lovituri ale capului.

Sapca ofera protectie 360 in jurul capului cu un stil aparte, la moda. Ofera o independenta frumoasa, incredere in propia persoana, fericire si fashion. Este recomandata cu incredere de experti.

Este conceput cu mare atentie, in functie de trei mari caracteristici: FASHION, CONFORT si PROTECTIE:

Fashion:

Spuma lichida se solidifica dupa forma curburii naturale a capului, oferind astfel un aspect mai organic, care se muleaza pe aspectul natural al corpului.

Confort:

Acestea contin spuma microperforata, care faciliteaza respirabilitatea si comoditatea. Ofera o ventilatie suplimentara prin captuseala si asigura confort scalpului.

Protectie

Tehnologia spumei a fost creata si patentata in mod special pentru a asigura rezistenta ridicata impotriva impactelor puternice si repetate. Astfel, confera o protectie viguroasa prin tehnologie de ultima generatie.

Sapca medicala de protectie pentru cap este un produs medical inregistrat cu succes la ANMDMR si la Ministerul Sanatatii recomandat cu incredere de numeroase asociatii europene de neurologie.', 'https://markomed.ro/wp-content/uploads/2021/09/Basesball-Cap_Web-selection6.png', 650.00, true),
  ('ribcap-baseball-cap-red', 'Baseball Cap Red', (select id from public.branduri where nume = 'Ribcap'), 'de_cumparat', 'Sapca medicala de protectie pentru cap red', 'Sapca medicala de protectie este primul echipament medical de protectie pentru cap din lume. Este un concept nou, creat special pentru persoanele predispusi la un accident in urma caruia pot aparea leziuni sau lovituri ale capului.

Sapca ofera protectie 360 in jurul capului cu un stil aparte, la moda. Ofera o independenta frumoasa, incredere in propia persoana, fericire si fashion. Este recomandata cu incredere de experti.

Este conceput cu mare atentie, in functie de trei mari caracteristici: FASHION, CONFORT si PROTECTIE:

Fashion:

Spuma lichida se solidifica dupa forma curburii naturale a capului, oferind astfel un aspect mai organic, care se muleaza pe aspectul natural al corpului.

Confort:

Acestea contin spuma microperforata, care faciliteaza respirabilitatea si comoditatea. Ofera o ventilatie suplimentara prin captuseala si asigura confort scalpului.

Protectie

Tehnologia spumei a fost creata si patentata in mod special pentru a asigura rezistenta ridicata impotriva impactelor puternice si repetate. Astfel, confera o protectie viguroasa prin tehnologie de ultima generatie.

Sapca medicala de protectie pentru cap este un produs medical inregistrat cu succes la ANMDMR si la Ministerul Sanatatii recomandat cu incredere de numeroase asociatii europene de neurologie.', 'https://markomed.ro/wp-content/uploads/2021/09/Basesball-Cap_Web-selection7.png', 650.00, true),
  ('ribcap-billie-navy-blue', 'Billie Navy Blue', (select id from public.branduri where nume = 'Ribcap'), 'de_cumparat', 'Palarie medicala de protectie pentru cap', 'Palarie medicala de protectie este primul echipament medical de protectie pentru cap din lume. Este un concept nou, creat special pentru persoanele predispusi la un accident in urma caruia pot aparea leziuni sau lovituri ale capului.

Palaria ofera protectie 360 in jurul capului cu un stil aparte, la moda. Ofera o independenta frumoasa, incredere in propia persoana, fericire si fashion. Este recomandata cu incredere de experti.

Este conceput cu mare atentie, in functie de trei mari caracteristici: FASHION, CONFORT si PROTECTIE:

Fashion:

Spuma lichida se solidifica dupa forma curburii naturale a capului, oferind astfel un aspect mai organic, care se muleaza pe aspectul natural al corpului.

Confort:

Acestea contin spuma microperforata, care faciliteaza respirabilitatea si comoditatea. Ofera o ventilatie suplimentara prin captuseala si asigura confort scalpului.

Protectie

Tehnologia spumei a fost creata si patentata in mod special pentru a asigura rezistenta ridicata impotriva impactelor puternice si repetate. Astfel, confera o protectie viguroasa prin tehnologie de ultima generatie.

Palaria medicala de protectie pentru cap este un produs medical inregistrat cu succes la ANMDMR si la Ministerul Sanatatii recomandat cu incredere de numeroase asociatii europene de neurologie.', 'https://markomed.ro/wp-content/uploads/2021/09/Billie_Navy_Web-selection6.png', 650.00, true),
  ('ribcap-hardy-gray', 'Hardy Gray', (select id from public.branduri where nume = 'Ribcap'), 'de_cumparat', 'Casca medicala fashion de protectie pentru gray', 'Casca medicala de protectie este primul echipament medical de protectie pentru cap din lume. Este un concept nou, creat special pentru persoanele predispusi la un accident in urma caruia pot aparea leziuni sau lovituri ale capului.

Casca ofera protectie 360 in jurul capului cu un stil aparte, la moda. Ofera o independenta frumoasa, incredere in propia persoana, fericire si fashion. Este recomandata cu incredere de experti.

Este conceput cu mare atentie, in functie de trei mari caracteristici: FASHION, CONFORT si PROTECTIE:

Fashion:

Spuma lichida se solidifica dupa forma curburii naturale a capului, oferind astfel un aspect mai organic, care se muleaza pe aspectul natural al corpului.

Confort:

Acestea contin spuma microperforata, care faciliteaza respirabilitatea si comoditatea. Ofera o ventilatie suplimentara prin captuseala si asigura confort scalpului.

Protectie

Tehnologia spumei a fost creata si patentata in mod special pentru a asigura rezistenta ridicata impotriva impactelor puternice si repetate. Astfel, confera o protectie viguroasa prin tehnologie de ultima generatie.

Casca medicala de protectie pentru cap este un produs medical inregistrat cu succes la ANMDMR si la Ministerul Sanatatii recomandat cu incredere de numeroase asociatii europene de neurologie.', 'https://markomed.ro/wp-content/uploads/2021/09/Hardy_Web-selection6.png', 650.00, true),
  ('ribcap-hardy-navy-blue', 'Hardy Navy Blue', (select id from public.branduri where nume = 'Ribcap'), 'de_cumparat', 'Casca medicala fashion de protectie pentru cap navy blue', 'Casca medicala de protectie este primul echipament medical de protectie pentru cap din lume. Este un concept nou, creat special pentru persoanele predispusi la un accident in urma caruia pot aparea leziuni sau lovituri ale capului.

Casca ofera protectie 360 in jurul capului cu un stil aparte, la moda. Ofera o independenta frumoasa, incredere in propia persoana, fericire si fashion. Este recomandata cu incredere de experti.

Este conceput cu mare atentie, in functie de trei mari caracteristici: FASHION, CONFORT si PROTECTIE:

Fashion:

Spuma lichida se solidifica dupa forma curburii naturale a capului, oferind astfel un aspect mai organic, care se muleaza pe aspectul natural al corpului.

Confort:

Acestea contin spuma microperforata, care faciliteaza respirabilitatea si comoditatea. Ofera o ventilatie suplimentara prin captuseala si asigura confort scalpului.

Protectie

Tehnologia spumei a fost creata si patentata in mod special pentru a asigura rezistenta ridicata impotriva impactelor puternice si repetate. Astfel, confera o protectie viguroasa prin tehnologie de ultima generatie.

Casca medicala de protectie pentru cap este un produs medical inregistrat cu succes la ANMDMR si la Ministerul Sanatatii recomandat cu incredere de numeroase asociatii europene de neurologie.', 'https://markomed.ro/wp-content/uploads/2021/09/Hardy_Web-selection5.png', 650.00, true),
  ('ribcap-lenny-gray', 'Lenny Gray', (select id from public.branduri where nume = 'Ribcap'), 'de_cumparat', 'Caciula medicala de protectie pentru cap gri', 'Caciula medicala de protectie este primul echipament medical de protectie pentru cap din lume. Este un concept nou, creat special pentru persoanele predispusi la un accident in urma caruia pot aparea leziuni sau lovituri ale capului.

Caciula ofera protectie 360 in jurul capului cu un stil aparte, la moda. Ofera o independenta frumoasa, incredere in propia persoana, fericire si fashion. Este recomandata cu incredere de experti.

Este conceput cu mare atentie, in functie de trei mari caracteristici: FASHION, CONFORT si PROTECTIE:

Fashion:

Spuma lichida se solidifica dupa forma curburii naturale a capului, oferind astfel un aspect mai organic, care se muleaza pe aspectul natural al corpului.

Confort:

Acestea contin spuma microperforata, care faciliteaza respirabilitatea si comoditatea. Ofera o ventilatie suplimentara prin captuseala si asigura confort scalpului.

Protectie

Tehnologia spumei a fost creata si patentata in mod special pentru a asigura rezistenta ridicata impotriva impactelor puternice si repetate. Astfel, confera o protectie viguroasa prin tehnologie de ultima generatie.

Caciula medicala de protectie pentru cap este un produs medical inregistrat cu succes la ANMDMR si la Ministerul Sanatatii recomandat cu incredere de numeroase asociatii europene de neurologie.', 'https://markomed.ro/wp-content/uploads/2021/09/Lenny_Grey_Medical-Grade-Fashionable-Helmet_Product_Studio_Web-selection-1.png', 650.00, true),
  ('ribcap-lenny-gray-kids', 'Lenny Gray Kids', (select id from public.branduri where nume = 'Ribcap'), 'de_cumparat', 'Caciula medicala de protectie pentru cap copii', 'Caciula medicala de protectie este primul echipament medical de protectie pentru cap din lume. Este un concept nou, creat special pentru copiii predispusi la un accident in urma caruia pot aparea leziuni sau lovituri ale capului.

Caciula ofera protectie 360 in jurul capului cu un stil aparte, la moda. Ofera o independenta frumoasa, incredere in propia persoana, fericire si fashion. Este recomandata cu incredere de experti.

Este conceput cu mare atentie, in functie de trei mari caracteristici: FASHION, CONFORT si PROTECTIE:

Fashion:

Spuma lichida se solidifica dupa forma curburii naturale a capului, oferind astfel un aspect mai organic, care se muleaza pe aspectul natural al corpului.

Confort:

Acestea contin spuma microperforata, care faciliteaza respirabilitatea si comoditatea. Ofera o ventilatie suplimentara prin captuseala si asigura confort scalpului.

Protectie

Tehnologia spumei a fost creata si patentata in mod special pentru a asigura rezistenta ridicata impotriva impactelor puternice si repetate. Astfel, confera o protectie viguroasa prin tehnologie de ultima generatie.

Caciula medicala de protectie pentru cap este un produs medical inregistrat cu succes la ANMDMR si la Ministerul Sanatatii recomandat cu incredere de numeroase asociatii europene de neurologie.', 'https://markomed.ro/wp-content/uploads/2021/09/Hardy_Web-selection10.png', 650.00, true)
on conflict (slug) do nothing;

insert into public.variante_produs (produs_id, marime, stoc, ordine)
select p.id, v.marime, 10, v.ordine
from public.produse p
join (values
  ('ribcap-baseball-cap-kids-navy-blue', 'Midi / Maxi', 0),
  ('ribcap-baseball-cap-navy-blue', 'Small / Medium', 0),
  ('ribcap-baseball-cap-navy-blue', 'Large / Extra Large', 1),
  ('ribcap-baseball-cap-platin', 'Small / Medium', 0),
  ('ribcap-baseball-cap-platin', 'Large / Extra Large', 1),
  ('ribcap-baseball-cap-red', 'Small / Medium', 0),
  ('ribcap-baseball-cap-red', 'Large / Extra Large', 1),
  ('ribcap-billie-navy-blue', 'Small', 0),
  ('ribcap-billie-navy-blue', 'Medium', 1),
  ('ribcap-billie-navy-blue', 'Large', 2),
  ('ribcap-hardy-gray', 'Small', 0),
  ('ribcap-hardy-gray', 'Medium', 1),
  ('ribcap-hardy-gray', 'Large', 2),
  ('ribcap-hardy-navy-blue', 'Small', 0),
  ('ribcap-hardy-navy-blue', 'Medium', 1),
  ('ribcap-hardy-navy-blue', 'Large', 2),
  ('ribcap-lenny-gray', 'Small', 0),
  ('ribcap-lenny-gray', 'Medium', 1),
  ('ribcap-lenny-gray', 'Large', 2),
  ('ribcap-lenny-gray', 'Extra Large', 3),
  ('ribcap-lenny-gray-kids', 'Mini', 0),
  ('ribcap-lenny-gray-kids', 'Midi', 1),
  ('ribcap-lenny-gray-kids', 'Maxi', 2)
) as v(slug, marime, ordine) on v.slug = p.slug
on conflict do nothing;

-- Produsele de probă (înlocuite de cele reale) nu mai apar pe site; nu se șterg.
update public.produse set publicat = false
  where slug in ('lenny-grey-caciula-protectie', 'hardy-sapca-protectie');
