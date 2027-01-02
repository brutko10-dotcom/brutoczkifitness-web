import { nap } from './index.js';
import { KERDESEK } from './kerdesek.js';

// Ádám saját felülete: látogatottság és jelentkezések. Belépés: adam + az ADMIN_JELSZO titok.
const e = (v) => String(v).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const fejlec = {
  'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex', 'X-Frame-Options': 'DENY', 'Referrer-Policy': 'same-origin',
  'Content-Security-Policy': "default-src 'none'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
};
const TIPUS = { hozzaferes: 'Korai hozzáférés', szemelyi: 'Személyi edzés', glp: 'GLP-1 program', online: 'Online edzés', etkezes: 'Táplálkozási tanácsadás' };
const ERD = { taplalkozas: 'étkezés', teljes: 'étkezés és edzés', fogyas: 'fogyás', izom: 'izmosodás', ero: 'erősödés', kezdes: 'elkezdeni mozogni', verseny: 'verseny', egyeni: 'egyedül', paros: 'párban' };

const felel = (s) => { const v = JSON.parse(s); return `<dl>${KERDESEK.filter((k) => v[k.kod]).map((k) => `<dt>${e(k.kerdes)}</dt><dd>${e(v[k.kod])}</dd>`).join('')}</dl>`; };

const lap = (t, status = 200, extra = {}) => new Response(`<!doctype html><html lang="hu"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Számok és jelentkezések</title><link rel="stylesheet" href="/stilus.css"><style>
main{max-width:1100px;margin:auto;padding:28px 20px 80px;display:grid;gap:44px}h1{font-size:34px}h2{font-size:25px;margin-bottom:14px}
.valt{display:flex;gap:8px;margin-top:14px}.valt a{padding:9px 16px;border-radius:4px;background:var(--kartya);color:var(--feher);text-decoration:none;font-weight:600}.valt [aria-current]{background:var(--kek);color:#fff}
.fo{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:24px}.fo strong{display:block;font-size:44px;line-height:1.1;color:var(--fenyes)}
.oszlop{display:flex;align-items:flex-end;gap:2px;height:150px;border-bottom:1.5px solid var(--vonal)}.oszlop i{flex:1;background:var(--fenyes);border-radius:2px 2px 0 0;min-height:1px}
.veg{display:flex;justify-content:space-between;font-size:14px;color:var(--halk);margin-top:6px}
.t{overflow-x:auto}table{border-collapse:collapse;width:100%;font-size:16px}th,td{text-align:left;padding:9px 14px 9px 0;border-bottom:1px solid var(--vonal);vertical-align:top}td.n,th.n{text-align:right;font-variant-numeric:tabular-nums}
article{background:var(--kartya);border-radius:6px;padding:18px 20px;margin-bottom:12px;display:grid;gap:6px}article p{white-space:pre-wrap;overflow-wrap:anywhere}article small{color:var(--halk);font-size:15px}dl{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr);gap:4px 16px;font-size:16px;margin:6px 0}dt{color:var(--halk)}dd{margin:0;overflow-wrap:anywhere}article form{margin-top:4px}article button{font:600 15px Archivo,system-ui;color:#ff9d9d;background:none;border:0;padding:10px 0;cursor:pointer;text-decoration:underline}
</style></head><body><main>${t}</main></body></html>`, { status, headers: { ...fejlec, ...extra } });

async function egyezik(a, b) {
  const h = (s) => crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  const [x, y] = (await Promise.all([h(a), h(b)])).map((v) => new Uint8Array(v));
  return x.reduce((d, v, i) => d | (v ^ y[i]), 0) === 0;
}

