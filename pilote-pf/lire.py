"""Entrée locale. Aucune option d'import, d'identité ou de chemin."""
import os
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
import isolation


def main():
    if len(sys.argv) != 1:
        return 2
    temp = isolation.prepare()
    try:
        from reader import create
        app, window = create()
        return app.exec_()
    finally:
        os.rmdir(temp)


if __name__ == '__main__':
    try:
        sys.exit(main())
    except Exception:
        sys.exit("Ouverture refusée. Vérifier les prérequis locaux P-F.")
