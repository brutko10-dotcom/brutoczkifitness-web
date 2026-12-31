import { berletek, projektek, hibrid, online, etkezes, glp, csomagok, szemelyi, ft } from '../adatok.mjs';
import { artabla } from '../keret.mjs';

const melyik = [
  ['Budapesten edzenék, veled', 'Személyi edzés', `${szemelyi.egyeni} / alkalom`, '/szemelyi-edzes/', 'szemelyi'],
  ['Egyedül edzek, de kellene egy jó terv és valaki, aki figyel', 'Online edzés', `${ft(online[0].ar)}-tól / hó`, '/online-edzes/', 'online'],
  ['Az étkezésemet szeretném rendbe tenni', 'Táplálkozási tanácsadás', `${ft(etkezes[0].ar)}-tól`, '/taplalkozas/', 'taplalkozas'],
  ['Versenyre készülök, és az étkezésen is múlik', 'Tanácsadás élsportolóknak', `${ft(etkezes[2].ar)} / 12 hét`, '/taplalkozas/', 'elsport'],
  ['GLP-1 gyógyszert szedek, vagy most készülök rá', 'GLP-1 program', `${glp.ar} / 3 hónap`, '/glp-1/', 'glp'],
  ['Magamtól csinálnám, kisebb költséggel', 'Alkalmazás, még készül', `${csomagok.taplalkozas.ar}-tól / hó`, '/#hozzaferes', 'alkalmazas'],
];
const lista = (sorok) => `<table class="artabla"><thead><tr><th scope="col">Csomag</th><th scope="col">Ár</th></tr></thead><tbody>${sorok.map(([n, m, a]) => `<tr><th scope="row">${n}<small>${m}</small></th><td>${a}</td></tr>`).join('')}</tbody></table>`;
const sorok = (l) => l.map((a) => [a.nev, a.egyseg[0].toUpperCase() + a.egyseg.slice(1) + '.', ft(a.ar)]);
const elo = ['Előzetes beszélgetés', '20 perc online.', 'Ingyenes'];

export default {
  ut: '/szolgaltatasok/',
  cim: 'Szolgáltatások és árak: edzés, online edzés, táplálkozás | Brutoczkifitness',
  leiras: `Brutóczki Ádám összes szolgáltatása és ára egy helyen: személyi edzés ${szemelyi.egyeni}, online edzés, táplálkozási tanácsadás, GLP-1 program.`,
  gomb: ['#arak', 'Árak'],
  torzs: `
<section class="sav ej"><div class="sor rovid">
<h1>Melyik illik rád?</h1>
<ul class="melyik">${melyik.map(([m, n, a, h, k]) => `<li><a href="${h}" data-meres="melyik-${k}"><b>${m}</b><span>${n}</span><em>${a}</em></a></li>`).join('')}</ul>
<p class="nagy">Nem tudod eldönteni? <a href="/online-edzes/#jelentkezes" data-meres="melyik-beszelgetes">Kérj egy ingyenes, 20 perces beszélgetést</a>, és kitaláljuk.</p>
</div></section>

<section class="sav" id="arak"><div class="sor">
<div class="csoport"><div><h2>Személyi edzés</h2><p>Budapesten, egyénileg vagy párban. A páros ár kettőtökre szól.</p><a class="gomb" href="/szemelyi-edzes/#jelentkezes" data-meres="arak-szemelyi">Jelentkezem</a><a href="/szemelyi-edzes/">Mi van benne?</a></div>${artabla([...berletek, ...projektek, ...hibrid])}</div>
<div class="csoport"><div><h2>Online edzés</h2><p>Bárhonnan, a saját időbeosztásodban.</p><a class="gomb" href="/online-edzes/#jelentkezes" data-meres="arak-online">Jelentkezem</a><a href="/online-edzes/">Mi van benne?</a></div>${lista([elo, ...sorok(online)])}</div>
<div class="csoport"><div><h2>Táplálkozási tanácsadás</h2><p>Online, egy alkalomra vagy 12 hétre.</p><a class="gomb" href="/taplalkozas/#jelentkezes" data-meres="arak-taplalkozas">Jelentkezem</a><a href="/taplalkozas/">Mi van benne?</a></div>${lista([elo, ...sorok(etkezes)])}</div>
<div class="csoport"><div><h2>GLP-1 program</h2><p>Edzővel, dietetikussal és pszichológussal.</p><a class="gomb" href="/glp-1/#jelentkezes" data-meres="arak-glp">Jelentkezem</a><a href="/glp-1/">Mi van benne?</a></div>${lista([['Három hónapos program', `Legfeljebb ${glp.letszam} fő. Részletben ${glp.reszlet}.`, glp.ar]])}</div>
</div></section>`,
};
