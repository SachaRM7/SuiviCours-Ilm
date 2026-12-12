"""Generate two public test sheets. Only the fake source reads the transcripts."""

import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).with_name("fixtures")


def sha(text):
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def generate():
    from lesson import RAW

    ROOT.mkdir(exist_ok=True)
    index = {}
    for key in ["planned", "extra"]:
        lines = list(RAW.values())
        if key == "extra":
            lines[1] = lines[1].replace("le mot", "le terme")
            # Deliberately separate transfer stress material from the four teaching units.
            lines[1:1] = [
                f"Repère technique {i:04d} | مِثَالٌ رَقْمُ {i:04d} | é e\u0301 — ١٢٣ · fin {i:04d}"
                for i in range(1, 1025)
            ]
        text = "\n".join(lines)
        (ROOT / f"{key}.txt").write_bytes(text.encode())
        index[key] = dict(
            hash=sha(text),
            bytes=len(text.encode()),
            chars=len(text),
            lines=len(lines),
            segments=[sha(s) for s in lines],
        )
    (ROOT / "manifest.json").write_text(json.dumps(index, indent=2) + "\n")


if __name__ == "__main__":
    generate()
