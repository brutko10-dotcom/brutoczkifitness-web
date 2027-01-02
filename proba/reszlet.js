// A második részlet: emlékeztető 3 nappal előtte, levonás az esedékesség napján, egy újrapróbálás 3 nap múlva, utána szünet.
import { ft, kapcsolat } from '../src/adatok.mjs';
import { termek, napokkal } from './termekek.js';
import { hivas, fizetooldal } from './stripe.js';
import { keltezes } from './szamla.js';

const CIM = 'https://brutoczkifitness-fizetes.brutoczkifitness.workers.dev';
export const ELOTTE = 3, UJRA = 3, PROBAK = 2;
const most = (plusz = 0) => new Date(Date.now() + plusz).toISOString();
export const datum = (nap) => new Date(nap + 'T12:00:00Z').toLocaleDateString('hu-HU', { timeZone: 'UTC', dateStyle: 'long' });
const lap = (m) => `${CIM}/fizetes-kesz/?rendeles=${m.kulcs}`;

const LEVELEK = {
  emlekezteto: (m, r, t) => ['Közeleg a második részlet', `Szólok előre, hogy ekkor levonom a kártyádról a második részletet: ${datum(r.esedekes)} Az összeg ${ft(r.osszeg)}, erre: ${t.nev}.\n\nNincs vele dolgod, csak legyen rajta fedezet. Ha közben új kártyád lett, itt előbb is kifizetheted: ${lap(m)}`],
  sikertelen: (m, r, t, ma) => ['Nem ment át a második részlet', `Ma nem sikerült levonni a második részletet: ${ft(r.osszeg)}, ${t.nev}. Ez általában lejárt kártya vagy kevés fedezet miatt van.\n\nItt bármelyik kártyáddal kifizetheted: ${lap(m)}\n\nHa nem teszed, ekkor újra megpróbálom levonni: ${datum(napokkal(ma, UJRA))}`],
  szunet: (m, r, t) => ['Szünetel a közös munka a fizetésig', `Másodszorra sem sikerült levonni a második részletet: ${ft(r.osszeg)}, ${t.nev}. Többször már nem próbálom magamtól.\n\nAmíg nem rendezed, szüneteltetem a közös munkát, ahogy a szerződési feltételekben is benne van. Itt tudod kifizetni: ${lap(m)}\n\nHa valami közbejött, írj nekem, és megbeszéljük: ${kapcsolat.email}`],
};
// A levél most csak elkészül és eltesszük: a próbaváltozat még nem küld e-mailt. Egy fajtából egy megrendeléshez egy készülhet.
const level = (env, m, r, fajta, ma) => {
  const [targy, torzs] = LEVELEK[fajta](m, r, termek(m.csomag), ma);
  return env.DB.prepare('INSERT INTO levelek (megrendeles_id, fajta, mikor, targy, szoveg) VALUES (?,?,?,?,?) ON CONFLICT (megrendeles_id, fajta) DO NOTHING').bind(m.id, fajta, most(), targy, `Szia ${m.nev}!\n\n${torzs}\n\nÁdám`);
};
export const reszletSor = (env, m) => env.DB.prepare('SELECT * FROM reszletek WHERE megrendeles_id=?').bind(m.id).first();

// Ugyanarról a kártyáról vonunk le, amelyikkel az első részletet fizette. Visszaadja a fizetés azonosítóját.
async function levon(env, m, r, bukjon) {
  if (bukjon) throw Object.assign(new Error('Próba: elutasított kártya.'), { kartya: true });
  if (!env.STRIPE_KULCS) return `proba_${m.kulcs}_r2`;
  const elso = await env.DB.prepare('SELECT azonosito FROM fizetesek WHERE megrendeles_id=? AND resz=1').bind(m.id).first('azonosito');
  const p = await hivas(env, `/v1/payment_intents/${encodeURIComponent(elso)}`);
  if (!p.customer || !p.payment_method) throw Object.assign(new Error('Nincs elmentett kártya.'), { kartya: true });
  // Az egyszeri kulcs csak elutasítás után változik, így egy elveszett válasz ismétlése nem von le kétszer.
  const v = await hivas(env, '/v1/payment_intents', {
    amount: String(r.osszeg * 100), currency: 'huf', customer: p.customer, payment_method: p.payment_method, 'payment_method_types[0]': 'card',
    off_session: 'true', confirm: 'true', description: `${termek(m.csomag).nev}, 2. részlet`, 'metadata[kulcs]': m.kulcs, 'metadata[reszlet]': '2',
  }, `reszlet-${m.kulcs}-${r.proba}`);
  if (v.status !== 'succeeded') throw Object.assign(new Error('Stripe: ' + v.status), { kartya: true });
  return v.id;
}

