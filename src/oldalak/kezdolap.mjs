import { csomagok, velemenyek, szemelyi, glp, oldal, kapcsolat } from '../adatok.mjs';
import { adatvedelem } from '../keret.mjs';

// Kitalált testsúlyadat a szemléltető ábrához: napi mérés és hétnapos átlag.
const napi = [84.6, 85.3, 84.2, 84.9, 83.9, 84.8, 84.1, 83.6, 84.5, 83.8, 83.2, 84.3, 83.5, 83.0, 84.0, 83.9, 84.4, 83.1, 82.6, 83.3, 82.5, 82.9, 82.0, 82.8, 82.2, 81.7, 82.6, 81.8];
const atlag = napi.map((_, i) => { const r = napi.slice(Math.max(0, i - 6), i + 1); return r.reduce((a, b) => a + b) / r.length; });
const X = (i) => 14 + i * (552 / 27), Y = (v) => 20 + (85.6 - v) * 48;
const abra = `<svg viewBox="0 0 580 236" role="img" aria-label="Négy hét testsúlya: a napi mérések ugrálnak, a heti átlag egyenletesen csökken">
${napi.map((v, i) => `<circle cx="${X(i).toFixed(1)}" cy="${Y(v).toFixed(1)}" r="4.5"/>`).join('')}
<polyline points="${atlag.map((v, i) => i < 3 ? '' : `${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(' ').trim()}"/>
</svg>`;

const sorozat = (n, v) => `<div class="lepteto"><span id="s${n}c">${n}. sorozat</span><div role="group" aria-labelledby="s${n}c"><button type="button" data-lep="-1" data-s="${n}" aria-label="Kevesebb ismétlés">−</button><output id="s${n}">${v}</output><button type="button" data-lep="1" data-s="${n}" aria-label="Több ismétlés">+</button></div></div>`;

export default {
  ut: '/',
  cim: 'Edzés és étkezés, hétről hétre hozzád igazítva | Brutoczkifitness',
  leiras: 'Magyar nyelvű edzés- és étkezéskövető készül Brutóczki Ádám személyi edző szabályai szerint. Kérj korai hozzáférést, vagy jelentkezz személyi edzésre Budapesten.',
  ld: { '@context': 'https://schema.org', '@type': 'Person', name: 'Brutóczki Ádám', jobTitle: 'személyi edző, táplálkozási szakértő', url: oldal.cim, sameAs: [kapcsolat.instagram, kapcsolat.facebook, kapcsolat.tiktok] },
  torzs: `
<section class="nyito">
<div class="szo"><div>
<h1>Edzés és étkezés, hétről hétre hozzád igazítva</h1>
<p>Olyan alkalmazást építek, ami megmondja, mit csinálj a következő héten az edzésben és az étkezésben. Azokkal a szabályokkal, amikkel 10 éve személyi edzőként dolgozom.</p>
<a class="gomb feher" href="#hozzaferes" data-meres="nyito">Kérek korai hozzáférést</a>
<a class="mellek" href="/szemelyi-edzes/" data-meres="nyito-szemelyi">Inkább személyesen edzenék</a>
</div></div>
<img src="/kepek/adam.webp" srcset="/kepek/adam-760.webp 760w, /kepek/adam.webp 1390w" sizes="(max-width: 860px) 100vw, 50vw" width="1390" height="1345" alt="Brutóczki Ádám sötétkék pólóban, karba tett kézzel, mosolyogva" fetchpriority="high">
</section>

<section class="sav proba"><div class="sor ket">
<div>
<h2>Emeljek jövő héten, vagy még ne?</h2>
<p class="nagy">A válasz: attól függ. De azt, hogy mitől, le lehet írni.</p>
<p>Állítsd be, hogyan ment a fekvenyomás 60 kilóval, 8–12 ismétléses tartományban. Az alkalmazás ugyanezt fogja csinálni a te naplóddal, minden gyakorlatnál.</p>
</div>
<div class="gep" id="gep">
<div class="lepes">${sorozat(1, 12)}${sorozat(2, 12)}${sorozat(3, 10)}</div>
<fieldset><legend>Magabiztos voltál a súllyal?</legend><label><input type="radio" name="biztos" value="1" checked><span>Igen</span></label><label><input type="radio" name="biztos" value="0"><span>Még nem</span></label></fieldset>
<fieldset><legend>Milyen heted volt?</legend><label><input type="radio" name="het" value="1" checked><span>Átlagos</span></label><label><input type="radio" name="het" value="0"><span>Fárasztó, stresszes</span></label></fieldset>
<div class="eredmeny" aria-live="polite"><p>Jövő héten</p><strong id="ered">60 kg, 3 × 12 a cél</strong><p id="miert">Két sorozatban már megvan a 12. Marad a súly, és a harmadikat is felhozzuk.</p></div>
</div>
</div></section>

