"""One replayable transition. B SQLite images are private to the outer C transaction.
Only simulator effects: an interrupted child has no external side effects.
"""
import base64
from contextlib import closing, ExitStack
import json
from pathlib import Path
import sys
import tempfile
import zlib
import im2
import pipeline as p
from link import setup, lines, bind, packet
from transfer import INDEX, Transfer
from corpus import sha

def require(ok):
    if not ok:
        raise ValueError('incompatible transition')

def image(path):
    return base64.b64encode(zlib.compress(path.read_bytes(),1)).decode()

def open_image(stack, path, data):
    if data:
        path.write_bytes(zlib.decompress(base64.b64decode(data)))
    return stack.enter_context(closing(p.connect(path)))

def total(db):
    b=p.budget(db)
    r=p.one(db,"SELECT count(*) n,coalesce(sum(estimate),0) estimates,coalesce(sum(sent),0) effects,coalesce(sum(CASE WHEN actual IS NULL AND sent THEN maximum ELSE 0 END),0) uncertain FROM attempts")
    return dict(b,**dict(r))

def assemble(parts, expected):
    require(len(parts)==2)
    for n,(pos,text) in enumerate(parts):
        require(pos==n and sha(text)==expected[n])
    return "\n".join(text for _,text in parts)

def witness(key,via):
    raw=lines(key)
    require(via in ("creation","collage","audio","support","dot","revision"))
    if via=="audio":
        parts=["\n".join(raw[:2]),"\n".join(raw[2:])]
        raw=assemble(list(enumerate(parts)),[sha(t) for t in parts]).split("\n")
    if via in ("collage","support"):
        # Pre-filled transfer only. No path, microphone or user supplied bytes.
        data="\n".join(raw).encode()
        require(sha(data.decode())==INDEX["planned"]["hash"])
        raw=data.decode().split("\n")
    return raw

def transfer(db,j,mode):
    key=j["source"]
    ref=INDEX[key]
    src=witness(key,j["via"])
    start=j["received"]
    prior=list(db.execute("SELECT pos,text FROM chunks WHERE resource=? AND pos<? ORDER BY pos",(key,start)))
    require([(r[0],r[1]) for r in prior]==list(enumerate(src[:start])))
    for i in range(start,len(src),32):
        block=src[i:i+32]
        r=Transfer().action(db,'worker','upload',key,i,block)
        require(r["state"]=="verified")
        saved=list(db.execute("SELECT pos,text FROM chunks WHERE resource=? AND pos>=? AND pos<? ORDER BY pos",(key,i,i+len(block))))
        require([(row[0],row[1]) for row in saved]==list(enumerate(block,i)))
        j["received"]=r["next"]
        j["pages"]+=1
        if start==0 and len(src)>32:
            return 'receiving'
    rows=list(db.execute("SELECT pos,text FROM chunks WHERE resource=? ORDER BY pos",(key,)))
    require([r[0] for r in rows]==list(range(ref["lines"])))
    text="\n".join(r[1] for r in rows)
    require(sha(text)==ref["hash"] and len(text.encode())==ref['bytes'])
    if j["revision"]==2:
        require(key=="planned" and p.one(db,"SELECT hash FROM inbox WHERE source=? AND rev=1",key)[0]==ref["hash"])
        text=text.replace("le mot","le terme")
        require(sha(text)=="98619886465d828b835f0480986a8374490f70a60c55efabbc5732d492b04609")
    j.update(hash=sha(text),size=len(text.encode()))
    from types import SimpleNamespace
    session=SimpleNamespace(event='E1' if key=='planned' else 'E2',teacher='T',modules=['M'],distinct=True)
    if mode=='ambiguous' and key=='extra':
        session.modules=['M','N']
    if j["revision"]==1:
        receipt=im2.ingest(db,key,text,session)
        j["id"]=receipt["item"]
    else:
        cur=db.execute("""INSERT INTO inbox(source,rev,event,teacher,candidates,distinct_event,original,hash,state)
        VALUES ('planned',2,'E1','T','["M"]',1,?,?,'stored')""",(text,sha(text)))
        j["id"]=cur.lastrowid
    return "stored"

