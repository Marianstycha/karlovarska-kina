# FILM PASS Pokladna – samostatná aplikace pro pokladní

Samostatná, extrémně jednoduchá pokladní aplikace FILM PASSU (instalovatelná
webová aplikace / PWA s vlastní ikonkou). Rozhodnutí Mariana 2. 1. 2027:
**samostatná aplikace pro pokladní** – nevede do aplikace kin ani do Lovable.
Publikováno jako GitHub Pages pod účtem **Marianstycha** na adrese:
https://marianstycha.github.io/karlovarska-kina/pokladna/
(vlastní samostatná aplikace – vlastní adresa, manifest, ikonka i rozsah;
jen sdílí repozitář s hlavní aplikací kin, protože konektor GitHubu neumí
zakládat nová repozitáře – případný přesun do vlastního repozitáře
`filmpass-pokladna` je pak jen zkopírování této složky 1:1)

## Jak si ji obsluha nainstaluje

1. Otevřít adresu aplikace v prohlížeči telefonu/tabletu u pokladny.
2. Android (Chrome): tlačítko v aplikaci „📲 Nainstalovat aplikaci na plochu",
   nebo menu prohlížeče → „Přidat na plochu" / „Instalovat aplikaci".
3. iPhone (Safari): Sdílet → „Přidat na plochu".
4. Na ploše vznikne ikonka **FP Pokladna** (tmavá se zlatým razítkem) –
   aplikace se pak spouští na celou obrazovku bez adresního řádku.

## Co umí (záměrně jen tohle)

- Přihlášení obsluhy (stejné účty jako plná pokladní správa, Supabase Auth).
  Účet musí být v backendu **aktivní** – jinak backend razítka odmítne.
- Kompaktní přepínač kina Drahomíra / Čas nad skenováním (volba se pamatuje
  na zařízení a zapisuje se do každého pohybu).
- Sken QR kódu kamerou (knihovna jsQR z CDN) i čárového kódu Code 128
  (BarcodeDetector v prohlížečích, které ho umí) + ruční zadání kódu
  a podpora hardwarové čtečky (funguje jako klávesnice – pole kódu má fokus).
- Po načtení karty: jméno zákazníka, mřížka razítek 9 + 10. pole „Zdarma"
  a JEDNO obří tlačítko **PŘIDAT RAZÍTKO +1** (vždy jen jedno razítko,
  žádný volič počtu vstupenek).
- Při 9 razítkách se tlačítko razítka neukazuje – jen výrazný pás
  **VSTUP ZDARMA** s tlačítkem pro uplatnění.
- Po přidání celá obrazovka zezelená: nový počet razítek + obří tlačítko
  **DALŠÍ ZÁKAZNÍK**; pod ním jen malý odkaz na storno posledního vlastního
  dnešního razítka (vždy s povinným důvodem, původní záznam zůstává).
- Denní přehled: jen vlastní pohyby přihlášené obsluhy a velké číslo
  „Dnes jste přidali X razítek". Žádná další tlačítka ani správa.
- Karty ve stavu „čeká na aktivaci" umí pokladna aktivovat.
- Razítka jdou přidávat jen online – aplikace žádná offline razítka neumí
  (service worker cachuje jen obal aplikace pro rychlý start, data nikdy).

## Soubory

- `index.html` – celá aplikace (jedna stránka).
- `config.js` – veřejná adresa backendu a publishable klíč (stejné jako
  pokladní správa; žádné tajné klíče).
- `manifest.json` + `sw.js` – PWA (název „FILM PASS Pokladna", standalone).
- `icons/` – ikonka aplikace ve formátu SVG (web/manifest). PNG rendery
  téhož návrhu (192/512/maskable/apple-touch) jsou v lokálním balíčku
  `~/workspace/kina/film-pass/pokladna-app/icons/` – do repozitáře se
  nenahrály, konektor GitHubu umí jen textové soubory; jdou kdykoli
  doplnit ručním nahráním přes web GitHubu a pak přidat do manifestu.
- Loga kin v hlavičce se načítají z hlavní aplikace kin
  (marianstycha.github.io/karlovarska-kina/assets/) – tytéž soubory,
  jen škálované, beze změn. Kopie jsou i ve složce `assets/`.

## Poznámky

- Plná agenda (vouchery, opravy razítek, správa účtů obsluhy) zůstává
  v plné pokladní správě – tahle aplikace je záměrně jen na razítka.
- Toky a RPC odpovídají `../SPEC.md` a auditu ve
  `../POKLADNA-V-LOVABLE-SPEC.md` (obrazovky a RPC platí stejně,
  jen aplikace nestojí uvnitř aplikace kin, ale samostatně).
