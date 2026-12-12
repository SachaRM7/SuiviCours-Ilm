"""Optional persistent MCP for inspection. Never binds beyond IPv4 loopback."""

import logging
from pathlib import Path
import tempfile
import uvicorn

from gateway import Lab, server, INDEX

if __name__ == "__main__":
    logging.disable(logging.CRITICAL)
    folder = Path(tempfile.mkdtemp(prefix="ilm-inspect-"))
    lab = Lab(folder, 18473)
    credential = folder / "bearer"
    credential.touch(mode=0o600)
    credential.write_text(lab.issue("inspector", INDEX))
    print("Loopback:", lab.url, " | 10 min credential file:", credential, flush=True)
    uvicorn.run(
        server(lab, 18473),
        host="127.0.0.1",
        port=18473,
        ws="none",
        proxy_headers=False,
        access_log=False,
        log_config=None,
    )