<section class="sav vilagos"><div class="sor ket fordit">
<figure class="suly">${abra}<figcaption><span class="pont"></span>napi mérés <span class="vonal"></span>heti átlag <i>Kitalált adatok, négy hét</i></figcaption></figure>
<div>
<h2>Egy rossz reggel a mérlegen még nem baj</h2>
<p class="nagy">A napi súlyod ugrál: só, víz, alvás, menstruáció. Ezért a heti átlagot nézzük, és csak akkor nyúlunk a keretedhez, ha az tényleg megállt.</p>
<ul class="lista">
<li><b>Kalória és fehérje.</b> Ez a kettő számít a legtöbbet, ha fogynál, és közben az izmodat is megtartanád.</li>
<li><b>Kevés gépelés.</b> Ha macera vezetni, abbahagyod. Ezért csak azt kérem, ami tényleg kell.</li>
<li><b>Böngészőből nyílik.</b> Nem kell letölteni, és kiteheted a telefonod kezdőképernyőjére.</li>
</ul>
</div>
</div></section>

<section class="sav kek" id="hozzaferes"><div class="sor ket">
<div>
<h2>Legyél az elsők között</h2>
<p class="nagy">Az alkalmazás még készül, 2027 elején indul. Ha feliratkozol, elsőként írok, amikor beléphetsz.</p>
<p>Most nem fizetsz semmit, és nem kötelezed el magad. Az árak a tervezett indulóárak.</p>
</div>
<form class="urlap" method="post" action="/api/jelentkezes" data-nev="hozzaferes">
<input type="hidden" name="tipus" value="hozzaferes">
<fieldset class="csomag"><legend>Melyik érdekelne?</legend>
${Object.entries(csomagok).reverse().map(([k, c], i) => `<label><input type="radio" name="erdeklodes" value="${k}"${i ? '' : ' checked'}><span><b>${c.nev}</b><em>${c.ar}<small> / hó</small></em><i>${c.mit}</i></span></label>`).join('')}
</fieldset>
<div class="mezok"><label>Keresztneved <input name="nev" autocomplete="given-name" maxlength="80" required></label>
<label>E-mail-címed <input name="email" type="email" autocomplete="email" maxlength="160" required></label></div>
${adatvedelem('Hozzájárulok, hogy Ádám az alkalmazás indulásáról e-mailben írjon.')}
<button class="gomb">Kérek korai hozzáférést</button>
<p class="valasz" role="status"></p>
</form>
</div></section>

<section class="utak">
<a class="ut szemelyi" href="/szemelyi-edzes/" data-meres="ut-szemelyi"><h2>Személyi edzés Budapesten</h2><p>Kevés hellyel, hogy tényleg rád figyeljek. Egyénileg ${szemelyi.egyeni} egy alkalom.</p><span>Megnézem a személyi edzést</span></a>
<a class="ut glp" href="/glp-1/" data-meres="ut-glp"><h2>GLP-1 gyógyszer mellett is erősen</h2><p>Három hónap edzővel, dietetikussal és pszichológussal, legfeljebb ${glp.letszam} fővel.</p><span>Megnézem a programot</span></a>
</section>

<section class="sav velemeny"><div class="sor">
<h2>Akik már edzettek velem</h2>
<div class="harom">${velemenyek.map((v) => `<blockquote><p>„${v.mit}”</p><footer>${v.ki}, Google-vélemény</footer></blockquote>`).join('')}</div>
</div></section>

<section class="sav ej"><div class="sor ket fordit">
<div class="szinpad"><img src="/kepek/szinpad-2.webp" width="393" height="590" loading="lazy" alt="Brutóczki Ádám szemből a versenyszínpadon"><img src="/kepek/szinpad-1.webp" width="393" height="590" loading="lazy" alt="Brutóczki Ádám emelt karú pózban a versenyszínpadon"></div>
<div>
<h2>Ádám vagyok, és magamon is ezt csinálom</h2>
<p class="nagy">Személyi edző és táplálkozási szakértő, mellette testépítő versenyző. Kb. 200 emberrel dolgoztam eddig, és sokan évek múlva is visszajönnek.</p>
<p>Akkor megy jól a közös munka, ha őszintén elmondod, mi megy és mi nem. A többit megoldjuk.</p>
<a class="gomb feher" href="/rolam/" data-meres="rolam">Többet rólam</a>
</div>
</div></section>

<section class="sav"><div class="sor kerdesek">
<h2>Amit kérdezni szoktak</h2>
<div>
<details><summary>Mikor indul az alkalmazás?</summary><p>2027 elején, először kevés emberrel. Akik feliratkoztak, előbb kapnak hozzáférést, mint mindenki más.</p></details>
<details><summary>Te fogod nézni a naplómat?</summary><p>Hetente személyesen nem. Az alkalmazás az én szabályaim szerint számol, ezért lehet ennyi az ára. Ha azt szeretnéd, hogy ott álljak melletted, a <a href="/szemelyi-edzes/">személyi edzés</a> neked való.</p></details>
<details><summary>Kapok étrendet?</summary><p>Induláskor kalória- és fehérjekeretet kapsz, amibe a saját ételeid férnek bele. Kész étrend nem lesz benne.</p></details>
<details><summary>Kezdőként is jó nekem?</summary><p>Igen, ha egészséges felnőtt vagy, és szeretnél fogyni vagy erősödni. Ha várandós vagy, krónikus betegséged van, vagy volt evészavarod, előbb beszélj az orvosoddal.</p></details>
</div>
</div></section>`,
};
