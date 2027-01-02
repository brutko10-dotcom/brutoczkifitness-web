// A kártyás fizetés próbaváltozata. Az éles oldal programja (worker/) változatlanul fut alatta, ez csak a fizetést teszi hozzá.
import oldal from '../worker/index.js';
import { admin } from '../worker/admin.js';
import { termek, napokkal } from './termekek.js';
import { ft } from '../src/adatok.mjs';
import { leptet, masodikLink, reszletek, reszletSor, datum, ELOTTE } from './reszlet.js';
import { fizetooldal, hiteles, hivas } from './stripe.js';
import { szamlaz, keltezes, LEGTOBB } from './szamla.js';
import { fizetesLista } from './lista.js';

const NYILATKOZAT = '2027-01-01/tervezet';
const KULCS = /^[0-9a-f]{32}$/;
const json = (adat, status = 200) => Response.json(adat, { status, headers: { 'Cache-Control': 'no-store' } });
const szoveg = (v, max) => String(v ?? '').replace(/[\u0000-\u001f]+/g, ' ').trim().slice(0, max);
const jatek = (env) => !env.STRIPE_KULCS;
const keres = (env, kulcs) => KULCS.test(kulcs || '') ? env.DB.prepare('SELECT * FROM megrendelesek WHERE kulcs=?').bind(kulcs).first() : null;

async function megrendeles(a, env, url) {
  const t = termek(a.csomag);
  const ma = keltezes(new Date()), ketto = a.reszlet === 'ketto';
  const m = { nev: szoveg(a.nev, 80), email: szoveg(a.email, 160).toLowerCase(), irsz: szoveg(a.irsz, 10), telepules: szoveg(a.telepules, 60), cim: szoveg(a.cim, 120) };
  const hiba = !t ? 'Válaszd ki, mit szeretnél.'
    : !m.nev ? 'A nevedet kérlek írd be.'
    : /(^|[\s.,])(kft|bt|zrt|nyrt|kkt|rt)\.?($|[\s.,])/i.test(m.nev) ? 'Számlát csak magánszemélynek tudok adni, cégnek nem. A saját nevedet írd be.'
    : !/^[^\s@,]+@[^\s@,]+\.[^\s@,]{2,}$/.test(m.email) ? 'Ez az e-mail-cím nem tűnik jónak, nézd meg még egyszer.'
    : !/^[1-9]\d{3}$/.test(m.irsz) ? 'Az irányítószám négy számjegy.'
    : !m.telepules || !m.cim ? 'A számlához a teljes címed kell.'
    : a.aszf !== 'igen' ? 'A szerződési feltételek elfogadása nélkül nem tudom elindítani.'
    : a.kezdes !== 'igen' ? 'Jelöld be, hogy a munkát a 14 napon belül elkezdhetjük.'
    : t.havi && a.havonta !== 'igen' ? 'Jelöld be, hogy tudod: ez havonta megújul.'
    : ketto && !t.felido ? 'Ezt csak egyben lehet kifizetni.'
    : ketto && !(/^\d{4}-\d\d-\d\d$/.test(a.indulas || '') && a.indulas >= ma && a.indulas <= napokkal(ma, 60)) ? 'Add meg, mikor kezdünk: a mai naptól legfeljebb 60 napra.'
    : ketto && a.masodik !== 'igen' ? 'Jelöld be, hogy a második részletet levonhatom a kártyádról.' : '';
  if (hiba) return json({ hiba }, 400);
  m.kulcs = [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, '0')).join('');
  m.osszeg = t.ar; // az árat mindig a szerver adja, a böngészőtől nem fogadjuk el
  const fel = Math.ceil(t.ar / 2), esedekes = ketto ? napokkal(a.indulas, t.felido) : '';
  await env.DB.batch([
    env.DB.prepare('INSERT INTO megrendelesek (kulcs, mikor, csomag, osszeg, nev, email, irsz, telepules, cim, nyilatkozat, reszlet, kezdes) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)')
      .bind(m.kulcs, new Date().toISOString(), t.kod, m.osszeg, m.nev, m.email, m.irsz, m.telepules, m.cim, NYILATKOZAT, Number(ketto), ketto ? a.indulas : ''),
    ...(ketto ? [env.DB.prepare('INSERT INTO reszletek (megrendeles_id, osszeg, esedekes, kovetkezo) SELECT id, ?, ?, ? FROM megrendelesek WHERE kulcs=?').bind(t.ar - fel, esedekes, esedekes, m.kulcs)] : []),
  ]);
  const extra = ketto ? { resz: 1, osszeg: fel, szoveg: `A második részletet, ${ft(t.ar - fel)}-ot, ekkor vonom le erről a kártyáról: ${datum(esedekes)} Előtte 3 nappal szólok.` } : {};
  return json({ ok: true, tovabb: jatek(env) ? `/fizetes-proba/?rendeles=${m.kulcs}` : await fizetooldal(env, m, t, url.origin, extra) });
}

