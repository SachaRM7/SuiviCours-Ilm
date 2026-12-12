"""Loopback-only MCP resource server and durable IM2 handoff."""

import json
from contextlib import closing
from pathlib import Path
import secrets
import time
from types import SimpleNamespace

from mcp.server.fastmcp import FastMCP
from mcp.server.fastmcp.server import Settings
from mcp.server.auth.settings import AuthSettings
from mcp.server.auth.provider import AccessToken
from mcp.server.auth.middleware.auth_context import get_access_token
from mcp.server.transport_security import TransportSecuritySettings
from mcp.types import ToolAnnotations

from corpus import ROOT, sha
import pipeline as p
import im2

Settings.model_rebuild()
INDEX = json.loads((ROOT / "manifest.json").read_text())
WRITE = ToolAnnotations(
    readOnlyHint=False, destructiveHint=False, idempotentHint=True, openWorldHint=False
)
READ = ToolAnnotations(readOnlyHint=True, destructiveHint=False, openWorldHint=False)
META = {"securitySchemes": [{"type": "oauth2", "scopes": ["ilm.demo"]}]}


class Lab:
    def __init__(self, folder, port, profile=None):
        self.profile = profile
        self.root = Path(folder)
        self.db = self.root / "intake.sqlite"
        self.url = f"http://127.0.0.1:{port}/mcp"
        self.resource = profile.audience if profile else self.url
        self.issuer = profile.issuer if profile else "https://issuer.invalid"
        if not self.db.exists():
            with closing(p.connect(self.db)) as db:
                db.executescript(Path(__file__).with_name("import.sql").read_text())

    def issue(
        self, actor, resources, scopes=("read", "upload", "commit"), lifetime=600
    ):
        # Trusted local harness only. There is deliberately no HTTP issuer.
        token = secrets.token_urlsafe(32)
        with closing(p.connect(self.db)) as db, p.tx(db):
            db.execute(
                "INSERT INTO tokens VALUES (?,?,?,?)",
                (sha(token), actor, self.url, int(time.time()) + lifetime),
            )
            db.executemany(
                "INSERT OR IGNORE INTO grants VALUES (?,?,?)",
                [(actor, s, r) for r in resources for s in scopes],
            )
        return token

    def revoke(self, actor, key, scope):
        with closing(p.connect(self.db)) as db, p.tx(db):
            db.execute(
                "DELETE FROM grants WHERE actor=? AND resource=? AND scope=?",
                (actor, key, scope),
            )

    def identity(self, db, token):
        if self.profile:
            return self.profile.identity(db, token)
        row = p.one(
            db,
            "SELECT actor FROM tokens WHERE digest=? AND audience=? AND expires>?",
            sha(token),
            self.url,
            int(time.time()),
        )
        return row[0] if row else None

    async def verify_token(self, token):
        with closing(p.connect(self.db)) as db:
            actor = self.identity(db, token)
        if actor:
            return AccessToken(
                token=token,
                client_id=actor,
                subject=actor,
                resource=self.resource,
                scopes=["ilm.demo"],
            )
        return None

    def job_path(self, item):
        return self.root / f"lesson-{item}.sqlite"

    def run(self, item):
        # A duplicate commit can recover a previously interrupted local run.
        with closing(p.connect(self.db)) as db, p.tx(db):
            row = p.one(
                db,
                """SELECT i.*,j.owner,j.state AS phase,c.draft AS current_draft FROM inbox i
                   JOIN jobs j ON i.id=j.id JOIN courses c ON c.id=i.course WHERE i.id=?""",
                item,
            )
            if not row or row["phase"] == "done":
                return
            if row["phase"] == "ready":
                db.execute(
                    "UPDATE jobs SET state='running',draft=?,attempts=attempts+1 WHERE id=?",
                    (row["current_draft"], item),
                )
        with closing(p.connect(self.job_path(item))) as work:
            p.bind(work, {**dict(row), "gate": str(self.db)})
            if not p.resume_local(work):
                return
            p.produce(work)
            snapshot = p.publish(work)
            with p.tx(work):
                original = json.loads(p.one(work, "SELECT body FROM original")[0])
                if not p.permitted_job(work, original):
                    raise PermissionError
                text = p.L.canonical(snapshot)
                work.execute(
                    "INSERT OR IGNORE INTO gate.result VALUES (?,?,?)",
                    (item, sha(text), text),
                )
                work.execute("UPDATE gate.jobs SET state='done' WHERE id=?", (item,))

    def handle(self, token, scope, key, start=0, lines=None):
        with closing(p.connect(self.db)) as db, p.tx(db):
            actor = self.identity(db, token)
            if (
                key not in INDEX
                or not actor
                or not p.one(
                    db,
                    "SELECT 1 FROM grants WHERE actor=? AND scope=? AND resource=?",
                    actor,
                    scope,
                    key,
                )
            ):
                response = {"state": "denied"}
            else:
                response = self.action(db, actor, scope, key, start, lines)
            db.execute(
                "INSERT INTO audit(actor,action,outcome,item) VALUES (?,?,?,?)",
                (actor or "unknown", scope, response["state"], response.get("item")),
            )
        if scope == "commit" and response["state"] in ("queued", "duplicate"):
            self.run(response["item"])
        return response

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


def server(lab, port):
    security = TransportSecuritySettings(
        allowed_hosts=[f"127.0.0.1:{port}"],
        allowed_origins=[f"http://127.0.0.1:{port}"],
    )
    app = FastMCP(
        "Ilm recette",
        host="127.0.0.1",
        port=port,
        json_response=True,
        stateless_http=True,
        transport_security=security,
        max_request_body_size=32768,
        token_verifier=lab,
        auth=AuthSettings(
            issuer_url=lab.issuer,
            resource_server_url=lab.resource,
            required_scopes=["ilm.demo"],
        ),
    )

    def invoke(scope, key, **args):
        try:
            return lab.handle(get_access_token().token, scope, key, **args)
        except PermissionError:
            return {"state": "suspended"}
        except Exception:
            return {"state": "failure"}

    @app.tool(annotations=READ, meta=META)
    async def ilm_status(resource: str) -> dict[str, object]:
        """Check received line count and result digest for planned or extra."""
        return invoke("read", resource)

    @app.tool(annotations=WRITE, meta=META)
    async def ilm_upload(
        resource: str, start: int, lines: list[str]
    ) -> dict[str, object]:
        """Verify and store 1 to 32 exact UTF-8 lines, zero-based. Only approved fictional text."""
        return invoke("upload", resource, start=start, lines=lines)

    @app.tool(annotations=WRITE, meta=META)
    async def ilm_commit(resource: str) -> dict[str, object]:
        """Verify the complete fictional transfer, bind and queue once. Local simulation only."""
        return invoke("commit", resource)

    return app.streamable_http_app()
