// Minden, ami gyakran változhat: árak, linkek, vélemények. Itt kell átírni, sehol máshol.

export const oldal = {
  // Élesítéskor: a végleges cím, és eles: true (ekkor kerül ki a keresőtiltás).
  cim: 'https://brutoczkifitness-web.brutoczkifitness.workers.dev',
  eles: false,
};

export const csomagok = {
  taplalkozas: { nev: 'Étkezés', ar: '5 990 Ft', mit: 'Kalória- és fehérjekeret, testsúlykövetés, heti igazítás.' },
  teljes: { nev: 'Étkezés és edzés', ar: '9 990 Ft', mit: 'Az étkezés mellé edzésterv is, ami a naplód alapján lép tovább.' },
};

export const szemelyi = { egyeni: '13 500 Ft', paros: '26 000 Ft' };

// Forintban, számként. Az oldal ebből írja ki az árat és az egy alkalomra jutó összeget.
// Ádám, 2027-01-01: ingyenes, 40–50 perc, konzultáció és állapotfelmérés. Csak személyesen, és csak a személyes munkánál hívjuk fel rá a figyelmet; az online szolgáltatásoknál a 20 perces beszélgetés marad.
export const felmeres = { nev: 'Ingyenes személyes felmérés', ido: '40–50 perc' };

export const berletek = [
  { nev: '1 alkalom', mit: 'Az első egyben próbaedzés.', alkalom: 1, egyeni: 13500, paros: 26000 },
  { nev: '8 alkalom', mit: 'Heti 2 edzés, 30 napig érvényes.', alkalom: 8, egyeni: 108000, paros: 208000 },
  { nev: '12 alkalom', mit: 'Heti 3 edzés, 30 napig érvényes.', alkalom: 12, egyeni: 162000, paros: 312000 },
  { nev: '16 alkalom', mit: 'Heti 4 edzés, 30 napig érvényes.', alkalom: 16, egyeni: 216000, paros: null },
];
export const projektek = [
  { nev: '2 hónapos projekt', mit: 'Heti 2 edzés, 16 alkalom. 70 napig érvényes.', alkalom: 16, egyeni: 204000, paros: 384000 },
  { nev: '3 hónapos projekt', mit: 'Heti 3 edzés, 36 alkalom. 100 napig érvényes, két részletben is fizetheted.', alkalom: 36, egyeni: 414000, paros: 756000 },
  { nev: '4 hónapos projekt', mit: 'Heti 4 edzés, 64 alkalom. 130 napig érvényes, két részletben is fizetheted.', alkalom: 64, egyeni: 640000, paros: 1152000 },
];
export const hibrid = [
  { nev: 'Hibrid, Szintentartó', mit: 'Heti 1 edzés, kalória- és makróajánlás. 30 napig érvényes.', egyeni: 90000, paros: 140000 },
  { nev: 'Hibrid, Fejlesztő', mit: 'Heti 2 edzés, étrendajánlás. 40 napig érvényes.', egyeni: 130000, paros: 200000 },
];
export const online = [
  { nev: 'Alap', ar: 40000, egyseg: 'havonta', mit: ['Saját edzésterv', 'Kalória- és makróajánlás', 'Kéthetente részletes visszajelzés', 'A videóid elemzése, technikai javítás', 'Kérdezhetsz üzenetben'] },
  { nev: 'Bővített', ar: 65000, egyseg: 'havonta', mit: ['Minden, ami az Alapban van', 'Hetente részletes visszajelzés', 'Étrendajánlás is, nem csak számok', 'Alvás, stressz és napi mozgás követése'] },
];
export const etkezes = [
  { nev: 'Egyszeri konzultáció', ar: 30000, egyseg: 'egy alkalom, 60–90 perc online', mit: ['Átnézzük, hogyan eszel most', 'Kérdezhetsz bármit', 'Útmutatást kapsz, min érdemes változtatni'] },
  { nev: 'Életmódváltóknak', ar: 200000, egyseg: '12 hét, két részletben is', mit: ['6 videós megbeszélés, kéthetente', 'Hetente visszajelzés', 'Személyre szabott étrendajánlás, igény szerint edzésterv is', 'Alvás, stressz és napi mozgás is'] },
  { nev: 'Élsportolóknak', ar: 300000, egyseg: '12 hét, két részletben is', mit: ['8 videós megbeszélés, hetente visszajelzés', 'Étkezés az edzés- és versenyciklusodhoz igazítva', 'Terv versenynapra, utazásra, mérlegelésre', 'Testsúly szezonban és azon kívül', 'Egyeztetek az edződdel is, ha van'] },
];
// Forint magyar tagolással, törhetetlen szóközzel.
export const ft = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0') + '\u00a0Ft';

export const glp = { ar: '300 000 Ft', reszlet: '2 × 150 000 Ft', letszam: 10 };

