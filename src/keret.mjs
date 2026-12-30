import { oldal, kapcsolat } from './adatok.mjs';

const menu = [
  ['/szemelyi-edzes/', 'Személyi edzés'],
  ['/glp-1/', 'GLP-1 program'],
  ['/rolam/', 'Rólam'],
];

export const logo = '<span class="logo">Brutóczki<b>Fitness</b></span>';

export const adatvedelem = (extra = '') => `
<p class="csapda" aria-hidden="true"><label>Ezt hagyd üresen <input name="weboldal" tabindex="-1" autocomplete="off"></label></p>
<label class="pipa"><input type="checkbox" name="hozzajarulas" value="igen" required>
<span>${extra || 'Hozzájárulok, hogy Ádám e-mailben írjon nekem.'} Bármikor visszavonhatom. <a href="/adatkezeles/">Adatkezelés</a></span></label>`;

export function keret({ ut, cim, leiras, torzs, gomb = ['/#hozzaferes', 'Korai hozzáférés'], ld = null }) {
  const teljes = oldal.cim + ut;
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
<meta name="theme-color" content="#064cff">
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
<nav aria-label="Fő menü">${menu.map(([h, t]) => `<a href="${h}"${h === ut ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
<a class="gomb kicsi" href="${gomb[0]}" data-meres="fejlec">${gomb[1]}</a>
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
