'use strict';
{
  const $ = (s) => document.querySelector(s);
  const p = new URLSearchParams(location.search), kulcs = p.get('rendeles') || '';
  const ft = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0') + '\u00a0Ft';
  const datum = (d) => new Date(d).toLocaleDateString('hu-HU', { timeZone: 'Europe/Budapest', dateStyle: 'long' });
  const kuld = async (ut, adat) => {
    let r;
    try { r = await fetch(ut, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(adat) }); } catch { throw new Error('Nem ment el. Nézd meg, van-e interneted, és próbáld újra.'); }
    const j = await r.json();
    if (!r.ok) throw new Error(j.hiba);
    return j;
  };
  const elem = (nev, szoveg, osztaly) => { const e = document.createElement(nev); if (szoveg) e.textContent = szoveg; if (osztaly) e.className = osztaly; return e; };

  // ---- Megrendelés ----
  const f = $('form[data-nev=megrendeles]');
  if (f) {
    const h = $('#havonta'), g = f.querySelector('button.gomb');
    const igazit = () => {
      const havi = 'havi' in f.querySelector('[name=csomag]:checked').dataset;
      h.hidden = !havi; h.querySelector('input').disabled = !havi;
      const { felido, ar } = f.querySelector('[name=csomag]:checked').dataset;
      $('#reszletes').hidden = !felido;
      if (!felido) f.querySelector('[name=reszlet][value=egyben]').checked = true;
      else { $('#egyben').textContent = ft(ar); $('#ketto').textContent = '2 × ' + ft(ar / 2); }
      const ketto = f.querySelector('[name=reszlet]:checked').value === 'ketto';
      for (const s of ['#indulas', '#masodik']) { $(s).hidden = !ketto; $(s + ' input').disabled = !ketto; }
      const nap = f.indulas.value;
      $('#mennyi').textContent = ketto && nap ? ` (${ft(ar / 2)}, ${datum(new Date(Date.parse(nap + 'T12:00:00Z') + felido * 864e5))})` : '';
    };
    const valasztott = f.querySelector(`[name=csomag][value="${CSS.escape(p.get('csomag') || '')}"]`);
    if (valasztott) valasztott.checked = true;
    const ma = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Budapest' });
    f.indulas.min = f.indulas.value = ma;
    f.indulas.max = new Date(Date.parse(ma + 'T12:00:00Z') + 60 * 864e5).toISOString().slice(0, 10);
    f.addEventListener('change', igazit);
    addEventListener('pageshow', () => { g.disabled = false; f.querySelector('.valasz').textContent = ''; igazit(); });
    igazit();
  }

  // ---- A bank oldala helyett ----
  const b = $('#bank');
  if (b) {
    const v = b.querySelector('.valasz'), gombok = b.querySelectorAll('button');
    const hiba = (e) => { v.className = 'valasz hiba'; v.textContent = e.message; for (const g of gombok) g.disabled = false; };
    kuld('/api/rendeles-allapot', { kulcs }).then((m) => { $('#mit').textContent = `${m.csomag}: ${ft(m.reszlet ? m.osszeg - m.reszlet.osszeg : m.osszeg)}${m.havi ? ' havonta' : m.reszlet ? ', az első részlet' : ''}`; }, (e) => { hiba(e); b.querySelector('.gombok').hidden = true; });
    b.addEventListener('click', async (e) => {
      const mit = e.target.dataset?.mit;
      if (!mit) return;
      for (const g of gombok) g.disabled = true;
      try { await kuld('/api/proba-fizetes', { kulcs, mit }); location.assign('/fizetes-kesz/?rendeles=' + kulcs); } catch (x) { hiba(x); }
    });
  }

  // ---- Fizetés után ----
  const fo = $('#fo');
  if (fo) {
    const al = $('#al'), teendok = $('#teendok'), szamlak = $('#szamlak'), uzenet = $('#uzenet');
    let proba = 0, szamlaproba = 0;
    const gomb = (szoveg, osztaly, mit) => {
      const g = elem('button', szoveg, 'gomb ' + osztaly);
      g.addEventListener('click', async () => {
        g.disabled = true; uzenet.textContent = '';
        try { await mit(); await rajzol(); } catch (e) { uzenet.className = 'valasz hiba'; uzenet.textContent = e.message; g.disabled = false; }
      });
      return g;
    };
    const szamla = (m, x, i) => {
      const d = elem('article', '', 'szamla');
      const nap = new Date(x.mikor).toLocaleDateString('hu-HU', { timeZone: 'Europe/Budapest', dateStyle: 'long' });
      const cim = { kesz: 'Számla ' + x.szamlaszam, hiba: 'A számlád készül', folyamatban: 'A számlád készül', var: 'A számlád készül' }[x.szamla_allapot] || 'Számla, minta';
      d.append(elem('h2', cim + (x.resz ? `, ${x.resz}. részlet` : m.fizetesek.length > 1 ? `, ${i + 1}. hónap` : '')));
      const l = elem('dl');
      for (const [k, v] of [['Eladó', 'Brutóczki Ádám e.v.'], ['Vevő', m.nev], ['Cím', m.cim], ['Tétel', m.tetel + (x.resz ? `, ${x.resz}. részlet` : '')], ['Kelt és teljesült', nap], ['Fizetés', 'bankkártya, kifizetve'], ['Áfa', 'alanyi adómentes']]) l.append(elem('dt', k), elem('dd', v));
      d.append(l, elem('p', ft(x.osszeg), 'vegosszeg'));
      if (x.szamla_allapot === 'minta' || x.szamla_allapot === 'elonezet') d.append(elem('p', 'Ez minta. Valódi számla nem készült, és a NAV-hoz nem ment semmi.', 'apro'));
      return d;
    };
    const ALLAPOT = { var: 'levonásra vár', ujra: 'nem ment át, újra megpróbálom', levonas: 'most vonom le', szunetel: 'nem ment át, a közös munka szünetel', fizetve: 'kifizetve', leallitva: 'nem vonom le' };
    const masodik = (m) => {
      const r = m.reszlet, nyitott = ['var', 'ujra', 'szunetel'].includes(r.allapot);
      al.textContent = `${m.csomag}, két részletben. A számlát erre a címre küldöm: ${m.email}. A második részlet: ${ft(r.osszeg)}, ${datum((r.allapot === 'ujra' ? r.kovetkezo : r.esedekes) + 'T12:00:00Z')}, ${ALLAPOT[r.allapot]}.`;
      if (r.allapot === 'fizetve') fo.textContent = 'Minden kifizetve, köszönöm!';
      if (r.allapot === 'ujra' || r.allapot === 'szunetel') fo.textContent = 'Nem ment át a második részlet';
      if (nyitott) teendok.append(gomb('Kifizetem most a másodikat', '', async () => { const j = await kuld('/api/masodik-reszlet', { kulcs }); if (j.tovabb) { location.assign(j.tovabb); await new Promise(() => {}); } }));
      const szolt = m.levelek.length;
      if (r.allapot === 'var' || r.allapot === 'ujra') {
        teendok.append(gomb(szolt ? 'Próba: jöjjön el a levonás napja' : 'Próba: 3 nappal a levonás előtt', 'vonalas', () => kuld('/api/proba-ugras', { kulcs })));
        if (szolt) teendok.append(gomb('Próba: a bank elutasítja', 'vonalas', () => kuld('/api/proba-ugras', { kulcs, mit: 'bukjon' })));
      }
      for (const l of m.levelek) {
        const d = elem('article', '', 'szamla level');
        d.append(elem('p', 'Próba: ezt a levelet kapná a vendég. Most még nem megy ki.', 'apro'), elem('h2', l.targy), elem('p', l.szoveg, 'levelszoveg'));
        szamlak.prepend(d);
      }
    };
    const rajzol = async () => {
      const m = await kuld('/api/rendeles-allapot', { kulcs });
      const van = m.fizetesek.length;
      teendok.replaceChildren(); szamlak.replaceChildren(...m.fizetesek.map((x, i) => szamla(m, x, i)).reverse());
      if (m.allapot === 'lemondva') { fo.textContent = 'Lemondtad az előfizetést'; al.textContent = 'Több levonás nem lesz. A már kifizetett hónap végéig dolgozunk tovább.'; return; }
      if (van && m.allapot === 'fizetve') {
        // A számla pár másodperccel a fizetés után készül el, addig magától frissül az oldal.
        if (['var', 'folyamatban'].includes(m.fizetesek.at(-1).szamla_allapot) && szamlaproba++ < 15) setTimeout(() => rajzol().catch(hibas), 2000);
        fo.textContent = 'Megérkezett, köszönöm!';
        al.textContent = `${m.csomag}, ${ft(m.osszeg)}${m.havi ? ' havonta' : ''}. A számlát erre a címre küldöm: ${m.email}. A kezdésről e-mailben írok.`;
        if (m.reszlet) masodik(m);
        if (m.havi) {
          if (m.jatek) teendok.append(gomb('Próba: jöjjön a következő hónap', '', () => kuld('/api/proba-fizetes', { kulcs, mit: 'honap' })));
          teendok.append(gomb('Lemondom az előfizetést', 'vonalas', () => kuld('/api/lemondas', { kulcs })));
        }
        return;
      }
      if (m.allapot === 'sikertelen') {
        fo.textContent = 'Nem sikerült a fizetés';
        al.textContent = 'A bank nem engedte át. Nem vontam le semmit, és számla sem készült. Próbáld újra, vagy másik kártyával.';
        const a = elem('a', 'Újra megpróbálom', 'gomb'); a.href = '/megrendeles/?csomag=' + m.kod; teendok.append(a);
        return;
      }
      fo.textContent = 'Várom a bank válaszát…'; al.textContent = 'Ez általában pár másodperc.';
      if (proba++ < 20) setTimeout(() => rajzol().catch(hibas), 2000); else al.textContent = 'Még nem jött válasz. Frissítsd az oldalt pár perc múlva, ne fizess még egyszer.';
    };
    const hibas = (e) => { fo.textContent = 'Itt most nincs megrendelés'; al.textContent = e.message; };
    rajzol().catch(hibas);
  }
}
