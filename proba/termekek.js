// Amit az oldalon kártyával meg lehet venni. Az ár a közös árlistából jön, itt nem kell átírni.
// felido: a második részlet ennyi nappal a kezdés után esedékes. Ahol nincs, ott csak egyben lehet fizetni.
import { online, berletek, projektek, etkezes, glp } from '../src/adatok.mjs';

const ekezetNelkul = (s) => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');
const FELIDO = { '3 hónapos projekt': 45, '4 hónapos projekt': 60 };
export const TERMEKEK = [
  ...online.map((o) => ({ csoport: 'Online edzés', kod: 'online-' + ekezetNelkul(o.nev), nev: `Online edzés, ${o.nev}`, ar: o.ar, havi: true, mit: 'Havonta megújul, bármikor lemondhatod.', tetel: `Online edzés, ${o.nev}, 1 hónap` })),
  ...berletek.filter((b) => b.alkalom > 1).map((b) => ({ csoport: 'Egyéni bérlet', kod: 'berlet-' + b.alkalom, nev: `Egyéni edzés, ${b.nev}`, ar: b.egyeni, havi: false, mit: b.mit, tetel: `Személyi edzés, ${b.alkalom} alkalmas bérlet` })),
  ...projektek.filter((p) => FELIDO[p.nev]).flatMap((p) => [['egyéni', p.egyeni], ['páros', p.paros]].map(([mod, ar]) => ({ csoport: 'Projekt', kod: `projekt-${p.nev[0]}-${ekezetNelkul(mod)}`, nev: `${p.nev}, ${mod}`, ar, havi: false, felido: FELIDO[p.nev], mit: p.mit, tetel: `Személyi edzés, ${p.nev}, ${mod}` }))),
  ...etkezes.filter((t) => t.egyseg.startsWith('12 hét')).map((t) => ({ csoport: 'Táplálkozási tanácsadás', kod: 'taplalkozas-' + ekezetNelkul(t.nev), nev: `Táplálkozási tanácsadás, ${t.nev}`, ar: t.ar, havi: false, felido: 42, mit: '12 hét, két részletben is fizetheted.', tetel: `Táplálkozási tanácsadás, ${t.nev}, 12 hét` })),
  { csoport: 'GLP-1 program', kod: 'glp-1', nev: 'GLP-1 program', ar: Number(glp.ar.replace(/\D/g, '')), havi: false, felido: 45, mit: 'Három hónap, két részletben is fizetheted.', tetel: 'GLP-1 program, 3 hónap' },
];
export const termek = (kod) => TERMEKEK.find((t) => t.kod === kod);
export const napokkal = (nap, n) => new Date(Date.parse(nap + 'T12:00:00Z') + n * 864e5).toISOString().slice(0, 10);
