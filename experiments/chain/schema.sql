PRAGMA journal_mode=WAL;
CREATE TABLE original(id TEXT PRIMARY KEY, revision INTEGER UNIQUE, body TEXT NOT NULL);
CREATE TRIGGER keep_source BEFORE UPDATE ON original BEGIN SELECT RAISE(ABORT,'immutable'); END;
CREATE TRIGGER retain_source BEFORE DELETE ON original BEGIN SELECT RAISE(ABORT,'immutable'); END;
CREATE TABLE budget(cap INTEGER NOT NULL CHECK(cap>=0));
CREATE TABLE units(unit TEXT PRIMARY KEY, version INTEGER, draft INTEGER, allowed INTEGER, epoch INTEGER);
CREATE TABLE contracts(kind TEXT PRIMARY KEY, version INTEGER);
CREATE TABLE attempts(
 id INTEGER PRIMARY KEY, unit TEXT, kind TEXT, signature TEXT, request TEXT, epoch INTEGER, state TEXT,
 estimate INTEGER NOT NULL, maximum INTEGER NOT NULL, actual INTEGER, reason TEXT,
 response TEXT, sent INTEGER DEFAULT 0, CHECK(estimate>=0 AND maximum>=estimate),
 CHECK(actual IS NULL OR actual>=0));
CREATE UNIQUE INDEX inflight ON attempts(signature) WHERE state IN ('reserved','uncertain');
CREATE TABLE effects(id INTEGER PRIMARY KEY REFERENCES attempts, response TEXT);
CREATE TABLE products(id INTEGER PRIMARY KEY REFERENCES attempts, unit TEXT, kind TEXT,
 version INTEGER, signature TEXT UNIQUE, body TEXT, digest TEXT, UNIQUE(unit,kind,version));
CREATE TRIGGER keep_version BEFORE UPDATE ON products BEGIN SELECT RAISE(ABORT,'immutable'); END;
CREATE TRIGGER retain_version BEFORE DELETE ON products BEGIN SELECT RAISE(ABORT,'immutable'); END;
CREATE TABLE events(seq INTEGER PRIMARY KEY, attempt INTEGER REFERENCES attempts, state TEXT, reason TEXT);
CREATE TABLE releases(id TEXT PRIMARY KEY, snapshot TEXT NOT NULL);
