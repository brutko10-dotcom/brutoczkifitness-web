import { csomagok, felmeres, nyitokep, oldal, kapcsolat } from '../adatok.mjs';
import { adatvedelem, ertekeles, velemenySav, arlista } from '../keret.mjs';
import { helyszinek } from '../terkep.mjs';

// Egy sorozat a próbagépben: súly, ismétlés és a végén maradt tartalék, Ádám skálájával (D-079). A szövegeket és színeket az oldal.js adja.
const leptet = (mi, n, nev, v, kevesebb, tobb) => `<div class="lepteto ${mi}"><span id="${mi}${n}c">${nev}</span><div role="group" aria-labelledby="sor${n}c ${mi}${n}c"><button type="button" data-lep="-1" data-mi="${mi}" data-s="${n}" aria-label="${kevesebb}">−</button><output id="${mi}${n}">${v}</output><button type="button" data-lep="1" data-mi="${mi}" data-s="${n}" aria-label="${tobb}">+</button></div></div>`;
const sorozat = (n, kg, ism, tart, szoveg) => `<div class="sorozat"><b id="sor${n}c">${n}. sorozat</b>${leptet('kg', n, 'Súly, kg', kg, 'Kisebb súly', 'Nagyobb súly')}${leptet('ism', n, 'Ismétlés', ism, 'Kevesebb ismétlés', 'Több ismétlés')}${leptet('tart', n, 'Mennyi maradt még benned?', `<b>${tart}</b> <span>${szoveg}</span>`, 'Kevesebb maradt', 'Több maradt')}</div>`;

// A nyitókép Ádám választása (D-080). Tartalék a korábbi, pólós portré: az adatok.mjs `nyitokep` sorával váltható.
const alakok = {
  poz: '<img class="poz" src="/kepek/adam-poz.webp" srcset="/kepek/adam-poz-560.webp 560w, /kepek/adam-poz.webp 815w" sizes="(max-width: 1000px) 98vw, 640px" width="815" height="1438" fetchpriority="high" alt="Brutóczki Ádám a versenyszínpadon, egyik karja behajlítva, a másik a magasban">',
  szinpad: `<img src="/kepek/adam-szinpad.webp" srcset="/kepek/adam-szinpad-480.webp 480w, /kepek/adam-szinpad.webp 740w" sizes="(max-width: 1000px) 92vw, 620px" width="740" height="1390" fetchpriority="high" alt="Brutóczki Ádám testépítő versenyen, a színpadon">`,
};
const plakat = (kep) => `<section class="nyito plakat">
<div class="nev" aria-hidden="true">BRUTÓCZKI</div>
${alakok[kep]}
<div class="szo"><h1>Edzés és étkezés, hétről hétre hozzád igazítva</h1>
<div><p>10 éve személyi edző vagyok Budapesten. Ha személyesen edzenél velem, ingyenes felméréssel kezdünk: ${felmeres.ido} alatt átbeszéljük, mit szeretnél, és megnézzük, hol tartasz.</p>
<a class="gomb" href="/szemelyi-edzes/#jelentkezes" data-meres="nyito-felmeres">Személyes felmérést kérek</a>
<a class="mellek" href="#arak-roviden" data-meres="nyito-arak">Megnézem az árakat</a>
${ertekeles}</div></div>
</section>

<section class="sav"><div class="sor ket fordit">
<div class="portre"><img src="/kepek/adam-portre-meleg.webp" srcset="/kepek/adam-portre-meleg-560.webp 560w, /kepek/adam-portre-meleg.webp 836w" sizes="(max-width: 860px) 88vw, 530px" width="836" height="1258" loading="lazy" alt="Brutóczki Ádám sötétkék pólóban, karba tett kézzel, mosolyogva"></div>
<div>
<h2>Ádám vagyok, és magamon is ezt csinálom</h2>
<p class="nagy">Személyi edző és táplálkozási szakértő, mellette testépítő versenyző. Kb. 200 emberrel dolgoztam eddig, és sokan évek múlva is visszajönnek.</p>
<p>Akkor megy jól a közös munka, ha őszintén elmondod, mi megy és mi nem. A többit megoldjuk.</p>
<a href="/rolam/" data-meres="rolam">Többet rólam</a>
</div>
</div></section>`;

const portres = `<section class="nyito">
<div class="szo"><div>
<h1>Edzés és étkezés, hétről hétre hozzád igazítva</h1>
<p>10 éve személyi edző vagyok Budapesten. Ha személyesen edzenél velem, ingyenes felméréssel kezdünk: ${felmeres.ido} alatt átbeszéljük, mit szeretnél, és megnézzük, hol tartasz.</p>
<a class="gomb" href="/szemelyi-edzes/#jelentkezes" data-meres="nyito-felmeres">Személyes felmérést kérek</a>
<a class="mellek" href="#arak-roviden" data-meres="nyito-arak">Megnézem az árakat</a>
${ertekeles}
</div></div>
<img src="/kepek/adam-portre-meleg.webp" srcset="/kepek/adam-portre-meleg-560.webp 560w, /kepek/adam-portre-meleg.webp 836w" sizes="(max-width: 860px) 88vw, 530px" width="836" height="1258" fetchpriority="high" alt="Brutóczki Ádám sötétkék pólóban, karba tett kézzel, mosolyogva">
</section>

<section class="sav"><div class="sor ket fordit">
<div class="szinpad"><img src="/kepek/szinpad-2.webp" width="393" height="590" loading="lazy" alt="Brutóczki Ádám szemből a versenyszínpadon"><img src="/kepek/szinpad-1.webp" width="393" height="590" loading="lazy" alt="Brutóczki Ádám emelt karú pózban a versenyszínpadon"></div>
<div>
<h2>Ádám vagyok, és magamon is ezt csinálom</h2>
<p class="nagy">Személyi edző és táplálkozási szakértő, mellette testépítő versenyző. Kb. 200 emberrel dolgoztam eddig, és sokan évek múlva is visszajönnek.</p>
<p>Akkor megy jól a közös munka, ha őszintén elmondod, mi megy és mi nem. A többit megoldjuk.</p>
<a href="/rolam/" data-meres="rolam">Többet rólam</a>
</div>
</div></section>`;

