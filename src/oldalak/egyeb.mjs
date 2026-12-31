import { kapcsolat } from '../adatok.mjs';

export const adatkezeles = {
  ut: '/adatkezeles/',
  cim: 'Adatkezelés | Brutoczkifitness',
  leiras: 'Milyen adatot kér ez az oldal, mire használja, meddig őrzi, és hogyan törölteted.',
  torzs: `<section class="sav"><div class="sor szoveg">
<h1>Adatkezelés</h1>
<p class="nagy">Csak azt kérem el, ami a válaszhoz kell. Az oldal nem tesz sütit a gépedre, és nem követ más oldalakon.</p>
<h2>Ki kezeli az adataidat?</h2>
<p>Brutóczki Ádám e.v., ${kapcsolat.cim}<br><a href="mailto:${kapcsolat.email}">${kapcsolat.email}</a></p>
<h2>Mit, miért és meddig?</h2>
<h3>Korai hozzáférés</h3><p>Keresztnév, e-mail-cím és a választott csomag. Azért kérem, hogy szóljak az indulásról. Alapja a hozzájárulásod.</p>
<h3>Jelentkezés személyi edzésre, online edzésre vagy táplálkozási tanácsadásra</h3><p>Név, e-mail-cím, a választott csomag, személyi edzésnél a terem és hogy párban jönnél-e, a telefonszámod, ha megadod, és amit magadról írsz. Azért kérem, hogy válaszoljak és időpontot egyeztessünk. Alapja a hozzájárulásod.</p>
<h3>Jelentkezés a GLP-1 programra</h3><p>Név, e-mail-cím és a telefonszámod, ha megadod. Már a jelentkezés is utalhat az egészségi állapotodra, ezért ehhez kifejezett hozzájárulást kérek. Más egészségügyi adatot ezen az űrlapon ne küldj.</p>
<h3>Kérdések a GLP-1 jelentkezés után</h3><p>Nem kötelező kitölteni. A célodra, az edzés helyére, az otthoni eszközeidre, a szabad idődre és a kezdésre kérdezek rá, hogy felkészülten írjak neked. A válaszaid a jelentkezésed mellé kerülnek, ugyanazzal a hozzájárulással, és azzal együtt törlődnek.</p>
<p><b>Őrzés:</b> a jelentkezésed legfeljebb 12 hónapig marad meg, utána a rendszer magától törli. Ha előbb kéred, előbb törlöm.</p>
<h2>Hogyan mérem a látogatottságot?</h2>
<p>Csak összesített számokat tárolok: melyik nap, melyik oldalt hányszor nyitották meg, honnan érkeztek, telefonról vagy gépről, és hányan nyomtak meg egy gombot. Nincs süti, látogatói azonosító vagy eltárolt IP-cím, így ezekből nem tudom, ki vagy. Ha a böngésződben kérted, hogy ne kövessenek, ezt sem számolom.</p>
<h2>Ki fér még hozzá?</h2>
<p>Az oldalt és az adatbázist a Cloudflare, Inc. üzemelteti a megbízásomból. Az adatbázis helye az Európai Unió. A kérések kiszolgálása közben a Cloudflare technikai adatokat, például IP-címet is kezel, ez a hálózata más országbeli pontjain is történhet. Az IP-címedet az űrlapok elárasztása ellen pillanatnyilag ellenőrizzük, de nem mentjük el. Másnak nem adom át az adataidat, és nem adom el őket.</p>
<h2>Mit kérhetsz?</h2>
<p>Megnézheted, kijavíttathatod, töröltetheted és elkérheted az adataidat, kérheted a kezelésük korlátozását, és bármikor visszavonhatod a hozzájárulásodat. Írj az <a href="mailto:${kapcsolat.email}">${kapcsolat.email}</a> címre, legkésőbb egy hónapon belül válaszolok. Panasszal a <a href="https://naih.hu">Nemzeti Adatvédelmi és Információszabadság Hatósághoz</a> vagy bírósághoz fordulhatsz.</p>
<p>Hatályos: 2026. december 31-től.</p>
</div></section>`,
};

export const koszonom = {
  ut: '/koszonom/',
  cim: 'Megkaptam, köszönöm | Brutoczkifitness',
  leiras: 'Megérkezett a jelentkezésed.',
  torzs: `<section class="sav ej cimsav"><div class="sor"><h1>Megkaptam, köszönöm!</h1><p class="nagy">E-mailben jelentkezem. Ha pár napig nem látsz tőlem levelet, nézd meg a levélszemetet is.</p><a class="gomb" href="/">Vissza a kezdőlapra</a></div></section>`,
};

export const hianyzik = {
  ut: '/404.html',
  cim: 'Nincs ilyen oldal | Brutoczkifitness',
  leiras: 'Ez az oldal nem létezik.',
  torzs: `<section class="sav ej cimsav"><div class="sor"><h1>Ez a súly nincs a rúdon</h1><p class="nagy">Ilyen oldal nincs, vagy már elköltözött.</p><a class="gomb" href="/">Vissza a kezdőlapra</a></div></section>`,
};
