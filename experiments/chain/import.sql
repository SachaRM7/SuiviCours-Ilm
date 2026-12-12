PRAGMA journal_mode=WAL;
CREATE TABLE grants(actor TEXT, scope TEXT, resource TEXT, PRIMARY KEY(actor,scope,resource));
CREATE TABLE config(mode TEXT, observation TEXT, observed TEXT, paused INTEGER);
INSERT INTO config VALUES ('base','not_run',NULL,0);
CREATE TABLE modules(id TEXT PRIMARY KEY, teacher TEXT, can_create INTEGER, counter INTEGER);
INSERT INTO modules VALUES ('M','T',1,2),('N','T',1,0),('B','T',0,0);
CREATE TABLE courses(id TEXT PRIMARY KEY, module TEXT REFERENCES modules, event TEXT UNIQUE,
                     number INTEGER, source TEXT UNIQUE, draft INTEGER DEFAULT 0,
                     UNIQUE(module,number));
-- E7 is rescheduled. The event identity survives the move.
INSERT INTO courses(id,module,event,number,source)
VALUES ('M1','M','E1',1,'planned'),('M2','M','E7',2,'moved');
CREATE TABLE inbox(id INTEGER PRIMARY KEY, source TEXT, rev INTEGER, event TEXT,
                   teacher TEXT, candidates TEXT, distinct_event INTEGER,
                   original TEXT, hash TEXT, state TEXT, reason TEXT,
                   course TEXT REFERENCES courses, requester TEXT, UNIQUE(source,rev));
CREATE TRIGGER immutable BEFORE UPDATE OF source,rev,original,hash ON inbox
BEGIN SELECT RAISE(ABORT,'immutable'); END;
CREATE TABLE jobs(id INTEGER PRIMARY KEY REFERENCES inbox, owner TEXT, state TEXT,
                  draft INTEGER, attempts INTEGER DEFAULT 0);
CREATE TABLE audit(seq INTEGER PRIMARY KEY, at TEXT DEFAULT CURRENT_TIMESTAMP,
                   actor TEXT, action TEXT, outcome TEXT, item INTEGER);

CREATE TABLE chunks(resource TEXT, pos INTEGER, text TEXT, PRIMARY KEY(resource,pos));
CREATE TABLE tokens(digest TEXT PRIMARY KEY, actor TEXT, audience TEXT, expires INTEGER);
CREATE TABLE result(item INTEGER PRIMARY KEY REFERENCES jobs, digest TEXT, snapshot TEXT);
CREATE TABLE revoked(jti_hash TEXT PRIMARY KEY);
CREATE TRIGGER retain_inbox BEFORE DELETE ON inbox
BEGIN SELECT RAISE(ABORT,'immutable'); END;
