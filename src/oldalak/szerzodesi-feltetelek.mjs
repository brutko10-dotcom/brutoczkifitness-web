import { kapcsolat, projektek, hibrid, glp } from '../adatok.mjs';

// Ha ár, érvényesség, részletfizetés vagy fizetési mód változik, ezt is nézd át.
// Ha az oldalon is lehet majd fizetni, a 2., a 4. és a 7. pontot át kell írni, és kell az online elállási gomb is.
const level = `<a href="mailto:${kapcsolat.email}">${kapcsolat.email}</a>`;
const ervenyes = (l) => l.map((a) => `<li><b>${a.nev}:</b> ${a.mit.match(/(\d+) napig érvényes/)[1]} nap</li>`).join('\n');

export const feltetelek = {
  ut: '/szerzodesi-feltetelek/',
  cim: 'Szerződési feltételek | Brutoczkifitness',
  leiras: 'Hogyan indul a közös munka, mikor kell fizetni, meddig mondhatod le az edzést, és hogyan állhatsz el a szerződéstől.',
  torzs: `<section class="sav"><div class="sor szoveg">
<h1>Szerződési feltételek</h1>
<p class="nagy">Itt van leírva, mire számíthatsz tőlem, és én mire számítok tőled. Ha valami nem világos, kérdezz rá, mielőtt elkezdjük.</p>

<h2>1. Kivel szerződsz?</h2>
<p>Brutóczki Ádám egyéni vállalkozó<br>${kapcsolat.cim}<br>${level}<br>+36 20 968 7528<br>Nyilvántartási szám: 52195963, adószám: 53626220-1-33<br>A nyilvántartást a Nemzeti Adó- és Vámhivatal vezeti.</p>
<p>Az oldal tárhelyét a Cloudflare, Inc. adja (101 Townsend St, San Francisco, USA, <a href="https://www.cloudflare.com">cloudflare.com</a>).</p>
<p>Ezek a feltételek a személyi edzésre, a hibrid csomagokra, az online edzésre, a táplálkozási tanácsadásra és a GLP-1 programra érvényesek. Csak magánszemélyekkel szerződöm, céges számlát nem tudok adni. Ha céges számláról utalsz, az összeget visszautalom.</p>

<h2>2. Hogyan jön létre a szerződés?</h2>
<p>Az oldalon jelentkezni tudsz, vásárolni nem. A jelentkezés, az ingyenes személyes felmérés és a 20 perces beszélgetés ingyenes, és semmire nem kötelez.</p>
<p>Ha közösen úgy döntünk, hogy belevágunk, e-mailben visszaigazolom, miben egyeztünk meg: melyik szolgáltatást kéred, mennyibe kerül, mikor kezdünk, és meddig érvényes. Ehhez a levélhez csatolom ezeket a feltételeket is. A szerződés akkor jön létre, amikor ez a levél megérkezik hozzád. Ha valami nem úgy van benne, ahogy megbeszéltük, írj, és javítom.</p>
<p>Előfordulhat, hogy nem tudlak elvállalni, például mert betelt a hely, vagy mert előbb orvosi vélemény kell. Ezt megmondom, és ilyenkor nem kell fizetned.</p>
<p>A szerződés nyelve magyar. A visszaigazoló levelet megőrzöm, és kérésre újra elküldöm.</p>

<h2>3. Mit kapsz?</h2>
<p>Azt, ami a választott szolgáltatás oldalán és a visszaigazolásban szerepel. Az árakat és a tartalmat a <a href="/szolgaltatasok/">szolgáltatások</a> között egyben is megtalálod.</p>
<ul class="lista">
<li><b>Személyi edzés:</b> egy edzés 60 perc, a két budapesti teremben, ahol dolgozom. A terem belépője nincs benne az árban.</li>
<li><b>Online edzés és táplálkozási tanácsadás:</b> e-mailben, üzenetben és videóhívásban dolgozunk. A naplód egy megosztott táblázat, ehhez internet és egy telefon vagy gép kell.</li>
<li><b>GLP-1 program:</b> három hónap, legfeljebb ${glp.letszam} fővel, dietetikussal és pszichológussal. Itt egy edzés 45 perc. A gyógyszert nem én adom, és a program nem helyettesíti az orvosodat.</li>
</ul>
<p>Konkrét eredményt, például kilót vagy centit nem ígérek, mert az rajtad, az egészségeden és az életeden is múlik. Azt vállalom, hogy felkészülten, rád figyelve dolgozom.</p>

<h2>4. Árak és fizetés</h2>
<p>Az árak forintban értendők, és ez a teljes ár. Alanyi adómentes vagyok, áfa nem jön rá. A számlát a Számlázz.hu-n állítom ki, és e-mailben kapod meg.</p>
<p>Az első edzés vagy megbeszélés előtt kell fizetni, átutalással, személyes edzésnél készpénzben is. Az oldalon nincs bankkártyás fizetés, és semmit nem vonok le tőled automatikusan.</p>
<p>Ha az oldalon nyilvánvalóan hibás ár jelenik meg, például egy nulla lemarad, szólok, és a helyes árral te döntöd el, kéred-e.</p>
<h3>Mit lehet részletben fizetni?</h3>
<p>A 3 és a 4 hónapos projektet, egyénileg és párban is, a 12 hetes táplálkozási tanácsadást, életmódváltóknak és élsportolóknak, és a GLP-1 programot. Két részlet van: az első a kezdés előtt, a második a vállalt idő felénél esedékes. A másodikról díjbekérőt küldök, azt 3 naptári napon belül kell befizetni.</p>
<p>A GLP-1 programnál ez ${glp.reszlet}, a második részlet a három hónap felénél, vagyis másfél hónap után esedékes.</p>
<p>Ha egy részlet nem érkezik meg időben, szólok, és a befizetésig szüneteltethetem a munkát. A szünet idejével a határidők arányosan kitolódhatnak.</p>

<h2>5. Meddig érvényes a bérlet?</h2>
<p>Az első edzéstől számítva:</p>
<ul class="lista">
<li><b>8, 12 és 16 alkalmas bérlet:</b> 30 nap</li>
${ervenyes(projektek)}
${ervenyes(hibrid)}
</ul>
<p>Ha rajtad kívül álló okból, például betegség miatt nem tudsz jönni, legfeljebb egy héttel meghosszabbítom. Szólj, amint tudod.</p>

<h2>6. Lemondás, késés</h2>
<ul class="lista">
<li><b>Legalább 24 órával előtte</b> díjmentesen lemondhatod vagy átrakhatod az edzést és a megbeszélést is.</li>
<li><b>24 órán belül</b> lemondott vagy kihagyott alkalom az okától függetlenül megtartottnak számít.</li>
<li><b>Ha késel,</b> az edzés akkor is a megbeszélt időben ér véget. 15 perc késés után már nem tartom meg, és megtartottnak számít. Érkezz 15–20 perccel előbb, hogy legyen időd átöltözni.</li>
<li><b>Ha nekem kell lemondanom,</b> az alkalmad nem vész el. Új időpontot keresünk, akkor is, ha közben lejárna a bérleted.</li>
</ul>

<h2>7. Hogyan állhatsz el?</h2>
<h3>Az első 14 napban</h3>
<p>Ha nem személyesen, hanem e-mailben, üzenetben vagy videóhívásban állapodtunk meg, a szerződés létrejöttétől számított 14 napon belül indoklás nélkül elállhatsz tőle. Elég, ha a 14. napon elküldöd a leveledet a ${level} címre, vagy postán a fenti címre. Használhatod a lenti mintát, de nem kötelező.</p>
<ul class="lista">
<li><b>Ha még nem kezdtük el,</b> a teljes összeget visszautalom, legkésőbb 14 napon belül azután, hogy megkaptam a leveledet. Ugyanúgy kapod vissza, ahogy fizettél, kivéve, ha mást kérsz. Ez neked nem kerül semmibe.</li>
<li><b>Ha a 14 nap lejárta előtt szeretnél kezdeni,</b> ezt írásban kérem tőled. Ilyenkor is felmondhatod a szerződést a 14 napon belül, de az addig elvégzett munka arányos részét ki kell fizetned. A többit visszakapod.</li>
<li><b>Ha a 14 napon belül mindent teljesítettem,</b> például megtartottuk az egyszeri konzultációt, már nem tudsz elállni. Ez akkor igaz, ha előtte kifejezetten kérted a kezdést, és tudomásul vetted, hogy a teljesítéssel elveszíted ezt a jogod.</li>
</ul>
<h3>A 14 nap után, vagy ha személyesen szerződtünk</h3>
<p>Ha abba szeretnéd hagyni, írj nekem. A Polgári Törvénykönyv szabályai szerint számolunk el azzal, amit már megkaptál, és azzal, amit kifizettél.</p>
<h3>Elállási minta</h3>
<p>Csak akkor töltsd ki és küldd el, ha el szeretnél állni a szerződéstől.</p>
<p>Címzett: Brutóczki Ádám egyéni vállalkozó, ${kapcsolat.cim}, ${kapcsolat.email}<br>Alulírott kijelentem, hogy gyakorlom az elállási, illetve felmondási jogomat az alábbi szolgáltatás nyújtására irányuló szerződés tekintetében:<br>A szolgáltatás neve:<br>A szerződéskötés időpontja:<br>A fogyasztó neve:<br>A fogyasztó címe:<br>A fogyasztó aláírása (csak papíron):<br>Kelt:</p>

<h2>8. Egészség és biztonság</h2>
<p>Edző és táplálkozási szakértő vagyok, nem orvos. Nem állítok fel diagnózist, nem kezelek betegséget, és amit mondok, nem helyettesíti az orvosodat.</p>
<p>Kérlek, kezdés előtt mondd el őszintén, ha betegséged, sérülésed van, gyógyszert szedsz, várandós vagy, vagy nemrég műtöttek. Azt is, ha közben változik valami. Ha rosszul vagy, vagy fáj valami, azonnal szólj, és megállunk. Előfordulhat, hogy orvosi véleményt kérek, és addig nem edzünk. Alkohol vagy más bódító szer hatása alatt sem.</p>
<p>Amit eltitkolsz előlem, azt nem tudom figyelembe venni. A saját munkámért viszont felelek. Ezek a feltételek nem zárják ki és nem korlátozzák a felelősségemet a szándékosan okozott kárért, és azért sem, ha a hibámból megsérülsz vagy az egészséged károsodik.</p>
<p>Ha még nem vagy 18 éves, a szülőd vagy a törvényes képviselőd szerződik velem.</p>

<h2>9. Amit tőlem kapsz, az a tiéd, de csak neked szól</h2>
<p>Az edzésterv, az étrendajánlás, a videók és minden más anyag szerzői jogi védelem alatt áll. A saját célodra szabadon használhatod, a közös munka után is. Továbbadni, megosztani, eladni vagy közzétenni csak az írásos engedélyemmel lehet. Az orvosodnak, a dietetikusodnak nyugodtan megmutathatod.</p>

<h2>10. Ha valami nem jó</h2>
<p>Ha nem azt kaptad, amiben megegyeztünk, szólj. Kérheted, hogy javítsam ki vagy pótoljam. Ha ez nem megy, arányos árengedményt kérhetsz, vagy elállhatsz a szerződéstől. Ezek a jogaid törvényből járnak (kellékszavatosság), külön jótállást nem vállalok.</p>
<p>Panaszt a ${level} címre, a fenti telefonszámra vagy postán küldhetsz. Írásban, legkésőbb 30 napon belül válaszolok, és ha nem értek egyet, megindoklom.</p>
<p>Ha nem jutunk közös nevezőre, a lakóhelyed szerinti békéltető testülethez fordulhatsz, ez ingyenes és gyorsabb, mint a bíróság. Együttműködöm velük.</p>
<ul class="lista">
<li><b>Budapesten:</b> 1016 Budapest, Krisztina krt. 99. I. em. 111., +36 1 488 2131, bekelteto.testulet@bkik.hu</li>
<li><b>Pest vármegyében:</b> 1055 Budapest, Balassi Bálint u. 25. IV. em. 2., +36 1 792 7881, pmbekelteto@pmkik.hu</li>
</ul>
<p>A fogyasztóvédelmi hatósághoz, vagyis a lakóhelyed szerinti kormányhivatalhoz is fordulhatsz, és bírósághoz is.</p>

<h2>11. Adataid</h2>
<p>Hogy milyen adatot kérek és meddig őrzöm, az <a href="/adatkezeles/">adatkezelésnél</a> olvashatod. Képet vagy eredményt rólad csak akkor teszek ki, ha ehhez külön hozzájárulsz. A szerződésünknek ez nem feltétele.</p>

<h2>12. Ha ezek a feltételek változnak</h2>
<p>A változást itt teszem közzé, és csak az utána kötött szerződésekre érvényes. A miénkre az marad, amit a visszaigazoláskor megkaptál.</p>
<p>Amiről itt nincs szó, arra a magyar jog, főleg a Polgári Törvénykönyv és a fogyasztói szerződésekről szóló 45/2014. (II. 26.) Korm. rendelet érvényes. Magatartási kódexhez nem csatlakoztam.</p>
<p>Hatályos: 2027. január 1-től, az ezután kötött szerződésekre.</p>
</div></section>`,
};