export async function admin(req, env, url) {
  const jelszo = env.ADMIN_JELSZO || '';
  if (jelszo.length < 12) return lap('<h1>Még nincs jelszó beállítva</h1><p>A Cloudflare felületén vedd fel az ADMIN_JELSZO nevű titkot, legalább 12 karakterrel. Utána itt „adam” névvel tudsz belépni.</p>', 503);
  const kapott = req.headers.get('Authorization') || '';
  if (kapott) {
    const { success } = await env.KORLAT_BELEPES.limit({ key: req.headers.get('CF-Connecting-IP') || 'ismeretlen' });
    if (!success) return lap('<h1>Túl sok próbálkozás</h1><p>Várj egy percet, aztán próbáld újra.</p>', 429);
  }
  const vart = 'Basic ' + btoa(String.fromCharCode(...new TextEncoder().encode('adam:' + jelszo)));
  if (!(await egyezik(kapott, vart))) return lap('<h1>Belépés szükséges</h1>', 401, { 'WWW-Authenticate': 'Basic realm="Brutoczkifitness", charset="UTF-8"' });

  if (req.method === 'POST' && url.pathname === '/admin/torles') {
    if (req.headers.get('Origin') !== url.origin) return lap('<h1>Ez így nem működik</h1>', 403);
    await env.DB.prepare('DELETE FROM jelentkezesek WHERE id = ?').bind(Number((await req.formData()).get('id')) || 0).run();
    return Response.redirect(new URL('/admin', url), 303);
  }
  if (req.method !== 'GET') return lap('<h1>Ez így nem működik</h1>', 405);

  const napok = [7, 30, 90].includes(+url.searchParams.get('nap')) ? +url.searchParams.get('nap') : 30;
  const sor = Array.from({ length: napok }, (_, i) => nap(new Date(Date.now() - (napok - 1 - i) * 864e5)));
  const tol = sor[0], q = (sql) => env.DB.prepare(sql).bind(tol);
  const [ossz, naponta, forras, oldal, gomb, eszkoz, lista] = (await env.DB.batch([
    q('SELECT esemeny, cimke, SUM(db) db FROM meres WHERE nap >= ? GROUP BY 1, 2'),
    q("SELECT nap, SUM(db) db FROM meres WHERE nap >= ? AND esemeny = 'belepes' GROUP BY 1"),
    q("SELECT forras, kampany, SUM(CASE WHEN esemeny='belepes' THEN db ELSE 0 END) be, SUM(CASE WHEN esemeny='urlap-kuldes' THEN db ELSE 0 END) ki FROM meres WHERE nap >= ? GROUP BY 1, 2 HAVING be + ki > 0 ORDER BY be DESC LIMIT 20"),
    q("SELECT oldal, SUM(db) db FROM meres WHERE nap >= ? AND esemeny='megtekintes' GROUP BY 1 ORDER BY 2 DESC"),
    q("SELECT oldal, cimke, SUM(db) db FROM meres WHERE nap >= ? AND esemeny='kattintas' GROUP BY 1, 2 ORDER BY 3 DESC LIMIT 20"),
    q("SELECT eszkoz, SUM(db) db FROM meres WHERE nap >= ? AND esemeny='belepes' GROUP BY 1"),
    env.DB.prepare('SELECT * FROM jelentkezesek ORDER BY mikor DESC LIMIT 200'),
  ])).map((r) => r.results);

  const db = (es, c) => ossz.filter((o) => o.esemeny === es && (c === undefined || o.cimke === c)).reduce((s, o) => s + o.db, 0);
  const be = db('belepes'), kezd = db('urlap-kezdes'), kuld = db('urlap-kuldes');
  const pct = (a, b) => b ? (100 * a / b).toLocaleString('hu-HU', { maximumFractionDigits: 1 }) + '%' : '–';
  const napi = Object.fromEntries(naponta.map((n) => [n.nap, n.db])), max = Math.max(1, ...Object.values(napi));
  const tabla = (fej, sorok) => sorok.length ? `<div class="t"><table><thead><tr>${fej.map((f, i) => `<th${i ? ' class="n"' : ''}>${f}</th>`).join('')}</tr></thead><tbody>${sorok.map((s) => `<tr>${s.map((c, i) => `<td${i ? ' class="n"' : ''}>${e(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '<p>Még nincs adat.</p>';

  return lap(`
<div><h1>Számok és jelentkezések</h1><nav class="valt">${[7, 30, 90].map((n) => `<a href="/admin?nap=${n}"${n === napok ? ' aria-current="page"' : ''}>${n} nap</a>`).join('')}</nav></div>
<section><h2>Jelentkezések</h2>${lista.length ? lista.map((j) => `<article><b>${e(j.nev)}, ${e(TIPUS[j.tipus] || j.tipus)}</b><span><a href="mailto:${e(encodeURIComponent(j.email).replace('%40', '@'))}">${e(j.email)}</a>${j.telefon ? `, ${e(j.telefon)}` : ''}</span>${j.uzenet ? `<p>${e(j.uzenet)}</p>` : ''}${j.valaszok ? felel(j.valaszok) : ''}<small>${e(new Date(j.mikor).toLocaleString('hu-HU', { timeZone: 'Europe/Budapest', dateStyle: 'medium', timeStyle: 'short' }))}${j.csomag ? `, ${e(j.csomag)}` : ''}${j.erdeklodes ? `, ${e(ERD[j.erdeklodes] || j.erdeklodes)}` : ''}${j.hely ? `, hely: ${e(j.hely)}` : ''}${j.forras ? `, innen: ${e(j.forras)}` : ''}</small><form method="post" action="/admin/torles"><input type="hidden" name="id" value="${j.id}"><button>Végleges törlés</button></form></article>`).join('') : '<p>Még senki nem jelentkezett.</p>'}</section>
<section class="fo"><div><strong>${be}</strong>látogatás</div><div><strong>${kezd}</strong>elkezdett űrlap</div><div><strong>${kuld}</strong>elküldött űrlap</div><div><strong>${pct(kuld, be)}</strong>látogatásból jelentkezés</div></section>
<section><h2>Látogatások naponta</h2><div class="oszlop" role="img" aria-label="Napi látogatások, legtöbb egy nap: ${max}">${sor.map((n) => `<i title="${n}: ${napi[n] || 0}" style="height:${100 * (napi[n] || 0) / max}%"></i>`).join('')}</div><div class="veg"><span>${sor[0]}</span><span>legtöbb egy nap: ${be ? max : 0}</span><span>${sor.at(-1)}</span></div></section>
<section><h2>Honnan jönnek, és ki jelentkezik?</h2>${tabla(['Forrás', 'Látogatás', 'Űrlap', 'Arány'], forras.map((f) => [f.forras + (f.kampany ? `, ${f.kampany}` : ''), f.be, f.ki, pct(f.ki, f.be)]))}</section>
<section><h2>Oldalak</h2>${tabla(['Oldal', 'Megtekintés'], oldal.map((o) => [o.oldal, o.db]))}</section>
<section><h2>Gombok</h2>${tabla(['Gomb', 'Kattintás'], gomb.map((g) => [`${g.oldal} ${g.cimke}`, g.db]))}</section>
<section><h2>Eszköz</h2>${tabla(['Eszköz', 'Látogatás'], eszkoz.map((x) => [x.eszkoz, x.db]))}</section>
<p>A látogatás egy érkezést jelent, nem egy embert: ha valaki kétszer jön, kettőnek számít. Aki a böngészőjében letiltotta a követést, az nincs benne.</p>`);
}
