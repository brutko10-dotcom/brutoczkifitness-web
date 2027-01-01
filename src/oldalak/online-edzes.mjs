import { online, oldal } from '../adatok.mjs';
import { ajanlatok, jelentkezo } from '../keret.mjs';

const elo = { nev: 'Előzetes beszélgetés', ar: 0, egyseg: '20 perc, videón', mit: ['Átbeszéljük, mit szeretnél', 'Kiderül, megvan-e a kémia', 'Segítek csomagot választani'] };

export default {
  ut: '/online-edzes/',
  cim: 'Online edzés személyi edzővel, saját edzéstervvel | Brutoczkifitness',
  leiras: 'Online edzés Brutóczki Ádámmal: saját edzésterv, kalória- és makróajánlás, videóelemzés és rendszeres visszajelzés. 20 perces ingyenes beszélgetéssel kezdünk.',
  gomb: ['#jelentkezes', 'Jelentkezem'],
  ld: { '@context': 'https://schema.org', '@type': 'Service', serviceType: 'Online edzés', areaServed: 'HU', provider: { '@type': 'Person', name: 'Brutóczki Ádám', url: oldal.cim }, offers: online.map((o) => ({ '@type': 'Offer', name: o.nev, price: String(o.ar), priceCurrency: 'HUF' })) },
  torzs: `
<section class="sav ej cimsav"><div class="sor">
<h1>Te edzel, én figyelek</h1>
<p class="nagy">Saját terv, rendszeres visszajelzés, javított technika. Akkor is, ha nem Budapesten élsz, vagy hajnalban tudsz csak edzeni.</p>
<a class="gomb" href="#jelentkezes" data-meres="nyito">Kérek egy ingyenes beszélgetést</a>
<a class="mellek" href="#csomagok" data-meres="nyito-arak">Megnézem az árakat</a>
</div></section>

<section class="sav" id="csomagok"><div class="sor">
<h2>Beszéljünk, aztán döntesz</h2>
${ajanlatok([elo, ...online])}
</div></section>

<section class="sav ej"><div class="sor kerdesek">
<h2>Hogyan megy?</h2>
<ol class="lepesek"><li>Beszélünk 20 percet a céljaidról. Ez ingyenes.</li><li>Ha folytatnád, kitöltesz egy kérdőívet.</li><li>Ebből összerakom a terved, és megosztom veled a naplóddal együtt.</li><li>Edzel, vezeted a naplót, és videót küldesz a gyakorlatokról.</li><li>Átnézem, javítom, és igazítunk a terven.</li></ol>
</div></section>

<section class="sav"><div class="sor ket fent">
<div><h2>Neked való, ha</h2>
<ul class="lista"><li>sűrű a naptárad, és nem tudsz fix időpontra járni,</li><li>teremben vagy otthon is edzenél,</li><li>fogyni, izmosodni szeretnél, vagy versenyre készülsz,</li><li>vezeted a naplót akkor is, ha nem ment jól a hét. Enélkül én sem látok semmit.</li></ul></div>
<div><h2>Nem neked való, ha</h2>
<ul class="lista nem"><li>csak akkor edzel, ha valaki ott áll melletted. Akkor a <a href="/szemelyi-edzes/">személyi edzés</a> jobb neked,</li><li>nem szívesen vezetsz naplót, és videót sem küldenél,</li><li>két hét alatt vársz látványos változást,</li><li>friss sérülésed vagy fájdalmad van, amit még nem látott orvos. Előbb azt nézesd meg.</li></ul></div>
</div></section>
${jelentkezo({
  tipus: 'online', cim: 'Kérj egy beszélgetést', szoveg: '20 perc, ingyenes, és nem kötelez semmire. E-mailben egyeztetünk időpontot.',
  csomagok: ['Előzetes beszélgetés', ...online.map((o) => o.nev)], kerdes: 'Mit szeretnél elérni, és mi akadályozott eddig?', gomb: 'Kérem a beszélgetést',
})}`,
};
