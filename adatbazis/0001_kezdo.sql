CREATE TABLE IF NOT EXISTS jelentkezesek (
  id INTEGER PRIMARY KEY,
  mikor TEXT NOT NULL,
  tipus TEXT NOT NULL,
  nev TEXT NOT NULL,
  email TEXT NOT NULL,
  telefon TEXT NOT NULL DEFAULT '',
  erdeklodes TEXT NOT NULL DEFAULT '',
  hely TEXT NOT NULL DEFAULT '',
  uzenet TEXT NOT NULL DEFAULT '',
  forras TEXT NOT NULL DEFAULT '',
  kampany TEXT NOT NULL DEFAULT '',
  hozzajarulas TEXT NOT NULL,
  UNIQUE (tipus, email)
);
CREATE TABLE IF NOT EXISTS meres (
  nap TEXT NOT NULL,
  oldal TEXT NOT NULL,
  esemeny TEXT NOT NULL,
  cimke TEXT NOT NULL,
  forras TEXT NOT NULL,
  kampany TEXT NOT NULL,
  eszkoz TEXT NOT NULL,
  db INTEGER NOT NULL DEFAULT 1,
  PRIMARY KEY (nap, oldal, esemeny, cimke, forras, kampany, eszkoz)
) WITHOUT ROWID;
