import { existsSync, readFileSync } from 'node:fs';
import { oldal, kapcsolat, ft, google, velemenyek, szolgaltatasok } from './adatok.mjs';
import { logo } from './logo.mjs';

const menu = [
  ['/szolgaltatasok/', 'Szolgáltatások, árak'],
  ['/szemelyi-edzes/', 'Személyi edzés'],
  ['/online-edzes/', 'Online edzés'],
  ['/taplalkozas/', 'Táplálkozás'],
  ['/glp-1/', 'GLP-1 program'],
  ['/rolam/', 'Rólam'],
];

export const adatvedelem = (extra = '') => `
<p class="csapda" aria-hidden="true"><label>Ezt hagyd üresen <input name="weboldal" tabindex="-1" autocomplete="off"></label></p>
<label class="pipa"><input type="checkbox" name="hozzajarulas" value="igen" required>
<span>${extra || 'Hozzájárulok, hogy Ádám e-mailben írjon nekem.'} Bármikor visszavonhatom. <a href="/adatkezeles/">Adatkezelés</a></span></label>`;

// Közösségi oldalak a saját logójukkal (a rajzok forrása: Simple Icons, CC0).
const logok = {
  instagram: ['Instagram', 'M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077'],
  facebook: ['Facebook', 'M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z'],
  tiktok: ['TikTok', 'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z'],
  youtube: ['YouTube', 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z'],
};
export const kozossegi = `<ul class="kozossegi">${Object.entries(logok).map(([k, [nev, d]]) => `<li><a href="${kapcsolat[k]}" aria-label="${nev}" title="${nev}" data-meres="${k}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg></a></li>`).join('')}</ul>`;

// Google-értékelések: rövid sor a nyitó részekhez, és a teljes sáv a véleményekkel.
const csillagok = `<svg class="csillag" viewBox="0 0 120 24" role="img" aria-label="Öt csillag">${[0, 1, 2, 3, 4].map((i) => `<path transform="translate(${i * 24})" d="M12 2.6l2.9 6 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 9.5l6.5-.9z"/>`).join('')}</svg>`;
export const ertekeles = `<a class="ertekeles" href="${google.link}" data-meres="google">${csillagok}<span>${google.atlag} átlag, ${google.db} Google-értékelés</span></a>`;
// Lapozható sor: telefonon ujjal húzható, számítógépen nyilakkal is. A nyilakat az oldal.js kelti életre.
const lapozo = (nev, lapok, oszt) => `<div class="lapozo ${oszt}"><ul class="lapok" tabindex="0" aria-label="${nev}">${lapok.map((l) => `<li>${l}</li>`).join('')}</ul><div class="lapoz"><button type="button" data-lapoz="-1" aria-label="Előző"></button><span>1 / ${lapok.length}</span><button type="button" data-lapoz="1" aria-label="Következő"></button></div></div>`;

// Vendégek képei és teljes neve: csak a kitett oldalon vannak, a nyilvános tárolóban nincsenek (lásd README).
const mappa = new URL('../vendegkepek/', import.meta.url);
const olvas = (f, kulonben) => existsSync(new URL(f, mappa)) ? JSON.parse(readFileSync(new URL(f, mappa), 'utf8')) : kulonben;

const g = '<svg class="g" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"/></svg>';
const monogram = (n) => n.split(/[ -]/).slice(0, 2).map((s) => s[0]).join('');
const velemeny = (v) => `<figure class="kartya"><figcaption><b class="kor" aria-hidden="true">${monogram(v.ki)}</b><div><strong>${v.ki}</strong><small>${g}Google-értékelés${v.mikor ? `, ${v.mikor}` : ''}</small></div></figcaption>${csillagok}<blockquote>„${v.mit}”</blockquote>${v.valasz ? `<p class="felelet"><b>Ádám válasza</b>${v.valasz}</p>` : ''}</figure>`;

// Átalakulások a mostani oldalról, név és eredmény nélkül. A GLP-1 oldalra szándékosan nem kerülnek.
const leirasok = olvas('leirasok.json', []);
const fel = (i, n, alt) => `<img src="/kepek/vendegek/alak-${String(i + 1).padStart(2, '0')}-${n}.webp" width="540" height="1040" loading="lazy" draggable="false" alt="${alt}">`;
const fotok = `${lapozo('Előtte–utána képek', leirasok.map((l, i) => `<div class="huzo">${fel(i, 'utana', `Utána: ${l}`)}<div class="elotte">${fel(i, 'elotte', `Előtte: ${l}`)}</div><span>Előtte</span><span>Utána</span>${i ? '' : '<em>Ez én vagyok</em>'}<i aria-hidden="true"></i><input type="range" min="0" max="100" value="50" aria-label="${i + 1}. átalakulás: mennyi látsszon az előtte képből"></div>`), 'atalakulas')}
<p class="apro">Húzd az ujjadat vagy az egeret a képen, és látod a változást. A nyilakkal jön a következő. Mindenki máshonnan indult, ezért a te eredményed más lesz.</p>`;
export const atalakulasok = (hatter = '') => leirasok.length ? `<section class="sav ${hatter}"><div class="sor valtozas"><h2>Vendégeim, előtte és utána</h2>${fotok}</div></section>` : '';
export const velemenySav = (hatter = '', kepek = false) => `
<section class="sav ${hatter} velemeny"><div class="sor">
<div class="osszes"><div><h2>Akik már edzettek velem</h2><p>A vendégeim szavai, ahogy a Google-ben leírták. Van, aki évek múlva is visszajön.</p></div>
<div class="pont5"><strong>${google.atlag}</strong><div>${csillagok}<b>${google.db} Google-értékelés, mind ötcsillagos</b><small>${google.mikor} állapot</small><a href="${google.link}" data-meres="google">Megnézem a Google-ben</a></div></div></div>
${lapozo('Google-vélemények', olvas('velemenyek.json', velemenyek).map(velemeny), 'szavak')}
${kepek && leirasok.length ? `<h3>Előtte és utána</h3>${fotok}` : ''}
</div></section>`;

// Visszafogott árlista: szolgáltatásonként egy sor, a részletek az árak oldalán.
export const arlista = (hatter = '') => `
<section class="sav ${hatter}" id="arak-roviden"><div class="sor ket arlista">
<div><h2>Mennyibe kerül?</h2><p>Nyíltan vállalom az áraimat. Személyi edzésnél ingyenes felméréssel kezdünk, online munkánál ingyenes, 20 perces beszélgetéssel.</p><a href="/szolgaltatasok/#arak" data-meres="osszes-ar">A teljes árlista</a></div>
<ul>${szolgaltatasok.map((u) => `<li><a href="${u.ut}" data-meres="ut-${u.kod}"><b>${u.nev}</b><span>${u.ar}</span></a></li>`).join('')}</ul>
</div></section>`;

// Ártábla egyéni és páros oszloppal. Ahol több alkalom van, kiírjuk, mennyibe jön ki egy.
const cella = (ar, alkalom) => ar ? `${ft(ar)}${alkalom > 1 ? `<small>${ft(ar / alkalom)} / alkalom</small>` : ''}` : '–';
export const artabla = (sorok) => `<table class="artabla ketto"><thead><tr><th scope="col">Csomag</th><th scope="col">Egyéni</th><th scope="col">Páros</th></tr></thead><tbody>${sorok.map((s) => `<tr><th scope="row">${s.nev}<small>${s.mit}</small></th><td data-l="Egyéni">${cella(s.egyeni, s.alkalom)}</td><td data-l="Páros">${cella(s.paros, s.alkalom)}</td></tr>`).join('')}</tbody></table>`;

export const ajanlatok = (lista) => `<div class="ajanlat">${lista.map((a) => `<article><h3>${a.nev}</h3><div><strong>${a.ar ? ft(a.ar) : 'Ingyenes'}</strong><i>${a.egyseg}</i></div><ul class="lista">${a.mit.map((m) => `<li>${m}</li>`).join('')}</ul><a class="gomb${a.ar ? '' : ' feher'}" href="#jelentkezes" data-csomag="${a.nev}" data-meres="csomag-${a.nev.toLowerCase()}">Ez érdekel</a></article>`).join('')}</div>`;

// Jelentkezés egy szolgáltatásra. A csomagot a fenti gombok előre kiválasztják.
export const jelentkezo = ({ tipus, cim, szoveg, csomagok, mezok = '', kerdes, gomb = 'Elküldöm a jelentkezést' }) => `
<section class="sav kek" id="jelentkezes"><div class="sor ket">
<div><h2>${cim}</h2><p class="nagy">${szoveg}</p><p>Egészségügyi részletet, leletet, diagnózist kérlek ne írj ide, azt személyesen beszéljük meg.</p></div>
<form class="urlap" method="post" action="/api/jelentkezes" data-nev="${tipus}">
<input type="hidden" name="tipus" value="${tipus}">
<label>Mi érdekel? <select name="csomag">${csomagok.map((c) => `<option>${c}</option>`).join('')}</select></label>
${mezok}
<div class="mezok"><label>Neved <input name="nev" autocomplete="name" maxlength="80" required></label>
<label>E-mail-címed <input name="email" type="email" autocomplete="email" maxlength="160" required></label></div>
<label>Telefonszámod, ha inkább hívjalak <input name="telefon" type="tel" autocomplete="tel" maxlength="30"></label>
<label>${kerdes} <textarea name="uzenet" rows="3" maxlength="1500"></textarea></label>
${adatvedelem('Kifejezetten hozzájárulok, hogy Ádám kezelje a jelentkezésemet, azt is, amit esetleg az egészségemről írok bele, és emiatt megkeressen.')}
<button class="gomb">${gomb}</button>
<p class="valasz" role="status"></p>
</form>
</div></section>`;

export function keret({ ut, cim, leiras, torzs, gomb = ['/szemelyi-edzes/#jelentkezes', 'Felmérést kérek'], ld = null }) {
  const teljes = oldal.cim + ut;
  const linkek = menu.map(([h, t]) => `<a href="${h}"${h === ut ? ' aria-current="page"' : ''}>${t}</a>`).join('');
  return `<!doctype html>
<html lang="hu">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${cim}</title>
<meta name="description" content="${leiras}">
${oldal.eles ? '' : '<meta name="robots" content="noindex">'}
<link rel="canonical" href="${teljes}">
<meta property="og:type" content="website"><meta property="og:locale" content="hu_HU">
<meta property="og:title" content="${cim}"><meta property="og:description" content="${leiras}">
<meta property="og:url" content="${teljes}"><meta property="og:image" content="${oldal.cim}/kepek/megosztas.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#070c1c">
<link rel="icon" href="/ikon.svg" type="image/svg+xml">
<link rel="preload" href="/betu/fraunces.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/betu/instrument.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/stilus.css">
${ld ? `<script type="application/ld+json">${JSON.stringify(ld)}</script>` : ''}
<script src="/oldal.js" defer></script>
</head>
<body>
<a class="ugras" href="#tartalom">Ugrás a tartalomhoz</a>
<header class="fej"><div class="sor">
<a href="/" aria-label="Brutoczkifitness, kezdőlap">${logo}</a>
<nav class="fo" aria-label="Fő menü">${linkek}</nav>
<a class="gomb kicsi" href="${gomb[0]}" data-meres="fejlec">${gomb[1]}</a>
<details class="menu"><summary>Menü</summary><nav aria-label="Fő menü telefonon">${linkek}</nav></details>
</div></header>
<main id="tartalom">
${torzs}
</main>
<footer class="lab"><div class="sor">
<div>${logo}<p>Brutóczki Ádám e.v.<br>${kapcsolat.cim}</p></div>
<div><a href="mailto:${kapcsolat.email}" data-meres="email">${kapcsolat.email}</a>${kozossegi}</div>
<div>${menu.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}</div>
<div><a href="/adatkezeles/">Adatkezelés, impresszum</a><a href="${kapcsolat.aszf}">Szerződési feltételek</a><p>Ez az oldal nem használ sütit.</p></div>
</div></footer>
</body>
</html>`;
}
