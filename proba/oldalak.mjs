import { ft, kapcsolat, oldal } from '../src/adatok.mjs';
import { TERMEKEK } from './termekek.js';

export const megrendeles = {
  ut: '/megrendeles/',
  cim: 'Megrendelés és fizetés | Brutoczkifitness',
  leiras: 'Online edzés, bérlet, projekt vagy tanácsadás megrendelése, bankkártyás fizetéssel.',
  gomb: ['/szolgaltatasok/', 'Szolgáltatások'],
  torzs: `
<section class="sav kek"><div class="sor kerdoivsor">
<div><h1>Itt tudsz fizetni</h1><p class="nagy">Akkor rendelj, ha már egyeztettünk, és tudjuk, hogy van szabad helyem neked. Ha még nem beszéltünk, <a href="/online-edzes/#jelentkezes">előbb írj nekem</a>.</p>
<ul class="lista feherpipa"><li>A kártyádat a Stripe kezeli, én a számát soha nem látom.</li><li>A számlát fizetés után e-mailben kapod.</li><li>Az előfizetést bármikor lemondhatod.</li><li>A hosszabb csomagokat két részletben is fizetheted, felár nélkül.</li></ul></div>
<form class="urlap" method="post" action="/api/megrendeles" data-nev="megrendeles">
<fieldset class="csomag"><legend>Mit rendelsz?</legend>${TERMEKEK.map((t, i) => `${t.csoport === TERMEKEK[i - 1]?.csoport ? '' : `<h2>${t.csoport}</h2>`}<label><input type="radio" name="csomag" value="${t.kod}"${t.havi ? ' data-havi' : ''}${t.felido ? ` data-felido="${t.felido}" data-ar="${t.ar}"` : ''}${i ? '' : ' checked'} required><span><b>${t.nev}</b><em>${ft(t.ar)}${t.havi ? '<small> / hó</small>' : ''}</em><i>${t.mit}</i></span></label>`).join('')}</fieldset>
<fieldset class="csomag" id="reszletes" hidden><legend>Hogyan fizeted?</legend>
<label><input type="radio" name="reszlet" value="egyben" checked><span><b>Egyben</b><em id="egyben"></em><i>Most kifizeted az egészet.</i></span></label>
<label><input type="radio" name="reszlet" value="ketto"><span><b>Két részletben</b><em id="ketto"></em><i>Az egyiket most, a másikat félidőben, ugyanarról a kártyáról. Nem kerül többe.</i></span></label></fieldset>
<label id="indulas" hidden>Mikor kezdünk? <input name="indulas" type="date" required disabled><small>Ehhez számolom a félidőt.</small></label>
<label>Neved, ahogy a számlán szerepeljen <input name="nev" autocomplete="name" maxlength="80" required><small>Számlát csak magánszemélynek tudok adni.</small></label>
<label>E-mail-címed <input name="email" type="email" autocomplete="email" maxlength="160" required></label>
<div class="mezok iranyito"><label>Irányítószám <input name="irsz" inputmode="numeric" autocomplete="postal-code" pattern="[1-9][0-9]{3}" title="Négy számjegy" maxlength="4" required></label>
<label>Település <input name="telepules" autocomplete="address-level2" maxlength="60" required></label></div>
<label>Utca, házszám <input name="cim" autocomplete="street-address" maxlength="120" required></label>
<label class="pipa"><input type="checkbox" name="aszf" value="igen" required><span>Elfogadom a <a href="${oldal.cim}${kapcsolat.aszf}">szerződési feltételeket</a>, és elolvastam az <a href="/adatkezeles/">adatkezelést</a>.</span></label>
<label class="pipa"><input type="checkbox" name="kezdes" value="igen" required><span>Kérem, hogy a 14 napos elállási idő vége előtt elkezdjük a munkát. Tudom, hogy ha közben elállok, az addig elvégzett rész árát ki kell fizetnem.</span></label>
<label class="pipa" id="havonta"><input type="checkbox" name="havonta" value="igen" required><span>Tudom, hogy ez havonta megújuló előfizetés: minden hónapban levonódik az ára, amíg le nem mondom.</span></label>
<label class="pipa" id="masodik" hidden><input type="checkbox" name="masodik" value="igen" required disabled><span>Kérem, hogy a második részletet<b id="mennyi"></b> vond le magadtól erről a kártyáról. 3 nappal előtte szólsz.</span></label>
<button class="gomb">Megrendelem, fizetési kötelezettséggel</button>
<p class="valasz" role="status"></p><noscript><p class="valasz hiba">A megrendeléshez engedélyezd a JavaScriptet a böngésződben.</p></noscript>
</form></div></section>`,
};

export const bank = {
  ut: '/fizetes-proba/',
  cim: 'Próbafizetés | Brutoczkifitness',
  leiras: 'Próbafizetés.',
  gomb: ['/szolgaltatasok/', 'Szolgáltatások'],
  torzs: `
<section class="sav ej"><div class="sor"><div class="urlap bank" id="bank">
<h1>Itt nyílik majd a Stripe fizetőoldala</h1>
<p>A vendég ott írja be a kártyáját. Most te döntöd el, mi történjen.</p>
<p class="nagy" id="mit"></p>
<div class="gombok"><button class="gomb" data-mit="fizet">Sikeres fizetés</button><button class="gomb vonalas" data-mit="elutasit">A bank elutasítja</button></div>
<p class="valasz" role="status"></p>
</div></div></section>`,
};

export const kesz = {
  ut: '/fizetes-kesz/',
  cim: 'A megrendelésed | Brutoczkifitness',
  leiras: 'A megrendelésed állapota.',
  gomb: ['/szolgaltatasok/', 'Szolgáltatások'],
  torzs: `
<section class="sav ej"><div class="sor kerdoivsor">
<div><h1 id="fo" role="status">Egy pillanat…</h1><p class="nagy" id="al"></p>
<div class="gombok" id="teendok"></div><p class="valasz" id="uzenet" role="status"></p></div>
<div id="szamlak"></div>
</div></section>`,
};
