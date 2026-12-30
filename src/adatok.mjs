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

export const glp = { ar: '300 000 Ft', reszlet: '3 × 100 000 Ft', letszam: 10 };

export const kapcsolat = {
  email: 'brutoczkifitness@gmail.com',
  instagram: 'https://www.instagram.com/brutoczkifitness/',
  facebook: 'https://www.facebook.com/brutoczkifitness',
  tiktok: 'https://www.tiktok.com/@brutoczkifitness',
  cim: '2600 Vác, Dr. Csányi László krt. 86.',
  aszf: 'https://brutoczkifitness.com/wp-content/uploads/2026/03/ASZF_Brutoczkifitness_frissitett-1.pdf',
};

export const termek = [
  { nev: 'Daily Fitness', hol: 'I. kerület, Pálya utca 9.' },
  { nev: 'Fitness5 Bank Center', hol: 'V. kerület' },
];

// Rövid, szó szerinti részletek a Google-véleményekből.
export const velemenyek = [
  { ki: 'Ferenc', mit: 'Én utálok edzeni de még nekem is meghozta Ádám a kedvem minden alkalommal!' },
  { ki: 'Zsuzsanna', mit: 'Nem csak jó kedvűen mentem edzeni, de még meg is szerettette velem ezt a sportot.' },
  { ki: 'Adrienn', mit: 'Hosszú távra szóló programot/útravalót kaptam tőle.' },
];
