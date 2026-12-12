"""One private payload, outside any repository, from D061 immutable reviewed files."""

import os
import sys
import base64
import re
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "private"))
from revision import revision
from course import canonical, HOME, check, once

os.umask(0o077)
data = revision()
raw = canonical(data).encode()
page = (HOME / "Etude-Claude.html").read_text()
check(
    base64.b64decode(re.search('<template id="private">(.*?)</template>', page)[1])
    == raw
)
check(
    (HOME / "source.txt").read_bytes()
    == "".join(x["text"] for x in data["blocks"]).encode()
)
target = HOME / "upload.json"
if not target.exists():
    once(target, raw)
check(target.read_bytes() == raw)
print("Révision, octets et version de lecture concordants.")
