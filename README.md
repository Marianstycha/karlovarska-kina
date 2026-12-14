# Kino Čas & Kino Drahomíra — webová appka

Společná webová aplikace **Kina Čas** a **Kina Drahomíra** v Karlových Varech, publikovaná přes GitHub Pages na adrese https://marianstycha.github.io/karlovarska-kina/

## Co je kde

- **`/` (kořen)** — veřejná appka pro diváky: program obou kin, kalendář, Kulturní akce, Naše topky, Bio senior, Děti v kině, akce partnera Agentura VLNY, vouchery a soutěže. Jde si ji v mobilu uložit na plochu (na iPhonu přes Safari → Sdílet → Přidat na plochu) a pak se otevírá jako samostatná aplikace.
- **`/sprava/`** — pokladní správa pro obsluhu kin: přihlášení, věrnostní kartičky a razítka, vouchery a přehledy. Z veřejné appky na ni záměrně nevede žádný odkaz; obsluha používá přímou adresu https://marianstycha.github.io/karlovarska-kina/sprava/

## Poznámky

- **Velké písmo (build 40):** kořenová velikost písma je v CSS pevně `html{font-size:16px}` (plus `text-size-adjust:100%`), takže se jednotky rem neodvozují od systémového nastavení velikosti písma prohlížeče — při ~2× systémovém písmu se layout rozbil stejně jako v nativní appce (tam opraveno ve v41 clampem font scale na 1,3×). Rozvržení navržené v rem tak drží na každém telefonu a vše zůstává vidět.
- **Rychlost (build 39):** úvodní plakátová stěna dřív stahovala všech 22 plakátů (~2,1 MB) hned při prvním vykreslení. Teď se okamžitě načítá jen první řada (8 plakátů, ~0,67 MB) s nízkou prioritou; řady 2 a 3 nesou jen `data-src` a dosadí se po načtení stránky (`loadDeferredWallImages` v úvodním skriptu, přepisuje i vzory jednotek pro `fitWallTracks`). Obrázky v kartách mají `decoding="async"`, hlavní plakát Filmu dne `fetchpriority="high"`, ostatní `loading="lazy"` jako dřív; rozměry drží `aspect-ratio` v CSS, takže se layout neposouvá.
- **Resync programu (v38):** vložený program srovnán s ověřeným snímkem z datové pipeline (85 projekcí, ověřeno 14. 12. 2026 ve 14:14) — přidána akce Tereza Bonaventurová: TO NECHCEŠ (Kino Drahomíra, 25. 2. 2027 ve 20:00, Entradio 147088), odebráno 6 již odehraných projekcí z 13. 12. 2026; zrušené LiStOVáNí – Neviditelný v datech není. Web i Android tak ukazují stejných 85 projekcí.
- **Hledání filmu (v37):** nahoře v Programu je vyhledávací pole „Hledat film…" — píšete a hned se ukážou odpovídající projekce z celého programu (všechny dny, obě kina; shoda bez diakritiky, „duna" najde „Duna"), seskupené po dnech ve stejných velkých kartách jako Celý program. Křížek hledání zruší a vrátí běžný pohled; stav ostatních bloků (velký kalendář, Film dne) se při tom přesně obnoví.
- **Čerstvost (v36):** `version.json` v kořenu je kontrolní značka buildu. Při KAŽDÉM nasazení nového `index.html` se musí zároveň zvednout hodnota `build` v `version.json` a konstanta `APP_BUILD` v `index.html` — appka si je při každém spuštění ověří dotazem bez cache a když server nabízí novější kopii, sama se znovu načte. Bez toho by telefony (hlavně iPhone po uložení na plochu) mohly dál ukazovat starý snímek stránky včetně zrušených akcí.
- Program v kořenu je ověřený snímek z oficiálních webů kin (kinodrahomira.cz, kinocas.eu); aktualizace probíhá novým nasazením souborů do tohoto repozitáře.
- Vstupenky vedou vždy na konkrétní projekci (Entradio / smsticket), ne jen na hlavní stránky kin.
