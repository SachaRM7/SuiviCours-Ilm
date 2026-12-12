"""Private laboratory snapshots and closed consumer simulations, no integration."""
from copy import deepcopy

from source import digest, REQUEST, RESULT, PAGE, investigate


class Lab:
    def __init__(self, authority):
        self.authority = authority
        self._snapshots = []

    def check(self, parent, *, request=None, result=None, page=None):
        data = self.authority.evaluate(parent, request=request, result=result, page=page)
        snapshot = dict(data, sequence=len(self._snapshots) + 1)
        self._snapshots.append(snapshot)
        return deepcopy(snapshot)

    def history(self):
        self.authority.history()  # same access guard
        return deepcopy(self._snapshots)

    def project(self, snapshot, surface, *, needs_external=False):
        if surface not in ("T06", "T07", "P10-D") or type(needs_external) is not bool:
            raise ValueError("policy")
        self.authority.resolve(snapshot["parent"])
        if not self._snapshots or digest(snapshot) != digest(self._snapshots[-1]):
            raise ValueError("obsolete_or_tampered")
        # A separable explanation can stand alone. Never drop a required condition.
        if needs_external:
            return dict(status="deferred", reason="no_real_evidence")
        return dict(status="available", parent=deepcopy(snapshot["parent"]),
                    passage=snapshot["passage"], scope="teacher_only",
                    omitted="independent_ai", synthetic=True)

    def compare_for_audit(self, snapshot):
        """Lab-only comparison. Never used as an authorization to publish."""
        self.project(snapshot, "P10-D")
        proof = snapshot["documentary"]
        if not proof:
            return "unspecified"
        expected = investigate(dict(REQUEST, parent=snapshot["parent"]), RESULT, PAGE)
        return "simulated_match" if digest(proof) == digest(expected) else "withheld"
