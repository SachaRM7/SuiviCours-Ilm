"""Isolated museum/1 receipt. Never attach a museum passage to a different source."""
import json
from source import Authority, REQUEST, ROOT, RESULT, HIT, PAGE
from projection import Lab

def inspect():
    a=Authority(write=True,opinion='differs')
    lab=Lab(a)
    results=[]
    for hits,page in [(dict(RESULT,hits=[]),None),(dict(RESULT,hits=[],outcome="timeout"),None),(RESULT,None),(RESULT,PAGE)]:
        snap=lab.check(ROOT,request=REQUEST,result=hits,page=page)
        assert not snap["religiousVerification"]
        assert lab.project(snap,"P10-D",needs_external=True)["status"]=="deferred"
        results.append(snap["documentary"]["reason"])
    for op,n in [("withdraw",1),("restore",2)]:
        a.change(dict(synthetic=True,schema="ilm.recheck/1",operation=op,key=op,expected=n))
        try: lab.project(snap,"P10-D")
        except ValueError: pass
        else: raise AssertionError("reactivated receipt")
    return dict(reasons=results,opinion=snap["opinion"],religiousVerification=False,admission="teacher_only")

if __name__=="__main__":
    print(json.dumps(inspect()))
