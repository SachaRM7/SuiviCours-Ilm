"""T05-A. In-memory, single-threaded test authority. No network or AI."""
from copy import deepcopy
from hashlib import sha256
import json
from pathlib import Path

import schema as s


def load(name):
    return json.loads(Path(__file__).with_name(name).read_text())


ROOT = load("pu2.json")
s.validate(s.PARENT, ROOT)
if (ROOT["status"], ROOT["revision"], ROOT["version"], ROOT["epoch"]) != ("available", 1, 1, 1):
    raise ValueError("fixture")
LESSON = ("Le rectangle (مُسْتَطِيل) a quatre angles droits. "
          "Son aire est longueur × largeur si les longueurs sont dans la même unité.")
REQUEST = dict(load("query-template.json"), parent=deepcopy(ROOT))
REF = REQUEST["target"]
PAGE = dict(schema="ilm.passage/1", synthetic=True, id="plate-2", ref=deepcopy(REF),
            text="Exercice fictif. لِلْمُسْتَطِيلِ أَرْبَعُ زَوَايَا قَائِمَةٌ. Fin.")
HIT = dict(id="plate-2", ref=deepcopy(REF), snippet=REQUEST["wording"])
RESULT = dict(schema="ilm.hits/1", synthetic=True, outcome="ok", hits=[HIT])


def digest(value):
    data = json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(",", ":"))
    return sha256(data.encode()).hexdigest()


def investigate(request, result, page):
    """Only trusted test authority calls this with its own search/fetch fixtures."""
    s.validate(s.SEARCH, request)
    s.validate(s.RESULT, result)
    hits = result["hits"]
    if result["outcome"] != "ok" and hits:
        raise ValueError("inconsistent_failure")
    if len({h["id"] for h in hits}) != len(hits):
        raise ValueError("duplicate_hit")
    if page is not None:
        s.validate(s.PAGE, page)
        if len(hits) != 1 or hits[0]["ref"] != request["target"]:
            raise ValueError("unexpected_page")

    def record(reason, read=None):
        value = dict(schema="ilm.evidence/1", synthetic=True, request=request,
                     result=result, consulted=read, digest=digest(read) if read else None,
                     outcome="simulated_match" if reason == "text_only" else "withheld",
                     reason=reason)
        s.validate(s.RECEIPT, value)
        return deepcopy(value)

    if result["outcome"] != "ok":
        return record(result["outcome"])
    if not hits:
        return record("not_found")
    if len(hits) != 1:
        return record("ambiguous")
    if hits[0]["ref"] != request["target"]:
        return record("wrong_reference")
    if page is None:
        return record("no_page")
    if page["id"] != hits[0]["id"] or page["ref"] != hits[0]["ref"]:
        return record("broken_link")
    # The closed corpus pins the whole context, not just the requested substring.
    if page != PAGE or hits != [HIT] or request["target"] != REF or request["query"] != REQUEST["query"]:
        return record("untrusted_page")
    if request["form"] != "quote":
        return record("not_verbatim", page)
    if request["wording"] != REQUEST["wording"] or request["wording"] not in page["text"]:
        return record("text_mismatch", page)
    return record("text_only", page)


class Authority:
    """Trusted state belongs to the harness. The reader supplies only a parent."""
    def __init__(self, *, account="demo", read=True, write=False,
                 clarity="clear", opinion="same"):
        if clarity not in ("clear", "unclear", "uncertain_speaker"):
            raise ValueError("clarity")
        if opinion not in ("same", "differs"):
            raise ValueError("opinion")
        self.account, self.read, self.write = account, read, write
        self.clarity, self.opinion = clarity, opinion
        self.current = deepcopy(ROOT)
        self._log = []
        self._keys = {}

    def resolve(self, parent):
        s.validate(s.PARENT, parent)
        if self.account != "demo" or self.read is not True:
            raise PermissionError("access")
        if parent != self.current or parent["status"] != "available":
            raise ValueError("stale")
        if self.clarity != "clear":
            raise ValueError(self.clarity)
        return deepcopy(parent)

    def evaluate(self, parent, *, request=None, result=None, page=None):
        # request/result/page model an internal adapter, never a client attestation.
        dep = self.resolve(parent)
        proof = None
        if request is not None:
            s.validate(s.SEARCH, request)
            if request["parent"] != dep:
                raise ValueError("wrong_parent")
            proof = investigate(request, result, page)
        elif result is not None or page is not None:
            raise ValueError("missing_request")
        # No external wording ever reaches a live study surface in this profile.
        return dict(parent=dep, passage=LESSON, documentary=proof,
                    opinion=self.opinion, ai="isolated", religiousVerification=False)

    def change(self, command):
        s.validate(s.COMMAND, command)
        if self.account != "demo" or self.write is not True:
            raise PermissionError("access")
        key = command["key"]
        if key in self._keys:
            old, receipt = self._keys[key]
            if old != command:
                raise ValueError("collision")
            return dict(receipt, replay=True)
        status = "withdrawn" if command["operation"] == "withdraw" else "available"
        if command["expected"] != self.current["epoch"] or status == self.current["status"]:
            raise ValueError("conflict")
        updated = dict(self.current, epoch=self.current["epoch"] + 1, status=status)
        s.validate(s.PARENT, updated)
        receipt = dict(epoch=updated["epoch"], status=status, replay=False)
        self._log.append((self.current.copy(), receipt.copy()))
        self.current = updated
        self._keys[key] = (command.copy(), receipt.copy())
        return receipt

    def history(self):
        if self.account != "demo" or self.read is not True:
            raise PermissionError("access")
        return deepcopy(self._log)


if __name__ == "__main__":
    sample = Authority().evaluate(ROOT, request=REQUEST, result=RESULT, page=PAGE)
    print(json.dumps(sample, ensure_ascii=False, indent=2))
