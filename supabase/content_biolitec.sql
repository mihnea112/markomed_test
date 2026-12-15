-- Conținut pagini brand + 9 specialități Biolitec (ciorne în română, parafrazate după biolitec.com).
-- Rulează după 0004_branduri_specialitati.sql. Poate fi rulat din nou (suprascrie textele specialităților).
-- Specialitățile se creează NEPUBLICATE: verifică textele medicale, apoi publică-le din admin
-- (Branduri → Biolitec → specialitate → „Publicat pe site") sau cu comanda de la finalul fișierului.

-- ───────── Branduri ─────────
insert into public.branduri (nume, slug, logo_url) values ('Biolitec', 'biolitec', null)
on conflict (slug) do nothing;
insert into public.branduri (nume, slug) values ('Score', 'score')
on conflict (slug) do nothing;

update public.branduri set
  tara = 'Germania', site_web = 'https://www.biolitec.com', ordine = 1,
  logo_url = 'https://lh3.googleusercontent.com/aida-public/AB6AXuC-E-Ky_WSnNTAUg64ncTFD2MFA7oT7UtLrhsjtqORdVXAne1MTNZ-jdFJ0uSolCvO9_Oge3n4uXaVhrKRfD31KdZTse0WoFJTCpM0yf8ulsU9ima0_ZDcLNfvkQM4hUtfMxn_hb5HindIRTqTvGTbcT6OoJaDb2cdAs9qxYZHI1U_Y01ofydy6NggBf_a0kpGwoW1_onRkQBB5IP_EjhiMcqTyMdxbviZRg6tsgYCCf4aKSqHFVw_ZorVZQySjSu2977RngKSqgTk',
  descriere_scurta = 'Lider global în tehnologia laser medicală minim invazivă. Lasere cu diodă și fibre optice pentru flebologie, proctologie, urologie, ginecologie și alte specialități.',
  descriere = $t$Biolitec dezvoltă de peste 35 de ani lasere medicale și fibre optice pentru proceduri minim invazive. Sistemele sunt folosite în cabinete, clinici ambulatorii și săli de operație din numeroase specialități.

Platforma de bază este familia de lasere LEONARDO®, cu lungimi de undă care pot fi alese sau combinate (de exemplu 980 nm și 1470 nm), în funcție de țesutul tratat. Fiecare procedură folosește fibre dedicate, de exemplu ELVeS® Radial® pentru venele varicoase, LHP® pentru hemoroizi, FiLaC® pentru fistule anale sau TULA® pentru tumori vezicale.

Mai jos găsești domeniile medicale în care sunt folosite soluțiile Biolitec, cu explicații despre cum funcționează tehnologia în fiecare dintre ele. MARKO MED este distribuitorul Biolitec în România.$t$
where slug = 'biolitec';

update public.branduri set tara = 'Elveția', ordine = 2, descriere_scurta = 'Căști de protecție medicală, combinând siguranța cu un design modern și confortabil pentru pacienți.' where slug = 'ribcap';
update public.branduri set tara = 'Chile', ordine = 3, descriere_scurta = 'Dermatocosmetică naturală pe bază de extract de melc, pentru regenerarea pielii și îngrijirea cicatricilor.' where slug = 'elicina';
update public.branduri set tara = 'Germania', ordine = 4, descriere_scurta = 'Sisteme de terapie prin masaj și wellness medical, dedicate recuperării și relaxării musculare.' where slug = 'invitalis';
update public.branduri set tara = 'Elveția', ordine = 5, descriere_scurta = 'Echipamente de precizie pentru chirurgie dentară și medicală: motoare chirurgicale, pompe de infiltrare și accesorii.' where slug = 'nouvag';
update public.branduri set tara = 'Olanda', ordine = 6, descriere_scurta = 'Scaune ergonomice medicale și industriale, proiectate pentru postura corectă a profesioniștilor.' where slug = 'score';
update public.branduri set partener = false where slug in ('accesorii', 'asclepion');

-- ───────── Specialități Biolitec ─────────
with b as (select id from public.branduri where slug = 'biolitec')
insert into public.specialitati
  (brand_id, slug, nume, titlu, rezumat, cum_functioneaza, beneficii, videouri, intrebari, ordine, publicat)
select b.id, v.slug, v.nume, v.titlu, v.rezumat, v.cum, v.beneficii, '{}', v.intrebari::jsonb, v.ordine, false
from b, (values

-- 1. Flebologie
('flebologie', 'Flebologie', 'Ablația endovenoasă cu laser (EVLT) pentru venele varicoase',
 $t$Soluții laser pentru tratamentul minim invaziv al varicelor: vene safene mari și mici, vene tributare, perforante și recidive.$t$,
 $t$În ablația endovenoasă cu laser (EVLT, numită și ELVA), o fibră optică subțire este introdusă în vena insuficientă, sub ghidaj ecografic. Energia laser încălzește peretele venei, care se închide, iar sângele este redirecționat spre venele sănătoase. Procedura se face fără incizii mari.

Fibrele ELVeS® Radial® emit energia circular, la 360°, nu doar la vârful fibrei. Peretele venei este astfel încălzit uniform. Varianta cu două inele (2ring) împarte energia în două zone de emisie. Fibrele există în mai multe diametre (de la 1,2 mm), iar accesul se poate face prin introducer de 4–6 Fr sau prin puncție directă cu ac de 13–16 G.

Lungimea bontului la joncțiune contează. Emisia radială permite ablația la nivelul inghinei, iar instrucțiunile de utilizare Biolitec indică o distanță de siguranță de 0,5 cm față de sistemul venos profund.

Laserele LEONARDO® permit alegerea lungimii de undă (de exemplu 1470 nm, 1940 nm sau amestec), ca medicul să adapteze interacțiunea laser–țesut la anatomia pacientului. Dispozitivul ELVeS® smart pullback retrage fibra continuu și uniform în timpul ablației.$t$,
 array[
  'Fără incizii mari și fără cicatrici chirurgicale',
  'Emisie radială 360° pentru închiderea omogenă a venei',
  'Fibre în mai multe diametre, pentru vene mici sau mari',
  'Acces prin introducer sau puncție directă',
  'Tehnologia FUSION® fixează capacul de sticlă pe fibră mai sigur',
  'Fără substanțe chimice injectate, doar lumină',
  'Mobilizare rapidă după procedură'],
 $t$[
  {"intrebare":"Ce este tratamentul endovenos cu laser (EVLT)?","raspuns":"Este o procedură minim invazivă în care energia laser închide venele insuficiente. Se reduc astfel simptomele precum greutatea, edemul și varicele vizibile."},
  {"intrebare":"Ce diferență este între EVLT, ELVA și ELVeS®?","raspuns":"EVLT și ELVA sunt denumiri echivalente pentru ablația endovenoasă cu laser. ELVeS® este sistemul de tratament Biolitec, format din laser, fibră radială și accesorii."},
  {"intrebare":"Ce vene pot fi tratate?","raspuns":"Vena safenă mare și mică, venele tributare, perforantele, bonturile și recidivele."},
  {"intrebare":"Cum se compară cu chirurgia clasică?","raspuns":"Laserul evită inciziile mari, scurtează de obicei recuperarea, iar pacienții pot merge imediat după procedură. Eligibilitatea se stabilește prin ecografie duplex."},
  {"intrebare":"Rămân substanțe chimice în organism?","raspuns":"Nu. Spre deosebire de adezivi sau spuma sclerozantă, laserul folosește doar energie luminoasă."},
  {"intrebare":"Unde pot învăța procedura?","raspuns":"Biolitec organizează periodic ateliere și webinarii internaționale. Contactează-ne pentru datele următoarelor sesiuni."}
 ]$t$, 1),

-- 2. Proctologie
('proctologie', 'Proctologie', 'Laser în proctologie: tratamente blânde, cu păstrarea continenței',
 $t$Fibre optice sub 2 mm pentru hemoroizi, fistule anale, sinus pilonidal, fisuri anale, condiloame și hidradenită.$t$,
 $t$Fibrele laser sub 2 mm permit tratarea afecțiunilor benigne ale rectului inferior cu plăgi foarte mici. În loc să excizeze țesutul afectat, laserul îl tratează țintit, iar organismul își folosește capacitatea de regenerare.

Hemoroizi (LHP®): energia laser este introdusă în centrul nodulului hemoroidal, care se micșorează controlat, fără lezarea anodermului sau a mucoasei.

Fistule anale (FiLaC®): traiectul fistulos este închis cu laser, fără secționarea sfincterului. Mușchiul se păstrează cât mai mult, iar riscul de incontinență scade.

Sinus pilonidal (SiLaC®): traiectul este ablat sub anestezie locală, în ambulatoriu, iar pielea de deasupra se păstrează.

Fisuri anale: ulcerul este iradiat blând, iar fibrele sfincteriene superioare sunt încălzite țintit, fără excizie de țesut și cu sângerare minimă.

Condiloame și hidradenită supurativă: leziunile se ablaționează precis, cu formă și mărime controlabile ale zonei tratate, evitând excizii largi.$t$,
 array[
  'Plăgi mici și durere postoperatorie redusă',
  'Hemostază bună',
  'Păstrarea maximă a continenței',
  'Reîntoarcere rapidă la activitățile zilnice',
  'O singură platformă pentru hemoroizi, fistule, fisuri și sinus pilonidal',
  'Multe proceduri posibile în ambulatoriu'],
 $t$[
  {"intrebare":"Ce afecțiuni se pot trata cu laser în proctologie?","raspuns":"Hemoroizi, fistule anale, sinus pilonidal, fisuri anale, condiloame (inclusiv leziuni AIN) și hidradenită supurativă."},
  {"intrebare":"Ce înseamnă LHP®, FiLaC® și SiLaC®?","raspuns":"LHP® este laserhemoroidoplastia, FiLaC® este închiderea laser a traiectului fistulos, iar SiLaC® este ablația laser a sinusului pilonidal."},
  {"intrebare":"De ce este importantă păstrarea sfincterului?","raspuns":"Pentru că tratamentul evită secționarea mușchiului, ceea ce reduce riscul de incontinență."}
 ]$t$, 2),

-- 3. Urologie
('urologie', 'Urologie', 'Soluții laser pentru urologie, de la HBP la litiază',
 $t$Lasere cu diodă și cu fibră de tuliu, plus fibre dedicate, pentru HBP, litotriție, tumori vezicale și alte intervenții urologice.$t$,
 $t$Laserele pentru urologie oferă hemostază bună, ablație eficientă a țesutului și lezare minimă a structurilor din jur. Mai multe proceduri se pot face în ambulatoriu.

Hiperplazia benignă de prostată (HBP): vaporizarea se face cu laserul cu diodă și fibre precum XCAVATOR® și TWISTER, iar enucleerea cu laserul cu fibră de tuliu LEONARDO® Duster.

Litotriția: Duster funcționează cu frecvențe mari și energii mici ale pulsului, pentru fragmentarea fină („dusting") a calculilor, cu retropulsie redusă.

Tumori vezicale (TULA®): ablația transuretrală cu laser a tumorilor vezicale nonmuscle-invazive se poate face fără anestezie generală, ceea ce o face utilă la pacienții vârstnici sau fragili. Cu laserul dual, medicul poate trata tumora imediat ce o vede la cistoscopie.

Alte aplicații: ablația focală a prostatei (FLA), condiloamele (cu piese de mână LOMA reutilizabile), stricturile ureterale și tumorile tractului urinar superior.$t$,
 array[
  'Hemostază bună și ablație eficientă',
  'Lezare redusă a țesuturilor din jur',
  'Cateterizare scurtă și recuperare rapidă',
  'Mai multe proceduri posibile în ambulatoriu',
  'Gamă largă de fibre pentru acces dificil',
  'Platformă flexibilă: diodă și laser cu fibră de tuliu'],
 $t$[
  {"intrebare":"Ce afecțiuni urologice pot fi tratate?","raspuns":"HBP, calculi urinari, tumori ale vezicii și prostatei, condiloame, stricturi ureterale și tumori ale căilor urinare superioare."},
  {"intrebare":"Ce este TULA®?","raspuns":"Ablația transuretrală cu laser a tumorilor vezicale recidivante nonmuscle-invazive, adesea fără anestezie generală."},
  {"intrebare":"Ce face LEONARDO® Duster?","raspuns":"Este un laser cu fibră de tuliu pentru litotriție și enucleerea prostatei, cu fragmentare fină a calculilor și retropulsie redusă."}
 ]$t$, 3),

-- 4. Ginecologie
('ginecologie', 'Ginecologie', 'Laser în ginecologie: tratamente blânde, cu păstrarea fertilității',
 $t$Tratamente laser pentru endometrioză, polipi, fibroame, septuri uterine și rejuvenare vaginală, multe în ambulatoriu.$t$,
 $t$Laserul permite tratarea unor zone delicate cu intervenții minim invazive, cu accent pe păstrarea fertilității.

Endometrioză (ELLA®): fibra ELLA® Click, folosită fără contact în laparoscopie, tratează focarele de endometrioză. Este potrivită pentru endometriomul ovarian, fără a afecta parenchimul și rezerva foliculară.

Polipi, miomuri, sept uterin (HoLA®): se îndepărtează la nivelul uterului în ambulatoriu, cu fibre dedicate MyoFiber®. MyoFiber® CA taie și vaporizează în contact, pentru histeroscopie, iar MyoFiber® CS este folosită la disecție, de exemplu în endometrioza profundă.

Rejuvenare vaginală (LaEvita™): tratament non-ablativ pentru atrofie vaginală (sindromul genito-urinar al menopauzei), incontinență urinară ușoară de efort și laxitate. Laserul stimulează colagenul și hidratarea mucoasei, de regulă în 3 ședințe ambulatorii de aproximativ 10 minute.

Alte aplicații: colposcopie, condiloame și displazii ale tractului genital inferior.$t$,
 array[
  'Păstrarea fertilității',
  'Proceduri rapide, multe în ambulatoriu',
  'Risc scăzut și disconfort redus',
  'Un singur laser pentru histeroscopie, laparoscopie, colposcopie și rejuvenare vaginală',
  'Fibre de contact și fără contact pentru fiecare tip de intervenție'],
 $t$[
  {"intrebare":"Care este cea mai potrivită fibră pentru histeroscopie?","raspuns":"MyoFiber® CA, care taie și vaporizează polipi, fibroame și septuri uterine, folosită cu histeroscoape rigide de 5 Fr."},
  {"intrebare":"Ce proceduri se pot face în ambulatoriu?","raspuns":"Polipi uterini, septuri, condiloame, displazii ale tractului genital inferior, atrofie vaginală și sindromul genito-urinar al menopauzei."},
  {"intrebare":"Ce diferență este între fibrele cu contact și fără contact?","raspuns":"Fibrele de contact (MyoFiber®) taie în contact cu țesutul. Fibrele fără contact (ELLA® Click) sunt ținute la distanță și sunt potrivite pentru ablații laparoscopice."},
  {"intrebare":"Există cursuri de instruire?","raspuns":"Da, Biolitec organizează periodic traininguri. Contactează-ne pentru datele următoare."}
 ]$t$, 4),

-- 5. ORL
('orl', 'ORL', 'Chirurgie laser ORL: ureche, nas, gât și laringe',
 $t$Intervenții laser minim invazive, fără sângerare, în zone sensibile: nas, orofaringe, ureche și laringe.$t$,
 $t$Pentru multe intervenții ORL, laserul este o alegere frecventă. Combinația 1470 nm și 980 nm s-a dovedit eficientă: unda de 1470 nm este absorbită puternic în țesuturile bogate în apă, iar cele două lungimi de undă pot tăia, coagula sau vaporiza simultan.

Aplicații principale: reducerea hipertrofiei de cornete (conchotomie), rezecția pintenului septal, epistaxis, miringotomie, tonsilotomie la copii (în special), LAUPP pentru sforăit și intervenții pe laringe (polipi de corzi vocale, papiloame, stenoze, tumori).

Laserul LEONARDO® Mini Blue (445 nm) are efect fotoangiolitic și este indicat în chirurgia laringelui și în otologie. Se folosesc fibre simple (bare fibers), de unică folosință sau reutilizabile, cu piese de mână pentru fixare.

Multe intervenții se fac în ambulatoriu, de obicei sub anestezie locală. Contactul cu fibra oferă feedback tactil, iar tehnica fără contact se folosește pentru ablație, vaporizare și coagulare.$t$,
 array[
  'Tăiere, coagulare și vaporizare simultane, cu lungime de undă dublă',
  'Procedură precisă, într-un câmp fără sângerare',
  'Hemostază foarte bună',
  'Multe intervenții în ambulatoriu, sub anestezie locală',
  'Păstrarea mucoasei din jur și recuperare rapidă',
  'Costuri de întreținere reduse'],
 $t$[
  {"intrebare":"Care sunt principalele aplicații ale laserului în ORL?","raspuns":"Conchotomie, rezecția pintenului septal, tonsilotomie la copii, miringotomie, epistaxis, polipi, LAUPP și intervenții laringiene."},
  {"intrebare":"Ce laser se recomandă pentru laringe?","raspuns":"Biolitec recomandă lungimea de undă de 445 nm (LEONARDO® Mini Blue), datorită efectului fotoangiolitic."},
  {"intrebare":"Se pot face intervențiile în ambulatoriu?","raspuns":"Multe da, de regulă sub anestezie locală. Tonsilotomia la copii și intervențiile laringiene se fac sub anestezie generală."},
  {"intrebare":"Contact sau fără contact?","raspuns":"Fibra în contact taie. Tehnica fără contact, cu fibra ținută la distanță, este folosită pentru ablație, vaporizare și coagulare."}
 ]$t$, 5),

-- 6. Estetică
('estetica', 'Estetică și sănătate intimă', 'Remodelare corporală cu laser și sănătate intimă feminină',
 $t$LipoLas® LaserLift pentru reducerea grăsimii și fermitatea pielii, plus LaEvita™ pentru atrofie vaginală și incontinență ușoară.$t$,
 $t$LipoLas® LaserLift: fibre foarte subțiri introduse în sau sub țesut livrează energie laser dual (980 nm și 1470 nm) în țesutul subcutanat. Grăsimea este redusă țintit, iar căldura controlată contractă fibrele de colagen și stimulează formarea de colagen nou. Se poate folosi pe față, gât, brațe, abdomen, coapse și genunchi, cu timp de recuperare redus și fără cicatrici vizibile.

LaEvita™: tratament laser non-ablativ pentru atrofie vaginală (sindromul genito-urinar al menopauzei), incontinență urinară ușoară de efort și laxitate vaginală. Laserul stimulează colagenul, îmbunătățește hidratarea și microcirculația mucoasei. Tratamentul constă de obicei în trei ședințe la intervale de 4 săptămâni, de aproximativ 10 minute fiecare.

Ambele proceduri se fac în ambulatoriu, fără anestezie generală.$t$,
 array[
  'Țesut conservat, fără cicatrici vizibile',
  'Reducerea grăsimii, fermitate și stimularea colagenului cu același sistem',
  'Fără anestezie generală și timp de recuperare minim',
  'Mai multe zone tratabile cu un singur dispozitiv',
  'LaEvita™: procedură non-ablativă, scurtă, fără sângerare'],
 $t$[
  {"intrebare":"Ce zone se pot trata cu LipoLas®?","raspuns":"Fața (bărbie dublă, obraji căzuți), gâtul, brațele, abdomenul, coapsele, genunchii și fesele."},
  {"intrebare":"Se poate combina cu alte tratamente?","raspuns":"Da, cu alte tehnici estetice, de exemplu lipoaspirație sau biostimulatori."},
  {"intrebare":"Câte ședințe necesită LaEvita™?","raspuns":"De regulă trei ședințe la 4 săptămâni distanță. În cazuri mai severe poate fi necesară încă una."},
  {"intrebare":"Este dureroasă procedura?","raspuns":"Disconfortul este minim. Procedurile se fac în ambulatoriu, cu anestezie locală sau fără anestezie, cu un dispozitiv de răcire a pielii."}
 ]$t$, 6),

-- 7. Tiroidă
('tiroida', 'Noduli tiroidieni (ThyLA)', 'Ablația laser a nodulilor tiroidieni benigni',
 $t$Metodă care păstrează organul, pentru nodulii tiroidieni benigni, sub ghidaj ecografic.$t$,
 $t$Ablația termică cu laser (LTA) distruge țesutul nodular prin energie laser controlată. Fibra ThyLA, sub 1 mm, este introdusă în nodul printr-un ac de 18 G, sub ghidaj ecografic în timp real, similar unei biopsii ghidate ecografic.

Fibra creează o zonă de ablație în formă de măsline și se vede bine pe ecografie, astfel încât poziția ei poate fi urmărită pe tot parcursul procedurii. Nodulii mai mari se tratează în mai multe zone, prin retragerea progresivă a fibrei sau prin tehnica suprapunerii mai multor aplicări.

Procedura necesită de regulă anestezie locală. Înainte de tratament se confirmă benignitatea nodulului prin puncție aspirativă, iar după tratament se face monitorizare ecografică la 1, 3, 6 și 12 luni.$t$,
 array[
  'Anestezie locală și durată scurtă',
  'Țesutul tiroidian sănătos este protejat',
  'Reducerea volumului nodular, de regulă 50–80% în 6–12 luni',
  'Fără cicatrice, funcția tiroidei de regulă păstrată',
  'Procedură repetabilă, potrivită și pentru pacienți cu risc chirurgical'],
 $t$[
  {"intrebare":"Care sunt indicațiile?","raspuns":"Noduli benigni, coloizi sau chistici, simptomatici, cu disconfort cosmetic sau compresiv, la pacienți cu risc chirurgical sau care preferă o metodă minim invazivă."},
  {"intrebare":"Care sunt contraindicațiile?","raspuns":"Suspiciune de malignitate, apropierea critică de structuri nervoase fără ghidaj ecografic sigur și coagulopatiile necontrolate."},
  {"intrebare":"Cum se pregătește pacientul?","raspuns":"Prin ecografie detaliată, puncție aspirativă cu ac fin pentru confirmarea benignității, consiliere și anestezie locală."},
  {"intrebare":"Ce complicații pot apărea?","raspuns":"Frecvent: senzație de presiune, disfonie ușoară sau durere locală. Rar: hematom, infecție, leziune nervoasă, arsură cutanată."},
  {"intrebare":"Când este necesară totuși chirurgia?","raspuns":"În caz de malignitate confirmată, creștere rapidă cu suspiciune de transformare malignă sau recidivă după mai multe ședințe de LTA."}
 ]$t$, 7),

-- 8. Chirurgie toracică
('chirurgie-toracica', 'Chirurgie toracică și pneumologie intervențională', 'Laser pentru chirurgie toracică și pneumologie intervențională',
 $t$Rezecția metastazelor pulmonare cu păstrarea parenchimului și ablația tumorilor bronșice cu laser.$t$,
 $t$Combinația de 1470 nm și 980 nm taie și sigilează simultan țesutul pulmonar, bogat în apă și cu densitate mică. Metastazele pot fi excizate cu păstrarea parenchimului și a lobului pulmonar, inclusiv cele profunde sau multiple, într-o singură intervenție. Piesa excizată rămâne disponibilă pentru analiză histologică.

Laserul poate fi integrat în chirurgia toracoscopică (VATS, uniportal VATS) și în chirurgia robotică, cu piese de mână dedicate fiecărei abordări.

Pentru pneumologie intervențională, laserul coagulează și ablaționează tumori și stenoze endobronșice, cu endoscoape rigide sau flexibile. Se folosesc fibre simple pentru aplicații în contact și fibre GLC (răcite cu aer sau lichid) pentru aplicații fără contact, care previn carbonizarea vârfului fibrei.$t$,
 array[
  'Tăiere și coagulare simultane',
  'Păstrarea parenchimului și a lobului pulmonar',
  'Hemostază foarte bună și sigilarea suprafeței tăiate',
  'Rezecția metastazelor multiple și profunde într-o singură intervenție',
  'Compatibil cu VATS și chirurgia robotică',
  'Intervenții bronșice posibile în ambulatoriu'],
 $t$[
  {"intrebare":"Care sunt aplicațiile în chirurgia toracică?","raspuns":"Metastazectomie, vaporizarea tumorilor, rezecții atipice, hemostază și sigilarea fistulelor, adeziolize și prelevarea de țesut pentru histologie."},
  {"intrebare":"Care sunt aplicațiile în pneumologia intervențională?","raspuns":"Coagularea și ablația tumorilor și stenozelor endobronșice, îndepărtarea obstrucțiilor și a fistulelor bronșice, tratarea stenozelor traheale."},
  {"intrebare":"Se poate folosi laserul cu VATS sau robotică?","raspuns":"Da, laserul poate fi integrat în VATS și în sistemele robotice, cu piese de mână specifice."},
  {"intrebare":"Ce se folosește pentru fiecare tip de aplicație?","raspuns":"Fibre simple pentru contact (tăiere) și fibre GLC pentru aplicații fără contact (ablație și coagulare, de exemplu bronșic)."}
 ]$t$, 8),

-- 9. Ortopedie
('ortopedie-durere', 'Ortopedie și managementul durerii', 'Laser pentru managementul durerii în neurochirurgie și ortopedie',
 $t$PLDD pentru hernie de disc, denervarea articulațiilor faetare și sacroiliace și denervarea laser a genunchiului.$t$,
 $t$Decompresia percutanată laser a discului (PLDD): fibra este introdusă prin ac în disc, iar o cantitate mică de lichid din nucleul pulpos este vaporizată. Presiunea intradiscală scade, ceea ce reduce hernia și compresia asupra rădăcinii nervoase, iar receptorii durerii din disc sunt ablați termic. În aceeași ședință se pot face denervări faetare și sacroiliace pentru un efect mai bun asupra durerii.

Denervarea laser a genunchiului (LKD): tratament pentru durerea cronică de genunchi, în ambulatoriu, de aproximativ 20–30 de minute. Lungimea de undă de 1470 nm este absorbită bine în țesutul nervos, deci tratamentul este țintit, fără lezarea țesuturilor din jur. Nu necesită testare senzitivă, iar fibra poate fi mutată de-a lungul nervilor pentru leziuni mai ample.

Ambele proceduri folosesc o singură fibră. Kiturile pentru ortopedie conțin o fibră simplă de 360 µm cu adaptor Y-Click și un ac de puncție de 150 mm.$t$,
 array[
  'Procedură fără incizie, în ambulatoriu',
  'Recuperare rapidă și mai puțină durere',
  'Peste 20 de ani de experiență în aplicațiile spinale',
  'O singură fibră pe procedură',
  'Fără testare senzitivă la denervarea genunchiului',
  'Costuri mai mici pentru sistemul de sănătate'],
 $t$[
  {"intrebare":"Ce este PLDD?","raspuns":"Decompresia percutanată laser a discului, o procedură minim invazivă pentru hernia de disc, care reduce presiunea intradiscală."},
  {"intrebare":"Ce este denervarea laser a genunchiului?","raspuns":"Un tratament minim invaziv pentru durerea cronică de genunchi, prin ablația țintită a ramurilor nervoase care transmit durerea."},
  {"intrebare":"Ce lasere se folosesc?","raspuns":"LEONARDO® DUAL 45 și LEONARDO® Mini (1470 nm), împreună cu kituri de fibre pentru ortopedie."}
 ]$t$, 9)
) as v(slug, nume, titlu, rezumat, cum, beneficii, intrebari, ordine)
on conflict (brand_id, slug) do update set
  nume = excluded.nume, titlu = excluded.titlu, rezumat = excluded.rezumat,
  cum_functioneaza = excluded.cum_functioneaza, beneficii = excluded.beneficii,
  intrebari = excluded.intrebari, ordine = excluded.ordine;

-- Pentru a publica toate specialitățile după verificare:
-- update public.specialitati set publicat = true where brand_id = (select id from public.branduri where slug = 'biolitec');