// Egy beérkezett fizetés: egyszer rögzítjük, és egyszer számlázzuk.
async function befizetve(env, m, azonosito, osszeg, ctx, resz = 0) {
  const [sor] = await env.DB.batch([
    env.DB.prepare('INSERT INTO fizetesek (megrendeles_id, azonosito, mikor, osszeg, resz) VALUES (?,?,?,?,?) ON CONFLICT (azonosito) DO NOTHING RETURNING id').bind(m.id, azonosito, new Date().toISOString(), osszeg, resz),
    env.DB.prepare("UPDATE megrendelesek SET allapot='fizetve' WHERE id=? AND allapot<>'lemondva'").bind(m.id),
    ...(resz === 1 ? [env.DB.prepare("UPDATE reszletek SET allapot='var' WHERE megrendeles_id=? AND allapot='keszul'").bind(m.id)] : []),
    ...(resz === 2 ? [env.DB.prepare("UPDATE reszletek SET allapot='fizetve', hiba='' WHERE megrendeles_id=?").bind(m.id)] : []),
  ]);
  if (!sor.results[0]) return;
  const szamla = szamlaz(env, sor.results[0].id, termek);
  if (ctx) ctx.waitUntil(szamla); else await szamla; // a Stripe gyors választ vár, a számla a háttérben készül
}

async function ertesites(req, env, ctx) {
  const torzs = await req.text();
  if (!(await hiteles(env.STRIPE_ERTESITES_TITOK, req.headers.get('Stripe-Signature'), torzs))) return json({ hiba: 'Nem hiteles.' }, 400);
  const e = JSON.parse(torzs), o = e.data.object;
  if (e.livemode) return json({ hiba: 'Ez próbaváltozat, éles fizetést nem fogad.' }, 400);
  const kulcs = o.metadata?.kulcs || o.parent?.subscription_details?.metadata?.kulcs || o.subscription_details?.metadata?.kulcs;
  const m = await keres(env, kulcs);
  if (!m) return json({ ok: true }); // nem ennek az oldalnak a fizetése
  const allit = (s) => env.DB.prepare(s);
  if (e.type === 'checkout.session.completed') {
    if (o.mode === 'subscription') await allit('UPDATE megrendelesek SET elofizetes=? WHERE id=?').bind(String(o.subscription), m.id).run();
    else if (o.payment_status === 'paid') await befizetve(env, m, String(o.payment_intent), Math.round(o.amount_total / 100), ctx, Number(o.metadata?.reszlet) || 0);
  } else if (e.type === 'invoice.paid') {
    if (o.amount_paid > 0) await befizetve(env, m, String(o.id), Math.round(o.amount_paid / 100), ctx);
  } else if (e.type === 'invoice.payment_failed') {
    await allit("UPDATE megrendelesek SET allapot='sikertelen' WHERE id=? AND allapot<>'lemondva'").bind(m.id).run();
  } else if (e.type === 'customer.subscription.deleted') {
    await allit("UPDATE megrendelesek SET allapot='lemondva' WHERE id=?").bind(m.id).run();
  }
  return json({ ok: true });
}

