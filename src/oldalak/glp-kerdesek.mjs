import { KERDESEK } from '../../worker/kerdesek.js';

const mezo = (k) => k.valasz
  ? `<fieldset><legend>${k.kerdes}</legend>${k.segit ? `<p>${k.segit}</p>` : ''}<div class="valaszto">${k.valasz.map((v) => `<label><input type="${k.tobb ? 'checkbox' : 'radio'}" name="${k.kod}" value="${v}"><span>${v}</span></label>`).join('')}</div></fieldset>`
  : `<label data-ha="${k.ha[0]}" data-ertek="${k.ha[1].join('|')}" hidden>${k.kerdes}<small>${k.segit}</small><input name="${k.kod}" maxlength="${k.max}" autocomplete="off"></label>`;

export default {
  ut: '/glp-1-kerdesek/',
  cim: 'Megkaptam a jelentkezésed | Brutoczkifitness',
  leiras: 'Pár rövid kérdés a GLP-1 programra jelentkezőknek.',
  gomb: ['/glp-1/', 'GLP-1 program'],
  torzs: `
<section class="sav ej cimsav"><div class="sor">
<div id="nincs-kulcs" hidden><h1>Előbb jelentkezz</h1><p class="nagy">Ezek a kérdések a GLP-1 jelentkezésedhez tartoznak, és utána nyílnak meg.</p><a class="gomb" href="/glp-1/#jelentkezes">Jelentkezem a programra</a></div>
<div id="van-kulcs"><h1>Megkaptam, köszönöm!</h1><p class="nagy">A jelentkezésed már nálam van, e-mailben írok. Ha pár napig nem látsz tőlem levelet, nézd meg a levélszemetet is.</p></div>
</div></section>
<section class="sav kek" id="kerdesek"><div class="sor kerdoivsor">
<div><h2>Van még egy perced?</h2><p class="nagy">Pár gyors kérdés, hogy már felkészülten írjak neked. Nem kötelező, és amelyik nem tetszik, azt hagyd ki.</p><p>A gyógyszeredről és az egészségedről itt ne írj semmit, azt később, védettebb formában beszéljük meg.</p></div>
<form class="urlap kerdoiv" method="post" action="/api/kerdesek">
${KERDESEK.map(mezo).join('\n')}
<p class="apro">A válaszaidat a jelentkezésed mellé teszem, és ugyanaddig őrzöm. <a href="/adatkezeles/">Adatkezelés</a></p>
<div class="gombok"><button class="gomb">Elküldöm a válaszaimat</button><a href="/" data-meres="glp-kerdesek-kihagyva">Most kihagyom</a></div>
<p class="valasz" role="status"></p>
</form>
</div></section>`,
};
