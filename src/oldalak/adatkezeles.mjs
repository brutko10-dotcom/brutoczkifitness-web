import { kapcsolat } from '../adatok.mjs';

// Ha új adatot kérünk, új szolgáltató jön, vagy elindul a fizetés, ezt is frissíteni kell.
// Ha egy űrlap hozzájáruló mondata változik, a worker/index.js HOZZAJARULAS értéke is változzon.
const level = `<a href="mailto:${kapcsolat.email}">${kapcsolat.email}</a>`;

export const adatkezeles = {
  ut: '/adatkezeles/',
  cim: 'Adatkezelés és impresszum | Brutoczkifitness',
  leiras: 'Milyen adatot kérek tőled, mire használom, meddig őrzöm, ki fér hozzá, és hogyan törölteted.',
  torzs: `<section class="sav"><div class="sor szoveg">
<h1>Adatkezelés</h1>
<p class="nagy">Csak azt kérem el, ami kell. Az oldal nem tesz sütit a gépedre, és nem követ más oldalakon. Az adataidat nem adom el senkinek.</p>

<h2>Ki kezeli az adataidat?</h2>
<p>Brutóczki Ádám egyéni vállalkozó (ő üzemelteti ezt az oldalt is)<br>${kapcsolat.cim}<br>${level}<br>Nyilvántartási szám: 52195963, adószám: 53626220-1-33<br>A nyilvántartást a Nemzeti Adó- és Vámhivatal vezeti.</p>
<p>Adatvédelmi tisztviselőm nincs, minden kérdéssel közvetlenül hozzám fordulhatsz.</p>

<h2>Ha jelentkezel az oldalon</h2>
<h3>Korai hozzáférés az alkalmazáshoz</h3>
<p>Keresztnév, e-mail-cím és a választott csomag. Azért kérem, hogy szóljak az indulásról. Alapja a hozzájárulásod.</p>
<h3>Személyes felmérés, személyi edzés, online edzés, táplálkozási tanácsadás</h3>
<p>Név, e-mail-cím, a választott csomag, személyi edzésnél a terem és hogy párban jönnél-e, a telefonszámod, ha megadod, és amit magadról írsz. Azért kérem, hogy válaszoljak és időpontot egyeztessünk. Alapja a hozzájárulásod. Leletet, diagnózist ne írj az űrlapba. Ha mégis írsz az egészségedről, azt csak a válaszomhoz használom, erre kérem az űrlapon a kifejezett hozzájárulásodat.</p>
<h3>GLP-1 program</h3>
<p>Név, e-mail-cím és a telefonszámod, ha megadod. Már az is utalhat az egészségedre, hogy erre jelentkezel, ezért kifejezett hozzájárulást kérek. A jelentkezés után pár kérdés jön a célodról, az edzés helyéről, az otthoni eszközeidről, az idődről és a kezdésről. Ezeket kihagyhatod. A gyógyszeredről és a betegségeidről itt nem kérdezek.</p>
<h3>Ami még a jelentkezésed mellé kerül</h3>
<p>Az időpont, a hozzájárulás szövegének változata, és hogy honnan érkeztél az oldalra, például az Instagramról vagy egy hirdetésből. Az elsőre és a másodikra azért van szükség, hogy igazolni tudjam a hozzájárulásodat. A harmadikból azt látom, melyik felületem működik, ez jogos érdekem. Ha a böngésződben letiltottad a követést, ezt nem küldi el.</p>
<p><b>Meddig őrzöm?</b> Legfeljebb 12 hónapig, utána a rendszer magától törli. Ha előbb kéred, előbb törlöm. A törölt adat a biztonsági mentésekből legkésőbb 30 nap múlva tűnik el. A levelezésünket is legfeljebb 12 hónapig tartom meg, ha nem kezdünk közös munkába.</p>

<h2>Ha együtt dolgozunk</h2>
<h3>Kapcsolattartás és szerződés</h3>
<p>Név, elérhetőség, a választott szolgáltatás, az időpontok, az edzésterved és az edzésnaplód. A napló egy táblázat a Google Drive-on, amit megosztok veled. Ezek nélkül nem tudom teljesíteni, amit vállaltam. Alapja a szerződésünk. A közös munka végétől 5 évig őrzöm azt, ami egy vitás kérdés tisztázásához kellhet, mert általában ennyi idő alatt évülnek el a követelések.</p>
<h3>Számlázás</h3>
<p>Név, cím, e-mail-cím, a szolgáltatás és az ára. A számlát törvény írja elő, és addig kell megőriznem, amíg az adóhatóság ellenőrizheti. Ez annak az évnek a végétől számított 5 év, amelyikben az adóról bevallást kell adnom.</p>
<h3>Egészségügyi adatok</h3>
<p>Például sérülés, betegség, gyógyszer, testsúly, testméretek, alvás, étkezés. Azért kérem, hogy biztonságos és neked való tervet kapj. Már az ingyenes személyes felmérésen is szóba kerülhetnek. Alapja a kifejezett hozzájárulásod, amit külön nyilatkozatban adsz meg. Ha nem adod meg, nem gond, de előfordulhat, hogy emiatt nem tudlak biztonsággal edzeni. A közös munka vége után legkésőbb 30 nappal törlöm, kivéve, ha azt kéred, hogy a visszatérésedre még 12 hónapig tartsam meg. Az aláírt nyilatkozatot 5 évig őrzöm, hogy igazolni tudjam.</p>
<p>A GLP-1 programban a dietetikus és a pszichológus csak akkor kapja meg tőlem az adataidat, ha ehhez külön hozzájárulsz. Ők a saját munkájukért és a saját nyilvántartásukért maguk felelnek.</p>
<h3>Videók a technikádról</h3>
<p>A gyakorlatokról küldött vagy edzésen készült videót csak arra használom, hogy javítsam a mozgásod. Nyilvánosan nem jelenik meg. Alapja a hozzájárulásod, és a közös munka végén törlöm ezt is.</p>

<h2>Képek és vélemények a vendégeimről</h2>
<p>Előtte-utána kép, fotó vagy videó csak annak a hozzájárulásával kerülhet ki, aki látszik rajta. Külön kérdezem meg, hol jelenhet meg, felismerhető lehet-e az arca, és mellé írhatom-e a nevét vagy az eredményét. Az edzésnek nem feltétele, és senki nem kap érte rosszabb vagy jobb feltételeket.</p>
<p>Az oldalon a nyilvános Google-értékeléseimből is idézek rövid részleteket, változtatás nélkül, azzal a névvel és hónappal, ahogy a Google-ben is láthatók. Ez jogos érdekem, mert így látod, mit mondanak rólam mások. Ha a tiéd is köztük van, és nem szeretnéd, írj, és leveszem.</p>
<p><b>Rajta vagy egy képen, vagy tőled idézek, és nem szeretnéd?</b> Írj a ${level} címre, indokolni nem kell. Késedelem nélkül leveszem az oldalról és a saját közösségi oldalaimról, és újra nem használom fel. Amit mások addig lementettek vagy megosztottak, azt nem tudom visszahozni, de segítek, amiben tudok.</p>

<h2>Hogyan mérem a látogatottságot?</h2>
<p>Csak összesített számokat tárolok: melyik nap, melyik oldalt hányszor nyitották meg, honnan érkeztek, telefonról vagy gépről, és hányan nyomtak meg egy gombot. Nincs süti, látogatói azonosító vagy eltárolt IP-cím, így ezekből nem tudom, ki vagy. Ha a böngésződben kérted, hogy ne kövessenek, ezt sem számolom.</p>

<h2>Ki fér még hozzá?</h2>
<ul class="lista">
<li><b>Cloudflare, Inc.</b> (101 Townsend St, San Francisco, USA): az oldal és az adatbázis üzemeltetője, a megbízásomból dolgozik. Az adatbázis az Európai Unióban van. A kiszolgálás közben technikai adatokat, például IP-címet is kezel, akár más országban is. Az IP-címedet az űrlapok elárasztása ellen pillanatnyilag ellenőrizzük, de nem mentjük el. Ez jogos érdekem.</li>
<li><b>Google</b> (Google Ireland Limited, Dublin): a leveleimet a Gmailben, az edzésnaplókat a Google Drive-on kezelem, ezért amit e-mailben írsz vagy a naplóba beírsz, az ott is megvan.</li>
<li><b>WhatsApp és Messenger</b> (WhatsApp Ireland Limited és Meta Platforms Ireland Limited, Dublin): az üzenetváltás és a videóhívás ezeken megy. A saját szabályaik szerint ők is kezelik az adataidat, akár az Európai Unión kívül is. Nem kötelező ezeket használnod, e-mailben is írhatsz. Leletet, diagnózist, gyógyszert itt ne küldj, azt személyesen beszéljük meg.</li>
<li><b>Számlázz.hu</b> (KBOSS.hu Kft., 1031 Budapest, Záhony utca 7.): a számla kiállításához, ha vásárolsz.</li>
<li><b>A könyvelőm, a bankom és az adóhatóság:</b> csak a számlázás és a fizetés adatait, annyit, amennyi a dolgukhoz kell.</li>
</ul>
<p>A Cloudflare és a Google az Egyesült Államokban is kezelhet adatot. Ennek alapja az EU és az USA közti adatvédelmi keretrendszer, illetve az Európai Bizottság által elfogadott szerződéses feltételek.</p>
<p>Ha az Instagramon, a Facebookon, a TikTokon vagy a YouTube-on nézel meg, vagy ott írsz nekem, arra az adott oldal saját szabályai is érvényesek. Erről az oldalról ezek a szolgáltatók semmit nem kapnak, amíg rá nem kattintasz a hivatkozásukra.</p>

<h2>Gép nem dönt rólad</h2>
<p>A jelentkezéseket én olvasom el, és én döntök. Nem készítek rólad hirdetési profilt.</p>

<h2>Ha még nem vagy 18 éves</h2>
<p>Az űrlapokat felnőtteknek szántam. Ha fiatalabb vagy, a szülőd vagy a törvényes képviselőd írjon, és a nyilatkozatokat is ő írja alá veled együtt.</p>

<h2>Hogyan vigyázok rá?</h2>
<p>Az oldal titkosított kapcsolaton működik, a jelentkezéseket csak jelszóval lehet megnyitni. Ha mégis baj történne az adataiddal, és ez komoly kockázatot jelent neked, értesítelek.</p>

<h2>Mit kérhetsz?</h2>
<ul class="lista">
<li>Megnézheted az adataidat, és másolatot kérhetsz róluk.</li>
<li>Kijavíttathatod vagy töröltetheted őket, és kérheted, hogy egy időre ne használjam.</li>
<li>Elkérheted őket olyan formában, amit máshova is átvihetsz.</li>
<li>Tiltakozhatsz, ahol a jogos érdekemre hivatkozom.</li>
<li>A hozzájárulásodat bármikor visszavonhatod, egy rövid levél is elég. Ami addig történt, az jogszerű marad.</li>
</ul>
<p>Írj a ${level} címre, legkésőbb egy hónapon belül válaszolok. Ha valami nem tetszik, kérlek szólj először nekem.</p>
<p>Panaszt tehetsz a Nemzeti Adatvédelmi és Információszabadság Hatóságnál is: 1055 Budapest, Falk Miksa utca 9–11., levélcím: 1363 Budapest, Pf. 9., telefon: +36 1 391 1400, <a href="https://naih.hu">naih.hu</a>. Bírósághoz is fordulhatsz, akár a lakóhelyed szerinti törvényszéken.</p>

<h2>Jogszabályok</h2>
<p>Az uniós általános adatvédelmi rendelet (GDPR, 2016/679) 6. cikk (1) bekezdés a) hozzájárulás, b) szerződés, c) jogi kötelezettség és f) jogos érdek pontja, egészségügyi adatnál a 9. cikk (2) bekezdés a) pontja, jogi igénynél az f) pontja. Képmásnál a Polgári Törvénykönyv 2:48. §-a is.</p>
<p>Hatályos: 2027. január 1-től. Ha változik, itt teszem közzé, és ha téged is érint, előre szólok.</p>
</div></section>`,
};
