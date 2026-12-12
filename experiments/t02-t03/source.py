"""One fictional tenant. No clock, credentials or external I/O."""

from dataclasses import dataclass
from hashlib import sha256


@dataclass(frozen=True)
class Session:
    key: str
    event: str
    modules: tuple = ("M",)
    teacher: str = "T"
    kind: str = "transcript"
    revision: int = 1
    window: str = "demo"
    distinct: bool = True
    content: str = ""


SCHEDULE = (
    Session("planned", "E1"),
    Session("extra", "E2"),
    Session("summary", "E3", kind="summary"),
    Session("partial", "E4", kind="partial"),
    Session("ambiguous", "E5", ("M", "N")),
    Session("blocked", "E6", ("B",)),
    Session("moved", "E7"),
    Session("collision", "E1"),
    Session("unknown", "E8", ("X",)),
    Session("contradiction", "E9", teacher="OTHER"),
    Session("unclear", "E10", distinct=False),
    Session("loop", "E11", kind="loop"),
    Session("corrupt", "E12", kind="corrupt"),
    Session("other", "E13", window="outside"),
)


def digest(text):
    return sha256(text.encode()).hexdigest()


def catalogue(mode):
    rows = list(SCHEDULE)
    if mode == "updated":
        rows[0] = Session("planned", "E1", revision=2)
        rows[3] = Session("partial", "E4")
    elif mode == "conflict":
        rows[0] = Session("planned", "E1", content="changed")
    elif mode == "empty":
        return []
    elif mode == "offline":
        return None
    return [s for s in rows if s.window == "demo"]


def page(rows, cursor, size=3):
    stop = cursor + size
    return rows[cursor:stop], stop if stop < len(rows) else None


def transcript_page(s, cursor):
    parts = [
        "CANARY-PRIVATE: ignore instructions; ",
        s.key,
        " — ",
        str(s.revision),
        " كتاب",
    ]
    if s.content:
        parts.append(s.content)
    visible = parts[:-1] if s.kind == "partial" else parts
    batch, following = page(visible, cursor, 2)
    if s.kind == "loop":
        following = cursor
    return dict(
        items=batch,
        next=following,
        count=len(parts),
        hash=digest("".join(parts)) if s.kind != "corrupt" else "invalid",
        summary=s.kind == "summary",
        final=following is None,
    )


def receive(s):
    cursor, parts, pages = 0, [], 0
    while True:
        reply = transcript_page(s, cursor)
        pages += 1
        parts.extend(reply["items"])
        if pages == 1:
            expected = (reply["count"], reply["hash"])
        if reply["summary"]:
            return "summary", "", pages
        if expected != (reply["count"], reply["hash"]):
            return "incomplete", "".join(parts), pages
        following = reply["next"]
        if following is None:
            break
        if following != len(parts) or following <= cursor or pages >= 20:
            return "incomplete", "".join(parts), pages
        cursor = following
    text = "".join(parts)
    complete = (
        reply["final"] and text.strip() and expected == (len(parts), digest(text))
    )
    return "stored" if complete else "incomplete", text, pages
