import { glp } from '../adatok.mjs';
import { adatvedelem } from '../keret.mjs';

const tartalom = [
  ['6', 'személyi edzés', '45 perc, havi kettő. Budapesten, vagy otthon videón, ha van hozzá eszközöd.'],
  ['3', 'egyéni megbeszélés velem', '30 perc online, havonta egy.'],
  ['2', 'dietetikusi konzultáció', 'Online, az első és a harmadik hónapban.'],
  ['2', 'szakpszichológusi konzultáció', '45 perc online, az első és a harmadik hónapban.'],
];
const csapat = [
  ['adam-csapat.webp', 640, 'Brutóczki Ádám sötétkék pólóban, karba tett kézzel', 'Brutóczki Ádám', 'személyi edző, táplálkozási szakértő', '10 éve vagyok személyi edző. Azért raktam össze ezt a programot, mert a gyógyszer mellé edzés, rendezett étkezés és új szokások is kellenek. Az edzéstervedet, a heti visszajelzésedet és a havi megbeszéléseinket én viszem, és nálam nem csak a mérleg számít.'],
  ['eniko.webp', 720, 'Béres Enikő mosolyogva, fekete felsőben', 'Béres Enikő', 'dietetikus', 'A Pécsi Tudományegyetemen lett dietetikus, majd elvégezte a Magyar Testnevelési és Sporttudományi Egyetem sport-specifikus dietetikai képzését. Kórházban is dolgozik. Vele nézed át, hogyan egyél, amikor változik az étvágyad. Nem tiltólistát kapsz tőle, hanem olyan tudást, amit később is használsz.'],
  ['luca.webp', 720, 'Böszörményi Luca fekete felsőben, szürke háttér előtt', 'Böszörményi Luca', 'klinikai szakpszichológus', 'Az ELTE-n lett pszichológus, a klinikai szakképzést a Pécsi Tudományegyetemen végezte el. Vele arról beszélhetsz, hogyan látod a tested, miért nyúlsz az ételhez, és mely szokások térnek vissza. A súlyod változása ugyanis magától még nem rendezi a viszonyodat az evéshez.'],
];

export default {
  ut: '/glp-1/',
  cim: 'GLP-1 program: edzés, étkezés, szokások három hónapban | Brutoczkifitness',
  leiras: `Három hónapos program GLP-1 gyógyszert szedőknek: személyi edző, dietetikus és klinikai szakpszichológus. Legfeljebb ${glp.letszam} fő, ${glp.ar}.`,
  gomb: ['#jelentkezes', 'Jelentkezem'],
  torzs: `
<section class="nyito harman">
<div class="szo"><div>
<h1>Vigyázzunk az izmodra, amíg fogysz</h1>
<p>Három hónapos program azoknak, akik GLP-1 gyógyszert szednek, elkezdeni készülnek, vagy az orvosukkal egyeztetve abbahagyták. Edző, dietetikus és pszichológus segít, legfeljebb ${glp.letszam} embernek.</p>
<a class="gomb" href="#jelentkezes" data-meres="nyito">Jelentkezem a programra</a>
</div></div>
<img src="/kepek/csapat-harman.webp" srcset="/kepek/csapat-harman-680.webp 680w, /kepek/csapat-harman.webp 1122w" sizes="(max-width: 860px) 100vw, 50vw" width="1122" height="1186" fetchpriority="high" alt="Béres Enikő, Brutóczki Ádám és Böszörményi Luca egymás mellett, mosolyogva">
</section>

<section class="sav"><div class="sor ket">
<div>
<h2>Miért kell mellé edzés?</h2>
<p class="nagy">Ha kevesebbet eszel, könnyen kevés lesz a fehérje is, és a zsírral együtt izmot is veszíthetsz. Ezért erősítünk, figyelünk a fehérjére, és követjük, hogyan haladsz.</p>
<p>A gyógyszeredről mindig az orvosod dönt. Mi az edzésben, az étkezésben és a szokásokban segítünk.</p>
</div>
<div class="oszinte"><h3>Amit nem ígérek</h3><p><b>Azt, hogy minden izmod megmarad.</b> Egy <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13871404/">31 vizsgálatos áttekintés</a> szerint az edzés segíthet, de a gyógyszer mellett ez még nem bizonyított. <small>Brazil közpénzből készült.</small></p><p><b>Azt, hogy a gyógyszer után egy kiló sem jön vissza.</b> Egy <a href="https://pubmed.ncbi.nlm.nih.gov/41500720/">37 vizsgálatos elemzés</a> szerint a visszahízás gyakori. Arra nem találtak bizonyítékot, hogy az életmódprogram lassítja, de ezt alig vizsgálták. <small>Főleg brit közpénzből készült, három szerző munkáját részben egy gyógyszercég alapítványa is fizeti.</small></p><p>Amit adok: erősítés, rendezett étkezés, követés, és olyan tudás, ami nálad marad.</p></div>
</div></section>

<section class="sav ej"><div class="sor">
<h2>Mi van benne?</h2>
<div class="szamok">${tartalom.map(([n, c, l]) => `<div><strong>${n}</strong><b>${c}</b><p>${l}</p></div>`).join('')}</div>
<p>Ehhez jön a saját edzésterved, a naplód és minden héten személyes visszajelzés tőlem, két munkanapon belül.</p>
</div></section>

<section class="sav"><div class="sor">
<h2>Kikkel dolgozol?</h2>
<div class="csapat">${csapat.map(([k, m, a, n, sz, l]) => `<div><img src="/kepek/${k}" width="${m}" height="${m}" alt="${a}" loading="lazy"><div><h3>${n}</h3><i>${sz}</i></div><p>${l}</p></div>`).join('')}</div>
</div></section>

<section class="sav ej"><div class="sor ket">
<div class="arak"><div><span>A teljes három hónap</span><strong>${glp.ar}</strong><i>vagy két részletben, ${glp.reszlet}: az első induláskor, a második a program felénél</i></div>
<p>A gyógyszer és az orvosi vizsgálat ára nincs benne.</p></div>
<div><h3>Budapesten kívül élsz?</h3><p>A konzultációk online vannak, és az edzéshez is csatlakozhatsz otthonról, ha van felszerelésed.</p>
<h3>Lesz ebből alkalmazás is?</h3><p>Tervezem. Ha már biztosat tudok mondani, itt fogod látni.</p></div>
</div></section>

<section class="sav kek" id="jelentkezes"><div class="sor ket">
<div><h2>Jelentkezés</h2><p class="nagy">Személyesen olvasom el, és e-mailben írok a részletekről.</p><p>Itt csak az elérhetőségedet kérem, utána jön pár rövid kérdés, amit ki is hagyhatsz. A gyógyszeredről és az egészségedről kérlek ne írj ide semmit, azt később, védettebb formában beszéljük meg.</p></div>
<form class="urlap" method="post" action="/api/jelentkezes" data-nev="glp">
<input type="hidden" name="tipus" value="glp">
<div class="mezok"><label>Neved <input name="nev" autocomplete="name" maxlength="80" required></label>
<label>E-mail-címed <input name="email" type="email" autocomplete="email" maxlength="160" required></label></div>
<label>Telefonszámod, ha inkább hívjalak <input name="telefon" type="tel" autocomplete="tel" maxlength="30"></label>
${adatvedelem('Kifejezetten hozzájárulok, hogy Ádám kezelje a jelentkezésemet és az utána megadott válaszaimat, amik az egészségemre is utalhatnak, és emiatt megkeressen.')}
<button class="gomb">Elküldöm a jelentkezést</button>
<p class="valasz" role="status"></p>
</form>
</div></section>`,
};
