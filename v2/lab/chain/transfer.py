"""B gateway.action, extracted for private local pipes. No server, SDK or tokens."""
import json
from types import SimpleNamespace
import pipeline as p
from corpus import ROOT, sha
import im2
INDEX = json.loads((ROOT / "manifest.json").read_text())
class Transfer:
    def action(self, db, actor, scope, key, start, lines):
        ref = INDEX[key]
        if scope == "upload":
            if not (0 <= start < ref["lines"] and 1 <= len(lines) <= 32):
                return {"state": "invalid"}
            if [sha(t) for t in lines] != ref["segments"][start : start + len(lines)]:
                return {"state": "mismatch"}
            db.executemany(
                "INSERT OR IGNORE INTO chunks VALUES (?,?,?)",
                [(key, i, t) for i, t in enumerate(lines, start)],
            )
            return {"state": "verified", "next": start + len(lines)}
        pieces = db.execute(
            "SELECT pos,text FROM chunks WHERE resource=? ORDER BY pos", (key,)
        ).fetchall()
        if scope == "read":
            result = p.one(
                db,
                """SELECT j.id,j.state,i.hash,i.course,r.digest FROM inbox i JOIN jobs j
                        ON i.id=j.id LEFT JOIN result r ON r.item=i.id WHERE i.source=?""",
                key,
            )
            return {
                "expected": ref["lines"],
                "received": len(pieces),
                **(dict(result) if result else {"state": "pending"}),
            }
        if len(pieces) != ref["lines"]:
            return {"state": "incomplete"}
        text = "\n".join(r["text"] for r in pieces)
        if sha(text) != ref["hash"] or len(text.encode()) != ref["bytes"]:
            return {"state": "mismatch"}
        session = SimpleNamespace(
            event={"planned": "E1", "extra": "E2"}[key],
            teacher="T",
            modules=["M"],
            distinct=True,
        )
        receipt = im2.ingest(db, key, text, session)
        return im2.route(db, receipt["item"], actor)
