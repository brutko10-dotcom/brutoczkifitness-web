// Az oldalak összerakása a dist/ mappába. Futtatás: node build.mjs
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { oldal } from './src/adatok.mjs';
import { keret } from './src/keret.mjs';
import kezdolap, { kezdo } from './src/oldalak/kezdolap.mjs';
import szolgaltatasok from './src/oldalak/szolgaltatasok.mjs';
import online from './src/oldalak/online-edzes.mjs';
import taplalkozas from './src/oldalak/taplalkozas.mjs';
import szemelyi from './src/oldalak/szemelyi-edzes.mjs';
import glp from './src/oldalak/glp-1.mjs';
import glpKerdesek from './src/oldalak/glp-kerdesek.mjs';
import rolam from './src/oldalak/rolam.mjs';
import { adatkezeles } from './src/oldalak/adatkezeles.mjs';
import { feltetelek } from './src/oldalak/szerzodesi-feltetelek.mjs';
import { koszonom, hianyzik } from './src/oldalak/egyeb.mjs';

const ki = new URL('./dist/', import.meta.url).pathname;
rmSync(ki, { recursive: true, force: true });
cpSync(new URL('./statikus/', import.meta.url).pathname, ki, { recursive: true });
// A vendégek képei szándékosan nincsenek a nyilvános tárolóban, lásd README.
const vendegek = new URL('./vendegkepek/', import.meta.url).pathname;
if (existsSync(vendegek)) cpSync(vendegek, ki + 'kepek/vendegek/', { recursive: true, filter: (f) => f === vendegek || /alak-\d\d-\w+\.webp$/.test(f) });
else console.warn('Nincs vendegkepek/ mappa: az átalakulásfotók kimaradnak.');

for (const o of [kezdolap, szolgaltatasok, szemelyi, online, taplalkozas, glp, rolam, adatkezeles, feltetelek, koszonom, glpKerdesek, hianyzik, kezdo('poz', '/nyitokep-2/')]) {
  const hova = join(ki, o.ut.endsWith('/') ? o.ut + 'index.html' : o.ut);
  mkdirSync(dirname(hova), { recursive: true });
  writeFileSync(hova, keret(o));
}
const kereshetok = [kezdolap, szolgaltatasok, szemelyi, online, taplalkozas, glp, rolam, adatkezeles, feltetelek];
writeFileSync(join(ki, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${kereshetok.map((o) => `<url><loc>${oldal.cim}${o.ut}</loc></url>`).join('')}</urlset>`);
writeFileSync(join(ki, 'robots.txt'), `User-agent: *\nDisallow: /admin\nSitemap: ${oldal.cim}/sitemap.xml\n`);
console.log('Kész: dist/');
