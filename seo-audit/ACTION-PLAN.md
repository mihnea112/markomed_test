# Plan de acțiune

## Critic (înainte de a muta markomed.ro pe site-ul nou)
1. Redirecționări 301 în `next.config` de la adresele vechi (`/produs/*`, `/categorie-produs/*`, `/eticheta-produs/*`, `/shop/`, `/contacteaza/` etc.) la cele noi.
2. Pagina de protecție a datelor.

## Ridicat (1 săptămână)
3. `app/sitemap.ts` și `app/robots.ts`.
4. `metadataBase` și canonical pe fiecare pagină. Cât timp e domeniu de test, `noindex` pe vercel.app, de scos la lansare.
5. Descriere meta proprie pentru produse (din `descriere_scurta`) și specialități.
6. `notFound()` cu status 404 pentru produse inexistente.
7. `bg.png` convertit în WebP, sub 200 KB.

## Mediu (1 lună)
8. JSON-LD: Organization / LocalBusiness, Product, BreadcrumbList.
9. `og:image` implicit și per produs.
10. Text mai bogat la produsele principale, începând cu laserele Leonardo.
11. `loading="lazy"` pe imaginile din liste; imaginile SCORE găzduite local.

## Scăzut
12. `llms.txt`.
13. Titluri sub 60 de caractere; „două decenii” fără „peste”.