def transition(gate,db,folder,d,j,m):
    state=j["phase"]
    fault=j["fault"]
    if state=="detected" or state=="receiving":
        with p.tx(gate):
            return transfer(gate,j,d["mode"])
    if state in ("stored","chosen"):
        with p.tx(gate):
            r=im2.route(gate,j["id"],"worker","M" if state=="chosen" else None)
            if r["state"]=="held":
                j["reason"]=r["reason"]
                return "decision"
            require(r["state"]=="queued" and r["course"]==("M1" if j["source"]=="planned" else "M3"))
            j.update(course=r["course"],receipt="queued",reason="")
            return "queued"

    if state=="queued":
        with p.tx(gate):
            require(gate.execute("UPDATE jobs SET state='running',draft=0 WHERE id=? AND state='ready'",(j['id'],)).rowcount==1)
    bind(gate,folder/'gate',db,j["id"])
    db.execute("UPDATE budget SET cap=?",(m["available"],))
    if state in ("queued","resume"):
        limit=p.budget(db)
        if limit["actual"]+limit["held"]>limit["cap"]:
            return "ceiling"
        # Pilot the first product across independent commit boundaries.
        if not p.active(db,"area","correction"):
            i=p.reserve(db,"area","correction",2,3,retry=state=="resume")
            if i=="ceiling":return "ceiling"
            require(type(i) is int)
            j["attempt"]=i
            return "reserved"
        return "building"
    if state=="release":
        require(p.send(db,j["attempt"],fail_before=True)=="not_sent")
        return "cancelled"
    if state=="reserved":
        if fault=="429":
            p.send(db,j["attempt"],fail_before=True)
            j.update(fault="",reason="429 · non envoyé")
            return "not_sent"
        return p.send(db,j["attempt"])
    if state in ("uncertain","reconciling"):
        if fault=="timeout" and state!="reconciling":
            return "unknown"
        if m["available"] < p.budget(db)["held"]+p.budget(db)["actual"]:
            return "unknown"
        require(p.receive(db,j["attempt"],2)=="accepted")
        return "building"
    if state=="building":
        faults={}
        if fault=="cut":
            faults[("area","graphic")]=lambda raw:raw.replace("Convertir les deux longueurs dans la même unité avant le calcul.","")
        trace=p.produce(db,retry=[("area","graphic")],faults=faults)
        if "ceiling" in trace.values():
            return "ceiling"
        if "invalid" in trace.values():
            j.update(fault="",reason="condition absente")
            return "invalid"
        require(set(trace.values())=={"accepted"})
        gate.execute("UPDATE jobs SET state='done' WHERE id=?",(j["id"],))
        j["completed"]=True
        return "done"
    if state in ("done","recheck"):
        require(p.budget(db)["actual"]+p.budget(db)["held"]<=m["available"])
        result=packet(db,m["account"],m["epoch"])
        require(result and result["original"]["hash"]==j["hash"])
        j["packet"]=result
        return "published"
    raise ValueError("state")

def run(folder,m):
    d,j=m["gate"],m["job"]
    with ExitStack() as stack:
        gate=open_image(stack,folder/'gate',d.get("blob"))
        if not d.get("blob"):
            setup(gate)
        db=open_image(stack,folder/'work',j.get("blob"))
        j["phase"]=transition(gate,db,folder,d,j,m)
        active=p.one(db,"SELECT 1 FROM sqlite_master WHERE name='attempts'")
        if active:
            j["cost"]=total(db)
    if active:
        j["blob"]=image(folder/'work')
    return dict(gate=image(folder/'gate'),job=j)

if __name__=="__main__":
    with tempfile.TemporaryDirectory() as t:
        print(json.dumps(run(Path(t),json.load(sys.stdin)),ensure_ascii=False))
