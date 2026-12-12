import logging
from contextlib import closing
from pathlib import Path
import tempfile
import unittest
import time

import jwt
import httpx
from cryptography.hazmat.primitives.asymmetric import rsa
from cryptography.hazmat.primitives.serialization import Encoding, PublicFormat
from demo import local, client, call
from gateway import Lab, server
from signed import Signed
from corpus import sha
import pipeline as p


class SignedTest(unittest.IsolatedAsyncioTestCase):
    async def test_pinned_key_subject_audience_scope_revocation(self):
        logging.disable(logging.CRITICAL)
        private = rsa.generate_private_key(public_exponent=65537, key_size=2048)
        public = private.public_key().public_bytes(
            Encoding.PEM, PublicFormat.SubjectPublicKeyInfo
        )
        profile = Signed(
            "https://issuer.invalid",
            "https://ilm.invalid/mcp",
            public,
            {"test-sub": "dot"},
        )
        folder = Path(tempfile.mkdtemp())

        def app(port):
            lab = Lab(folder, port, profile)
            with closing(p.connect(lab.db)) as db:
                db.execute("INSERT INTO grants VALUES ('dot','read','planned')")
            return server(lab, port)

        def mint(**overrides):
            data = dict(
                iss=profile.issuer,
                aud=profile.audience,
                sub="test-sub",
                exp=int(time.time()) + 300,
                iat=int(time.time()),
                scope="ilm.demo",
                jti="fixture-id",
            )
            return jwt.encode({**data, **overrides}, private, algorithm="RS256")

        async with local(app) as url:
            async with client(url, mint()) as c:
                self.assertEqual(
                    (await call(c, "ilm_status", resource="planned"))["state"],
                    "pending",
                )
                self.assertEqual(
                    (await call(c, "ilm_status", resource="extra"))["state"], "denied"
                )
            with closing(p.connect(folder / "intake.sqlite")) as db:
                db.execute("INSERT INTO revoked VALUES (?)", (sha("fixture-id"),))
            async with httpx.AsyncClient(trust_env=False) as http:
                for token in [
                    mint(),
                    mint(iss="other", jti="a"),
                    mint(aud="other", jti="b"),
                    mint(scope="other", jti="c"),
                    mint(sub="other", jti="d"),
                ]:
                    res = await http.post(
                        url, headers={"Authorization": "Bearer " + token}
                    )
                    self.assertEqual(res.status_code, 401)
