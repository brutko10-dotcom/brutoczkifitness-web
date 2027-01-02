// A próbaváltozat összerakása: az éles oldal, a fizetés oldalaival és egy figyelmeztető sávval. Kimenet: dist-proba/
import '../build.mjs';
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { keret } from '../src/keret.mjs';
import { megrendeles, bank, kesz } from './oldalak.mjs';

const gyoker = new URL('../', import.meta.url).pathname, ki = gyoker + 'dist-proba/';
rmSync(ki, { recursive: true, force: true });
cpSync(gyoker + 'dist', ki, { recursive: true });
cpSync(gyoker + 'proba/statikus', ki, { recursive: true });
for (const o of [megrendeles, bank, kesz]) { mkdirSync(ki + o.ut, { recursive: true }); writeFileSync(ki + o.ut + 'index.html', keret(o)); }

const SAV = '<div class="probasav" role="note"><p>Próbaváltozat. Valódi pénz nem mozog, valódi számla nem készül. Kitalált nevet és címet írj be.</p></div>';
const fizet = (kod) => `<p class="nagy fizetlink">Már megbeszéltük? <a href="/megrendeles/?csomag=${kod}">Itt fizethetsz kártyával</a>.</p>`;
const csere = (s, mit, mire) => { if (s.split(mit).length !== 2) throw new Error('Nem találom pontosan egyszer: ' + mit); return s.replace(mit, () => mire); };
for (const f of readdirSync(ki, { recursive: true }).filter((n) => n.endsWith('.html'))) {
  let h = readFileSync(ki + f, 'utf8');
  h = csere(h, '<link rel="stylesheet" href="/stilus.css">', '<link rel="stylesheet" href="/stilus.css"><link rel="stylesheet" href="/fizetes.css">');
  h = csere(h, '<script src="/oldal.js" defer></script>', '<script src="/oldal.js" defer></script><script src="/fizetes.js" defer></script>');
  h = csere(h, '<header class="fej">', SAV + '<header class="fej">');
  if (f === 'online-edzes/index.html') h = csere(h, '</div></section>\n\n<section class="sav ej"><div class="sor kerdesek">', fizet('online-alap') + '</div></section>\n\n<section class="sav ej"><div class="sor kerdesek">');
  if (f === 'szemelyi-edzes/index.html') h = csere(h, '</div>\n<div class="csoport"><div><h2>Projektek</h2>', fizet('berlet-8') + '</div>\n<div class="csoport"><div><h2>Projektek</h2>');
  writeFileSync(ki + f, h);
}
writeFileSync(ki + 'robots.txt', 'User-agent: *\nDisallow: /\n');
rmSync(ki + 'sitemap.xml', { force: true });
writeFileSync(ki + '_headers', readFileSync(ki + '_headers', 'utf8').replace('/*\n', '/*\n  X-Robots-Tag: noindex\n'));
console.log('Kész: dist-proba/');
