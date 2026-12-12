"""Pure T07 adapter. No Lab/SQLite instance: P10 owns the transaction."""
import sys
from study import parse, decode, transition, require
from fixtures import APPROVED, SOURCES, token, REVISED, canonical

if __name__ == "__main__":
    if sys.argv[1:] == ["catalog"]:
        items = parse(__import__('pathlib').Path(__file__).with_name('items.json').read_text())
        require(all(APPROVED[token(x)] == x for x in items), "catalog")
        print(canonical(dict(sources=SOURCES, items=APPROVED, revised=token(REVISED))))
    else:
        body = parse(sys.stdin.read())
        prior = body["prior"]
        cmd = body["cmd"]
        if "application" in body:
            item = body["application"]
            require(item["mode"]=="application" and item["family"]=="FE-08" and
                    item["origin"]=="ai_application" and item["dependencies"][0]["unit"]=="area", "binding")
            APPROVED[cmd["item"]] = item
        decode(cmd)
        require(len(prior) == cmd["expected"], "conflict")
        require(all(e["lane"] == cmd["lane"] and e["attempt"] == cmd["attempt"]
                    and e["item"] == cmd["item"] for e in prior), "binding")
        print(canonical(transition(prior, cmd, APPROVED[cmd["item"]])))
