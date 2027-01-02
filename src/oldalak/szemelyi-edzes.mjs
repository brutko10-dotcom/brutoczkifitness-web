import { szemelyi, felmeres, termek, oldal, berletek, projektek, hibrid } from '../adatok.mjs';
import { artabla, jelentkezo, ertekeles, atalakulasok } from '../keret.mjs';
import { helyszinek } from '../terkep.mjs';

export default {
  ut: '/szemelyi-edzes/',
  cim: 'Személyi edzés Budapesten, az I. és V. kerületben | Brutoczkifitness',
  leiras: `Személyi edzés Budapesten Brutóczki Ádámmal, kevés hellyel. Egyéni edzés ${szemelyi.egyeni}, páros ${szemelyi.paros} alkalmanként. Ingyenes személyes felméréssel kezdünk.`,
  gomb: ['#jelentkezes', 'Felmérést kérek'],
  ld: { '@context': 'https://schema.org', '@type': 'Service', serviceType: 'Személyi edzés', areaServed: 'Budapest', provider: { '@type': 'Person', name: 'Brutóczki Ádám', url: oldal.cim }, offers: { '@type': 'Offer', price: szemelyi.egyeni.replace(/\D/g, ''), priceCurrency: 'HUF' } },
  torzs: `
<section class="sav ej cimsav"><div class="sor">
<h1>Személyi edzés Budapesten</h1>
<p class="nagy">Kevés embert vállalok egyszerre. Így tényleg ismerlek, és nem sablonból edzünk.</p>
<a class="gomb" href="#jelentkezes" data-meres="nyito">Személyes felmérést kérek</a>
<a class="mellek" href="#arak" data-meres="nyito-arak">Megnézem az árakat</a>
${ertekeles}
</div></section>

<section class="sav"><div class="sor ket">
<div>
<h2>A személyes felmérés</h2>
<p class="nagy">Ingyenes, ${felmeres.ido}, és élőben találkozunk. Átbeszéljük, mit szeretnél, és mennyi időd van rá, aztán állapotfelméréssel megnézzük, hol tartasz. Az is kiderül, megvan-e a kémia.</p>
<h3>Ha utána együtt dolgozunk</h3>
<ul class="lista">
<li><b>Megtanítalak edzeni.</b> Az a cél, hogy egy idő után nélkülem is magabiztosan menj be a terembe.</li>
<li><b>A saját terved.</b> Az edzést a napi leterheltségedhez is igazítjuk, nem csak a célodhoz.</li>
<li><b>Étkezésben is segítek.</b> Kalória, fehérje, és hogyan fér bele egy sűrű munkanapba.</li>
</ul>
</div>
<div class="arak csendes">
<div><span>Egyéni edzés</span><strong>${szemelyi.egyeni}</strong><i>alkalmanként</i></div>
<div><span>Páros edzés</span><strong>${szemelyi.paros}</strong><i>alkalmanként, ketten együtt</i></div>
<a href="#arak" data-meres="arak-lent">A teljes árlista</a>
<a href="#helyszinek" data-meres="helyszinek">Hol edzünk? Mutatom a térképen</a>
</div>
</div></section>

${helyszinek('')}

<section class="sav ej" id="arak"><div class="sor">
<div class="csoport"><div><h2>Alkalmak</h2><p>Kipróbálnád, vagy csak edzeni szeretnél? Annyi alkalmat veszel, amennyi belefér. Egy edzés ára mindegyiknél ugyanannyi.</p><a class="gomb" href="#jelentkezes" data-csomag="${felmeres.nev}" data-meres="csomag-alkalom">Kezdjük a felméréssel</a></div>${artabla(berletek)}</div>
<div class="csoport"><div><h2>Projektek</h2><p>Ha komoly változást szeretnél. Az edzések mellé étrendajánlást és edzéstervet kapsz, és naplóban követjük, hogyan haladsz. Egy edzés itt olcsóbb.</p><a class="gomb" href="#jelentkezes" data-csomag="3 hónapos projekt" data-meres="csomag-projekt">Projekt érdekel</a></div>${artabla(projektek)}</div>
<div class="csoport"><div><h2>Hibrid, projekt után</h2><p>Kevesebb személyes edzés, a többit egyedül csinálod a terved szerint. Naplóban követlek, elemzem a videóidat, és üzenetben kérdezhetsz. Bármelyik projekt után elérhető.</p><a class="gomb" href="#jelentkezes" data-csomag="Hibrid, projekt után" data-meres="csomag-hibrid">Hibrid érdekel</a></div>${artabla(hibrid)}</div>
</div></section>

${atalakulasok('')}

<section class="sav ej"><div class="sor ket fent">
<div>
<h2>Akkor leszünk jó csapat, ha</h2>
<ul class="lista">
<li>tudod, mit akarsz elérni, vagy szeretnéd végre kitalálni,</li>
<li>őszintén elmondod, ha nem ment a hét, és azt is, hogy miért,</li>
<li>hónapokban gondolkodsz, nem két hétben.</li>
</ul>
</div>
<div>
<h2>Nem neked való, ha</h2>
<ul class="lista nem">
<li>két hét alatt vársz látványos változást,</li>
<li>csak egy kész sablont szeretnél, kérdések nélkül,</li>
<li>azt várod, hogy az edzésen kívüli részt is én oldjam meg helyetted. Segítek benne, de az a te dolgod.</li>
</ul>
</div>
</div></section>

<section class="sav"><div class="sor kerdesek"><h2>És mi lesz a jelentkezés után?</h2>
<ol class="lepesek"><li>Elolvasom, amit írtál.</li><li>E-mailben válaszolok, hogy van-e szabad helyem.</li><li>Ha igen, megbeszéljük a felmérés időpontját.</li></ol>
</div></section>

${jelentkezo({
  tipus: 'szemelyi', cim: 'Kérj személyes felmérést', szoveg: 'Ingyenes, 40–50 perc. Pár mondat elég. Minél őszintébb, annál jobban tudok segíteni.',
  csomagok: [felmeres.nev, ...berletek.map((b) => b.nev), ...projektek.map((p) => p.nev), 'Hibrid, projekt után', 'Még nem tudom'],
  mezok: `<div class="mezok"><label>Egyedül vagy párban? <select name="erdeklodes"><option value="egyeni">Egyedül</option><option value="paros">Párban</option></select></label>
<label>Hol lenne jó? <select name="hely"><option value="mindegy">Mindegy</option>${termek.map((t) => `<option>${t.nev}</option>`).join('')}</select></label></div>`,
  kerdes: 'Mit szeretnél elérni, és mi akadályozott eddig?',
})}`,
};
