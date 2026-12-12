"""Témoin local. Port Python de confiance, aucune interface réseau."""
from copy import deepcopy
from datetime import date
import json
from pathlib import Path
import re
import sqlite3
import unicodedata

from fixtures import APPROVED, PARENTS, SOURCES, canonical, token

BASE = Path(__file__).parent
KEYS = {"schema", "operation", "attempt", "item", "expected", "action", "value", "lane"}
TEXT = {"draft", "submit"}
EMPTY = {"start", "hint", "reveal", "correct", "read", "defer", "resume", "dispute", "r3"}


def require(ok, message):
    if not ok:
        raise ValueError(message)


def parse(text):
    def unique(pairs):
        require(len(dict(pairs)) == len(pairs), "duplicate key")
        return dict(pairs)
    return json.loads(text, object_pairs_hook=unique)


def decode(cmd):
    require(type(cmd) is dict and cmd.keys() == KEYS and cmd["schema"] == "ilm.practice/1",
            "contract")
    for key in ("operation", "attempt"):
        require(type(cmd[key]) is str and re.fullmatch("[a-z0-9-]{1,48}", cmd[key]), "id")
    require(type(cmd["item"]) is str and cmd["item"] in APPROVED, "unknown item")
    require(type(cmd["expected"]) is int and cmd["expected"] >= 0, "precondition")
    require(cmd["lane"] in ("guide", "free", "review"), "context")
    action, value = cmd["action"], cmd["value"]
    require(type(action) is str and (
        (action in EMPTY and value is None)
        or (action in TEXT and type(value) is str and 0 < len(value) <= 1024 and value.strip())
        or (action == "self" and value in ("matched", "partial", "different", "uncertain"))
        or (action == "difficulty" and value == "hard")
    ), "payload")


def grade(item, answer):
    mode = item["mode"]
    if mode == "open":
        return "comparison", "not_evaluated"
    answer = unicodedata.normalize("NFC", answer.strip())
    if answer in item["variants"]:
        return "rule", "correct"
    # Refus de la correspondance par sous-chaîne ou de l'approximation lexicale.
    if (mode == "recognition" and answer == "A") or (
        mode == "ordering" and sorted(answer) == sorted("XYP")
    ) or (mode == "application" and re.fullmatch(r"(3×2|2×3)=[1-9][0-9]* cm²", answer)):
        return "rule", "incorrect"
    return "abstain", "unlisted_or_ambiguous"


def transition(events, cmd, item):
    action = cmd["action"]
    actions = [e["action"] for e in events]
    final = "correct" in actions or "reveal" in actions
    submitted = "submit" in actions
    if not events:
        require(action in ("start", "read"), "start first")
    elif "read" in actions or "dispute" in actions:
        raise ValueError("closed")
    elif actions[-1] == "defer":
        require(action == "resume", "paused")
    elif action == "correct":
        require(submitted and not final, "no pending answer")
        return grade(item, next(e["value"] for e in events if e["action"] == "submit"))
    elif action == "self":
        require(final and "self" not in actions and
                (item["mode"] == "mental" or "submit" in actions), "no comparison")
    elif action in ("dispute", "difficulty", "r3"):
        require(final and action not in actions, "no feedback")
        if action == "r3":
            require(submitted and item["mode"] == "open", "not open")
            return "disabled", "unavailable"
    else:
        require(not final and not submitted and action in ("hint", "draft", "submit", "defer", "reveal"),
                "not editable")
        require(action not in TEXT or item["mode"] != "mental", "mental recall")
    return None, None