// Amíg nincs Stripe próbakulcs, a bank oldalát ez helyettesíti.
async function probaFizetes(a, env) {
  const m = jatek(env) && await keres(env, a.kulcs);
  if (!m) return json({ hiba: 'Ezt a megrendelést nem találom.' }, 404);
  const db = await env.DB.prepare('SELECT COUNT(*) n FROM fizetesek WHERE megrendeles_id=?').bind(m.id).first('n');
  if (a.mit === 'elutasit') await env.DB.prepare("UPDATE megrendelesek SET allapot='sikertelen' WHERE id=? AND allapot='fizetesre-var'").bind(m.id).run();
  else if (a.mit === 'fizet') await befizetve(env, m, `proba_${m.kulcs}_1`, m.reszlet ? Math.ceil(m.osszeg / 2) : m.osszeg, null, Number(m.reszlet));
  else if (a.mit === 'honap' && termek(m.csomag).havi && m.allapot === 'fizetve' && db < 12) await befizetve(env, m, `proba_${m.kulcs}_${db + 1}`, m.osszeg);
  else return json({ hiba: 'Ezt most nem lehet.' }, 409);
  return json({ ok: true });
}

// A vendég a második részletet egy másik kártyával vagy előbb is kifizetheti.
async function masodik(a, env, url) {
  const m = await keres(env, a.kulcs);
  if (!m?.reszlet) return json({ hiba: 'Itt nincs második részlet.' }, 404);
  if (jatek(env)) {
    const r = await reszletSor(env, m);
    if (!['var', 'ujra', 'szunetel'].includes(r.allapot)) return json({ hiba: 'Ezt most nem lehet kifizetni.' }, 409);
    await befizetve(env, m, `proba_${m.kulcs}_r2`, r.osszeg, null, 2);
    return json({ ok: true });
  }
  const tovabb = await masodikLink(env, m, url);
  return tovabb ? json({ ok: true, tovabb }) : json({ hiba: 'Most nem tudok fizetőoldalt nyitni. Frissítsd az oldalt, és ha még nincs kifizetve, próbáld újra fél óra múlva.' }, 409);
}

// Csak a próbaváltozatban: nem várunk heteket, a következő lépés azonnal lefut, mintha eljött volna a napja.
async function ugras(a, env) {
  const m = await keres(env, a.kulcs), r = m && await reszletSor(env, m);
  if (!r || !['var', 'ujra'].includes(r.allapot)) return json({ hiba: 'Itt most nincs következő lépés.' }, 409);
  const szolt = await env.DB.prepare("SELECT 1 x FROM levelek WHERE megrendeles_id=? AND fajta='emlekezteto'").bind(m.id).first('x');
  const ok = await leptet(env, m, r, szolt ? r.kovetkezo : napokkal(r.esedekes, -ELOTTE), befizetve, a.mit === 'bukjon');
  return ok ? json({ ok: true }) : json({ hiba: 'Nyitva van egy fizetőoldal ehhez a részlethez, addig nem vonok le. Várj 40 percet.' }, 409);
}

async function lemondas(a, env) {
  const m = await keres(env, a.kulcs);
  if (!m || !termek(m.csomag).havi || !['fizetve', 'sikertelen'].includes(m.allapot)) return json({ hiba: 'Itt nincs lemondható előfizetés.' }, 409);
  if (!jatek(env)) {
    if (!m.elofizetes) return json({ hiba: 'Az előfizetésed még készül, próbáld újra pár perc múlva.' }, 409);
    await hivas(env, `/v1/subscriptions/${encodeURIComponent(m.elofizetes)}`, { cancel_at_period_end: 'true' });
  }
  await env.DB.prepare("UPDATE megrendelesek SET allapot='lemondva' WHERE id=?").bind(m.id).run();
  return json({ ok: true });
}

