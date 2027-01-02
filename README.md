# Brutoczkifitness – új weboldal

Brutóczki Ádám személyi edző új oldala. A mostani brutoczkifitness.com ettől független, és változatlanul megy tovább.

Cím: https://brutoczkifitness-web.brutoczkifitness.workers.dev

## Mi hol van

- `src/adatok.mjs`: árak, elérhetőségek, vélemények, a végleges cím. Ezeket csak itt kell átírni.
- `src/oldalak/`: az oldalak szövege. `src/keret.mjs`: fejléc, lábléc.
- `statikus/`: kinézet, képek, betűk, a böngészőben futó program.
- `src/terkep.mjs`: a két terem saját rajzú térképe, OpenStreetMap-adatból; idegen helyről semmit nem tölt be.
- A Google-értékelések száma és átlaga a `src/adatok.mjs` fájlban van (`google`), kézzel kell frissíteni.
- `worker/`: jelentkezések fogadása, látogatottságmérés, és az `/admin` felület.
- `adatbazis/`: az adatbázis szerkezete (Cloudflare D1, uniós helyen).

## Kipróbálás és kitétel

- `npm install`, utána `npm run dev`: helyi próba. A helyi `/admin` jelszava a `.dev.vars` fájlba kerül: `ADMIN_JELSZO=...`
- `npm run kitesz`: kitétel a Cloudflare-re. Új adatbázis-változás előtte: `npx wrangler d1 migrations apply DB --remote`

## Jelentkezések és számok

Az `/admin` oldalon, `adam` névvel. A jelszó az `ADMIN_JELSZO` titok a Cloudflare felületén, legalább 12 karakter. Kódba soha nem kerülhet.

A mérés süti és azonosító nélkül, összesített számokkal dolgozik. Kampánylinkhez: `?utm_source=instagram&utm_campaign=januar`.

## Kártyás fizetés, próbaváltozat

A `proba/` mappa. Külön címen, külön adatbázissal fut, az éles oldalra nem kerül ki: https://brutoczkifitness-fizetes.brutoczkifitness.workers.dev

- Összerakás: `node proba/build.mjs` (a `dist-proba/` mappába). Helyi próba: `npx wrangler dev -c proba/wrangler.jsonc`
- Az árak itt is a `src/adatok.mjs` fájlból jönnek.
- Titkok nélkül játékmódban megy: a bank oldalát két gomb helyettesíti, a számla minta.
- `STRIPE_KULCS`: csak próbakulcs (`sk_test_` vagy `rk_test_` kezdetű), éles kulccsal nem indul el. `STRIPE_ERTESITES_TITOK`: a Stripe értesítéseinek aláíró titka, az értesítések címe `/api/stripe`. Események: `checkout.session.completed`, `invoice.paid`, `invoice.payment_failed`, `customer.subscription.deleted`.
- `SZAMLAZZ_KULCS`: a Számlázz.hu Agent kulcsa. Alapból csak előnézetet kér. Bizonylatot csak `SZAMLAZZ_TESZTFIOK=igen` mellett állít ki, ezt kizárólag tesztfiókkal szabad bekapcsolni.
- Két részlet (`reszlet.js`): az első fizetéskor a Stripe elmenti a kártyát, a másodikat az időzítő vonja le félidőben. 3 nappal előtte emlékeztető, elutasításnál 3 nap múlva új próba, utána szünet. A levelek csak elkészülnek, e-mail még nem megy ki. A fizetés utáni oldalon „Próba” gombokkal végig lehet lépkedni rajta.
- Fizetések listája: `/admin/fizetesek`, itt a második részlet le is állítható. A régi próbaadatokat magától törli (30 nap, részletfizetésnél 120 nap).

## Élesítéskor

`src/adatok.mjs`: a végleges cím és `eles: true`, ettől kerül ki a keresőket tiltó sor.

## Vendégek képei

Az átalakulásfotók nincsenek a tárolóban, mert az nyilvános. Összerakás előtt a projektkönyvtár `weboldal/vendegkepek` mappáját ide, `vendegkepek/` néven kell bemásolni. Enélkül az oldal a képek nélkül készül el. Ugyanitt van a `leirasok.json` (képleírások) és a `velemenyek.json` (a Google-vélemények teljes névvel, dátummal, Ádám válaszával); ha hiányzik, rövid, keresztneves lista látszik. Ezek sem kerülhetnek a tárolóba.
