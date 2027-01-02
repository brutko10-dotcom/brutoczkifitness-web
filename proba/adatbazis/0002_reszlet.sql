-- Két részletben fizetett csomagok: a második részlet, és a vendégnek szóló levelek.
ALTER TABLE megrendelesek ADD COLUMN reszlet INTEGER NOT NULL DEFAULT 0;
ALTER TABLE megrendelesek ADD COLUMN kezdes TEXT NOT NULL DEFAULT '';
ALTER TABLE fizetesek ADD COLUMN resz INTEGER NOT NULL DEFAULT 0;
-- allapot: keszul (az első részlet még nem érkezett meg), var, ujra, levonas, szunetel, fizetve, leallitva
CREATE TABLE IF NOT EXISTS reszletek (
  id INTEGER PRIMARY KEY,
  megrendeles_id INTEGER NOT NULL UNIQUE REFERENCES megrendelesek(id),
  osszeg INTEGER NOT NULL,
  esedekes TEXT NOT NULL,
  kovetkezo TEXT NOT NULL,
  allapot TEXT NOT NULL DEFAULT 'keszul',
  proba INTEGER NOT NULL DEFAULT 0,
  utolso TEXT NOT NULL DEFAULT '',
  hiba TEXT NOT NULL DEFAULT '',
  link TEXT NOT NULL DEFAULT '',
  link_ig TEXT NOT NULL DEFAULT ''
);
CREATE TABLE IF NOT EXISTS levelek (
  id INTEGER PRIMARY KEY,
  megrendeles_id INTEGER NOT NULL REFERENCES megrendelesek(id),
  fajta TEXT NOT NULL,
  mikor TEXT NOT NULL,
  targy TEXT NOT NULL,
  szoveg TEXT NOT NULL,
  UNIQUE (megrendeles_id, fajta)
);
