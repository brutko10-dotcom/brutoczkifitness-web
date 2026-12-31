import { admin } from './admin.js';

const OLDALAK = ['/', '/szolgaltatasok/', '/szemelyi-edzes/', '/online-edzes/', '/taplalkozas/', '/glp-1/', '/rolam/', '/adatkezeles/', '/koszonom/'];
const ESEMENYEK = ['megtekintes', 'belepes', 'kattintas', 'urlap-kezdes', 'urlap-kuldes'];
const TIPUSOK = ['hozzaferes', 'szemelyi', 'glp', 'online', 'etkezes'];
// A hozzájárulás szövegének változata. Ha a szöveg változik, ezt is át kell írni.
const HOZZAJARULAS = '2026-12-31';

export const nap = (d = new Date()) => d.toLocaleDateString('sv-SE', { timeZone: 'Europe/Budapest' });
const szoveg = (v, max) => String(v ?? '').replace(/[\u0000-\u0008\u000b-\u001f]/g, '').trim().slice(0, max);
const cimke = (v) => szoveg(v, 60).toLowerCase().replace(/[^\p{L}\p{N}._ -]/gu, '');
const json = (adat, status = 200) => Response.json(adat, { status, headers: { 'Cache-Control': 'no-store' } });

async function esemeny(req, env) {
  const ua = req.headers.get('User-Agent') || '';
  if (/bot|crawl|spider|headless|preview/i.test(ua)) return new Response(null, { status: 204 });
  let a;
  try { a = JSON.parse((await req.text()).slice(0, 1000)); } catch { return new Response(null, { status: 400 }); }
  if (!OLDALAK.includes(a?.oldal) || !ESEMENYEK.includes(a.esemeny)) return new Response(null, { status: 400 });
  await env.DB.prepare(`INSERT INTO meres (nap, oldal, esemeny, cimke, forras, kampany, eszkoz) VALUES (?,?,?,?,?,?,?)
    ON CONFLICT DO UPDATE SET db = db + 1`)
    .bind(nap(), a.oldal, a.esemeny, cimke(a.cimke), cimke(a.forras), cimke(a.kampany), /Mobi|Android/i.test(ua) ? 'telefon' : 'gép').run();
  return new Response(null, { status: 204 });
}

async function jelentkezes(req, env) {
  const gepi = (req.headers.get('Content-Type') || '').includes('application/json');
  let a;
  try { a = gepi ? await req.json() : Object.fromEntries(await req.formData()); } catch { a = null; }
  const valasz = (hiba, status) => gepi ? json(hiba ? { hiba } : { ok: true }, status)
    : hiba ? new Response(hiba, { status, headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
    : Response.redirect(new URL('/koszonom/', req.url), 303);
  if (!a || typeof a !== 'object') return valasz('Valami hiányzik, próbáld újra.', 400);
  if (a.weboldal) return valasz(null, 200); // robot töltötte ki a rejtett mezőt
  const nev = szoveg(a.nev, 80), email = szoveg(a.email, 160).toLowerCase();
  if (!TIPUSOK.includes(a.tipus)) return valasz('Valami hiányzik, próbáld újra.', 400);
  if (!nev) return valasz('A nevedet kérlek írd be.', 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return valasz('Ez az e-mail-cím nem tűnik jónak, nézd meg még egyszer.', 400);
  if (a.hozzajarulas !== 'igen') return valasz('A hozzájárulásod nélkül nem tudok írni neked.', 400);
  // Újabb jelentkezés ugyanarról a címről a régit frissíti, nem készül másodpéldány.
  await env.DB.prepare(`INSERT INTO jelentkezesek (mikor, tipus, nev, email, telefon, csomag, erdeklodes, hely, uzenet, forras, kampany, hozzajarulas)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT (tipus, email) DO UPDATE SET mikor=excluded.mikor, nev=excluded.nev, telefon=excluded.telefon,
    csomag=excluded.csomag, erdeklodes=excluded.erdeklodes, hely=excluded.hely, uzenet=excluded.uzenet, hozzajarulas=excluded.hozzajarulas`)
    .bind(new Date().toISOString(), a.tipus, nev, email, szoveg(a.telefon, 30), szoveg(a.csomag, 60), szoveg(a.erdeklodes, 40), szoveg(a.hely, 40), szoveg(a.uzenet, 1500), cimke(a.forras), cimke(a.kampany), HOZZAJARULAS).run();
  return valasz(null, 200);
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname === '/admin' || url.pathname.startsWith('/admin/')) return admin(req, env, url);
    const kezelo = { '/api/esemeny': esemeny, '/api/jelentkezes': jelentkezes }[url.pathname];
    if (!kezelo) return env.ASSETS.fetch(req);
    if (req.method !== 'POST') return json({ hiba: 'Ez így nem működik.' }, 405);
    if (req.headers.get('Origin') !== url.origin) return json({ hiba: 'Ez így nem működik.' }, 403);
    const korlat = kezelo === esemeny ? env.KORLAT_MERES : env.KORLAT_URLAP;
    const { success } = await korlat.limit({ key: req.headers.get('CF-Connecting-IP') || 'ismeretlen' });
    if (!success) return json({ hiba: 'Ez most túl sok volt egyszerre. Várj egy percet, és próbáld újra.' }, 429);
    try { return await kezelo(req, env); } catch (e) {
      console.error('Mentési hiba:', e.message);
      return json({ hiba: 'Nálam akadt el valami. Próbáld újra, vagy írj a brutoczkifitness@gmail.com címre.' }, 500);
    }
  },
  // Naponta: a 12 hónapnál régebbi jelentkezések törlése, ahogy az adatkezelési oldal ígéri.
  async scheduled(_, env) {
    await env.DB.prepare('DELETE FROM jelentkezesek WHERE mikor < ?').bind(new Date(Date.now() - 365 * 864e5).toISOString()).run();
  },
};
