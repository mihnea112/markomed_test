-- Import: produsele Score de pe https://markomed.ro/score/ (10 scaune ergonomice). Toate la ofertă (prețul nu e public).
-- Rulează după 0001–0004. Poate fi rulat din nou fără duplicate.

insert into public.branduri (nume, slug) values ('Score', 'score') on conflict (slug) do nothing;
update public.branduri set descriere = $t$Score produce scaune ergonomice pentru medici, asistenți și personal de laborator, pentru cabinete dentare, clinici și spitale.

Scaunele tip șa (Jumper și Amazone) sunt gândite pentru o poziție naturală a coloanei și pentru libertate de mișcare, cu rotile pivotante și o structură puternică. Modelele medicale au nișă pentru coapse, tapițerie ușor de dezinfectat și, la cerere, reglarea înălțimii cu piciorul pentru situații în care sterilitatea nu permite folosirea mâinilor.$t$ where slug = 'score' and descriere is null;

insert into public.produse (slug, nume, brand_id, tip, descriere_scurta, descriere, imagine_url, publicat) values
  ('score-jumper', 'Jumper', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaunul tip sa Jumper are o structura anatomica care asigura o postura sanatoasa si relaxata a spatelui. Se poate achizitiona si in varianta cu tapiterie fara cusaturi, special conceputa pentru mediile in care igiena este primordiala.', 'Scaunul tip sa Jumper are o structura anatomica care asigura o postura sanatoasa si relaxata a spatelui. Se poate achizitiona si in varianta cu tapiterie fara cusaturi, special conceputa pentru mediile in care igiena este primordiala.
Reglare pe inaltime in varianta standard 57-76 cm. (scaunul este disponibil si in variante cu tija mai lunga).
Dimensiunea scaunului: latime 44cm. si suprafata de sezut de 30cm. lungime.

De ce un scaun ergonomic tip sa?
- Forma ergonomica asigura o pozitie sanatoasa a spatelui in timp ce picioarele sunt bine asezate pe podea
- Intareste muschii dorsali prevenind astfel durerile de spate
- Forma de sa este special conceputa pentru a asigura o pozitie naturala de S a coloanei si in acelasi timp o pozitie mult mai relaxata a corpului in general
- Este prevazut cu role pivotante care dau usurinta in mobilitate, oferind astfel libertate de miscare
- Designul special usureaza apropierea de pacient sau masa de lucru
- Pozitia pe scaunul sa reduce durerile de gat si de umeri generate de scaunele obisnuite
- Au structura si cadru puternic.', 'https://markomed.ro/wp-content/uploads/2017/09/Main-14.jpg', true),
  ('score-jumper-cu-spatar', 'Jumper cu spatar', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaunul tip sa Jumper are o structura anatomica care asigura o postura sanatoasa si relaxata a spatelui. Pentru un suport suplimentar, acest scaun tip sa este conceput si cu spatar.', 'Scaunul tip sa Jumper are o structura anatomica care asigura o postura sanatoasa si relaxata a spatelui. Pentru un suport suplimentar, acest scaun tip sa este conceput si cu spatar. Se poate achizitiona si in varianta cu tapiterie fara cusaturi, special conceputa pentru mediile in care igiena este primordiala.
Reglare pe inaltime in varianta standard 60-79 cm. Dimensiunea scaunului: latime 44cm. si suprafata de sezut de 30cm. lungime.

De ce un scaun ergonomic tip sa?
- Forma ergonomica asigura o pozitie sanatoasa a spatelui in timp ce picioarele sunt bine asezate pe podea
- Intareste muschii dorsali prevenind astfel durerile de spate
- Forma de sa este special conceputa pentru a asigura o pozitie naturala de S a coloanei si in acelasi timp o pozitie mult mai relaxata a corpului in general
- Este prevazut cu role pivotante care dau usurinta in mobilitate, oferind astfel libertate de miscare
- Designul special usureaza apropierea de pacient sau masa de lucru
- Pozitia pe scaunul sa reduce durerile de gat si de umeri generate de scaunele obisnuite
- Au structura si cadru puternic.', 'https://markomed.ro/wp-content/uploads/2017/09/Main-15.jpg', true),
  ('score-jumper-tip-balans', 'Jumper tip balans', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Acest mod activ de sedere ajuta la o circulatie in parametrii optimi si intareste muschii spatelui. Inelul rotativ determina gradul de miscare al suprafetei de sezut dorita. Cu cat inelul se strange mai tare, cu atat balansul scaunului este mai scazut, si viceversa.', 'Acest mod activ de sedere ajuta la o circulatie in parametrii optimi si intareste muschii spatelui. Inelul rotativ determina gradul de miscare al suprafetei de sezut dorita. Cu cat inelul se strange mai tare, cu atat balansul scaunului este mai scazut, si viceversa.
Dimensiunea scaunului: latime 44cm. si suprafata de sezut de 30cm. lungime.

De ce un scaun ergonomic tip sa?
- Forma ergonomica asigura o pozitie sanatoasa a spatelui in timp ce picioarele sunt bine asezate pe podea
- Intareste muschii dorsali prevenind astfel durerile de spate
- Forma de sa este special conceputa pentru a asigura o pozitie naturala de S a coloanei si in acelasi timp o pozitie mult mai relaxata a corpului in general
- Este prevazut cu role pivotante care dau usurinta in mobilitate, oferind astfel libertate de miscare
- Designul special usureaza apropierea de pacient sau masa de lucru
- Pozitia pe scaunul sa reduce durerile de gat si de umeri generate de scaunele obisnuite
- Au structura si cadru puternic.', 'https://markomed.ro/wp-content/uploads/2017/09/Main-16.jpg', true),
  ('score-jumper-tip-balans-cu-suport-lombar', 'Jumper tip balans cu suport lombar', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Doriti o pozitie confortabila pe scaun in timp ce lucrati? Optati pentru scaunul ergonomic tip sa Amazone sau Jumper in varianta tip balans cu suport lombar. Acest scaun are o structura anatomica care asigura o postura sanatoasa si relaxata a spatelui.', 'Doriti o pozitie confortabila pe scaun in timp ce lucrati? Optati pentru scaunul ergonomic tip sa Amazone sau Jumper in varianta tip balans cu suport lombar. Acest scaun are o structura anatomica care asigura o postura sanatoasa si relaxata a spatelui.
Mecanismul tip balans va permite sa va „echilibrati” pentru a obtine o pozitie activa de sedere ajutand astfel la o circulatie in parametrii optimi. In plus, va antrenati spatele si muschii abdominali. Un antrenament ergonomic in timp ce va desfasurati activatile din sezut. Suportul lombar (cu posibilitatea de ajustare de 5 cm.) ofera sustinere pentru partea inferioara a spatelui oferind un moment de relaxare in timpul activitatilor zilnice.
Dimensiunea scaunului: latime 44cm. si suprafata de sezut de 30cm. lungime.

De ce un scaun ergonomic tip sa?
- Forma ergonomica asigura o pozitie sanatoasa a spatelui in timp ce picioarele sunt bine asezate pe podea
- Intareste muschii dorsali prevenind astfel durerile de spate
- Forma de sa este special conceputa pentru a asigura o pozitie naturala de S a coloanei si in acelasi timp o pozitie mult mai relaxata a corpului in general
- Este prevazut cu role pivotante care dau usurinta in mobilitate, oferind astfel libertate de miscare
- Designul special usureaza apropierea de pacient sau masa de lucru
- Pozitia pe scaunul sa reduce durerile de gat si de umeri generate de scaunele obisnuite
- Au structura si cadru puternic.', 'https://markomed.ro/wp-content/uploads/2017/09/Main-17.jpg', true),
  ('score-amazone', 'Amazone', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaunul tip sa Amazone are o structura anatomica care asigura o postura sanatoasa si relaxata a spatelui. Se poate achizitiona si in varianta cu tapiterie fara cusaturi, special conceputa pentru mediile in care igiena este primordiala.', 'Scaunul tip sa Amazone are o structura anatomica care asigura o postura sanatoasa si relaxata a spatelui. Se poate achizitiona si in varianta cu tapiterie fara cusaturi, special conceputa pentru mediile in care igiena este primordiala.
Reglare pe inaltime in varianta standard 57-76 cm. (scaunul este disponibil si in variante cu tija mai lunga).
Dimensiunea scaunului: latime 34cm. si suprafata de sezut de 30cm. lungime.

De ce un scaun ergonomic tip sa?
- Forma ergonomica asigura o pozitie sanatoasa a spatelui in timp ce picioarele sunt bine asezate pe podea
- Intareste muschii dorsali prevenind astfel durerile de spate
- Forma de sa este special conceputa pentru a asigura o pozitie naturala de S a coloanei si in acelasi timp o pozitie mult mai relaxata a corpului in general
- Este prevazut cu role pivotante care dau usurinta in mobilitate, oferind astfel libertate de miscare
- Designul special usureaza apropierea de pacient sau masa de lucru
- Pozitia pe scaunul sa reduce durerile de gat si de umeri generate de scaunele obisnuite
- Au structura si cadru puternic.', 'https://markomed.ro/wp-content/uploads/2017/09/Main-10.jpg', true),
  ('score-amazone-cu-spatar', 'Amazone cu spatar', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaunul tip sa Amazone are o structura anatomica care asigura o postura sanatoasa si relaxata a spatelui. Scaunul tip sa Amazone este o varianta mai ingusta decat Jumper-ul si este disponibil pentru diferite inaltimi). Pentru un suport suplimentar, acest scaun tip sa este conceput si cu spatar.', 'Scaunul tip sa Amazone are o structura anatomica care asigura o postura sanatoasa si relaxata a spatelui. Scaunul tip sa Amazone este o varianta mai ingusta decat Jumper-ul si este disponibil pentru diferite inaltimi). Pentru un suport suplimentar, acest scaun tip sa este conceput si cu spatar. Se poate achizitiona si in varianta cu tapiterie fara cusaturi, special conceputa pentru mediile in care igiena este primordiala.
Reglare pe inaltime in varianta standard 60-79 cm. Dimensiunea scaunului: latime 34cm. si suprafata de sezut de 30cm. lungime.

De ce un scaun ergonomic tip sa?
- Forma ergonomica asigura o pozitie sanatoasa a spatelui in timp ce picioarele sunt bine asezate pe podea
- Intareste muschii dorsali prevenind astfel durerile de spate
- Forma de sa este special conceputa pentru a asigura o pozitie naturala de S a coloanei si in acelasi timp o pozitie mult mai relaxata a corpului in general
- Este prevazut cu role pivotante care dau usurinta in mobilitate, oferind astfel libertate de miscare
- Designul special usureaza apropierea de pacient sau masa de lucru
- Pozitia pe scaunul sa reduce durerile de gat si de umeri generate de scaunele obisnuite
- Au structura si cadru puternic.', 'https://markomed.ro/wp-content/uploads/2017/09/Main-11.jpg', true),
  ('score-amazone-tip-balans', 'Amazone tip balans', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaunul tip sa Amazone are o structura anatomica care asigura o postura sanatoasa si relaxata a spatelui. Mecanismul tip balans ofera posibilitatea de a se deplasa suprafata de sezut in aceeasi directie cu utilizatorul.', 'Scaunul tip sa Amazone are o structura anatomica care asigura o postura sanatoasa si relaxata a spatelui. Mecanismul tip balans ofera posibilitatea de a se deplasa suprafata de sezut in aceeasi directie cu utilizatorul.
Acest mod activ de sedere ajuta la o circulatie in parametrii optimi si intareste muschii spatelui. Inelul rotativ determina gradul de miscare al suprafetei de sezut dorita. Cu cat inelul se strange mai tare, cu atat balansul scaunului este mai scazut, si viceversa.
Dimensiunea scaunului: latime 34cm. si suprafata de sezut de 30cm. lungime.

De ce un scaun ergonomic tip sa?
- Forma ergonomica asigura o pozitie sanatoasa a spatelui in timp ce picioarele sunt bine asezate pe podea
- Intareste muschii dorsali prevenind astfel durerile de spate
- Forma de sa este special conceputa pentru a asigura o pozitie naturala de S a coloanei si in acelasi timp o pozitie mult mai relaxata a corpului in general
- Este prevazut cu role pivotante care dau usurinta in mobilitate, oferind astfel libertate de miscare
- Designul special usureaza apropierea de pacient sau masa de lucru
- Pozitia pe scaunul sa reduce durerile de gat si de umeri generate de scaunele obisnuite
- Au structura si cadru puternic.', 'https://markomed.ro/wp-content/uploads/2017/09/Main-12.jpg', true),
  ('score-amazone-tip-balans-cu-suport-lombar', 'Amazone tip balans cu suport lombar', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Doriti o pozitie confortabila pe scaun in timp ce lucrati? Optati pentru scaunul ergonomic tip sa Amazone sau Jumper in varianta tip balans cu suport lombar. Acest scaun are o structura anatomica care asigura o postura sanatoasa si relaxata a spatelui.', 'Doriti o pozitie confortabila pe scaun in timp ce lucrati? Optati pentru scaunul ergonomic tip sa Amazone sau Jumper in varianta tip balans cu suport lombar. Acest scaun are o structura anatomica care asigura o postura sanatoasa si relaxata a spatelui.
Mecanismul tip balans va permite sa va „echilibrati” pentru a obtine o pozitie activa de sedere ajutand astfel la o circulatie in parametrii optimi. In plus, va antrenati spatele si muschii abdominali. Un antrenament ergonomic in timp ce va desfasurati activatile din sezut. Suportul lombar (cu posibilitatea de ajustare de 5 cm.) ofera sustinere pentru partea inferioara a spatelui oferind un moment de relaxare in timpul activitatilor zilnice.
Dimensiunea scaunului: latime 34cm. si suprafata de sezut de 30cm. lungime.

De ce un scaun ergonomic tip sa?
- Forma ergonomica asigura o pozitie sanatoasa a spatelui in timp ce picioarele sunt bine asezate pe podea
- Intareste muschii dorsali prevenind astfel durerile de spate
- Forma de sa este special conceputa pentru a asigura o pozitie naturala de S a coloanei si in acelasi timp o pozitie mult mai relaxata a corpului in general
- Este prevazut cu role pivotante care dau usurinta in mobilitate, oferind astfel libertate de miscare
- Designul special usureaza apropierea de pacient sau masa de lucru
- Pozitia pe scaunul sa reduce durerile de gat si de umeri generate de scaunele obisnuite
- Au structura si cadru puternic.', 'https://markomed.ro/wp-content/uploads/2017/09/Main-13.jpg', true),
  ('score-medical-6360', 'Medical 6360', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Medical 6360 este un scaun Score confortabil cu forma ergonomica prevazut cu nisa pentru coapse pentru a preveni stagnarea circulatiei sangvine. Scaunul Medical 6360 este prevazut cu un suport multifunctional 360° care poate fi utilizat atat ca spatar rotativ, cat si ca o cotiera.', 'Medical 6360 este un scaun Score confortabil cu forma ergonomica prevazut cu nisa pentru coapse pentru a preveni stagnarea circulatiei sangvine. Scaunul Medical 6360 este prevazut cu un suport multifunctional 360° care poate fi utilizat atat ca spatar rotativ, cat si ca o cotiera. Suportul 360° se poate roti 360 de grade in jurul suprafetei de sezut. acest suport este foarte practic pentru ca poate fi folosit atat ca suport pentru maini atunci cand este nevoie, cat si ca spatar. Scaunele Medical 6360 si Medical 6260 sunt ideale pentru asistenele medicale (din domeniul dentar sau chirurgical de exemplu). Scaunul Medical 6360 poate fi tapitat in varianta Stamskin sau PUxx (piele artificiala). Tapiteria PUxx este unica pentru ca o puteti curata cu dezinfectanti care contin alcool, clor sau amoniac. aceasta tapiterie este ideala pentru locurile de munca cu cerinte stricte privind igiena.
Ajustare inaltime 57-76 cm.
Inaltimea suprafetei de lucru 80-90 cm.
Scaun ergonomic rotund cu diametrul de 40 cm.
Suport rotativ 360° pentru spate/brate

De ce un scaun medical Score?
- gama de scaune medicale Score este special concepută pentru a fi utilizate în spitale, clinici sau cabinete medicale
- categoria de scaune medicale este de obicei prevazuta cu cotiere si spatare speciale
- toate modelele de scaune pot fi prevazute cu dispozitiv de ajustare a inaltimii cu ajutorul picioarelor pentru situatiile in care nu se poate ajusta inaltimea scaunului cu ajutorul mainilor din motive de sterilitate
- tapițeria are proprietăți antibacteriene, este rezistentă la apă și la ardere.', 'https://markomed.ro/wp-content/uploads/2017/09/Main-9.jpg', true),
  ('score-medical-6321', 'Medical 6321', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Medical 6321 este un scaun Score confortabil cu forma ergonomica prevazut cu nisa pentru coapse pentru a preveni stagnarea circulatiei sangvine. Puteti regla cu usurinta spatarul in functie de inaltimea si unghiul dorit.', 'Medical 6321 este un scaun Score confortabil cu forma ergonomica prevazut cu nisa pentru coapse pentru a preveni stagnarea circulatiei sangvine. Puteti regla cu usurinta spatarul in functie de inaltimea si unghiul dorit. Medical 6321 poate fi tapitat in varianta Stamskin sau PUxx (piele artificiala). Tapiteria PUxx este unica pentru ca o puteti curata cu dezinfectanti care contin alcool, clor sau amoniac. aceasta tapiterie este ideala pentru locurile de munca cu cerinte stricte privind igiena.
Ajustare inaltime 56-75 cm.
Inaltimea suprafetei de lucru 80-90 cm.
Scaun ergonomic rotund cu diametrul de 40 cm.

De ce un scaun medical Score?
- gama de scaune medicale Score este special concepută pentru a fi utilizate în spitale, clinici sau cabinete medicale
- categoria de scaune medicale este de obicei prevazuta cu cotiere si spatare speciale
- toate modelele de scaune pot fi prevazute cu dispozitiv de ajustare a inaltimii cu ajutorul picioarelor pentru situatiile in care nu se poate ajusta inaltimea scaunului cu ajutorul mainilor din motive de sterilitate
- tapițeria are proprietăți antibacteriene, este rezistentă la apă și la ardere.', 'https://markomed.ro/wp-content/uploads/2017/09/Main-8.jpg', true)
on conflict (slug) do nothing;