export const kapcsolat = {
  email: 'brutoczkifitness@gmail.com',
  instagram: 'https://www.instagram.com/brutoczkifitness/',
  facebook: 'https://www.facebook.com/brutoczkifitness',
  tiktok: 'https://www.tiktok.com/@brutoczkifitness',
  youtube: 'https://www.youtube.com/@brutoczkifitness',
  cim: '2600 Vác, Dr. Csányi László krt. 86.',
  aszf: '/szerzodesi-feltetelek/',
};

export const termek = [
  { nev: 'Daily Fitness', hol: '1012 Budapest, Pálya utca 9.', rajz: 'daily', ut: 'https://www.google.com/maps/dir/?api=1&amp;destination=Daily%20Fitness%2C%201012%20Budapest%2C%20P%C3%A1lya%20utca%209.&amp;destination_place_id=ChIJ7-S-SiTcQUcRpaS2X6io4I8' },
  { nev: 'Fitness5 Bank Center', hol: '1054 Budapest, Szabadság tér 7.', rajz: 'bank', ut: 'https://www.google.com/maps/dir/?api=1&amp;destination=Bank%20Center%20Fitness%2C%201054%20Budapest%2C%20Szabads%C3%A1g%20t%C3%A9r%207.&amp;destination_place_id=ChIJEatewBTcQUcR9A2UWVwafhY' },
];

// A hivatkozás a Google hivatalos formája (api=1): a place/?q=place_id: alak a telefonos alkalmazásban „nincs találat”-ot adhat.
// A Google-adatlap nyilvános adatai. Ha frissíted, a dátumot is írd át.
export const google = { atlag: '5,0', db: 55, mikor: '2027. január 1-jei', link: 'https://www.google.com/maps/search/?api=1&amp;query=Brut%C3%B3czki%20%C3%81d%C3%A1m%20Szem%C3%A9lyi%20Edz%C5%91%2C%20Budapest&amp;query_place_id=ChIJZS9MBgDdQUcRY-RXNVqCeWs' };

// Rövid, szó szerinti részletek a Google-véleményekből. Átfogalmazni nem szabad.
export const velemenyek = [
  { ki: 'Fanni', mit: 'Szakmailag viszont nincs vicc: brutálisan felkészült, pontos, figyel minden apró részletre, és tényleg érti, mit csinál.' },
  { ki: 'Zsuzsanna', mit: 'Nem csak jó kedvűen mentem edzeni, de még meg is szerettette velem ezt a sportot.' },
  { ki: 'Ferenc', mit: 'Én utálok edzeni de még nekem is meghozta Ádám a kedvem minden alkalommal!' },
];
// Akik visszajöttek, vagy évekig maradtak.
export const visszaterok = [
  { ki: 'Adrienn', mit: 'Most nagylányommal tervezem hogy visszatérek Hozzá, ezúttal nem a fogyás, hanem az erősödés/formálodás a cél.' },
  { ki: 'Sándor', mit: 'Már akkor is nagyon jó és hasznos edzéseket tartott nekünk, így nem volt kérdés, hogy évekkel később megkerestem őt' },
  { ki: 'Gábor', mit: 'Ádámmal 2 évet dolgoztunk együtt, nagyon köszönöm a rengeteg humort, motivációt és a törődést' },
];

// A négy szolgáltatás rövid bemutatása a kezdőlapon.
export const szolgaltatasok = [
  { kod: 'szemelyi', ut: '/szemelyi-edzes/', nev: 'Személyi edzés Budapesten', mit: 'Egyénileg vagy párban, az I. és az V. kerületben. Kevés hellyel, hogy tényleg rád figyeljek.', ar: szemelyi.egyeni + ' egy alkalom', gomb: 'Megnézem a személyi edzést' },
  { kod: 'online', ut: '/online-edzes/', nev: 'Online edzés', mit: 'A saját időbeosztásodban edzel, az én tervemmel. A videóid alapján javítom a technikádat.', ar: ft(online[0].ar) + '-tól havonta', gomb: 'Megnézem az online edzést' },
  { kod: 'taplalkozas', ut: '/taplalkozas/', nev: 'Táplálkozási tanácsadás', mit: 'Életmódváltóknak és sportolóknak, online. Egy alkalomra vagy 12 hétre.', ar: ft(etkezes[0].ar) + '-tól', gomb: 'Megnézem a tanácsadást' },
  { kod: 'glp', ut: '/glp-1/', nev: 'GLP-1 program', mit: `Három hónap edzővel, dietetikussal és pszichológussal, legfeljebb ${glp.letszam} fővel.`, ar: glp.ar + ' három hónapra', gomb: 'Megnézem a programot' },
];

// A kezdőlap nyitóképe: 'szinpad' (óriási név, kivágott színpadi alak) vagy 'portre' (a korábbi változat).
export const nyitokep = 'szinpad';
