"""Run from this directory. Block network primitives before loading the adapter."""
import sys


def protect():
    denied = []
    def hook(event, args):
        if event.startswith("socket."):
            denied.append(event)
            raise PermissionError("offline")
    sys.addaudithook(hook)
    return denied


if __name__ == "__main__":
    denied = protect()
    import unittest
    from pathlib import Path

    suite = unittest.defaultTestLoader.discover(str(Path(__file__).resolve().parent))
    if not suite.countTestCases():
        raise SystemExit("empty suite")
    result = unittest.TextTestRunner(verbosity=2).run(suite)
    print("socket audit events:", len(denied))
    sys.exit(0 if result.wasSuccessful() and not denied else 1)
