PRAGMA journal_mode=WAL;
CREATE TABLE grants(actor TEXT, scope TEXT, PRIMARY KEY(actor,scope));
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
CREATE TABLE fragments(source TEXT, rev INTEGER, hash TEXT, body TEXT,
                       PRIMARY KEY(source,rev,hash));
CREATE TABLE jobs(id INTEGER PRIMARY KEY REFERENCES inbox, owner TEXT, state TEXT,
                  draft INTEGER, attempts INTEGER DEFAULT 0);
CREATE TABLE provider(job INTEGER PRIMARY KEY REFERENCES jobs, payload TEXT);
CREATE TABLE receipts(job INTEGER PRIMARY KEY REFERENCES jobs, payload TEXT, disposition TEXT);
CREATE TABLE audit(seq INTEGER PRIMARY KEY, at TEXT DEFAULT CURRENT_TIMESTAMP,
                   actor TEXT, action TEXT, outcome TEXT, item INTEGER);
CREATE TABLE observations(source TEXT, rev INTEGER, state TEXT, pages INTEGER,
                          PRIMARY KEY(source,rev));
CREATE TABLE conflicts(item INTEGER REFERENCES inbox, hash TEXT, body TEXT,
                       PRIMARY KEY(item,hash));
