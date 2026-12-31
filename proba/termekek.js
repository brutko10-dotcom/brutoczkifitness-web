// Amit az oldalon kártyával meg lehet venni. Az ár a közös árlistából jön, itt nem kell átírni.
import { online, berletek } from '../src/adatok.mjs';

const ekezetNelkul = (s) => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');
export const TERMEKEK = [
  ...online.map((o) => ({ kod: 'online-' + ekezetNelkul(o.nev), nev: `Online edzés, ${o.nev}`, ar: o.ar, havi: true, mit: 'Havonta megújul, bármikor lemondhatod.', tetel: `Online edzés, ${o.nev}, 1 hónap` })),
  ...berletek.filter((b) => b.alkalom > 1).map((b) => ({ kod: 'berlet-' + b.alkalom, nev: `Egyéni edzés, ${b.nev}`, ar: b.egyeni, havi: false, mit: b.mit, tetel: `Személyi edzés, ${b.alkalom} alkalmas bérlet` })),
];
export const termek = (kod) => TERMEKEK.find((t) => t.kod === kod);
