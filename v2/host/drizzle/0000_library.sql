CREATE TABLE library (slot INTEGER PRIMARY KEY CHECK(slot=1), edition TEXT NOT NULL, body TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE journal (account TEXT NOT NULL, edition TEXT NOT NULL, seq INTEGER NOT NULL, op TEXT NOT NULL, body TEXT NOT NULL, PRIMARY KEY(account,edition,seq), UNIQUE(account,edition,op));
--> statement-breakpoint
CREATE TABLE recovery (account TEXT NOT NULL, edition TEXT NOT NULL, seq INTEGER NOT NULL, op TEXT NOT NULL, body TEXT NOT NULL, PRIMARY KEY(account,edition,seq));
--> statement-breakpoint
CREATE TRIGGER keep_event AFTER INSERT ON journal BEGIN INSERT INTO recovery VALUES(new.account,new.edition,new.seq,new.op,new.body); END;