async function allapot(a, env) {
  const m = await keres(env, a.kulcs);
  if (!m) return json({ hiba: 'Ezt a megrendelést nem találom.' }, 404);
  const t = termek(m.csomag);
  const { results } = await env.DB.prepare('SELECT mikor, osszeg, resz, szamla_allapot, szamlaszam FROM fizetesek WHERE megrendeles_id=? ORDER BY id').bind(m.id).all();
  const r = m.reszlet ? await reszletSor(env, m) : null;
  const levelek = r ? (await env.DB.prepare('SELECT fajta, targy, szoveg FROM levelek WHERE megrendeles_id=? ORDER BY id').bind(m.id).all()).results : [];
  return json({ reszlet: r && { osszeg: r.osszeg, esedekes: r.esedekes, kovetkezo: r.kovetkezo, allapot: r.allapot }, levelek, jatek: jatek(env), allapot: m.allapot, csomag: t.nev, kod: t.kod, tetel: t.tetel, havi: t.havi, osszeg: m.osszeg, nev: m.nev, email: m.email, cim: `${m.irsz} ${m.telepules}, ${m.cim}`, fizetesek: results });
}

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    try {
      if (url.pathname === '/api/stripe') return req.method === 'POST' ? await ertesites(req, env, ctx) : json({ hiba: 'Ez így nem működik.' }, 405);
      if (url.pathname === '/api/esemeny') return new Response(null, { status: 204 }); // a próbát nem mérjük
      if (url.pathname.startsWith('/admin/fizetesek')) {
        // A belépést az éles felület ellenőrzi, csak akkor megyünk tovább, ha beengedett.
        const be = await admin(new Request(new URL('/admin', url), { headers: req.headers }), env, new URL('/admin', url));
        if (be.status !== 200) return be;
        if (req.method === 'POST') {
          if (req.headers.get('Origin') !== url.origin) return json({ hiba: 'Ez így nem működik.' }, 403);
          const u = await req.formData(), id = Number(u.get('id')) || 0;
          if (u.get('mit') === 'leallit') await env.DB.prepare("UPDATE reszletek SET allapot='leallitva' WHERE id=? AND allapot IN ('keszul','var','ujra','szunetel')").bind(id).run();
          else await szamlaz(env, id, termek);
          return Response.redirect(new URL('/admin/fizetesek', url), 303);
        }
        return fizetesLista(env, termek, LEGTOBB);
      }
      const kezelo = { '/api/megrendeles': megrendeles, '/api/proba-fizetes': probaFizetes, '/api/lemondas': lemondas, '/api/masodik-reszlet': masodik, '/api/proba-ugras': ugras, '/api/rendeles-allapot': allapot }[url.pathname];
      if (!kezelo) return oldal.fetch(req, env, ctx);
      if (req.method !== 'POST') return json({ hiba: 'Ez így nem működik.' }, 405);
      if (req.headers.get('Origin') !== url.origin) return json({ hiba: 'Ez így nem működik.' }, 403);
      const { success } = await (kezelo === megrendeles ? env.KORLAT_URLAP : env.KORLAT_MERES).limit({ key: 'fizetes:' + (req.headers.get('CF-Connecting-IP') || 'ismeretlen') });
      if (!success) return json({ hiba: 'Ez most túl sok volt egyszerre. Várj egy percet, és próbáld újra.' }, 429);
      let a;
      try { a = await req.json(); } catch { a = null; }
      if (!a || typeof a !== 'object') return json({ hiba: 'Valami hiányzik, próbáld újra.' }, 400);
      return await kezelo(a, env, url);
    } catch (e) {
      console.error('Fizetési hiba:', e.message);
      return json({ hiba: 'Nálam akadt el valami. Próbáld újra később.' }, 500);
    }
  },
  // Hatóránként: a második részletek, az elakadt számlák újrapróbálása, a félbeszakadtak felszabadítása, a régi próbaadatok törlése (30 nap, részletfizetésnél 120 nap).
  async scheduled(e, env) {
    await env.DB.prepare("UPDATE fizetesek SET szamla_allapot='hiba', hiba='Félbeszakadt.' WHERE szamla_allapot='folyamatban' AND utolso<?").bind(new Date(Date.now() - 6e5).toISOString()).run();
    const { results } = await env.DB.prepare("SELECT id FROM fizetesek WHERE szamla_allapot IN ('var','hiba') AND probalkozas<? LIMIT 20").bind(LEGTOBB).all();
    for (const f of results) await szamlaz(env, f.id, termek);
    await reszletek(env, befizetve);
    const nappal = (n) => new Date(Date.now() - n * 864e5).toISOString(), regiek = 'SELECT id FROM megrendelesek WHERE mikor < CASE WHEN reszlet=1 THEN ? ELSE ? END';
    await env.DB.batch([...['fizetesek', 'reszletek', 'levelek'].map((t) => `DELETE FROM ${t} WHERE megrendeles_id IN (${regiek})`), `DELETE FROM megrendelesek WHERE id IN (${regiek})`]
      .map((q) => env.DB.prepare(q).bind(nappal(120), nappal(30))));
    await oldal.scheduled(e, env);
  },
};
