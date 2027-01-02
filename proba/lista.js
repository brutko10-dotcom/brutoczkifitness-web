// Ádám listája a fizetésekről és a számlákról: /admin/fizetesek
import { ft } from '../src/adatok.mjs';
const e = (v) => String(v).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const ido = (v) => new Date(v).toLocaleString('hu-HU', { timeZone: 'Europe/Budapest', dateStyle: 'medium', timeStyle: 'short' });
export const SZAMLA = { var: 'számla: sorban áll', folyamatban: 'számla: most készül', minta: 'számla: minta, valódi nem készült', elonezet: 'számla: a Számlázz.hu előnézete rendben', kesz: 'számla kész', hiba: 'a számla elakadt' };
const RESZLET = { keszul: 'az első részletre vár', var: 'levonásra vár', ujra: 'nem sikerült, újrapróbálom', levonas: 'most vonom le', szunetel: 'NEM FIZETETT, a munka szünetel', fizetve: 'kifizetve', leallitva: 'leállítva' };
const REND = { 'fizetesre-var': 'fizetésre vár', fizetve: 'fizetve', sikertelen: 'sikertelen fizetés', lemondva: 'lemondva' };

export async function fizetesLista(env, termek, legtobb) {
  const [{ results: r }, { results: f }, { results: k }] = await env.DB.batch([
    env.DB.prepare('SELECT * FROM megrendelesek ORDER BY id DESC LIMIT 200'),
    env.DB.prepare('SELECT * FROM fizetesek ORDER BY id DESC LIMIT 1000'),
    env.DB.prepare('SELECT * FROM reszletek'),
  ]);
  const gond = f.filter((x) => x.szamla_allapot === 'hiba').length;
  const tartozas = k.filter((x) => ['ujra', 'szunetel'].includes(x.allapot)).length;
  const masodik = (x) => x ? `<p${['ujra', 'szunetel'].includes(x.allapot) ? ' class="gond"' : ''}>Második részlet: <b>${ft(x.osszeg)}</b>, ${e(x.esedekes)}, ${RESZLET[x.allapot]}${x.hiba ? `<small>${e(x.hiba)}</small>` : ''}</p>${['keszul', 'var', 'ujra', 'szunetel'].includes(x.allapot) ? `<form method="post" action="/admin/fizetesek"><input type="hidden" name="mit" value="leallit"><input type="hidden" name="id" value="${x.id}"><button class="gomb kicsi">Nem vonom le, leállítom</button></form>` : ''}` : '';
  const osszes = f.reduce((s, x) => s + x.osszeg, 0);
  const sor = (x) => `<li${x.szamla_allapot === 'hiba' ? ' class="gond"' : ''}>${e(ido(x.mikor))}, <b>${ft(x.osszeg)}</b>, ${SZAMLA[x.szamla_allapot]}${x.szamlaszam ? `: ${e(x.szamlaszam)}` : ''}${x.hiba ? `<small>${e(x.hiba)} Próbálkozás: ${x.probalkozas} / ${legtobb}</small>` : ''}${x.szamla_allapot === 'hiba' && x.probalkozas < legtobb ? `<form method="post" action="/admin/fizetesek"><input type="hidden" name="id" value="${x.id}"><button class="gomb kicsi">Újrapróbálom</button></form>` : ''}</li>`;
  return new Response(`<!doctype html><html lang="hu"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Fizetések, próba</title><link rel="stylesheet" href="/stilus.css"><link rel="stylesheet" href="/fizetes.css"></head><body><main class="lista-lap">
<h1>Fizetések, próba</h1><p><a href="/admin">Számok és jelentkezések</a></p>
<p class="nagy">${f.length} fizetés, összesen ${ft(osszes)}. ${gond ? `<b class="gond">${gond} számla elakadt, nézd meg lent.</b>` : 'Nincs elakadt számla.'} ${tartozas ? `<b class="gond">${tartozas} második részlet nem érkezett meg.</b>` : ''}</p>
${r.map((m) => `<article><h2>${e(m.nev)}</h2><p>${e(termek(m.csomag)?.nev || m.csomag)}, ${ft(m.osszeg)}, <b>${REND[m.allapot]}</b></p><p>${e(m.email)}<br>${e(m.irsz)} ${e(m.telepules)}, ${e(m.cim)}</p><ul>${f.filter((x) => x.megrendeles_id === m.id).map(sor).join('') || '<li>Még nem érkezett fizetés.</li>'}</ul>${masodik(k.find((x) => x.megrendeles_id === m.id))}</article>`).join('') || '<p>Még nincs megrendelés.</p>'}
</main></body></html>`, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex', 'Referrer-Policy': 'same-origin', 'X-Frame-Options': 'DENY',
    'Content-Security-Policy': "default-src 'none'; style-src 'self'; font-src 'self'; img-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'" } });
}
