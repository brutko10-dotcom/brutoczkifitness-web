import { oldal, kapcsolat, ft } from './adatok.mjs';

const menu = [
  ['/szolgaltatasok/', 'Szolgáltatások, árak'],
  ['/szemelyi-edzes/', 'Személyi edzés'],
  ['/online-edzes/', 'Online edzés'],
  ['/taplalkozas/', 'Táplálkozás'],
  ['/glp-1/', 'GLP-1 program'],
  ['/rolam/', 'Rólam'],
];

export const logo = '<span class="logo">Brutóczki<b>Fitness</b></span>';

export const adatvedelem = (extra = '') => `
<p class="csapda" aria-hidden="true"><label>Ezt hagyd üresen <input name="weboldal" tabindex="-1" autocomplete="off"></label></p>
<label class="pipa"><input type="checkbox" name="hozzajarulas" value="igen" required>
<span>${extra || 'Hozzájárulok, hogy Ádám e-mailben írjon nekem.'} Bármikor visszavonhatom. <a href="/adatkezeles/">Adatkezelés</a></span></label>`;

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
${adatvedelem('Hozzájárulok, hogy Ádám a jelentkezésem miatt megkeressen.')}
<button class="gomb">${gomb}</button>
<p class="valasz" role="status"></p>
</form>
</div></section>`;

export function keret({ ut, cim, leiras, torzs, gomb = ['/#hozzaferes', 'Feliratkozom'], ld = null }) {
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
<link rel="preload" href="/betu/saira-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/betu/saira-latin-wght-italic.woff2" as="font" type="font/woff2" crossorigin>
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
<div><a href="mailto:${kapcsolat.email}" data-meres="email">${kapcsolat.email}</a><a href="${kapcsolat.instagram}" data-meres="instagram">Instagram</a><a href="${kapcsolat.facebook}">Facebook</a><a href="${kapcsolat.tiktok}">TikTok</a></div>
<div>${menu.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}</div>
<div><a href="/adatkezeles/">Adatkezelés</a><a href="${kapcsolat.aszf}">Szerződési feltételek</a><p>Ez az oldal nem használ sütit.</p></div>
</div></footer>
</body>
</html>`;
}
