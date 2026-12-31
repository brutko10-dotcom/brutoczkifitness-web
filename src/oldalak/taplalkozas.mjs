import { etkezes, oldal } from '../adatok.mjs';
import { ajanlatok, jelentkezo } from '../keret.mjs';

const kinek = [
  ['Fogynál vagy izmosodnál', 'Tartható tempóban, úgy, hogy az izmodra is vigyázunk.'],
  ['Elmúltál 50', 'Az izom és az erő megtartása a cél, elég fehérjével és olyan étkezéssel, ami belefér a napjaidba.'],
  ['Állóképességi sportoló vagy', 'Mit egyél edzés és verseny körül, mennyit igyál, és hogyan töltődj fel előtte.'],
  ['Csapatban játszol', 'Étkezés meccsnapon, két meccs között, utazáskor és a szezonon kívül.'],
];

export default {
  ut: '/taplalkozas/',
  cim: 'Táplálkozási tanácsadás online életmódváltóknak és sportolóknak | Brutoczkifitness',
  leiras: 'Bizonyítékokon alapuló táplálkozási tanácsadás online, Brutóczki Ádámmal. Egyszeri konzultáció vagy 12 hetes közös munka, ingyenes 20 perces beszélgetéssel.',
  gomb: ['#jelentkezes', 'Jelentkezem'],
  ld: { '@context': 'https://schema.org', '@type': 'Service', serviceType: 'Táplálkozási tanácsadás', areaServed: 'HU', provider: { '@type': 'Person', name: 'Brutóczki Ádám', url: oldal.cim }, offers: etkezes.map((o) => ({ '@type': 'Offer', name: o.nev, price: String(o.ar), priceCurrency: 'HUF' })) },
  torzs: `
<section class="sav ej cimsav"><div class="sor">
<h1>Megtanítalak jól enni</h1>
<p class="nagy">Nincs divatdiéta és csodakapszula. Abból indulunk ki, amit most eszel, és amit hosszú távon is tartani tudsz.</p>
<a class="gomb" href="#jelentkezes" data-meres="nyito">Kérek egy ingyenes beszélgetést</a>
<a class="mellek" href="#csomagok" data-meres="nyito-arak">Megnézem az árakat</a>
</div></section>

<section class="sav" id="csomagok"><div class="sor">
<h2>Egy alkalom vagy 12 hét</h2>
${ajanlatok(etkezes)}
</div></section>

<section class="sav ej"><div class="sor ket fent">
<div><h2>Kinek segítek?</h2>${kinek.map(([c, l]) => `<div class="ember"><b>${c}</b><p>${l}</p></div>`).join('')}</div>
<div><h2>Hogyan megy a 12 hét?</h2>
<ol class="lepesek"><li>Beszélünk 20 percet. Ez ingyenes.</li><li>Étrendnaplót vezetsz és kérdőívet töltesz ki, az első alkalommal ezt nézzük át.</li><li>Megkapod a terved, és elindulunk.</li><li>Hetente röviden visszajelzünk egymásnak.</li><li>Videón rendszeresen átbeszéljük, mi működik, és mit változtassunk.</li></ol></div>
</div></section>

<section class="sav"><div class="sor ket">
<div><h2>Mikor kell más szakember is?</h2><p class="nagy">Ez a tanácsadás nem egészségügyi szolgáltatás, betegséget nem kezelek vele.</p><p>Ha a felsoroltak közül valamelyik érint, szólj a beszélgetésen. Ilyenkor dietetikust vagy pszichológust is bevonunk, az ő díjuk külön megállapodás kérdése.</p></div>
<div class="oszinte"><h3>Erről előbb beszéljünk</h3><ul class="pontok"><li>Cukorbetegség, autoimmun vagy hormonális betegség</li><li>Epe-, vese-, máj- vagy emésztőrendszeri betegség</li><li>Hisztamin-intolerancia, keresztallergia</li><li>Evészavar, most vagy korábban</li><li>Várandósság, szoptatás</li><li>18 év alatti életkor</li></ul></div>
</div></section>
${jelentkezo({
  tipus: 'etkezes', cim: 'Kérj egy beszélgetést', szoveg: '20 perc, ingyenes, és nem kötelez semmire. E-mailben egyeztetünk időpontot.',
  csomagok: ['Előzetes beszélgetés', ...etkezes.map((o) => o.nev)], kerdes: 'Mit szeretnél elérni az étkezéseddel?', gomb: 'Kérem a beszélgetést',
})}`,
};