class Lab:
    """L'autorité fixe l'identité, les droits, le jour UTC fictif et les versions actives."""

    def __init__(self, path=":memory:", account="demo", rights=("read", "write"),
                 *, current_parents=None, current_items=None):
        self.account, self.rights = account, rights
        self.today = date(2026, 12, 12)
        # Toute ouverture durable exige une projection fraîche de l'autorité
        # simulée. La base ne peut jamais rétablir les droits ou le catalogue.
        if path == ":memory:" and current_parents is None and current_items is None:
            current_parents = dict(PARENTS, rectangle=parse((BASE / "pu2.json").read_text()))
            current_items = parse((BASE / "items.json").read_text())
        require(type(current_parents) is dict and type(current_items) is list,
                "current authority required")
        self.parents = deepcopy(current_parents)
        self.publish(current_items)
        self.db = sqlite3.connect(path)
        self.db.executescript("""
            CREATE TABLE IF NOT EXISTS events(
                seq INTEGER PRIMARY KEY, op TEXT UNIQUE, attempt TEXT,
                request TEXT, outcome TEXT, day TEXT);
            CREATE TABLE IF NOT EXISTS plans(
                id TEXT PRIMARY KEY, digest TEXT, snapshot TEXT);
            CREATE TABLE IF NOT EXISTS receipts(op TEXT PRIMARY KEY);
        """)

    def publish(self, items):
        require(type(items) is list, "items")
        catalog = {}
        for item in items:
            key = token(item)
            require(key in APPROVED and item["family"] not in catalog, "unqualified")
            catalog[item["family"]] = key
        self.catalog = catalog

    def _access(self, write=False):
        require(self.account == "demo" and type(self.rights) is tuple and
                set(self.rights) <= {"read", "write"} and "read" in self.rights and
                (not write or "write" in self.rights), "denied")

    def _active(self, key):
        item = APPROVED[key]
        return self.catalog.get(item["family"]) == key and all(
            canonical(self.parents.get(parent["unit"])) == canonical(parent)
            for parent in item["dependencies"]
        )

    def _events(self):
        rows = self.db.execute("""SELECT request,outcome,day,r.op
            FROM events e LEFT JOIN receipts r ON r.op=e.op ORDER BY seq""")
        return [dict(parse(raw), day=day, method=method, result=result,
                     sync="confirmed_simulation" if receipt else "local")
                for raw, outcome, day, receipt in rows
                for method, result in [parse(outcome)]]

    def _groups(self):
        groups = {}
        for event in self._events():
            groups.setdefault(event["attempt"], []).append(event)
        return groups

    def _blocked(self):
        return {e["item"] for e in self._events() if e["action"] == "dispute"}

    def _check(self, key):
        require(key in APPROVED and self._active(key) and key not in self._blocked(),
                "unavailable")

    def execute(self, cmd):
        self._access(write=True)
        decode(cmd)
        raw = canonical(cmd)
        with self.db:
            self.db.execute("BEGIN IMMEDIATE")
            prior = self.db.execute("SELECT request FROM events WHERE op=?",
                                    (cmd["operation"],)).fetchone()
            if prior:
                require(prior[0] == raw, "conflict")
                return "duplicate"
            self._check(cmd["item"])
            events = self._groups().get(cmd["attempt"], [])
            require(len(events) == cmd["expected"], "conflict")
            require(all(e["item"] == cmd["item"] and e["lane"] == cmd["lane"]
                        for e in events), "binding")
            outcome = transition(events, cmd, APPROVED[cmd["item"]])
            self.db.execute("INSERT INTO events(op,attempt,request,outcome,day) VALUES(?,?,?,?,?)",
                            (cmd["operation"], cmd["attempt"], raw, canonical(outcome),
                             self.today.isoformat()))
        return outcome if outcome[0] else "saved_locally"

    def reconcile(self):
        """Traitement explicite par le serveur factice du journal local partagé."""
        self._access(write=True)
        with self.db:
            self.db.execute("BEGIN IMMEDIATE")
            log = []
            for e in self._events():
                if e["sync"] == "local":
                    ok = self._active(e["item"]) and e["item"] not in self._blocked()
                    if ok:
                        self.db.execute("INSERT INTO receipts VALUES(?)", (e["operation"],))
                    log.append((e["action"], "accepted" if ok else "held"))
            return log

    def history(self):
        self._access()
        blocked = self._blocked()
        out = {}
        for attempt, events in self._groups().items():
            key = events[0]["item"]
            if not self._active(key) or key in blocked:
                out[attempt] = {"state": "suspended"}
                continue
            out[attempt] = dict(state=events[-1]["action"], events=events)
        return out

    def prompt(self, key):
        self._access()
        self._check(key)
        return deepcopy({k: v for k, v in APPROVED[key].items()
                         if k not in ("hint", "criteria", "variants", "explanation")})

    def feedback(self, attempt):
        self._access()
        events = self._groups()[attempt]
        key = events[0]["item"]
        view = self.prompt(key)
        actions = {e["action"] for e in events}
        if "hint" in actions:
            view["hint"] = APPROVED[key]["hint"]
        if actions & {"correct", "reveal"}:
            view.update(deepcopy(APPROVED[key]))
            view["source"] = [SOURCES[p["unit"]] for p in view["dependencies"]]
        return view

    def overview(self):
        self._access()
        blocks = {}
        blocked = self._blocked()
        for key in self.catalog.values():
            if self._active(key) and key not in blocked:
                block = APPROVED[key]["block"]
                blocks.setdefault(block, dict(source=SOURCES[block], activities=[]))
                blocks[block]["activities"].append(key)
        return dict(blocks=blocks, partial=sum(len(x["activities"]) for x in blocks.values())
                    != len(self.catalog))

    def resume(self, lane):
        self._access()
        out = []
        for attempt, entry in self.history().items():
            events = entry.get("events", [])
            if not events or events[0]["lane"] != lane:
                continue
            if any(e["action"] in ("read", "correct", "reveal") for e in events):
                continue
            key = events[0]["item"]
            out.append(dict(attempt=attempt, item=key, block=APPROVED[key]["block"],
                            expected=len(events), state=entry["state"],
                            draft=next((e["value"] for e in reversed(events)
                                        if e["action"] == "draft"), None)))
        return out

    def observations(self, first, last):
        """Une ligne au plus par tentative, datée de l'effort, état connu aujourd'hui."""
        self._access()
        require(type(first) is date and type(last) is date and first <= last <= self.today,
                "period")
        rows = []
        # Une nouvelle tentative après exposition le même jour ne vaut pas rappel autonome.
        exposed = {}
        repeated = set()
        for e in self._events():
            key = e["item"]
            marker = (e["day"], APPROVED[key]["knowledge"])
            if e["action"] in ("read", "correct", "reveal", "hint"):
                exposed.setdefault(marker, set()).add(e["attempt"])
            if e["action"] == "submit" and exposed.get(marker, set()) - {e["attempt"]}:
                repeated.add(e["attempt"])
        for attempt, entry in self.history().items():
            if "events" not in entry:
                continue
            events = entry["events"]
            by = {e["action"]: e for e in events}
            effort = by.get("submit") or by.get("reveal") or by.get("read")
            if not effort:
                continue
            day = date.fromisoformat(effort["day"])
            if not first <= day <= last:
                continue
            key = effort["item"]
            item = APPROVED[key]
            correction = by.get("correct", {})
            kind = item["mode"]
            if "read" in by:
                kind = "consultation"
            elif "reveal" in by:
                kind = "revealed"
            rows.append(dict(schema="ilm.observation/1", attempt=attempt, item=key,
                             knowledge=item["knowledge"], kind=kind, day=day.isoformat(),
                             method=correction.get("method"), result=correction.get("result"),
                             selfReport=by.get("self", {}).get("value"), aided="hint" in by,
                             repeat=attempt in repeated, hard="difficulty" in by,
                             local=any(e["sync"] == "local" for e in events)))
        # Ordre d'effort et non de réception de la correction.
        order = {e["attempt"]: n for n, e in enumerate(self._events())
                 if e["action"] in ("read", "reveal", "submit")}
        return sorted(rows, key=lambda x: order[x["attempt"]])

    def indicators(self, first, last):
        rows = self.observations(first, last)
        overview = self.overview()
        units = {}
        for block in overview["blocks"].values():
            for key in block["activities"]:
                knowledge = APPROVED[key]["knowledge"]
                relevant = [x for x in rows if x["knowledge"] == knowledge]
                evaluated = [x for x in relevant if x["method"] == "rule"]
                groups = {}
                for x in evaluated:
                    label = x["kind"]
                    if x["aided"]:
                        label += "_hint"
                    if x["repeat"]:
                        label += "_exposed"
                    counts = groups.setdefault(label, dict(correct=0, evaluated=0))
                    counts["correct"] += int(x["result"] == "correct")
                    counts["evaluated"] += 1
                units[knowledge] = dict(byCondition=groups, observations=relevant)
        return dict(first=first.isoformat(), last=last.isoformat(), scope="demo/local",
                    snapshot=self.today.isoformat(), partial=overview["partial"],
                    byKnowledge=units, availableKnowledge=len(units),
                    evaluatedKnowledge=sum(bool(u["byCondition"]) for u in units.values()))

    def plan(self, *, gap, capacity, target=None):
        require(target is None or (type(target) is str and target.strip()), "target")
        require(type(gap) is int and gap > 0 and type(capacity) is int and capacity > 0,
                "configuration")
        overview = self.overview()
        rows = self.observations(date.min, self.today)
        waiting = {x["item"] for x in self.resume("review")}
        candidates = []
        observed = {x["knowledge"] for x in rows if x["method"] == "rule" or
                    x["hard"] or x["selfReport"] in ("different", "partial", "matched")}
        for block in overview["blocks"].values():
            for key in block["activities"]:
                item = APPROVED[key]
                if key in waiting or (target and item["knowledge"] != target):
                    continue
                history = [x for x in rows if x["item"] == key]
                meaningful = [x for x in history if x["method"] == "rule" or
                              x["hard"] or x["selfReport"] in ("different", "partial", "matched")]
                if any(x["kind"] not in ("consultation", "revealed") and x["method"] is None
                       for x in history):
                    continue  # correction locale encore attendue
                if not meaningful:
                    if item["knowledge"] in observed:
                        continue
                    reason = ("discovery", "no_qualified_evaluation")
                else:
                    last = meaningful[-1]
                    if last["hard"]:
                        reason = ("reinforce", "reported_difficulty")
                    elif last["selfReport"] in ("different", "partial"):
                        reason = ("reinforce", "reported_gap")
                    elif last["result"] == "incorrect":
                        reason = ("reinforce", "incorrect_" + last["kind"])
                    elif last["aided"] or last["repeat"]:
                        reason = ("reinforce", "assisted_or_repeated")
                    elif (self.today - date.fromisoformat(last["day"])).days >= gap:
                        reason = ("consolidate", "interval_" + (
                            last["kind"] if last["method"] == "rule" else "self_report"))
                    else:
                        continue
                candidates.append(dict(item=key, knowledge=item["knowledge"],
                                       intention=reason[0], reason=reason[1],
                                       basis=meaningful[-1]["attempt"] if meaningful else None))
        priority = ("reinforce", "consolidate", "discovery")
        picks = {}
        order = list(self.catalog.values())
        for x in sorted(candidates, key=lambda x: (priority.index(x["intention"]),
                                                    order.index(x["item"]))):
            picks.setdefault(x["knowledge"], x)
        status = "ready" if picks else ("no_candidate" if overview["blocks"] else
                                        "unavailable" if self.catalog else "empty")
        return dict(schema="ilm.plan/1", day=self.today.isoformat(), status=status, capacity=capacity,
                    scope="local", partial=overview["partial"], gap=gap, target=target,
                    picks=list(picks.values())[:capacity])

    def freeze(self, identifier, expected, *, gap, capacity, target=None):
        """Conserver une proposition explicitement choisie, liée à son empreinte."""
        self._access(write=True)
        settings = dict(gap=gap, capacity=capacity, target=target)
        require(type(identifier) is str and re.fullmatch("[a-z0-9-]{1,48}", identifier), "id")
        with self.db:
            self.db.execute("BEGIN IMMEDIATE")
            row = self.db.execute("SELECT digest,snapshot FROM plans WHERE id=?",
                                  (identifier,)).fetchone()
            if row:
                snapshot = parse(row[1])
                require(row[0] == expected and canonical(settings) ==
                        canonical({k: snapshot[k] for k in settings}), "conflict")
                return "duplicate"
            snapshot = self.plan(**settings)
            require(snapshot["status"] == "ready" and token(snapshot) == expected, "conflict")
            self.db.execute("INSERT INTO plans VALUES(?,?,?)",
                            (identifier, expected, canonical(snapshot)))
        return "saved_locally"

    def continue_plan(self, identifier):
        self._access()
        row = self.db.execute("SELECT snapshot FROM plans WHERE id=?",
                              (identifier,)).fetchone()
        require(row, "unknown")
        plan = parse(row[0])
        for n, pick in enumerate(plan["picks"]):
            key = pick["item"]
            if not self._active(key) or key in self._blocked():
                plan["picks"][n] = {"state": "suspended"}
                plan["partial"] = True
                plan["target"] = None
                continue
        plan["status"] = "snapshot"
        return plan
