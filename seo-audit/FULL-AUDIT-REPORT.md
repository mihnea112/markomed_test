# Audit SEO: markomed-test.vercel.app (21.12.2026)

**Tip site:** distribuitor B2B de echipamente medicale, cu puțină vânzare directă.
**Scor estimat: 48/100.** Este o apreciere pe baza verificărilor de mai jos, nu o măsurătoare Lighthouse.

| Categorie | Pondere | Scor |
|---|---|---|
| Tehnic | 22% | 35 |
| Conținut | 23% | 55 |
| On-page | 20% | 55 |
| Date structurate | 10% | 0 |
| Performanță | 10% | 60 |
| Pregătire pentru căutare AI | 10% | 45 |
| Imagini | 5% | 65 |

## Tehnic
- `robots.txt`, `sitemap.xml` și `llms.txt` răspund cu 404.
- Niciuna dintre cele 107 pagini parcurse nu are canonical.
- `/product/<inexistent>` răspunde cu 200 în loc de 404.
- Din 104 adrese din sitemap-urile markomed.ro, 102 dau 404 pe site-ul nou.
- `/protectie-date/` există pe markomed.ro, dar nu pe site-ul nou, deși acesta are formular de contact.
- HTTPS și HSTS sunt active. Paginile inexistente obișnuite dau corect 404.

## On-page
- 87 din 107 pagini au aceeași descriere meta.
- Nicio pagină nu are `og:image`.
- Titlurile sunt unice (4 depășesc 60 de caractere). Fiecare pagină are un singur H1. `lang="ro"` e setat.

## Conținut
- 79 din 107 pagini au sub 150 de cuvinte (mai ales produsele). Numărătoarea e aproximativă.
- Descrierile SCORE sunt generate din aceleași liste de caracteristici și se aseamănă mult între ele.
- Prima pagină spune „peste două decenii”, iar firma împlinește 20 de ani în 2026.
- Paginile de specialitate Biolitec sunt cele mai consistente (ex. Flebologie, circa 600 de cuvinte, cu întrebări frecvente). Nu au autor sau revizor medical.

## Date structurate
Nu există deloc JSON-LD.

## Performanță (măsurare unică, în browserul integrat, viewport mobil)
- Prima pagină: LCP circa 4,3 s, elementul fiind `bg.png` (1,99 MB). CLS 0,05.
- `/catalog`: HTML de 427 KB necomprimat (32 KB comprimat), 86 de produse pe o singură pagină.
- PageSpeed API a refuzat cererea (cotă depășită), deci nu există date Lighthouse sau de teren.

## Imagini
- Toate au atribut `alt`; 64 din 516 sunt goale.
- Doar 2 din 516 au `loading="lazy"`.
- Imaginile SCORE sunt preluate direct de pe scoreseating.nl (cel puțin una are 425 KB).

## Căutare AI
Conținutul e redat pe server, deci e accesibil. Lipsesc datele structurate, sitemap-ul și `llms.txt`.

## Neverificat
Search Console, trafic, backlinkuri, poziții în Google, profilul Google Business, date de teren Core Web Vitals.
