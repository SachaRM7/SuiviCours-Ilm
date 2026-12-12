CREATE TABLE heritage_piece (
  digest TEXT PRIMARY KEY NOT NULL,
  kind TEXT NOT NULL CHECK(kind IN ('reader','media','source')),
  body TEXT NOT NULL
);
--> statement-breakpoint
CREATE TABLE heritage_release (
  id INTEGER PRIMARY KEY CHECK(id=1),
  digest TEXT UNIQUE NOT NULL, body TEXT NOT NULL
);
