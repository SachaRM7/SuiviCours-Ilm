"""MCP stdio only. The local launcher binds a fixture principal to each process."""

import asyncio
import json
import logging
import sys

import jsonschema
from mcp import types
from mcp.server import Server
from mcp.server.stdio import stdio_server

import source
import store

POS = {"type": "integer", "minimum": 1, "maximum": 1000000}
KEY = {"type": "string", "pattern": "^[a-z]{1,24}$"}
TOOLS = {
    "whoami": (None, {}, "List current grants"),
    "detect": ("detect", {"cursor": {**POS, "minimum": 0}}, "Read one authorized page"),
    "ingest": ("import", {"key": KEY, "revision": POS}, "Fetch and store one original"),
    "enqueue": ("queue", {"item": POS}, "Bind or create under IM2 and queue once"),
    "status": ("read", {}, "Read redacted operational state and pending choices"),
    "resolve": (
        "decide",
        {"item": POS, "choice": {"enum": ["M", "N", "defer"]}},
        "Choose a candidate or defer, subject to revalidation",
    ),
    "pause": ("control", {"enabled": {"type": "boolean"}}, "Pause or resume dispatch"),
    "reconcile": (
        "recover",
        {"item": POS},
        "Compare with provider evidence, no resend",
    ),
    "revoke": (
        "revoke",
        {
            "principal": {"enum": ["dot", "observer"]},
            "scope": {"enum": sorted(store.ROLES["dot"])},
        },
        "Withdraw one grant",
    ),
    "history": ("audit", {}, "Read allowlisted events"),
}


def schema(fields):
    return {
        "type": "object",
        "properties": fields,
        "required": list(fields),
        "additionalProperties": False,
    }


def detect(db, cursor):
    rows = source.catalogue(store.one(db, "SELECT mode FROM config")[0])
    if rows is None:
        result = {"state": "unavailable"}
    elif cursor > len(rows) or cursor % 3:
        return {"state": "invalid"}
    else:
        batch, following = source.page(rows, cursor)
        pending = [
            {"key": s.key, "revision": s.revision}
            for s in batch
            if not store.one(
                db, "SELECT 1 FROM inbox WHERE source=? AND rev>=?", s.key, s.revision
            )
        ]
        result = {
            "state": "observed" if rows else "empty",
            "sessions": pending,
            "next": following,
        }
    db.execute(
        "UPDATE config SET observation=?,observed=CURRENT_TIMESTAMP", (result["state"],)
    )
    return result


def status(db):
    result = dict(store.one(db, "SELECT observation,observed,paused FROM config"))
    result["recections"] = [
        dict(row)
        for row in db.execute(
            "SELECT rev,state,pages,count(*) AS total FROM observations GROUP BY rev,state,pages"
        )
    ]
    result["items"] = []
    for row in db.execute("""SELECT i.id,i.rev,i.state,i.reason,i.course,i.candidates,
                             j.state AS job,j.attempts,j.owner
                             FROM inbox i LEFT JOIN jobs j ON i.id=j.id ORDER BY i.id"""):
        data = dict(row)
        candidates = json.loads(data.pop("candidates"))
        row_now = store.one(db, "SELECT * FROM inbox WHERE id=?", data["id"])
        data["current"] = store.current(db, row_now)
        if data["reason"] == "ambiguous" and data["current"]:
            data.update(
                choices=candidates + ["defer"],
                recommendation=None,
                effect="bind_or_create_then_queue",
                evidence="multiple_modules",
            )
        owner = data.pop("owner")
        if data["job"] in ("ready", "uncertain"):
            data["suspended"] = bool(
                result["paused"] or not store.allowed(db, owner, "queue")
            )
        result["items"].append(data)
    return {"state": "ok", **result}


def dispatch(db, actor, name, args):
    if name == "whoami":
        return {
            "state": "ok",
            "actor": actor,
            "scopes": [
                r[0]
                for r in db.execute(
                    "SELECT scope FROM grants WHERE actor=? ORDER BY scope", (actor,)
                )
            ],
        }
    if name == "detect":
        return detect(db, **args)
    if name == "ingest":
        receipt = store.ingest(db, **args)
        if "pages" in receipt:
            db.execute(
                "INSERT OR REPLACE INTO observations VALUES (?,?,?,?)",
                (args["key"], args["revision"], receipt["state"], receipt["pages"]),
            )
        return receipt
    if name == "enqueue":
        return store.route(db, args["item"], actor)
    if name == "resolve":
        if args["choice"] == "defer":
            row = store.one(db, "SELECT * FROM inbox WHERE id=?", args["item"])
            if not row or row["reason"] != "ambiguous" or not store.current(db, row):
                return {"state": "stale"}
            db.execute("UPDATE inbox SET state='deferred' WHERE id=?", (args["item"],))
            return {"state": "deferred"}
        return store.route(db, args["item"], actor, args["choice"])
    if name == "reconcile":
        return store.finish(db, args["item"])
    if name == "status":
        return status(db)
    if name == "pause":
        db.execute("UPDATE config SET paused=?", (args["enabled"],))
        return {"state": "paused" if args["enabled"] else "resumed"}
    if name == "revoke":
        db.execute(
            "DELETE FROM grants WHERE actor=? AND scope=?",
            (args["principal"], args["scope"]),
        )
        return {"state": "revoked"}
    if name == "history":
        return {
            "state": "ok",
            "events": [
                dict(row) for row in db.execute("SELECT * FROM audit ORDER BY seq")
            ],
        }
    raise ValueError()


async def serve(path, actor):
    if actor not in store.ROLES:
        raise ValueError("fixture identity required")
    db = store.connect(path)
    server = Server("ilm-fixture")

    @server.list_tools()
    async def tools():
        return [
            types.Tool(name=name, description=description, inputSchema=schema(fields))
            for name, (scope, fields, description) in TOOLS.items()
            if not scope or store.allowed(db, actor, scope)
        ]

    @server.call_tool(validate_input=False)
    async def call(name, arguments):
        # Never echo validation failures, tool names supplied by clients, or payloads.
        try:
            with store.tx(db):
                action = name if name in TOOLS else "unknown"
                scope, fields, _ = TOOLS.get(name, ("forbidden", {}, None))
                valid = jsonschema.Draft202012Validator(schema(fields)).is_valid(
                    arguments
                )
                valid = valid and not any(
                    isinstance(v, float) for v in arguments.values()
                )
                if scope and not store.allowed(db, actor, scope):
                    response = {"state": "denied"}
                elif not valid:
                    response = {"state": "invalid"}
                else:
                    response = dispatch(db, actor, name, arguments)
                item = arguments.get("item") if valid else None
                if action == "revoke" and response["state"] == "revoked":
                    action = (
                        "revoke." + arguments["principal"] + "." + arguments["scope"]
                    )
                store.log(
                    db, actor, action, response["state"], response.get("item", item)
                )
                return response
        except Exception:
            return {"state": "internal_error"}

    async with stdio_server() as (reader, writer):
        await server.run(reader, writer, server.create_initialization_options())


if __name__ == "__main__":
    logging.disable(logging.CRITICAL)
    asyncio.run(serve(*sys.argv[1:]))
