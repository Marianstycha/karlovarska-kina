# Pokladní správa kin — Kino Drahomíra & Kino Čas

Vlastní webová appka pro pokladní obou kin (bez Lovable AI kreditů a bez placeného plánu).
Napojuje se přímo na hotovou databázi Lovable Cloud / Supabase z Lovable projektu
„Kino Drahomíra & Čas" (project ID `d4be445c-6cad-4c9d-b966-2bd96e132657`).

Umí: přihlášení a registraci obsluhy e-mailem, role pokladní/správce, výběr kina,
práci s věrnostní kartičkou (vytvoření, načtení kódem i QR skenem, přidávání razítek
1 vstupenka = 1 razítko, uplatnění vstupu zdarma po 9 razítkách, opravy razítek jen
správce s povinným důvodem), přehled všech kartiček se vyhledáváním a filtrem stavu
(záložka „🪪 Kartičky") včetně aktivace kartiček registrovaných návštěvníky
z aplikace, ověření a uplatnění voucherů (jednorázové nejdou použít
znovu), správu voucherů a reklamních oken (promo popupů) pro správce, přehledy dne,
historii pohybů a auditní záznamy.

## Soubory

- `index.html` — celá appka (jedna stránka, bez build kroku)
- `config.js` — veřejná konfigurace připojení (Supabase URL + publishable/anon klíč;
  ten je určený pro klientské aplikace. **Service-role ani jiný tajný klíč sem nikdy nepatří.**)
- `assets/` — loga obou kin (beze změny, jen proporcionálně zmenšená)

## Jak appku otevřít / nasadit zdarma

Appka je čistě statická (HTML/CSS/JS) — stačí ji někde vystavit jako soubory:

1. **Rychlý test na počítači v kině:**
   ```
   cd staff-app
   python3 -m http.server 8000
   ```
   a otevřít `http://localhost:8000`. (QR skenování kamerou funguje na localhost i HTTPS.)
2. **Zdarma na internetu (doporučeno pro pokladny v obou kinech):** nahrát obsah složky
   `staff-app/` na libovolný bezplatný statický hosting — např. Cloudflare Pages,
   Netlify (přetažení složky) nebo GitHub Pages. Žádný build krok, jen upload souborů.
   Vznikne HTTPS adresa, na které funguje i kamera pro QR. Nasazení je krok pro Mariana
   (jeho účet u hostingu) — zatím **nebylo nic veřejně nasazeno**.
3. Dvojklik na `index.html` (file://) také funguje pro přihlášení a pokladnu,
   ale prohlížeč na file:// nepovolí kameru — QR se pak zadává ručně kódem.

Připojení k databázi funguje z libovolné adresy (CORS je na backendu povolené),
bezpečnost drží přihlášení a pravidla v databázi (RLS + RPC): nepřihlášený návštěvník
se k pokladním funkcím nedostane, ověřeno.

## Účty obsluhy — jak se zakládají a aktivují

1. **Jako první se zaregistruje Marian.** Úplně první registrovaný účet v systému se
   podle databázové migrace automaticky stává **aktivním správcem**.
   Pozor: registrace vyžaduje **potvrzení odkazu v e-mailu** (na backendu je zapnuté
   potvrzování registrací). Pořadí registrací proto dodržte: nejdřív Marian.
2. Každá pokladní se pak zaregistruje sama na přihlašovací obrazovce (jméno, e-mail, heslo)
   a potvrdí e-mail. Její účet je po registraci **neaktivní pokladní**.
3. Marian v appce v sekci **Správa → Účty obsluhy** účet aktivuje (a případně změní roli).
   Teprve aktivní účet může na pokladně pracovat — neaktivní backend odmítne.
4. Žádné společné heslo pro všechny; každá akce se zapisuje pod konkrétním účtem
   (čas, kino, obsluha) do historie a auditu. Historie se nemaže, chyby se opravují
   novým záznamem s důvodem.

## Denní práce na pokladně

- Nahoře zvolte kino, ve kterém pracujete (Drahomíra / Čas) — volba se pamatuje.
  Volba kina se zapisuje jen do historie a auditu jednotlivých razítek.
- **Jedna kartička pro obě kina:** razítka z Kina Drahomíra i Kina Čas se sčítají
  na jedné společné kartičce a vstup zdarma za 9 razítek platí v obou kinech.
  Zůstatek kartičky není vázaný na kino, ve kterém byla kartička vydána.
- **Kartička:** návštěvník ukáže QR kód → „Skenovat QR", nebo zadejte krátký kód
  `KV-XXXX-XXXX` ručně → „Načíst kartičku". Zadejte počet zakoupených vstupenek
  (stepper) → „Přidat razítka". Při opakovaném přidání během 2 minut appka varuje
  před dvojím načtením. Při 9 razítkách se objeví „Uplatnit vstup zdarma".
- **Nová kartička:** tlačítko „+ Nová kartička" — po vytvoření se **jednorázově**
  zobrazí tajný token pro spárování s návštěvnickou appkou; uložte si ho hned.
  Testovací kartičky se zakládají se zaškrtnutým „TESTOVACÍ".
- **Poslání kódu návštěvníkovi e-mailem:** před vytvořením kartičky můžete vyplnit
  nepovinná pole „Jméno návštěvníka" a „E-mail návštěvníka" (e-mail se kontroluje
  na tvar). Po vytvoření se v panelu s tokenem objeví výrazné tlačítko
  **„✉️ Poslat kód e-mailem"** — otevře e-mailový program obsluhy s předvyplněnou
  zprávou na adresu návštěvníka (předmět „Vaše věrnostní kartička — Kino Drahomíra
  & Kino Čas", oslovení jménem, vysvětlení společné kartičky pro obě kina, kód
  kartičky na vlastním řádku a návod: appka → Kartička → vložit kód do „Propojit
  kartičku z pokladny" → kartička je aktivní a razítka se ukazují živě; v textu
  jsou i odkazy na appky). Vedle je tlačítko **„Kopírovat celý text e-mailu"**,
  které zkopíruje předmět i tělo zprávy do schránky pro ruční odeslání z vlastní
  schránky. Bez vyplněného e-mailu se tlačítka neukážou a kód je nutné návštěvníkovi
  předat jinak (opsat, vytisknout). Jméno ani e-mail se **nikam neukládají** —
  backendové RPC `create_loyalty_card` je neumí přijmout, takže existují jen ve
  formuláři pro toto jedno odeslání. Nejde o automatické serverové rozesílání:
  zprávu vždy odesílá obsluha ze svého e-mailového programu/schránky.
- **Přehled kartiček a aktivace (záložka „🪪 Kartičky"):** seznam všech kartiček
  z RPC `list_loyalty_cards` — hledání podle jména / e-mailu / kódu, filtr stavu
  (Vše / Čeká na aktivaci / Aktivní) a tlačítko Obnovit. Čekající kartičky jsou
  první. Každý řádek ukazuje jméno držitele (nebo „— bez jména —"), krátký kód,
  e-mail, razítka X/9, odznaky stavu (ČEKÁ NA AKTIVACI žlutě / AKTIVNÍ zeleně,
  TESTOVACÍ, „z appky" u kartiček ze zdroje `app`) a datum registrace.
  Klik na řádek přepne na Pokladnu a kartičku načte přes `find_loyalty_card`.
  U čekající kartičky je v přehledu i přímo v panelu kartičky na Pokladně
  tlačítko **Aktivovat** (`activate_loyalty_card` s aktuálně zvoleným kinem);
  po aktivaci se seznam i panel kartičky obnoví.
- **Registrace kartičky z návštěvnické appky a aktivační tok:** návštěvník si
  může kartičku zaregistrovat přímo v návštěvnické aplikaci — vznikne ve stavu
  `pending` (čeká na aktivaci) se jménem a e-mailem držitele. Taková kartička
  se na pokladně pozná podle žlutého odznaku **ČEKÁ NA AKTIVACI** (v přehledu
  kartiček, po ručním načtení kódu i po naskenování QR kódu — po naskenování
  appka navíc ukáže hlášku „Kartička čeká na aktivaci — aktivujte ji tlačítkem
  níže."). Dokud není aktivní, je přidávání razítek v panelu kartičky vypnuté
  a backend (`add_stamps`) ho stejně odmítne. Obsluha kartičku aktivuje
  tlačítkem „✅ Aktivovat kartičku" (RPC `activate_loyalty_card`, zapisuje se
  kino, ve kterém obsluha právě pracuje) — pak je kartička `active`, v panelu
  se ukazuje jméno držitele a razítka jdou přidávat jako obvykle.
- **Vouchery:** záložka Vouchery → klik na voucher ukáže, zda lze v daném kině použít
  (platnost, limity, zda už byl jednorázový použit) → „Zaznamenat použití".
  Jednorázové/osobní vouchery se hledají i podle kódu.
- **Výpadek internetu:** appka potřebuje internet. Razítko/voucher si poznamenejte
  na papír a správce ho po obnovení připojení doplní (u razítek přes opravu s důvodem).

## Správa (jen Marian)

- **Vouchery:** vytvoření/úprava obecné akční nabídky i jednorázového/osobního voucheru
  (název, cena/sleva, platnost, kina, limity celkem/na kartičku/na den, kombinovatelnost,
  stav, text a obrázek pro návštěvnickou appku). Nový obecný voucher se návštěvníkům
  v appkách objeví sám ze serveru, bez nové verze appky.
- **Reklamní okno:** titulek, text, obrázek, odznáček, tlačítko a jeho cíl
  (konkrétní odkaz na vstupenky / program / vouchery / externí odkaz), kina,
  období zobrazení, četnost (jednou denně / při každém vstupu / jen jednou), priorita.
  Aktivní může být víc oken, návštěvníkovi se ukáže nejvýše jedno s nejvyšší prioritou.
- **Účty obsluhy:** aktivace/deaktivace a změna role.
- **Přehledy:** dnešní součty, poslední pohyby razítek a uplatnění voucherů, audit.

## Napojení návštěvnických appek (Android / iPhone)

Návštěvnické appky volají stejný backend — základní adresa je hodnota
`SUPABASE_URL` v `config.js`, s hlavičkami `apikey` a `Authorization: Bearer <publishable key>`
(bez přihlášení, jen veřejné RPC):

1. `POST /rest/v1/rpc/get_active_vouchers` — tělo `{ "p_cinema": "drahomira" | "cas" | null }`
   → aktivní obecné vouchery (teď Popcorn menu 100 Kč).
2. `POST /rest/v1/rpc/get_active_promo` — tělo `{ "p_cinema": "drahomira" | "cas" }`
   → nejvýše jeden aktivní promo popup; appka respektuje `frequency`
   (`once_per_day` / `every_entry` / `once_ever`) a ukládá si lokálně jen čas/ID zobrazení.
3. `POST /rest/v1/rpc/get_loyalty_card_status` — tělo `{ "p_secret_token": "kvt_…" }`
   → `{ short_code, stamps, max_stamps: 9, free_entry_available, total_free_entries, status, updated_at, history }`.
   Token má návštěvník jen ve svém zařízení (získá ho při vydání kartičky na pokladně);
   krátký kód sám k cizí kartičce přístup nedává — v databázi je jen SHA-256 hash tokenu.

Razítka a vstupy zdarma mění výhradně přihlášená obsluha přes staff RPC
(`create_loyalty_card`, `find_loyalty_card`, `list_loyalty_cards`,
`activate_loyalty_card`, `add_stamps`, `redeem_free_entry`,
`correct_stamps`, `check_voucher`, `redeem_voucher`, `set_staff_role`).

## Ověření (13. 12. 2026)

- Backend dostupný: seznam kin, `get_active_vouchers` vrací Popcorn menu,
  `get_active_promo` prázdné (ukázka je neaktivní), `get_loyalty_card_status`
  pro neznámý token vrací `null`, staff RPC bez přihlášení vrací 401 (permission denied).
- Auth endpointy odpovídají (health, settings, chybové odpovědi přihlášení/registrace).
- JS appky prošel syntax kontrolou i během v testovacím DOM prostředí bez chyb;
  stránka i assety se lokálně servírují (HTTP 200).
- **Zbývá otestovat s Marianem:** jeho první registrace (potvrzení e-mailu → role správce),
  aktivace první pokladní a ostrý průchod kartičkou na skutečném telefonu/tabletu.
  Žádné reálné účty obsluhy zatím vytvořeny nebyly.

## Známá omezení první verze

- QR skenování používá knihovnu jsQR z CDN — potřebuje internet a HTTPS/localhost.
- Offline režim není (viz záložní papírový postup výše).
- E-mailové potvrzování registrací je zapnuté na straně Lovable Cloud; vypnout ho
  (pokud by vadilo) lze jen v administraci Lovable projektu.
