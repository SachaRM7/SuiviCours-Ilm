"""Offline resource-server profile. No authorization server, key retrieval or network access."""

from dataclasses import dataclass
import jwt

from corpus import sha
from pipeline import one


@dataclass(frozen=True)
class Signed:
    issuer: str
    audience: str
    public_key: bytes
    subjects: dict[str, str]

    def identity(self, db, token):
        try:
            claims = jwt.decode(
                token,
                self.public_key,
                algorithms=["RS256"],
                issuer=self.issuer,
                audience=self.audience,
                options={
                    "require": ["exp", "iat", "jti", "sub", "scope", "aud", "iss"],
                    "strict_aud": True,
                },
            )
        except jwt.InvalidTokenError:
            return None
        if (
            not isinstance(claims["scope"], str)
            or "ilm.demo" not in claims["scope"].split()
        ):
            return None
        if one(db, "SELECT 1 FROM revoked WHERE jti_hash=?", sha(claims["jti"])):
            return None
        return self.subjects.get(claims["sub"])
