import { szolgaltatasok } from '../adatok.mjs';
import { ertekeles, velemenySav } from '../keret.mjs';

export default {
  ut: '/rolam/',
  cim: 'Brutóczki Ádám személyi edző és táplálkozási szakértő | Brutoczkifitness',
  leiras: 'Brutóczki Ádám 10 éve személyi edző, bizonyítékokon alapuló táplálkozási szakértő és testépítő versenyző. Ismerd meg a történetét és a képesítéseit.',
  torzs: `
<section class="nyito">
<div class="szo"><div><h1>Brutóczki Ádám vagyok</h1>
<p>10 éve személyi edző, táplálkozási szakértő, és három éve testépítő versenyző. Az „attól függ” a kedvenc válaszom, de mindig elmondom, mitől.</p>
<a class="gomb" href="/szemelyi-edzes/#jelentkezes" data-meres="nyito-felmeres">Személyes felmérést kérek</a>
${ertekeles}</div></div>
<img src="/kepek/adam-portre-meleg.webp" srcset="/kepek/adam-portre-meleg-560.webp 560w, /kepek/adam-portre-meleg.webp 836w" sizes="(max-width: 860px) 88vw, 530px" width="836" height="1258" fetchpriority="high" alt="Brutóczki Ádám sötétkék pólóban, karba tett kézzel, mosolyogva">
</section>

<section class="sav"><div class="sor ket">
<div><h2>Egy amerikaifutball-csapattal kezdődött</h2>
<p class="nagy">16–17 éves voltam, amikor édesapámmal és a bátyámmal egyesületet alapítottunk.</p>
<p>Közel negyven embert edzettünk és fogtunk össze. Ott tanultam meg, hogy a jó edzésterv kevés, ha az emberre nem figyelsz oda. Ma is így dolgozom: előbb téged ismerlek meg, utána jön a terv.</p></div>
<div><h2>Miért a bizonyítékok?</h2>
<p class="nagy">Mert a fitneszben rengeteg a jól hangzó ostobaság.</p>
<p>Azt keresem, amit több, egymástól független kutatás is alátámaszt. Ha valamire csak gyenge bizonyíték van, azt megmondom. Aztán megnézzük, nálad mi működik.</p></div>
</div></section>

<section class="sav ej"><div class="sor ket fordit">
<div class="szinpad"><img src="/kepek/szinpad-2.webp" width="393" height="590" loading="lazy" alt="Brutóczki Ádám szemből a versenyszínpadon"><img src="/kepek/szinpad-1.webp" width="393" height="590" loading="lazy" alt="Brutóczki Ádám emelt karú pózban a versenyszínpadon"></div>
<div><h2>A színpadon</h2>
<dl class="adat"><dt>2. helyezés</dt><dd>WABBA Mr and Miss World 2026, klasszikus testépítés, 180 cm felett</dd><dt>3. helyezés</dt><dd>11. ABPF Európa-bajnokság, Men’s Physique</dd></dl>
<h2>Képesítéseim</h2>
<dl class="adat"><dt>Szinergia</dt><dd>Személyi edző; fitnesz-wellness instruktor</dd><dt>Powercat Training System</dt><dd>Terhelésmenedzsment</dd><dt>F&amp;G Nutrition System</dt><dd>Bizonyítékokon alapuló táplálkozási szakértő</dd></dl></div>
</div></section>

${velemenySav('')}

<section class="sav ej"><div class="sor rovid"><h2>Dolgozzunk együtt</h2>
<div class="utak">
${szolgaltatasok.map((u) => `<a class="ut" href="${u.ut}" data-meres="ut-${u.kod}"><h3>${u.nev}</h3><p>${u.mit}</p><span>${u.gomb}</span></a>`).join('\n')}
</div>
<a href="/szolgaltatasok/#arak" data-meres="osszes-ar">A teljes árlista</a>
</div></section>`,
};
