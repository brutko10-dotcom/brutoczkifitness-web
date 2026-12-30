import { szemelyi, termek, oldal } from '../adatok.mjs';
import { adatvedelem } from '../keret.mjs';

export default {
  ut: '/szemelyi-edzes/',
  cim: 'Személyi edzés Budapesten, az I. és V. kerületben | Brutoczkifitness',
  leiras: `Személyi edzés Budapesten Brutóczki Ádámmal, kevés hellyel. Egyéni edzés ${szemelyi.egyeni}, páros ${szemelyi.paros} alkalmanként. Jelentkezz első alkalomra.`,
  gomb: ['#jelentkezes', 'Jelentkezem'],
  ld: { '@context': 'https://schema.org', '@type': 'Service', serviceType: 'Személyi edzés', areaServed: 'Budapest', provider: { '@type': 'Person', name: 'Brutóczki Ádám', url: oldal.cim }, offers: { '@type': 'Offer', price: szemelyi.egyeni.replace(/\D/g, ''), priceCurrency: 'HUF' } },
  torzs: `
<section class="sav kek cimsav"><div class="sor">
<h1>Személyi edzés Budapesten</h1>
<p class="nagy">Kevés embert vállalok egyszerre. Így tényleg ismerlek, és nem sablonból edzünk.</p>
<a class="gomb feher" href="#jelentkezes" data-meres="nyito">Jelentkezem az első alkalomra</a>
</div></section>

<section class="sav"><div class="sor ket">
<div>
<h2>Az első alkalom</h2>
<p class="nagy">Megnézzük, hol tartasz, mit szeretnél, és mennyi időd van rá. Aztán edzünk egyet, és kiderül, megvan-e a kémia.</p>
<ul class="lista">
<li><b>Megtanítalak edzeni.</b> Az a cél, hogy egy idő után nélkülem is magabiztosan menj be a terembe.</li>
<li><b>A saját terved.</b> Az edzést a napi leterheltségedhez is igazítjuk, nem csak a célodhoz.</li>
<li><b>Étkezésben is segítek.</b> Kalória, fehérje, és hogyan fér bele egy sűrű munkanapba.</li>
</ul>
</div>
<div class="arak">
<div><span>Egyéni edzés</span><strong>${szemelyi.egyeni}</strong><i>alkalmanként</i></div>
<div><span>Páros edzés</span><strong>${szemelyi.paros}</strong><i>alkalmanként, ketten együtt</i></div>
<h3>Itt edzünk</h3>
${termek.map((t) => `<p><b>${t.nev}</b><br>${t.hol}</p>`).join('')}
</div>
</div></section>

<section class="sav vilagos"><div class="sor ket">
<div>
<h2>Akkor leszünk jó csapat, ha</h2>
<ul class="lista">
<li>tudod, mit akarsz elérni, vagy szeretnéd végre kitalálni,</li>
<li>őszintén elmondod, ha nem ment a hét, és azt is, hogy miért,</li>
<li>hónapokban gondolkodsz, nem két hétben.</li>
</ul>
</div>
<div><h2>És mi lesz a jelentkezés után?</h2>
<ol class="lepesek"><li>Elolvasom, amit írtál.</li><li>E-mailben válaszolok, hogy van-e szabad helyem.</li><li>Ha igen, megbeszéljük az első időpontot.</li></ol></div>
</div></section>

<section class="sav ej" id="jelentkezes"><div class="sor ket">
<div><h2>Jelentkezés</h2><p class="nagy">Pár mondat elég. Minél őszintébb, annál jobban tudok segíteni.</p><p>Egészségügyi részletet, leletet, diagnózist kérlek ne írj ide, azt személyesen beszéljük meg.</p></div>
<form class="urlap" method="post" action="/api/jelentkezes" data-nev="szemelyi">
<input type="hidden" name="tipus" value="szemelyi">
<div class="mezok"><label>Neved <input name="nev" autocomplete="name" maxlength="80" required></label>
<label>E-mail-címed <input name="email" type="email" autocomplete="email" maxlength="160" required></label></div>
<label>Telefonszámod, ha inkább hívjalak <input name="telefon" type="tel" autocomplete="tel" maxlength="30"></label>
<div class="mezok"><label>Mit szeretnél? <select name="erdeklodes"><option value="fogyas">Fogyni</option><option value="izom">Izmosodni</option><option value="ero">Erősödni</option><option value="kezdes">Elkezdeni mozogni</option><option value="verseny">Versenyre készülni</option></select></label>
<label>Hol lenne jó? <select name="hely"><option value="mindegy">Mindegy</option>${termek.map((t) => `<option>${t.nev}</option>`).join('')}</select></label></div>
<label>Mi akadályozott eddig? <textarea name="uzenet" rows="4" maxlength="1500"></textarea></label>
${adatvedelem('Hozzájárulok, hogy Ádám a jelentkezésem miatt megkeressen.')}
<button class="gomb">Elküldöm a jelentkezést</button>
<p class="valasz" role="status"></p>
</form>
</div></section>`,
};
