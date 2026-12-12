"""Write public-safe examples of the synthetic inputs and publication to stdout."""

import json
import sys
import lesson as L
import pipeline as p


def demo():
    path = p.create(100)
    db = p.connect(path)
    p.produce(db, faults={("area", "graphic"): lambda raw: raw[:-6]})
    partial = p.publish(db)
    p.produce(db, retry=[("area", "graphic")])
    release = p.publish(db)
    p.revise(db, L.original(2))
    p.produce(db)
    revised = p.publish(db)
    outcome = dict(
        initial=L.fingerprint(partial),
        initial_supports=list(partial["supports"]),
        recovered=L.fingerprint(release),
        revised=L.fingerprint(revised),
        attempts=[
            dict(r)
            for r in db.execute(
                "SELECT id,unit,kind,state,reason,estimate,maximum,actual FROM attempts ORDER BY id"
            )
        ],
        budget=p.budget(db),
    )
    db.close()
    return release, outcome


def recovery():
    path = p.create(10)
    db = p.connect(path)
    a = p.reserve(db, "word", "correction", 2, 3)
    db.execute("UPDATE units SET draft=1 WHERE unit='word'")
    p.send(db, a)
    b = p.reserve(db, "area", "correction", 2, 3)
    p.send(db, b, lost=True)
    c = p.reserve(db, "report", "correction", 2, 3)
    p.send(db, c)
    db.close()
    db = p.connect(path)
    db.execute("UPDATE units SET allowed=0,epoch=epoch+1 WHERE unit='report'")
    p.receive(db, c, actual=1)
    p.receive(db, b)
    receipt = {
        "events": [
            dict(row) for row in db.execute("SELECT * FROM events ORDER BY seq")
        ],
        "budget": p.budget(db),
        "integrity": p.one(db, "PRAGMA integrity_check")[0],
    }
    db.close()
    return receipt


if __name__ == "__main__":
    release, report = demo()
    if sys.argv[1:] == ["--proof"]:
        report["recovery"] = recovery()
        artifact = report
    else:
        artifact = release
    print(json.dumps(artifact, ensure_ascii=False, indent=2, sort_keys=True))
