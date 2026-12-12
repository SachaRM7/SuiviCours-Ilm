"""Private B -> C handoff. The full graph never leaves the local authority."""
import json
from pathlib import Path
import pipeline as p
import lesson as L
from corpus import sha, ROOT
from transfer import INDEX, Transfer

def setup(db):
    db.executescript(Path(__file__).with_name('import.sql').read_text())
    db.executemany("INSERT INTO grants VALUES ('worker','commit',?)", [(s,) for s in INDEX])

def lines(source):
    return (ROOT/(source+'.txt')).read_bytes().decode().split('\n')

def bind(gate,path,db,item):
    row = p.one(gate, "SELECT i.*,j.owner FROM inbox i JOIN jobs j ON i.id=j.id WHERE i.id=?",item)
    p.bind(db,dict(row,gate=str(path)))

def packet(db, account, epoch):
    original=json.loads(p.one(db,"SELECT body FROM original")[0])
    snap=p.publish(db)
    if not snap['supports']:
        return None
    release=L.fingerprint(snap)
    assert p.one(db,"SELECT snapshot FROM releases WHERE id=?",release)[0]==L.canonical(snap)
    meta=p.one(db,"SELECT i.event,i.teacher,c.module,c.number FROM gate.inbox i JOIN gate.courses c ON c.id=i.course WHERE i.id=?", original['item'])
    for k,f in snap['supports'].items():
        for x in f['parts']:
            a=p.attempt(db,x['attempt'])
            req=p.request_for(db,a['unit'],k)
            if (a['state']!='accepted' or not p.permitted(db,a) or
                L.validate(req,a['response'])!=x['result'] or
                L.fingerprint(x['result'])!=x['digest']):
                raise ValueError('incompatible product')
    return dict(account=account,epoch=epoch,original=original,meta=dict(meta),snapshot=snap,release=release)

def fixture(folder,account,epoch,source):
    from contextlib import closing
    path=folder/'gate'
    with closing(p.connect(path)) as g,closing(p.connect(folder/'job')) as db:
        setup(g)
        chunks=lines(source)
        with p.tx(g):
            for i in range(0,len(chunks),32):
                assert Transfer().action(g,'worker','upload',source,i,chunks[i:i+32])['state']=='verified'
            job=Transfer().action(g,'worker','commit',source,0,None)
            g.execute("UPDATE jobs SET state='running',draft=0")
        bind(g,path,db,job['item'])
        p.produce(db)
        return packet(db,account,epoch)

if __name__=="__main__":
    import sys,tempfile
    with tempfile.TemporaryDirectory() as d:
        print(L.canonical(fixture(Path(d),*json.load(sys.stdin))))
