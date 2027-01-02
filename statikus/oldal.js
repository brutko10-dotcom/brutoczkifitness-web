'use strict';
{
  // ---- Mérés: süti, azonosító és tárolás nélkül. Csak összesített számok készülnek belőle. ----
  const url = new URL(location.href);
  let forras = (url.searchParams.get('utm_source') || url.searchParams.get('forras') || '').toLowerCase();
  const kampany = (url.searchParams.get('utm_campaign') || url.searchParams.get('kampany') || '').toLowerCase();
  let belepes = true;
  if (document.referrer) {
    const h = new URL(document.referrer).hostname.replace(/^www\./, '');
    if (h === location.hostname) belepes = false;
    else if (!forras) forras = h;
  }
  if (!forras) forras = 'közvetlen';
  if (url.searchParams.has('forras')) {
    url.searchParams.delete('forras'); url.searchParams.delete('kampany');
    history.replaceState(null, '', url);
  }
  const nemKeri = navigator.globalPrivacyControl || navigator.doNotTrack === '1';
  const mer = (esemeny, cimke = '') => {
    if (nemKeri) return;
    const adat = JSON.stringify({ oldal: location.pathname, esemeny, cimke, forras, kampany });
    if (!navigator.sendBeacon?.('/api/esemeny', adat)) fetch('/api/esemeny', { method: 'POST', body: adat, keepalive: true }).catch(() => {});
  };
  mer('megtekintes');
  if (belepes) mer('belepes');

  // Belső linken továbbvisszük, honnan jött a látogató, így tárolás nélkül is látszik a jelentkezés forrása.
  addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a) return;
    if (a.dataset.meres) mer('kattintas', a.dataset.meres);
    if (a.dataset.csomag) {
      const v = document.querySelector('#jelentkezes [name=csomag]');
      if (v) v.value = a.dataset.csomag;
    }
    if (a.origin === location.origin && a.pathname !== location.pathname && !nemKeri && forras !== 'közvetlen') {
      const c = new URL(a.href); c.searchParams.set('forras', forras);
      if (kampany) c.searchParams.set('kampany', kampany);
      a.href = c.href;
    }
  });

  // ---- Súlyemelési példa ----
  const gep = document.getElementById('gep');
  if (gep) {
    const s = [12, 12, 10];
    let hasznalta = false;
    const szamol = () => {
      const biztos = gep.querySelector('[name=biztos]:checked').value === '1';
      const jo = gep.querySelector('[name=het]:checked').value === '1';
      const kesz = s.filter((x) => x >= 12).length, keves = s.some((x) => x < 8);
      let e = '60 kg, 3 × 12 a cél', m;
      if (!jo) { e = '60 kg, marad a súly'; m = 'Fárasztó hét volt, ilyenkor nem erőltetjük. Ez nem elakadás, jövő héten újra megnézzük.'; }
      else if (kesz === 3 && biztos) { e = '62,5 kg, 3 × 8 a cél'; m = 'Mindhárom sorozatban megvan a 12, és magabiztos is vagy. Jöhet a következő lépcső, onnan építjük újra.'; }
      else if (kesz === 3) { e = '60 kg, 3 × 12 még egyszer'; m = 'Az ismétlés megvan, a magabiztosság még nem. Előbb legyen a tiéd ez a súly.'; }
      else if (keves) { e = '60 kg, 3 × 8 a cél'; m = 'Még nincs meg minden sorozatban a 8. Marad a súly, előbb a tartomány alját szedjük össze.'; }
      else m = kesz ? (kesz === 2 ? 'Két' : 'Egy') + ' sorozatban már megvan a 12. Marad a súly, a többit is felhozzuk.' : 'Jó helyen vagy a 8 és 12 között. Marad a súly, most az ismétlésszámot növeljük.';
      document.getElementById('ered').textContent = e;
      document.getElementById('miert').textContent = m;
    };
    const valtozott = () => { szamol(); if (!hasznalta) { hasznalta = true; mer('kattintas', 'pelda-kiprobalva'); } };
    gep.addEventListener('click', (e) => {
      const b = e.target.closest('[data-lep]');
      if (!b) return;
      const n = b.dataset.s - 1;
      s[n] = Math.min(12, Math.max(4, s[n] + +b.dataset.lep));
      document.getElementById('s' + b.dataset.s).textContent = s[n];
      valtozott();
    });
    gep.addEventListener('change', valtozott);
    szamol();
  }

  // ---- Előtte–utána képek húzható vonallal ----
  // Előtte–utána: a kép bármely pontján húzva (ujjal vagy egérrel) mozog a határ, koppintásra odaugrik. Lapozni a nyilakkal lehet.
  // Ujjnál érintési eseményeket figyelünk, mert a mutatóeseményeket a telefon böngészője görgetéskor megszakítja.
  for (const d of document.querySelectorAll('.huzo')) {
    const h = d.querySelector('input');
    const rajzol = () => d.style.setProperty('--h', h.value + '%');
    const ide = (x) => { const r = d.getBoundingClientRect(); h.value = (x - r.left) / r.width * 100; rajzol(); };
    h.addEventListener('input', rajzol);
    let x0, y0, irany;
    d.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; irany = ''; }, { passive: true });
    d.addEventListener('touchmove', (e) => {
      const { clientX: x, clientY: y } = e.touches[0];
      if (!irany && Math.hypot(x - x0, y - y0) > 4) irany = Math.abs(x - x0) >= Math.abs(y - y0) ? 'oldalra' : 'le';
      if (irany === 'le') return;
      if (e.cancelable) e.preventDefault();
      if (irany) ide(x);
    }, { passive: false });
    d.addEventListener('touchend', (e) => { if (!irany) ide(e.changedTouches[0].clientX); });
    d.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button) return;
      const mozog = (m) => ide(m.clientX);
      d.setPointerCapture(e.pointerId); ide(e.clientX);
      d.addEventListener('pointermove', mozog);
      d.addEventListener('lostpointercapture', () => d.removeEventListener('pointermove', mozog), { once: true });
    });
  }

  // Lapozható sorok: nyilak és számláló.
  for (const l of document.querySelectorAll('.lapozo')) {
    const sor = l.querySelector('.lapok'), ki = l.querySelector('.lapoz span'), [elozo, kovetkezo] = l.querySelectorAll('button'), db = sor.children.length;
    const lepes = () => sor.children[1].offsetLeft - sor.children[0].offsetLeft;
    const frissit = () => {
      const hany = Math.max(1, Math.floor((sor.clientWidth + 20) / lepes())), elso = Math.round(sor.scrollLeft / lepes()) + 1, vege = sor.scrollLeft + sor.clientWidth >= sor.scrollWidth - 4;
      const tol = vege ? db - hany + 1 : elso;
      ki.textContent = hany > 1 ? `${tol}–${tol + hany - 1} / ${db}` : `${tol} / ${db}`;
      elozo.disabled = sor.scrollLeft < 4; kovetkezo.disabled = vege;
    };
    for (const g of [elozo, kovetkezo]) g.addEventListener('click', () => {
      const hany = Math.max(1, Math.floor((sor.clientWidth + 20) / lepes()));
      sor.scrollBy({ left: g.dataset.lapoz * hany * lepes(), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
    });
    sor.addEventListener('scroll', frissit, { passive: true }); addEventListener('resize', frissit); frissit();
  }

  // ---- Telefonos menü: kívülre kattintva vagy Esc-re bezárul ----
  const menu = document.querySelector('.menu');
  addEventListener('click', (e) => { if (menu.open && (!menu.contains(e.target) || e.target.closest('.menu a'))) menu.open = false; });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.open) { menu.open = false; menu.firstElementChild.focus(); } });

  // ---- Űrlapok ----
  for (const f of document.querySelectorAll('form.urlap:not(.kerdoiv)')) {
    const nev = f.dataset.nev, v = f.querySelector('.valasz'), g = f.querySelector('button.gomb');
    f.addEventListener('input', () => mer('urlap-kezdes', nev), { once: true });
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      g.disabled = true; v.className = 'valasz'; v.textContent = 'Küldöm…';
      const d = Object.fromEntries(new FormData(f));
      Object.assign(d, nemKeri ? {} : { forras, kampany });
      try {
        const r = await fetch(f.action, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) });
        const j = await r.json();
        if (!r.ok) throw new Error(j.hiba);
        mer('urlap-kuldes', nev);
        if (j.tovabb) { location.assign(j.tovabb); return; }
        const k = document.createElement('div');
        k.className = 'kesz'; k.tabIndex = -1;
        const h = document.createElement('h3'), p = document.createElement('p');
        h.textContent = `Megkaptam, köszönöm, ${d.nev.trim()}!`;
        p.textContent = nev === 'hozzaferes' ? 'Írok, amint beléphetsz. Addig is jó edzést!' : 'E-mailben jelentkezem. Ha pár napig nem látsz tőlem levelet, nézd meg a levélszemetet is.';
        k.append(h, p); f.replaceChildren(k); k.focus();
      } catch (err) {
        g.disabled = false; v.className = 'valasz hiba';
        v.textContent = err instanceof TypeError || !err.message ? 'Nem ment el. Nézd meg, van-e interneted, és próbáld újra.' : err.message;
      }
    });
  }

  // ---- Kérdések a GLP-1 jelentkezés után. A kulcs a cím # utáni részében jön, így nem kerül naplóba. ----
  const kf = document.querySelector('form.kerdoiv');
  if (kf) {
    const kulcs = location.hash.slice(1), v = kf.querySelector('.valasz'), g = kf.querySelector('button.gomb');
    const van = /^[0-9a-f]{32}$/.test(kulcs);
    document.getElementById('nincs-kulcs').hidden = van;
    document.getElementById('van-kulcs').hidden = document.getElementById('kerdesek').hidden = !van;
    kf.addEventListener('change', () => {
      for (const m of kf.querySelectorAll('[data-ha]')) m.hidden = !m.dataset.ertek.split('|').includes(new FormData(kf).get(m.dataset.ha));
    });
    kf.addEventListener('submit', async (e) => {
      e.preventDefault();
      g.disabled = true; v.className = 'valasz'; v.textContent = 'Küldöm…';
      const fd = new FormData(kf), d = { kulcs };
      for (const n of new Set(fd.keys())) d[n] = fd.getAll(n);
      try {
        const r = await fetch(kf.action, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) });
        const j = await r.json();
        if (!r.ok) throw new Error(j.hiba);
        mer('kattintas', 'glp-kerdesek-elkuldve');
        const k = document.createElement('div'), h = document.createElement('h3'), p = document.createElement('p');
        k.className = 'kesz'; k.tabIndex = -1;
        h.textContent = 'Megvannak a válaszaid, köszönöm!';
        p.textContent = 'Átnézem őket, és e-mailben jelentkezem.';
        k.append(h, p); kf.replaceChildren(k); k.focus();
      } catch (err) {
        g.disabled = false; v.className = 'valasz hiba';
        v.textContent = err instanceof TypeError || !err.message ? 'Nem ment el. Nézd meg, van-e interneted, és próbáld újra.' : err.message;
      }
    });
  }
}
