CREATE TABLE IF NOT EXISTS megrendelesek (
  id INTEGER PRIMARY KEY,
  kulcs TEXT NOT NULL UNIQUE,
  mikor TEXT NOT NULL,
  csomag TEXT NOT NULL,
  osszeg INTEGER NOT NULL,
  nev TEXT NOT NULL,
  email TEXT NOT NULL,
  irsz TEXT NOT NULL,
  telepules TEXT NOT NULL,
  cim TEXT NOT NULL,
  nyilatkozat TEXT NOT NULL,
  allapot TEXT NOT NULL DEFAULT 'fizetesre-var',
  elofizetes TEXT NOT NULL DEFAULT ''
);
-- Egy fizetés pontosan egy sor: az azonosító egyedi, így az ismételt értesítésből nem lesz második számla.
CREATE TABLE IF NOT EXISTS fizetesek (
  id INTEGER PRIMARY KEY,
  megrendeles_id INTEGER NOT NULL REFERENCES megrendelesek(id),
  azonosito TEXT NOT NULL UNIQUE,
  mikor TEXT NOT NULL,
  osszeg INTEGER NOT NULL,
  szamla_allapot TEXT NOT NULL DEFAULT 'var',
  szamlaszam TEXT NOT NULL DEFAULT '',
  probalkozas INTEGER NOT NULL DEFAULT 0,
  utolso TEXT NOT NULL DEFAULT '',
  hiba TEXT NOT NULL DEFAULT ''
);
