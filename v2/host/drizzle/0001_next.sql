-- Additive only. Existing tables, keys, trigger and event addresses stay intact.
CREATE TABLE before_next_library (slot INTEGER PRIMARY KEY, edition TEXT NOT NULL, body TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE before_next_journal (account TEXT NOT NULL, edition TEXT NOT NULL, seq INTEGER NOT NULL, op TEXT NOT NULL, body TEXT NOT NULL, PRIMARY KEY(account,edition,seq));
--> statement-breakpoint
CREATE TABLE before_next_recovery (account TEXT NOT NULL, edition TEXT NOT NULL, seq INTEGER NOT NULL, op TEXT NOT NULL, body TEXT NOT NULL, PRIMARY KEY(account,edition,seq));
--> statement-breakpoint
CREATE TABLE checked_copy (grant_id TEXT PRIMARY KEY, valid INTEGER NOT NULL CHECK(valid=1));
--> statement-breakpoint
CREATE TABLE intake (
  grant_id TEXT PRIMARY KEY, source_id TEXT NOT NULL UNIQUE, raw_id TEXT NOT NULL UNIQUE,
  original TEXT NOT NULL, state TEXT NOT NULL, held INTEGER NOT NULL DEFAULT 0,
  sent INTEGER, operation TEXT UNIQUE, estimate INTEGER, actual INTEGER,
  evidence TEXT, edition TEXT UNIQUE, body TEXT, label TEXT, created INTEGER NOT NULL,
  CHECK(held BETWEEN 0 AND 2000000),
  CHECK(state IN ('queued','uncertain','review','published','late')),
  CHECK((state='published')=(edition IS NOT NULL AND body IS NOT NULL AND label IS NOT NULL))
);
--> statement-breakpoint
CREATE TABLE suspended(grant_id TEXT PRIMARY KEY);
