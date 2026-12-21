-- Import: produsele medicale Score de pe site-ul producătorului, https://scoreseating.nl (49 produse). Toate la ofertă.
-- Rulează după 0001–0004. Poate fi rulat din nou fără duplicate (suprascrie nume, descrieri și imagini).

insert into public.branduri (nume, slug) values ('Score', 'score') on conflict (slug) do nothing;
update public.branduri set descriere = $t$Score produce scaune ergonomice pentru medici, asistenți și personal de laborator, pentru cabinete dentare, clinici și spitale.

Scaunele tip șa (Jumper și Amazone) sunt gândite pentru o poziție naturală a coloanei și pentru libertate de mișcare, cu rotile pivotante și o structură puternică. Modelele medicale au nișă pentru coapse, tapițerie ușor de dezinfectat și, la cerere, reglarea înălțimii cu piciorul pentru situații în care sterilitatea nu permite folosirea mâinilor.$t$ where slug = 'score' and descriere is null;

insert into public.produse (slug, nume, brand_id, tip, descriere_scurta, descriere, imagine_url, publicat) values
  ('score-activo', 'Activo', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun tip șa Score Activo. Șezut activ și confortabil; Stimulează o postură dinamică; Mecanism Score Balance.', 'Scaun tip șa Score Activo. Șezut activ și confortabil; Stimulează o postură dinamică; Mecanism Score Balance.

Caracteristici:
- Șezut activ și confortabil
- Stimulează o postură dinamică
- Mecanism Score Balance
- Potrivit pentru utilizare îndelungată
- Tapițerie Alcantara® cu aderență sporită', 'https://scoreseating.nl/media/bxmhljje/activo-b-alcantara-black-1.png', true),
  ('score-activo-polo', 'Activo Polo', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun tip șa Score Activo Polo. Postură activă, dinamică; Bază Flexbase cu libertate de mișcare controlată; Șezut Activo pentru confort de durată.', 'Scaun tip șa Score Activo Polo. Postură activă, dinamică; Bază Flexbase cu libertate de mișcare controlată; Șezut Activo pentru confort de durată.

Caracteristici:
- Postură activă, dinamică
- Bază Flexbase cu libertate de mișcare controlată
- Șezut Activo pentru confort de durată
- Tapițerie Alcantara® cu aderență sporită
- Potrivit pentru diverse locuri de muncă', 'https://scoreseating.nl/media/odhb25jw/activo-f-alcantara-black-polo-1.png', true),
  ('score-amazone', 'Amazone', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun tip șa Score Amazone. Șezut mai îngust; Postură activă; Compact.', 'Scaun tip șa Score Amazone. Șezut mai îngust; Postură activă; Compact.

Caracteristici:
- Șezut mai îngust
- Postură activă
- Compact
- Mai multe tapițerii și culori
- Pentru acasă, birou și spații medicale', 'https://scoreseating.nl/media/uuihlpyt/amazone-f-stamskin-ochre-yellow-1.png', true),
  ('score-amazone-cu-spatar', 'Amazone cu suport lombar', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun tip șa Score Amazone cu suport lombar. Șezut mai îngust; Cu suport lombar; Postură activă.', 'Scaun tip șa Score Amazone cu suport lombar. Șezut mai îngust; Cu suport lombar; Postură activă.

Caracteristici:
- Șezut mai îngust
- Cu suport lombar
- Postură activă
- Compact
- Mai multe tapițerii și culori
- Pentru acasă, birou și spații medicale', 'https://scoreseating.nl/media/dbgi3bnl/amazone-t-lumbar-support-stamskin-black-1.png', true),
  ('score-amazone-tip-balans', 'Amazone Balance', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun tip șa Score Amazone Balance. Șezut mai îngust; Cu mecanism Balance; Postură activă.', 'Scaun tip șa Score Amazone Balance. Șezut mai îngust; Cu mecanism Balance; Postură activă.

Caracteristici:
- Șezut mai îngust
- Cu mecanism Balance
- Postură activă
- Compact
- Mai multe tapițerii și culori', 'https://scoreseating.nl/media/o30nhygw/amazone-b-stamskin-capri-blue-1.png', true),
  ('score-amazone-tip-balans-cu-suport-lombar', 'Amazone Balance cu suport lombar reglabil', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun tip șa Score Amazone Balance cu suport lombar reglabil. Șezut mai îngust; Cu mecanism Balance; Cu suport lombar reglabil.', 'Scaun tip șa Score Amazone Balance cu suport lombar reglabil. Șezut mai îngust; Cu mecanism Balance; Cu suport lombar reglabil.

Caracteristici:
- Șezut mai îngust
- Cu mecanism Balance
- Cu suport lombar reglabil
- Postură activă
- Compact
- Mai multe tapițerii și culori', 'https://scoreseating.nl/media/vgdp0zim/amazone-balance-lumbar-support-stamskin-burgundy-red-1.png', true),
  ('score-jumper', 'Jumper', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun tip șa Score Jumper. Șezut mai lat; Favorizează o postură activă; Igienic.', 'Scaun tip șa Score Jumper. Șezut mai lat; Favorizează o postură activă; Igienic.

Caracteristici:
- Șezut mai lat
- Favorizează o postură activă
- Igienic
- Disponibil în mai multe culori', 'https://scoreseating.nl/media/0njjb5qe/jumper-f-stamskin-dark-blue-1.png', true),
  ('score-jumper-cu-spatar', 'Jumper cu suport lombar', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun tip șa Score Jumper cu suport lombar. Șezut mai lat; Favorizează o postură activă; Pentru acasă și birou.', 'Scaun tip șa Score Jumper cu suport lombar. Șezut mai lat; Favorizează o postură activă; Pentru acasă și birou.

Caracteristici:
- Șezut mai lat
- Favorizează o postură activă
- Pentru acasă și birou
- Cu suport lombar
- Tapițerii igienice
- Disponibil în mai multe culori', 'https://scoreseating.nl/media/pulbqnqt/jumper-t-lumbar-support-stamskin-forest-green-1.png', true),
  ('score-jumper-tip-balans', 'Jumper Balance', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun tip șa Score Jumper Balance. Șezut mai lat; Favorizează o postură activă; Cu mecanism Balance.', 'Scaun tip șa Score Jumper Balance. Șezut mai lat; Favorizează o postură activă; Cu mecanism Balance.

Caracteristici:
- Șezut mai lat
- Favorizează o postură activă
- Cu mecanism Balance
- Pentru acasă și birou
- Igienic
- Disponibil în mai multe culori', 'https://scoreseating.nl/media/pfjd1ev0/jumper-b-stamskin-pink-orchid-1.png', true),
  ('score-jumper-tip-balans-cu-suport-lombar', 'Jumper Balance cu suport lombar reglabil', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun tip șa Score Jumper Balance cu suport lombar reglabil. Șezut mai lat; Favorizează o postură activă; Cu suport lombar reglabil.', 'Scaun tip șa Score Jumper Balance cu suport lombar reglabil. Șezut mai lat; Favorizează o postură activă; Cu suport lombar reglabil.

Caracteristici:
- Șezut mai lat
- Favorizează o postură activă
- Cu suport lombar reglabil
- Disponibil în mai multe culori
- Cu mecanism Balance', 'https://scoreseating.nl/media/y0dj23hz/jumper-balance-lumbar-support-stamskin-black-1.png', true),
  ('score-barrage-jumper', 'Barrage Jumper', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun tip șa Score Barrage Jumper. Cu suport lombar și cotiere; Reduce solicitarea umerilor și gâtului; Bază din aluminiu de 67 cm, foarte stabilă.', 'Scaun tip șa Score Barrage Jumper. Cu suport lombar și cotiere; Reduce solicitarea umerilor și gâtului; Bază din aluminiu de 67 cm, foarte stabilă.

Caracteristici:
- Cu suport lombar și cotiere
- Reduce solicitarea umerilor și gâtului
- Bază din aluminiu de 67 cm, foarte stabilă
- Unghi de șezut reglabil
- Șezut lat Jumper', 'https://scoreseating.nl/media/1xhngmip/barrage-jumper-t-stamskin-capri-blue-1.png', true),
  ('score-amazone-naadloos-gestoffeerd', 'Amazone fără cusături', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun tip șa Score Amazone fără cusături. Șezut mai îngust; Favorizează o postură activă; Tapițerie igienică fără cusături.', 'Scaun tip șa Score Amazone fără cusături. Șezut mai îngust; Favorizează o postură activă; Tapițerie igienică fără cusături.

Caracteristici:
- Șezut mai îngust
- Favorizează o postură activă
- Tapițerie igienică fără cusături
- Ideal pentru medii medicale
- Două tipuri de tapițerie
- Disponibil în mai multe culori', 'https://scoreseating.nl/media/3jrnvzuh/amazone-f-stamskin-black-seamless-1.png', true),
  ('score-amazone-met-lendensteun-naadloos-gestoffeerd', 'Amazone cu suport lombar fără cusături', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun tip șa Score Amazone cu suport lombar fără cusături. Șezut mai îngust; Cu suport lombar; Favorizează o postură activă.', 'Scaun tip șa Score Amazone cu suport lombar fără cusături. Șezut mai îngust; Cu suport lombar; Favorizează o postură activă.

Caracteristici:
- Șezut mai îngust
- Cu suport lombar
- Favorizează o postură activă
- Tapițerii igienice, fără cusături
- Disponibil în mai multe culori', 'https://scoreseating.nl/media/lwrk1wug/amazone-t-lumbar-support-stamskin-blush-seamless-1.png', true),
  ('score-amazone-balance-naadloos-gestoffeerd', 'Amazone Balance fără cusături', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun tip șa Score Amazone Balance fără cusături. Șezut mai îngust; Tapițerie fără cusături; Favorizează o postură activă.', 'Scaun tip șa Score Amazone Balance fără cusături. Șezut mai îngust; Tapițerie fără cusături; Favorizează o postură activă.

Caracteristici:
- Șezut mai îngust
- Tapițerie fără cusături
- Favorizează o postură activă
- Cu mecanism Balance
- Pentru medii cu cerințe de igienă
- Disponibil în mai multe culori', 'https://scoreseating.nl/media/dk3ikhvz/amazone-b-stamskin-capri-blue-seamless-1.png', true),
  ('score-amazone-balance-met-verstelbare-lendensteun-naadloos-gestoffeerd', 'Amazone Balance cu suport lombar reglabil fără cusături', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun tip șa Score Amazone Balance cu suport lombar reglabil fără cusături. Șezut mai îngust; Cu mecanism Balance; Tapițerie fără cusături.', 'Scaun tip șa Score Amazone Balance cu suport lombar reglabil fără cusături. Șezut mai îngust; Cu mecanism Balance; Tapițerie fără cusături.

Caracteristici:
- Șezut mai îngust
- Cu mecanism Balance
- Tapițerie fără cusături
- Cu suport lombar reglabil
- Favorizează o postură activă', 'https://scoreseating.nl/media/eabjsn0m/amazone-balance-lumbar-support-stamskin-seamless-anthracite-1.png', true),
  ('score-jumper-naadloos-gestoffeerd', 'Jumper fără cusături', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun tip șa Score Jumper fără cusături. Șezut mai lat; Favorizează o postură activă; Tapițerie igienică fără cusături.', 'Scaun tip șa Score Jumper fără cusături. Șezut mai lat; Favorizează o postură activă; Tapițerie igienică fără cusături.

Caracteristici:
- Șezut mai lat
- Favorizează o postură activă
- Tapițerie igienică fără cusături
- Ideal pentru medii medicale
- Două tipuri de tapițerie
- Disponibil în mai multe culori', 'https://scoreseating.nl/media/4vijrp4h/jumper-f-stamskin-dark-blue-seamless-1.png', true),
  ('score-jumper-met-lendensteun-naadloos-gestoffeerd', 'Jumper cu suport lombar fără cusături', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun tip șa Score Jumper cu suport lombar fără cusături. Șezut mai lat; Favorizează o postură activă; Cu suport lombar.', 'Scaun tip șa Score Jumper cu suport lombar fără cusături. Șezut mai lat; Favorizează o postură activă; Cu suport lombar.

Caracteristici:
- Șezut mai lat
- Favorizează o postură activă
- Cu suport lombar
- Tapițerie igienică fără cusături
- Ideal pentru medii medicale
- Două tipuri de tapițerie
- Disponibil în mai multe culori', 'https://scoreseating.nl/media/5vndbos2/jumper-t-lumbar-support-stamskin-taupe-seamless-seamless-1.png', true),
  ('score-jumper-balance-naadloos-gestoffeerd', 'Jumper Balance fără cusături', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun tip șa Score Jumper Balance fără cusături. Șezut mai lat; Favorizează o postură activă; Tapițerie igienică fără cusături.', 'Scaun tip șa Score Jumper Balance fără cusături. Șezut mai lat; Favorizează o postură activă; Tapițerie igienică fără cusături.

Caracteristici:
- Șezut mai lat
- Favorizează o postură activă
- Tapițerie igienică fără cusături
- Ideal pentru medii medicale
- Disponibil în mai multe culori
- Cu mecanism Balance', 'https://scoreseating.nl/media/jzcbtudg/jumper-b-stamskin-dutch-orange-seamless-1.png', true),
  ('score-jumper-balance-met-verstelbare-lendensteun-naadloos-gestoffeerd', 'Jumper Balance cu suport lombar reglabil fără cusături', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun tip șa Score Jumper Balance cu suport lombar reglabil fără cusături. Șezut mai lat; Favorizează o postură activă; Cu suport lombar reglabil.', 'Scaun tip șa Score Jumper Balance cu suport lombar reglabil fără cusături. Șezut mai lat; Favorizează o postură activă; Cu suport lombar reglabil.

Caracteristici:
- Șezut mai lat
- Favorizează o postură activă
- Cu suport lombar reglabil
- Tapițerie fără cusături
- Pentru medii cu cerințe de igienă
- Disponibil în mai multe culori
- Cu mecanism Balance', 'https://scoreseating.nl/media/b4cjhe3n/jumper-balance-lumbar-support-stamskin-seamless-forest-green-1.png', true),
  ('score-polo-amazone', 'Polo Amazone', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun tip șa Score Polo Amazone. Postură activă, dinamică; Ușor și compact; Bază Flex rotativă 360°.', 'Scaun tip șa Score Polo Amazone. Postură activă, dinamică; Ușor și compact; Bază Flex rotativă 360°.

Caracteristici:
- Postură activă, dinamică
- Ușor și compact
- Bază Flex rotativă 360°
- Cu șezut mai lat sau mai îngust
- Reglabil pe înălțime
- Diverse culori și tapițerii
- Se potrivește în orice spațiu
- Ușor de mutat și depozitat', 'https://scoreseating.nl/media/jynkkxaf/amazone-flex-petrol-fl166-polo-alu-1.png', true),
  ('score-polo-jumper', 'Polo Jumper', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun tip șa Score Polo Jumper. Postură activă, dinamică; Ușor și compact; Bază Flex rotativă 360°.', 'Scaun tip șa Score Polo Jumper. Postură activă, dinamică; Ușor și compact; Bază Flex rotativă 360°.

Caracteristici:
- Postură activă, dinamică
- Ușor și compact
- Bază Flex rotativă 360°
- Cu șezut mai lat sau mai îngust
- Reglabil pe înălțime
- Diverse culori și tapițerii
- Se potrivește în orice spațiu
- Ușor de mutat și depozitat', 'https://scoreseating.nl/media/bvnh3zf1/jumper-trevira-red-d17-polo-alu-1.png', true),
  ('score-jumper-balance-alba', 'Jumper Balance Alba', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun tip șa Score Jumper Balance Alba. Șezut mai lat; Favorizează o postură activă; Cu mecanism Balance.', 'Scaun tip șa Score Jumper Balance Alba. Șezut mai lat; Favorizează o postură activă; Cu mecanism Balance.

Caracteristici:
- Șezut mai lat
- Favorizează o postură activă
- Cu mecanism Balance
- Igienic
- Disponibil în mai multe culori', 'https://scoreseating.nl/media/kpsnrsqe/jumper-balance-stamskin-capri-blue-alu-base-1.png', true),
  ('score-amazone-balance-alba', 'Amazone Balance Alba', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun tip șa Score Amazone Balance Alba. Șezut mai îngust; Cu mecanism Balance; Postură activă.', 'Scaun tip șa Score Amazone Balance Alba. Șezut mai îngust; Cu mecanism Balance; Postură activă.

Caracteristici:
- Șezut mai îngust
- Cu mecanism Balance
- Postură activă
- Compact
- Mai multe tapițerii și culori', 'https://scoreseating.nl/media/3vcfgrog/amazone-balance-stamskin-capri-blue-white-base-1.png', true),
  ('score-medical-6100', 'Medical 6100', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun medical Score Medical 6100. Pentru medii medicale; Ușor de curățat; Confortabil și durabil.', 'Scaun medical Score Medical 6100. Pentru medii medicale; Ușor de curățat; Confortabil și durabil.

Caracteristici:
- Pentru medii medicale
- Ușor de curățat
- Confortabil și durabil
- Materiale rezistente la uzură
- Două tipuri de tapițerie
- Disponibil în mai multe culori', 'https://scoreseating.nl/media/3elcuzeb/medical-6100-stamskin-k89-dark-blue.png', true),
  ('score-medical-6100-balance', 'Medical 6100 Balance', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun medical Score Medical 6100 Balance. Pentru medii medicale; Ușor de curățat; Cu mecanism Balance.', 'Scaun medical Score Medical 6100 Balance. Pentru medii medicale; Ușor de curățat; Cu mecanism Balance.

Caracteristici:
- Pentru medii medicale
- Ușor de curățat
- Cu mecanism Balance
- Confortabil și durabil
- Materiale rezistente la uzură
- Două tipuri de tapițerie
- Disponibil în mai multe culori', 'https://scoreseating.nl/media/y0gh1s41/medical-6100-b-stamskin-dark-blue-1.png', true),
  ('score-medical-6101', 'Medical 6101', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun medical Score Medical 6101. Pentru medii medicale; Ușor de curățat; Pentru posturi de lucru înalte.', 'Scaun medical Score Medical 6101. Pentru medii medicale; Ușor de curățat; Pentru posturi de lucru înalte.

Caracteristici:
- Pentru medii medicale
- Ușor de curățat
- Pentru posturi de lucru înalte
- Confortabil și durabil
- Materiale rezistente la uzură
- Două tipuri de tapițerie
- Disponibil în mai multe culori', 'https://scoreseating.nl/media/clvlsiyf/medical-6101-stamskin-dark-blue-40-cm-seat.png', true),
  ('score-medical-6101-balance', 'Medical 6101 Balance', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun medical Score Medical 6101 Balance. Pentru medii medicale; Ușor de curățat; Cu mecanism Balance.', 'Scaun medical Score Medical 6101 Balance. Pentru medii medicale; Ușor de curățat; Cu mecanism Balance.

Caracteristici:
- Pentru medii medicale
- Ușor de curățat
- Cu mecanism Balance
- Confortabil și durabil
- Materiale rezistente la uzură
- Două tipuri de tapițerie
- Disponibil în mai multe culori', 'https://scoreseating.nl/media/smbnl2ie/medical-6101-b-stamskin-dark-blue-1.png', true),
  ('score-medical-6211', 'Medical 6211', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun medical Score Medical 6211. Pentru medii medicale; Ușor de curățat; Cu spătar.', 'Scaun medical Score Medical 6211. Pentru medii medicale; Ușor de curățat; Cu spătar.

Caracteristici:
- Pentru medii medicale
- Ușor de curățat
- Cu spătar
- Confortabil și durabil
- Materiale rezistente la uzură
- Două tipuri de tapițerie
- Disponibil în mai multe culori', 'https://scoreseating.nl/media/nqjk12eh/medical-6211-t-stamskin-dark-blue-1.png', true),
  ('score-medical-6211-balance', 'Medical 6211 Balance', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun medical Score Medical 6211 Balance. Pentru medii medicale; Ușor de curățat; Cu mecanism Balance.', 'Scaun medical Score Medical 6211 Balance. Pentru medii medicale; Ușor de curățat; Cu mecanism Balance.

Caracteristici:
- Pentru medii medicale
- Ușor de curățat
- Cu mecanism Balance
- Confortabil și durabil
- Materiale rezistente la uzură
- Două tipuri de tapițerie
- Disponibil în mai multe culori', 'https://scoreseating.nl/media/ahkogs4w/medical-6211-balance-black-1.png', true),
  ('score-medical-6311-ergo-shape-balance', 'Medical 6311 ergo shape Balance', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun medical Score Medical 6311 ergo shape Balance. Pentru medii medicale; Ușor de curățat; Cu mecanism Balance.', 'Scaun medical Score Medical 6311 ergo shape Balance. Pentru medii medicale; Ușor de curățat; Cu mecanism Balance.

Caracteristici:
- Pentru medii medicale
- Ușor de curățat
- Cu mecanism Balance
- Confortabil și durabil
- Materiale rezistente la uzură
- Două tipuri de tapițerie
- Disponibil în mai multe culori', 'https://scoreseating.nl/media/epinsymz/medical-6311-balance-puxx-dark-blue-1.png', true),
  ('score-medical-6221', 'Medical 6221', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun medical Score Medical 6221. Pentru medii medicale; Ușor de curățat; Cu spătar în formă de semilună.', 'Scaun medical Score Medical 6221. Pentru medii medicale; Ușor de curățat; Cu spătar în formă de semilună.

Caracteristici:
- Pentru medii medicale
- Ușor de curățat
- Cu spătar în formă de semilună
- Confortabil și durabil
- Materiale rezistente la uzură
- Două tipuri de tapițerie
- Disponibil în mai multe culori', 'https://scoreseating.nl/media/xaodcb4u/medical-6221-stamskin-burgundy-1.png', true),
  ('score-medical-6300-ergo-shape', 'Medical 6300 ergo shape', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun medical Score Medical 6300 ergo shape. Calitate superioară; Pentru medii medicale; Șezut profilat ergonomic.', 'Scaun medical Score Medical 6300 ergo shape. Calitate superioară; Pentru medii medicale; Șezut profilat ergonomic.

Caracteristici:
- Calitate superioară
- Pentru medii medicale
- Șezut profilat ergonomic
- Două tipuri de tapițerie
- Disponibil în mai multe culori
- Cu opțiuni și accesorii suplimentare', 'https://scoreseating.nl/media/xtfjis5j/medical-6300-stamskin-bicolor-zwart-taupe-1.png', true),
  ('score-medical-6300-ergo-shape-balance', 'Medical 6300 ergo shape Balance', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun medical Score Medical 6300 ergo shape Balance. Calitate superioară; Șezut ergo shape; Cu mecanism Balance.', 'Scaun medical Score Medical 6300 ergo shape Balance. Calitate superioară; Șezut ergo shape; Cu mecanism Balance.

Caracteristici:
- Calitate superioară
- Șezut ergo shape
- Cu mecanism Balance
- Două tipuri de tapițerie
- Disponibil în mai multe culori
- Pentru medii medicale', 'https://scoreseating.nl/media/qjxlxred/medical-6300-balance-stamskin-bicolor-forest-green-taupe-1.png', true),
  ('score-medical-6301-ergo-shape', 'Medical 6301 ergo shape', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun medical Score Medical 6301 ergo shape. Calitate superioară; Mai înalt decât Medical 6300 ergo shape; Pentru medii medicale.', 'Scaun medical Score Medical 6301 ergo shape. Calitate superioară; Mai înalt decât Medical 6300 ergo shape; Pentru medii medicale.

Caracteristici:
- Calitate superioară
- Mai înalt decât Medical 6300 ergo shape
- Pentru medii medicale
- Șezut ergo shape
- Două tipuri de tapițerie
- Disponibil în mai multe culori', 'https://scoreseating.nl/media/2cen5a1z/medical-6301-stamskin-bicolor-dark-blue-taupe-1.png', true),
  ('score-medical-6301-ergo-shape-balance', 'Medical 6301 ergo shape Balance', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun medical Score Medical 6301 ergo shape Balance. Calitate superioară; Interval de înălțime mai mare; Șezut ergo shape.', 'Scaun medical Score Medical 6301 ergo shape Balance. Calitate superioară; Interval de înălțime mai mare; Șezut ergo shape.

Caracteristici:
- Calitate superioară
- Interval de înălțime mai mare
- Șezut ergo shape
- Cu mecanism Balance
- Două tipuri de tapițerie
- Disponibil în mai multe culori
- Pentru medii medicale', 'https://scoreseating.nl/media/x12hqhid/2-medical-6301-balance-stamskin-bicolor-forest-green-taupe-3.png', true),
  ('score-medical-6311-ergo-shape', 'Medical 6311 ergo shape', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun medical Score Medical 6311 ergo shape. Șezut profilat ergonomic; Cu spătar; Pentru medii medicale.', 'Scaun medical Score Medical 6311 ergo shape. Șezut profilat ergonomic; Cu spătar; Pentru medii medicale.

Caracteristici:
- Șezut profilat ergonomic
- Cu spătar
- Pentru medii medicale
- Confort sporit
- Două tipuri de tapițerie
- Disponibil în mai multe culori', 'https://scoreseating.nl/media/wypl0wcn/medical-6311-stamskin-bicolor-dutch-orange-taupe-1.png', true),
  ('score-medical-6321', 'Medical 6321 ergo shape', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun medical Score Medical 6321 ergo shape. Taburet de calitate superioară; Șezut ergo shape; Două tipuri de tapițerie.', 'Scaun medical Score Medical 6321 ergo shape. Taburet de calitate superioară; Șezut ergo shape; Două tipuri de tapițerie.

Caracteristici:
- Taburet de calitate superioară
- Șezut ergo shape
- Două tipuri de tapițerie
- Disponibil în mai multe culori
- Pentru medii medicale', 'https://scoreseating.nl/media/3gne2qus/medical-6321-stamskin-bicolor-mousegrey-black-1.png', true),
  ('score-medical-6360', 'Medical 6360 ergo shape', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun medical Score Medical 6360 ergo shape. Concept unic; Cu suport 360°; Șezut ergo shape.', 'Scaun medical Score Medical 6360 ergo shape. Concept unic; Cu suport 360°; Șezut ergo shape.

Caracteristici:
- Concept unic
- Cu suport 360°
- Șezut ergo shape
- Două tipuri de tapițerie
- Disponibil în mai multe culori
- Pentru medii medicale', 'https://scoreseating.nl/media/1byfefwe/medical-6360-stamskin-bicolor-blush-taupe-met-360-support-blush-3.png', true),
  ('score-medical-6260', 'Medical 6260', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun medical Score Medical 6260. Pentru medii medicale; Ușor de curățat; Cu suport multifuncțional 360°.', 'Scaun medical Score Medical 6260. Pentru medii medicale; Ușor de curățat; Cu suport multifuncțional 360°.

Caracteristici:
- Pentru medii medicale
- Ușor de curățat
- Cu suport multifuncțional 360°
- Confortabil și durabil
- Materiale rezistente la uzură
- Două tipuri de tapițerie
- Disponibil în mai multe culori', 'https://scoreseating.nl/media/cexe41qa/2-medical-6260-stamskin-k89-dark-blue-1.png', true),
  ('score-ergo-support', 'Ergo Support', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun pentru microchirurgie și endodonție Score Ergo Support. Pentru intervenții medicale de precizie, de durată; Spătar profilat ergonomic; Șezut ergo shape.', 'Scaun pentru microchirurgie și endodonție Score Ergo Support. Pentru intervenții medicale de precizie, de durată; Spătar profilat ergonomic; Șezut ergo shape.

Caracteristici:
- Pentru intervenții medicale de precizie, de durată
- Spătar profilat ergonomic
- Șezut ergo shape
- Unghi de șezut reglabil
- Comandă cu piciorul
- Tapițerie igienică, rezistentă la uzură
- Disponibil în mai multe culori', 'https://scoreseating.nl/media/l5fivfn5/ergo-support-t-armrest-6-stamskin-capriblue-1.png', true),
  ('score-vena-standaard', 'Vena Standard', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun de recoltare Score Vena Standard. Scaun compact de recoltare; Preț accesibil; Reglare pe înălțime.', 'Scaun de recoltare Score Vena Standard. Scaun compact de recoltare; Preț accesibil; Reglare pe înălțime.

Caracteristici:
- Scaun compact de recoltare
- Preț accesibil
- Reglare pe înălțime
- Picioare tip trompetă, stabile
- Materiale igienice', 'https://scoreseating.nl/media/d4smpn3r/vena-standard-stamskin-dutch-orange-k196-2-armr-vena-fixed-1.png', true),
  ('score-vena-hydro', 'Vena Hydro', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun de recoltare Score Vena Hydro. Scaun compact de recoltare; Reglare hidraulică pe înălțime; Spătar rabatabil.', 'Scaun de recoltare Score Vena Hydro. Scaun compact de recoltare; Reglare hidraulică pe înălțime; Spătar rabatabil.

Caracteristici:
- Scaun compact de recoltare
- Reglare hidraulică pe înălțime
- Spătar rabatabil
- Picioare tip trompetă, stabile
- Materiale igienice
- Scaun pentru pacient conform MDR 2017/745', 'https://scoreseating.nl/media/izmfkpuw/vena-hydro-stamskin-k189-capri-blue-2-armr-vena-multi-adjustable-pu-1.png', true),
  ('score-vena-vario', 'Vena Vario', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun de recoltare Score Vena Vario. Scaun compact de recoltare; Înălțime fixă; Picioare tip trompetă, stabile.', 'Scaun de recoltare Score Vena Vario. Scaun compact de recoltare; Înălțime fixă; Picioare tip trompetă, stabile.

Caracteristici:
- Scaun compact de recoltare
- Înălțime fixă
- Picioare tip trompetă, stabile
- Poziție Trendelenburg rapidă
- Materiale igienice
- Scaun pentru pacient conform MDR 2017/745', 'https://scoreseating.nl/media/hkann3or/phlebotomy-chair-vena-vario-stamskin-dark-blue-2-armr-m-pu-1.png', true),
  ('score-vena-vario-levant', 'Vena Vario Levant', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun de recoltare Score Vena Vario Levant. Scaun compact de recoltare; Model mobil, pe roți; Reglare hidraulică pe înălțime.', 'Scaun de recoltare Score Vena Vario Levant. Scaun compact de recoltare; Model mobil, pe roți; Reglare hidraulică pe înălțime.

Caracteristici:
- Scaun compact de recoltare
- Model mobil, pe roți
- Reglare hidraulică pe înălțime
- Spătar și suport pentru picioare acționate sincron
- Poziție Trendelenburg rapidă
- Scaun pentru pacient conform MDR 2017/745', 'https://scoreseating.nl/media/2sogji3f/vena-vario-levant-stamskin-k258-taupe-2-armr-vena-multi-adjustable-1.png', true),
  ('score-vena-vario-levant-op-zuil', 'Vena Vario Levant pe coloană', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun de recoltare Score Vena Vario Levant pe coloană. Scaun compact de recoltare; Bază tip coloană Ø 72 cm, stabilă; Reglare hidraulică pe înălțime.', 'Scaun de recoltare Score Vena Vario Levant pe coloană. Scaun compact de recoltare; Bază tip coloană Ø 72 cm, stabilă; Reglare hidraulică pe înălțime.

Caracteristici:
- Scaun compact de recoltare
- Bază tip coloană Ø 72 cm, stabilă
- Reglare hidraulică pe înălțime
- Spătar și suport pentru picioare acționate sincron
- Rotație 360° cu blocare
- Scaun pentru pacient conform MDR 2017/745', 'https://scoreseating.nl/media/ihygrbvj/vena-vario-levant-trumpetbase-puxx-pu89-dark-blue-2-armr-vena-multi-adjustable-1.png', true),
  ('score-2300-artrodese', 'Artrodese 2300', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun pentru artrodeză Score Artrodese 2300. Șezut confortabil în caz de probleme la genunchi sau picioare; Suporturi pentru picioare reglabile independent; Șezut ergonomic.', 'Scaun pentru artrodeză Score Artrodese 2300. Șezut confortabil în caz de probleme la genunchi sau picioare; Suporturi pentru picioare reglabile independent; Șezut ergonomic.

Caracteristici:
- Șezut confortabil în caz de probleme la genunchi sau picioare
- Suporturi pentru picioare reglabile independent
- Șezut ergonomic
- Bază din aluminiu
- Diverse tapițerii
- Numeroase culori', 'https://scoreseating.nl/media/4pad45qo/2300-artrodese-trevira-black-1.png', true),
  ('score-5000-artrodese', 'Artrodese 5000', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Scaun pentru artrodeză Score Artrodese 5000. Șezut ergonomic; Ideal pentru persoane cu probleme la genunchi sau picioare; Cadru care permite deplasarea cu picioarele.', 'Scaun pentru artrodeză Score Artrodese 5000. Șezut ergonomic; Ideal pentru persoane cu probleme la genunchi sau picioare; Cadru care permite deplasarea cu picioarele.

Caracteristici:
- Șezut ergonomic
- Ideal pentru persoane cu probleme la genunchi sau picioare
- Cadru care permite deplasarea cu picioarele
- Spătar și șezut mai late
- Înălțimea fiecărui suport de picior se reglează separat
- Diverse tapițerii
- Numeroase culori', 'https://scoreseating.nl/media/ok1g10xy/5000-artrodese-trevira-black.png', true),
  ('score-enkele-beensteun', 'Suport simplu pentru picior', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Suport pentru picioare Score Suport simplu pentru picior. Accesoriu practic; Pentru afecțiuni ale gleznei, piciorului sau genunchiului; Ușor de reglat pe înălțime.', 'Suport pentru picioare Score Suport simplu pentru picior. Accesoriu practic; Pentru afecțiuni ale gleznei, piciorului sau genunchiului; Ușor de reglat pe înălțime.

Caracteristici:
- Accesoriu practic
- Pentru afecțiuni ale gleznei, piciorului sau genunchiului
- Ușor de reglat pe înălțime
- Practic și versatil
- Mai multe tapițerii
- Diverse culori
- Dimensiune 40 x 25 cm', 'https://scoreseating.nl/media/nbopx3y3/beensteun-enkel-capri-blauw-4.png', true),
  ('score-dubbele-beensteun', 'Suport dublu pentru picioare', (select id from public.branduri where slug = 'score'), 'la_oferta', 'Suport pentru picioare Score Suport dublu pentru picioare. Dimensiune 40 x 47 cm.', 'Suport pentru picioare Score Suport dublu pentru picioare. Dimensiune 40 x 47 cm.

Caracteristici:
- Dimensiune 40 x 47 cm', 'https://scoreseating.nl/media/ve4jc2bv/beensteun-dubbel-burgundy-red-8.png', true)
on conflict (slug) do update set
  nume = excluded.nume, descriere_scurta = excluded.descriere_scurta,
  descriere = excluded.descriere, imagine_url = excluded.imagine_url;