const kezdo = (kep, ut) => ({
  ut,
  cim: 'Edzés és étkezés, hétről hétre hozzád igazítva | Brutoczkifitness',
  leiras: 'Személyi edzés Budapesten, online edzés és táplálkozási tanácsadás Brutóczki Ádámmal. Személyi edzésnél ingyenes, személyes felméréssel kezdünk.',
  ld: { '@context': 'https://schema.org', '@type': 'Person', name: 'Brutóczki Ádám', jobTitle: 'személyi edző, táplálkozási szakértő', url: oldal.cim, sameAs: [kapcsolat.instagram, kapcsolat.facebook, kapcsolat.tiktok, kapcsolat.youtube] },
  torzs: `
${kep in alakok ? plakat(kep) : portres}

${arlista('ej')}
${velemenySav('', true)}
${helyszinek('ej')}

<section class="sav proba" id="alkalmazas"><div class="sor ket">
<div>
<h2>Magamtól csinálnám: emeljek jövő héten, vagy még ne?</h2>
<p class="nagy">A válasz: attól függ. De azt, hogy mitől, le lehet írni.</p>
<p>Állítsd be, hogyan ment a fekvenyomás 8–12 ismétléses tartományban: mekkora súllyal, hány ismétléssel, és mennyi maradt még benned a végén. A készülő alkalmazásom ugyanezt fogja csinálni a te naplóddal, minden gyakorlatnál.</p>
</div>
<div class="gep" id="gep">
<div class="lepes">${sorozat(1, 60, 12, '2', 'Biztosan ment volna még 2')}${sorozat(2, 60, 12, '1,5', '1 biztosan, talán 2')}${sorozat(3, 60, 10, '1', 'Biztosan ment volna még 1')}</div>
<fieldset><legend>Milyen heted volt?</legend><label><input type="radio" name="het" value="1" checked><span>Átlagos</span></label><label><input type="radio" name="het" value="0"><span>Fárasztó, stresszes</span></label></fieldset>
<div class="eredmeny" aria-live="polite"><p>Jövő héten</p><strong id="ered">60 kg, legalább 3 × 11</strong><p id="miert">Két sorozatban már megvan a 12. Marad a súly, a többit is felhozzuk.</p></div>
</div>
</div></section>

<section class="sav vilagos"><div class="sor ket fordit">
<figure class="suly"><div class="kepernyok"><img src="/kepek/alkalmazas-ma-2.webp" width="684" height="1480" loading="lazy" alt="Az alkalmazás napi oldala: a testsúly hétnapos átlaga grafikonon, alatta a mérés beírása"><img src="/kepek/alkalmazas-dontes-2.webp" width="684" height="1480" loading="lazy" alt="Az alkalmazás heti döntése: a kalóriakeret változása és az indoklása"></div><figcaption>Így néz ki most az alkalmazás, kitalált adatokkal. Indulásig még változhat.</figcaption></figure>
<div>
<h2>Egy rossz reggel a mérlegen még nem baj</h2>
<p class="nagy">A napi súlyod ugrál: só, víz, alvás, menstruáció. Ezért a heti átlagot nézzük, és csak akkor nyúlunk a keretedhez, ha az tartósan lelassult.</p>
<ul class="lista">
<li><b>Kalória és fehérje.</b> Ez a kettő számít a legtöbbet, ha fogynál, és közben az izmodra is figyelnél.</li>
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

<section class="sav ej"><div class="sor kerdesek">
<h2>Amit kérdezni szoktak</h2>
<div>
<details><summary>Mikor indul az alkalmazás?</summary><p>2027 elején, először kevés emberrel. Akik feliratkoztak, előbb kapnak hozzáférést, mint mindenki más.</p></details>
<details><summary>Te fogod nézni a naplómat?</summary><p>Hetente személyesen nem. Az alkalmazás az én szabályaim szerint számol, ezért lehet ennyi az ára. Ha azt szeretnéd, hogy én figyeljek rád, nézd meg az <a href="/online-edzes/">online</a> vagy a <a href="/szemelyi-edzes/">személyi edzést</a>.</p></details>
<details><summary>Kapok étrendet?</summary><p>Induláskor kalória- és fehérjekeretet kapsz, amibe a saját ételeid férnek bele. Kész étrend nem lesz benne.</p></details>
<details><summary>Kezdőként is jó nekem?</summary><p>Igen, ha egészséges felnőtt vagy, és szeretnél fogyni vagy erősödni. Ha várandós vagy, krónikus betegséged van, vagy volt evészavarod, előbb beszélj az orvosoddal.</p></details>
</div>
</div></section>`,
});
export default kezdo(nyitokep, '/');