// Egy megrendelés soron következő lépése a megadott napon. A "befizetve" rögzíti a fizetést és készít számlát.
export async function leptet(env, m, r, ma, befizetve, bukjon) {
  if (r.allapot === 'var' && ma < r.esedekes) {
    if (ma >= napokkal(r.esedekes, -ELOTTE)) await level(env, m, r, 'emlekezteto', ma).run();
    return true;
  }
  // Aki az állapotot átírja, az vonhat le. Amíg a vendégnél nyitva a fizetőoldal, nem vonunk le.
  const z = await env.DB.prepare("UPDATE reszletek SET allapot='levonas', utolso=? WHERE id=? AND allapot IN ('var','ujra') AND kovetkezo<=? AND link_ig<? RETURNING *").bind(most(), r.id, ma, most()).first();
  if (!z) return false;
  try {
    await befizetve(env, m, await levon(env, m, z, bukjon), z.osszeg, null, 2);
  } catch (e) {
    const hiba = String(e.message).slice(0, 200);
    if (!e.kartya) { // nem a kártya a hibás: ugyanazzal a kulccsal próbáljuk újra a következő körben
      await env.DB.prepare("UPDATE reszletek SET allapot=CASE WHEN proba=0 THEN 'var' ELSE 'ujra' END, hiba=? WHERE id=? AND allapot='levonas'").bind(hiba, z.id).run();
      throw e;
    }
    const vege = z.proba + 1 >= PROBAK;
    await env.DB.batch([
      env.DB.prepare("UPDATE reszletek SET allapot=?, proba=proba+1, kovetkezo=?, hiba=? WHERE id=? AND allapot='levonas'").bind(vege ? 'szunetel' : 'ujra', napokkal(ma, UJRA), hiba, z.id),
      level(env, m, z, vege ? 'szunet' : 'sikertelen', ma),
    ]);
  }
  return true;
}

// Az időzítő: nappal, magyar idő szerint 8 és 20 óra között dolgozik, hogy senki ne éjjel kapjon levelet.
export async function reszletek(env, befizetve, ido = new Date()) {
  await env.DB.prepare("UPDATE reszletek SET allapot=CASE WHEN proba=0 THEN 'var' ELSE 'ujra' END WHERE allapot='levonas' AND utolso<?").bind(most(-6e5)).run();
  const ora = Number(ido.toLocaleString('en-GB', { timeZone: 'Europe/Budapest', hour: '2-digit', hour12: false }));
  if (ora < 8 || ora >= 20) return;
  const ma = keltezes(ido);
  const { results } = await env.DB.prepare("SELECT * FROM reszletek WHERE allapot IN ('var','ujra') AND (kovetkezo<=? OR (kovetkezo<=? AND NOT EXISTS (SELECT 1 FROM levelek l WHERE l.megrendeles_id=reszletek.megrendeles_id AND l.fajta='emlekezteto'))) ORDER BY kovetkezo LIMIT 10").bind(ma, napokkal(ma, ELOTTE)).all();
  for (const r of results) {
    const m = await env.DB.prepare('SELECT * FROM megrendelesek WHERE id=?').bind(r.megrendeles_id).first();
    try { await leptet(env, m, r, ma, befizetve); } catch (e) { console.error('Második részlet:', r.id, e.message); }
  }
}

// A vendég maga fizeti ki a második részletet. Egyszerre egy fizetőoldal lehet nyitva, hogy ne fizethessen kétszer.
export async function masodikLink(env, m, url) {
  const r = await env.DB.prepare("UPDATE reszletek SET link_ig=?, link='' WHERE megrendeles_id=? AND allapot IN ('var','ujra','szunetel') AND link_ig<? RETURNING *").bind(most(40 * 6e4), m.id, most()).first();
  if (!r) {
    const van = await reszletSor(env, m);
    return van && ['var', 'ujra', 'szunetel'].includes(van.allapot) && van.link && van.link_ig > most(10 * 6e4) ? van.link : null;
  }
  try {
    const link = await fizetooldal(env, m, termek(m.csomag), url.origin, { resz: 2, osszeg: r.osszeg, lejar: Math.floor(Date.now() / 1000) + 32 * 60, kulcs: r.link_ig });
    await env.DB.prepare('UPDATE reszletek SET link=? WHERE id=?').bind(link, r.id).run();
    return link;
  } catch (e) {
    await env.DB.prepare("UPDATE reszletek SET link_ig='' WHERE id=?").bind(r.id).run();
    throw e;
  }
}
