// Kapcsolat a Számlázz.hu automatikus felületével (Számla Agent).
// Alaphelyzetben csak előnézetet kérünk, abból nem lesz bizonylat. Valódi kiállítás csak SZAMLAZZ_TESZTFIOK=igen mellett,
// és az csak a Számlázz.hu-ban tesztüzembe állított fiókkal használható.
import { kapcsolat } from '../src/adatok.mjs';

const x = (v) => String(v).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const mezo = (xml, nev) => (xml.match(new RegExp(`<${nev}>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</${nev}>`)) || [])[1]?.trim() || '';
export const keltezes = (iso) => new Date(iso).toLocaleDateString('sv-SE', { timeZone: 'Europe/Budapest' });

async function kuld(env, mezonev, xml) {
  const f = new FormData();
  f.append(mezonev, new Blob([xml], { type: 'text/xml' }), 'keres.xml');
  const r = await fetch(env.SZAMLAZZ_CIM || 'https://www.szamlazz.hu/szamla/', { method: 'POST', body: f, signal: AbortSignal.timeout(25000) });
  return { fej: r.headers, szoveg: await r.text(), ok: r.ok };
}

// Egy korábbi, félbeszakadt próbálkozásból már lehet számla. Ezt új kiállítás előtt mindig megnézzük.
async function letezik(env, azonosito) {
  const v = await kuld(env, 'action-szamla_agent_xml', `<?xml version="1.0" encoding="UTF-8"?>
<xmlszamlaxml xmlns="http://www.szamlazz.hu/xmlszamlaxml"><szamlaagentkulcs>${x(env.SZAMLAZZ_KULCS)}</szamlaagentkulcs><rendelesSzam>${x(azonosito)}</rendelesSzam><pdf>false</pdf></xmlszamlaxml>`);
  if (!v.ok) throw new Error('A Számlázz.hu most nem válaszol.');
  return mezo(v.szoveg, 'szamlaszam');
}

// A Számlázz.hu alapszövege fizetést kér, pedig itt a vendég már fizetett.
const level = (m, t) => `Szia ${m.nev}!

Megérkezett a befizetésed, köszönöm! Itt küldöm a számládat erről: ${t.tetel}. Már ki van fizetve, nincs vele több teendőd.

Ha kérdésed van, írj nekem: ${kapcsolat.email}

Ádám`;

export function szamlaXml(env, f, m, t, elonezet) {
  const nap = keltezes(f.mikor), n = f.osszeg;
  return `<?xml version="1.0" encoding="UTF-8"?>
<xmlszamla xmlns="http://www.szamlazz.hu/xmlszamla">
<beallitasok><szamlaagentkulcs>${x(env.SZAMLAZZ_KULCS)}</szamlaagentkulcs><eszamla>false</eszamla><szamlaLetoltes>false</szamlaLetoltes><valaszVerzio>2</valaszVerzio><szamlaKulsoAzon>${x(f.azonosito)}</szamlaKulsoAzon></beallitasok>
<fejlec><teljesitesDatum>${nap}</teljesitesDatum><fizetesiHataridoDatum>${nap}</fizetesiHataridoDatum><fizmod>bankkártya</fizmod><penznem>HUF</penznem><szamlaNyelve>hu</szamlaNyelve><rendelesSzam>${x(f.azonosito)}</rendelesSzam><fizetve>true</fizetve>${elonezet ? '<elonezetpdf>true</elonezetpdf>' : ''}</fejlec>
<elado><emailTargy>${x('Számla: ' + t.tetel)}</emailTargy><emailSzoveg>${x(level(m, t))}</emailSzoveg></elado>
<vevo><nev>${x(m.nev)}</nev><orszag>Magyarország</orszag><irsz>${x(m.irsz)}</irsz><telepules>${x(m.telepules)}</telepules><cim>${x(m.cim)}</cim><email>${x(m.email)}</email><sendEmail>${!elonezet}</sendEmail><adoalany>-1</adoalany></vevo>
<tetelek><tetel><megnevezes>${x(t.tetel)}</megnevezes><mennyiseg>1</mennyiseg><mennyisegiEgyseg>${t.havi ? 'hó' : 'db'}</mennyisegiEgyseg><nettoEgysegar>${n}</nettoEgysegar><afakulcs>AAM</afakulcs><nettoErtek>${n}</nettoErtek><afaErtek>0</afaErtek><bruttoErtek>${n}</bruttoErtek></tetel></tetelek>
</xmlszamla>`;
}

async function kiallit(env, f, m, t) {
  if (!env.SZAMLAZZ_KULCS) return { allapot: 'minta', szam: '' };
  const elonezet = env.SZAMLAZZ_TESZTFIOK !== 'igen';
  if (!elonezet && f.probalkozas > 1) {
    const regi = await letezik(env, f.azonosito);
    if (regi) return { allapot: 'kesz', szam: regi };
  }
  const v = await kuld(env, 'action-xmlagentxmlfile', szamlaXml(env, f, m, t, elonezet));
  const kod = v.fej.get('szlahu_error_code') || mezo(v.szoveg, 'hibakod');
  if (!v.ok || kod || mezo(v.szoveg, 'sikeres') === 'false') throw new Error(`Számlázz.hu hiba${kod ? ', kód: ' + kod : ''}`);
  if (elonezet) return { allapot: 'elonezet', szam: '' };
  const szam = decodeURIComponent(v.fej.get('szlahu_szamlaszam') || '') || mezo(v.szoveg, 'szamlaszam');
  if (!szam) throw new Error('A Számlázz.hu nem küldött számlaszámot.');
  return { allapot: 'kesz', szam };
}

export const LEGTOBB = 5; // ennél többször ugyanazt a kérést a Számlázz.hu szabálya szerint sem küldhetjük

// Egyszerre csak egy folyamat dolgozhat egy fizetésen: aki az állapotot átírja, az viszi végig.
export async function szamlaz(env, id, termek) {
  const f = await env.DB.prepare(`UPDATE fizetesek SET szamla_allapot='folyamatban', probalkozas=probalkozas+1, utolso=?
    WHERE id=? AND szamla_allapot IN ('var','hiba') AND probalkozas<? RETURNING *`).bind(new Date().toISOString(), id, LEGTOBB).first();
  if (!f) return;
  const m = await env.DB.prepare('SELECT * FROM megrendelesek WHERE id=?').bind(f.megrendeles_id).first();
  const t = termek(m.csomag);
  let ki;
  try { ki = { ...(await kiallit(env, f, m, f.resz ? { ...t, tetel: `${t.tetel}, ${f.resz}. részlet` } : t)), hiba: '' }; } catch (e) { ki = { allapot: 'hiba', szam: '', hiba: String(e.message).slice(0, 200) }; }
  await env.DB.prepare('UPDATE fizetesek SET szamla_allapot=?, szamlaszam=?, hiba=? WHERE id=?').bind(ki.allapot, ki.szam, ki.hiba, id).run();
}
