-- Produse Biolitec (la ofertă) și legăturile lor cu specialitățile.
-- Rulează după 0004 și content_biolitec.sql. Poate fi rulat din nou fără duplicate.
-- Fără imagini: încarcă fotografii oficiale din admin (Produse → produsul → Imagine), cu acordul Biolitec.

insert into public.produse (slug, nume, brand_id, tip, descriere_scurta, descriere, publicat) values
  ('leonardo-dual-45', 'LEONARDO® DUAL 45', (select id from public.branduri where slug = 'biolitec'), 'la_oferta', 'Laser cu diodă de 45 W, 980 nm + 1470 nm. Platforma versatilă, folosită în proctologie, ginecologie, ORL, estetică, tiroidă și durere.', 'LEONARDO® DUAL 45 este un laser cu diodă compact și versatil, cu două lungimi de undă (980 nm și 1470 nm) care pot fi folosite separat sau combinate. Poate acoperi multe specialități cu un singur dispozitiv: proctologie, ginecologie, ORL, estetică, ablația nodulilor tiroidieni și managementul durerii.

Cere o ofertă pentru configurația potrivită cabinetului tău.', true),
  ('leonardo-dual-100', 'LEONARDO® DUAL 100', (select id from public.branduri where slug = 'biolitec'), 'la_oferta', 'Laser cu diodă de 100 W, 980 nm + 1470 nm, pentru chirurgie toracică și pneumologie intervențională.', 'LEONARDO® DUAL 100 combină lungimile de undă de 980 nm și 1470 nm pentru tăiere și sigilare simultană a țesutului pulmonar. Se integrează în chirurgia deschisă, VATS și chirurgia robotică, cu piese de mână dedicate, și este folosit și în pneumologia intervențională.', true),
  ('leonardo-dual-200', 'LEONARDO® DUAL 200', (select id from public.branduri where slug = 'biolitec'), 'la_oferta', 'Cel mai puternic laser cu diodă Biolitec: 200 W, 980 nm + 1470 nm, pentru vaporizarea HBP și țesuturi moi.', 'LEONARDO® DUAL 200 este laserul cu diodă de 200 W al Biolitec, conceput pentru vaporizarea rapidă a prostatei în HBP și pentru tratamente eficiente ale țesuturilor moi, cu design dual 980 nm + 1470 nm.', true),
  ('leonardo-depthcontrol', 'LEONARDO® DepthControl', (select id from public.branduri where slug = 'biolitec'), 'la_oferta', 'Laser cu diodă de 20 W, 1470 nm + 1940 nm, pentru flebologie, cu mod simplu sau amestec de lungimi de undă.', 'LEONARDO® DepthControl oferă eficiența combinată a lungimilor de undă de 1940 nm și 1470 nm pentru flebologie. Medicul poate alege o singură lungime de undă sau un mod mixt, pentru a adapta interacțiunea laser–țesut fiecărui pacient. Se folosește cu fibrele ELVeS® Radial®.', true),
  ('leonardo-mini', 'LEONARDO® Mini', (select id from public.branduri where slug = 'biolitec'), 'la_oferta', 'Laser cu diodă portabil și accesibil (aprox. 900 g), în variante cu o lungime de undă sau dual, pentru cabinet.', 'LEONARDO® Mini este o soluție laser compactă și economică, ușor de mutat între spații clinice. Este disponibil cu o singură lungime de undă (de exemplu 1470 nm) sau în configurație dual și se folosește în flebologie, urologie (TULA®), estetică, tiroidă și managementul durerii.', true),
  ('leonardo-mini-blue', 'LEONARDO® Mini BLUE', (select id from public.branduri where slug = 'biolitec'), 'la_oferta', 'Laser cu diodă de 445 nm pentru proceduri ORL ambulatorii, în special laringe și otologie.', 'LEONARDO® Mini BLUE are lungimea de undă de 445 nm, cu efect fotoangiolitic și absorbție selectivă în oxihemoglobină. Permite tăiere cu sau fără contact și coagulare cu leziuni colaterale foarte reduse, fiind indicat în chirurgia laringelui și în otologie.', true),
  ('leonardo-duster', 'LEONARDO® Duster', (select id from public.branduri where slug = 'biolitec'), 'la_oferta', 'Laser cu fibră de tuliu (TFL), 60 W, pentru litotriție și enucleerea prostatei în HBP.', 'LEONARDO® Duster este un laser cu fibră de tuliu de 60 W, cu frecvențe de până la 2500 Hz și energii ale pulsului de la 0,025 J. Este destinat litotriției („dusting”) și enucleerii prostatei în HBP, cu fragmentare fină și retropulsie redusă.

Unitatea de 120 W este anunțată de producător, cu autorizare CE în curs.', true),
  ('elves-radial', 'ELVeS® Radial® (fibre)', (select id from public.branduri where slug = 'biolitec'), 'la_oferta', 'Familia de fibre radiale pentru ablația endovenoasă cu laser: 2ring slim, swift și Pro.', 'Fibrele ELVeS® Radial® emit energia circular, 360°, pentru închiderea omogenă a venei. Familia include variantele 2ring slim (1,2 mm), swift (1,5 mm) și Pro, care permit spălare, ablație și aspirație. Acces prin introducer sau puncție directă. Tehnologia FUSION® fixează capacul de sticlă pe fibră.', true),
  ('elves-smart-pullback', 'ELVeS® smart – dispozitiv de retragere', (select id from public.branduri where slug = 'biolitec'), 'la_oferta', 'Retragere continuă și uniformă a fibrei ELVeS® Radial® în timpul ablației endovenoase.', 'ELVeS® smart retrage fibra ELVeS® Radial® continuu și omogen, ceea ce scurtează procedura și crește uniformitatea tratamentului. Viteza se reglează în șase trepte, iar laserul și dispozitivul se comandă dintr-un singur pedal.', true),
  ('lhp-fiber', 'Fibră LHP® (hemoroizi)', (select id from public.branduri where slug = 'biolitec'), 'la_oferta', 'Fibră pentru laserhemoroidoplastie (LHP®): energia este introdusă în centrul nodulului hemoroidal.', 'Fibra LHP® este destinată laserhemoroidoplastiei: energia laser este introdusă central în nodulul hemoroidal, care se micșorează fără lezarea anodermului sau a mucoasei.', true),
  ('filac-silac-fibers', 'Fibre FiLaC® și SiLaC®', (select id from public.branduri where slug = 'biolitec'), 'la_oferta', 'Fibre pentru închiderea laser a fistulelor anale (FiLaC®) și pentru sinus pilonidal (SiLaC®).', 'Fibrele FiLaC® închid traiectul fistulos anal fără secționarea sfincterului, iar fibrele SiLaC® sunt folosite pentru ablația laser a sinusului pilonidal, sub anestezie locală, în ambulatoriu.', true),
  ('xcavator-twister-fibers', 'Fibre XCAVATOR® și TWISTER', (select id from public.branduri where slug = 'biolitec'), 'la_oferta', 'Fibre de contact pentru vaporizarea prostatei în HBP.', 'XCAVATOR® și TWISTER sunt fibre de contact pentru vaporizarea țesutului prostatic în hiperplazia benignă de prostată, proiectate pentru rate bune de ablație și fiabilitate.', true),
  ('tula-fibers', 'Fibre TULA® și TULA® Slim', (select id from public.branduri where slug = 'biolitec'), 'la_oferta', 'Fibre pentru ablația transuretrală cu laser a tumorilor vezicale.', 'Fibrele TULA® și TULA® Slim sunt folosite pentru ablația transuretrală cu laser a tumorilor vezicale recidivante nonmuscle-invazive, o procedură care poate fi ambulatorie și fără anestezie generală.', true),
  ('litt-fiber', 'Fibră LITT (ablație focală prostată)', (select id from public.branduri where slug = 'biolitec'), 'la_oferta', 'Fibre pentru ablația laser focală (FLA) a tumorilor de prostată.', 'Fibrele LITT sunt destinate ablației laser focale a tumorilor de prostată, cu distrugerea selectivă a leziunii și păstrarea țesutului prostatic sănătos.', true),
  ('glc-fiber', 'Fibră GLC (răcită cu gaz sau lichid)', (select id from public.branduri where slug = 'biolitec'), 'la_oferta', 'Fibră răcită cu aer sau soluție salină, fără contact, pentru pneumologie intervențională.', 'Fibra GLC este răcită continuu cu aer sau ser fiziologic, ceea ce previne carbonizarea vârfului și menține performanța constantă. Se folosește fără contact, în proceduri endoscopice și deschise, de exemplu la ablația tumorilor bronșice.', true),
  ('myofiber', 'MyoFiber® (CA / CS)', (select id from public.branduri where slug = 'biolitec'), 'la_oferta', 'Fibre de contact pentru histeroscopie (CA) și disecție (CS) în ginecologie.', 'MyoFiber® CA taie și vaporizează în contact, pentru polipi, fibroame și septuri uterine în histeroscopie. MyoFiber® CS este recomandată pentru aplicații în care este necesară disecția țesutului, de exemplu endometrioza profundă.', true),
  ('ella-click-fiber', 'Fibră ELLA® Click', (select id from public.branduri where slug = 'biolitec'), 'la_oferta', 'Fibră fără contact pentru laparoscopie, în tratamentul endometriozei și endometriomului ovarian.', 'ELLA® Click este fibra fără contact recomandată pentru aplicații laparoscopice, în tratarea blândă a endometriomului ovarian, fără afectarea parenchimului ovarian și a rezervei foliculare.', true),
  ('bare-fiber', 'Fibre simple (bare fiber)', (select id from public.branduri where slug = 'biolitec'), 'la_oferta', 'Cea mai versatilă fibră, din cuarț de calitate superioară, pentru aplicații cu și fără contact.', 'Fibrele simple sunt fabricate din sticlă de cuarț de calitate superioară, cu stabilitate mecanică și termică la putere mare. Se folosesc în ORL, chirurgie toracică, urologie și multe alte aplicații, în variante de unică folosință sau reutilizabile, autoclavabile, cu piese de mână pentru fixare.', true),
  ('thyla-slim-fiber', 'Fibră ThyLA Slim', (select id from public.branduri where slug = 'biolitec'), 'la_oferta', 'Fibră sub 1 mm pentru ablația laser a nodulilor tiroidieni, introdusă printr-un ac de 18 G.', 'Fibra ThyLA are sub 1 mm diametru și se introduce în nodul printr-un ac de 18 G. Creează o zonă de ablație în formă de măslină, controlată, și are vizibilitate ecografică foarte bună pentru urmărirea poziției.', true),
  ('lipolas-laserlift-fibers', 'Fibre LipoLas® LaserLift', (select id from public.branduri where slug = 'biolitec'), 'la_oferta', 'Fibre fine pentru reducerea grăsimii și fermitatea pielii pe față, gât și corp.', 'Fibrele LipoLas® LaserLift au stabilitate mecanică și termică ridicată și sunt concepute atât pentru zone mici (față, gât), cât și pentru regiuni mai mari (brațe, abdomen, coapse), cu livrare uniformă a energiei.', true),
  ('lipolift-kit', 'LipoLift – kit pentru procesarea grăsimii autologe', (select id from public.branduri where slug = 'biolitec'), 'la_oferta', 'Kit steril, de unică folosință, pentru recoltarea și procesarea țesutului adipos autolog.', 'LipoLift reunește într-un set steril toate componentele pentru recoltarea, filtrarea și emulsificarea grăsimii autologe. Grăsimea este purificată prin două filtre (1.200 µm și 700 µm) și rafinată cu trei emulsificatori, obținându-se un țesut omogen, injectabil. Un kit per tratament, în pachete de cinci.', true),
  ('reger-morcellator-shaver', 'REGER Morcelator și Shaver', (select id from public.branduri where slug = 'biolitec'), 'la_oferta', 'Sistem de morcelare și shaver, complementar laserului Duster pentru enucleerea prostatei.', 'REGER Morcellator, piesa de mână shaver și lamele Uro Blade (de unică folosință sau reutilizabile) completează laserul LEONARDO® Duster pentru un flux complet de enucleere a prostatei, de la enucleere la extracție. Disponibilitatea depinde de țară și de autorizarea locală.', true),
  ('orthopedics-fiber-kit', 'Kit fibre pentru ortopedie', (select id from public.branduri where slug = 'biolitec'), 'la_oferta', 'Kit pentru PLDD și denervare: fibră simplă de 360 µm cu adaptor Y-Click și ac de puncție de 150 mm.', 'Kiturile pentru ortopedie se bazează pe peste 20 de ani de experiență în aplicații spinale. Conțin o fibră simplă de 360 µm cu adaptor special Y-Click și un ac de puncție de 150 mm și se folosesc pentru PLDD, denervare faetară și sacroiliacă și denervarea laser a genunchiului.', true)
on conflict (slug) do nothing;

insert into public.specialitate_produse (specialitate_id, produs_id, ordine)
select sp.id, pr.id, v.ordine
from (values
  ('flebologie', 'leonardo-dual-45', 0),
  ('proctologie', 'leonardo-dual-45', 1),
  ('ginecologie', 'leonardo-dual-45', 2),
  ('orl', 'leonardo-dual-45', 3),
  ('estetica', 'leonardo-dual-45', 4),
  ('tiroida', 'leonardo-dual-45', 5),
  ('ortopedie-durere', 'leonardo-dual-45', 6),
  ('chirurgie-toracica', 'leonardo-dual-100', 0),
  ('urologie', 'leonardo-dual-200', 0),
  ('flebologie', 'leonardo-depthcontrol', 0),
  ('flebologie', 'leonardo-mini', 0),
  ('urologie', 'leonardo-mini', 1),
  ('estetica', 'leonardo-mini', 2),
  ('tiroida', 'leonardo-mini', 3),
  ('ortopedie-durere', 'leonardo-mini', 4),
  ('orl', 'leonardo-mini-blue', 0),
  ('urologie', 'leonardo-duster', 0),
  ('flebologie', 'elves-radial', 0),
  ('flebologie', 'elves-smart-pullback', 0),
  ('proctologie', 'lhp-fiber', 0),
  ('proctologie', 'filac-silac-fibers', 0),
  ('urologie', 'xcavator-twister-fibers', 0),
  ('urologie', 'tula-fibers', 0),
  ('urologie', 'litt-fiber', 0),
  ('chirurgie-toracica', 'glc-fiber', 0),
  ('ginecologie', 'myofiber', 0),
  ('ginecologie', 'ella-click-fiber', 0),
  ('orl', 'bare-fiber', 0),
  ('chirurgie-toracica', 'bare-fiber', 1),
  ('urologie', 'bare-fiber', 2),
  ('tiroida', 'thyla-slim-fiber', 0),
  ('estetica', 'lipolas-laserlift-fibers', 0),
  ('estetica', 'lipolift-kit', 0),
  ('urologie', 'reger-morcellator-shaver', 0),
  ('ortopedie-durere', 'orthopedics-fiber-kit', 0)
) as v(specialitate, produs, ordine)
join public.specialitati sp on sp.slug = v.specialitate and sp.brand_id = (select id from public.branduri where slug = 'biolitec')
join public.produse pr on pr.slug = v.produs
on conflict do nothing;
