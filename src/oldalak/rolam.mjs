import { velemenyek } from '../adatok.mjs';

export default {
  ut: '/rolam/',
  cim: 'Brutóczki Ádám személyi edző és táplálkozási szakértő | Brutoczkifitness',
  leiras: 'Brutóczki Ádám 10 éve személyi edző, bizonyítékokon alapuló táplálkozási szakértő és testépítő versenyző. Ismerd meg a történetét és a képesítéseit.',
  torzs: `
<section class="nyito">
<div class="szo"><div><h1>Brutóczki Ádám vagyok</h1>
<p>10 éve személyi edző, táplálkozási szakértő, és három éve testépítő versenyző. Az „attól függ” a kedvenc válaszom, de mindig elmondom, mitől.</p>
<a class="gomb feher" href="/szemelyi-edzes/" data-meres="nyito-szemelyi">Edzenék veled</a></div></div>
<img src="/kepek/adam.webp" srcset="/kepek/adam-760.webp 760w, /kepek/adam.webp 1390w" sizes="(max-width: 860px) 100vw, 50vw" width="1390" height="1345" alt="Brutóczki Ádám sötétkék pólóban, karba tett kézzel, mosolyogva">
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

<section class="sav velemeny"><div class="sor"><h2>Akik már edzettek velem</h2>
<div class="harom">${velemenyek.map((v) => `<blockquote><p>„${v.mit}”</p><footer>${v.ki}, Google-vélemény</footer></blockquote>`).join('')}</div>
</div></section>

<section class="utak">
<a class="ut szemelyi" href="/szemelyi-edzes/" data-meres="ut-szemelyi"><h2>Eddzünk együtt</h2><p>Budapesten, az I. vagy az V. kerületben.</p><span>Megnézem a személyi edzést</span></a>
<a class="ut glp" href="/#hozzaferes" data-meres="ut-hozzaferes"><h2>Vagy kezdd az alkalmazással</h2><p>2027 elején indul, a feliratkozók előbb kapnak hozzáférést.</p><span>Kérek korai hozzáférést</span></a>
</section>`,
};
