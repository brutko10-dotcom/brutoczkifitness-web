# Brutoczkifitness – új weboldal

Brutóczki Ádám személyi edző új oldala. A mostani brutoczkifitness.com ettől független, és változatlanul megy tovább.

Cím: https://brutoczkifitness-web.brutoczkifitness.workers.dev

## Mi hol van

- `src/adatok.mjs`: árak, elérhetőségek, vélemények, a végleges cím. Ezeket csak itt kell átírni.
- `src/oldalak/`: az oldalak szövege. `src/keret.mjs`: fejléc, lábléc.
- `statikus/`: kinézet, képek, betűk, a böngészőben futó program.
- `worker/`: jelentkezések fogadása, látogatottságmérés, és az `/admin` felület.
- `adatbazis/`: az adatbázis szerkezete (Cloudflare D1, uniós helyen).

## Kipróbálás és kitétel

- `npm install`, utána `npm run dev`: helyi próba. A helyi `/admin` jelszava a `.dev.vars` fájlba kerül: `ADMIN_JELSZO=...`
- `npm run kitesz`: kitétel a Cloudflare-re. Új adatbázis-változás előtte: `npx wrangler d1 migrations apply DB --remote`

## Jelentkezések és számok

Az `/admin` oldalon, `adam` névvel. A jelszó az `ADMIN_JELSZO` titok a Cloudflare felületén, legalább 12 karakter. Kódba soha nem kerülhet.

A mérés süti és azonosító nélkül, összesített számokkal dolgozik. Kampánylinkhez: `?utm_source=instagram&utm_campaign=januar`.

## Élesítéskor

`src/adatok.mjs`: a végleges cím és `eles: true`, ettől kerül ki a keresőket tiltó sor.
