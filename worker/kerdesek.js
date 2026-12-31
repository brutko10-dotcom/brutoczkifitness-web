// A GLP-1 jelentkezés utáni kérdések. Az oldal és a mentés is innen dolgozik.
// Egészségügyi adatot (gyógyszer, súly, betegség) itt nem kérdezünk, lásd D-039.
export const KERDESEK = [
  { kod: 'cel', kerdes: 'Miben segítsek leginkább?', valasz: ['Étkezési szokások', 'A mozgás elkezdése vagy újrakezdése', 'Erősödés, magabiztosabb edzés', 'Hosszú távon tartható súly', 'Követés és rendszer', 'Még pontosítanám'] },
  { kod: 'hely', kerdes: 'Hol edzenél szívesen?', valasz: ['Daily Fitness, Budapest', 'Fitness5 Bank Center, Budapest', 'Otthon, élő videón', 'Teremben és otthon is', 'Még nem tudom'] },
  { kod: 'eszkoz', kerdes: 'Milyen eszközöd van otthon?', segit: 'Például kézisúlyzó, gumiszalag, vagy még semmi.', ha: ['hely', ['Otthon, élő videón', 'Teremben és otthon is']], max: 300 },
  { kod: 'alkalom', kerdes: 'Hetente hány edzés fér bele reálisan?', valasz: ['Most egy sem, segíts elkezdeni', '1', '2', '3', '4 vagy több', 'Még nem tudom'] },
  { kod: 'ido', kerdes: 'Mennyi időd van egy edzésre?', valasz: ['Legfeljebb 30 perc', '31–45 perc', '46–60 perc', 'Több mint 60 perc', 'Változó'] },
  { kod: 'napszak', kerdes: 'Melyik napszak jó neked?', segit: 'Többet is jelölhetsz.', tobb: true, valasz: ['Reggel', 'Délelőtt', 'Délután', 'Este', 'Változó'] },
  { kod: 'kezdes', kerdes: 'Mikor kezdenél?', valasz: ['Amint megbeszéltük a részleteket', 'A következő hónapban', 'Később', 'Még nem tudom'] },
];

// Csak a felsorolt válaszokat fogadja el, minden mást eldob.
export function valaszok(a) {
  const ki = {};
  for (const k of KERDESEK) {
    if (k.ha && !k.ha[1].includes(ki[k.ha[0]])) continue;
    if (!k.valasz) {
      const t = String(a[k.kod] ?? '').replace(/[\u0000-\u001f]+/g, ' ').trim().slice(0, k.max);
      if (t) ki[k.kod] = t;
    } else {
      const v = [a[k.kod]].flat().filter((x) => k.valasz.includes(x));
      if (v.length) ki[k.kod] = k.tobb ? [...new Set(v)].join(', ') : v[0];
    }
  }
  return ki;
}
