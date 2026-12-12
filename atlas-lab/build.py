"""Compile an offline review edition. No runtime framework or remote assets."""
import json,base64,re
from pathlib import Path
src=Path(__file__).resolve().parent
design=src.parent/'docs/ressources/refonte-v2/design'
def read(p):return (src/p).read_text()
def rows(prefix):
    lines=next(design.glob('P03-F4-'+prefix+'*.md')).read_text().splitlines()
    return [[x.strip() for x in l.split('|')[1:-1]] for l in lines if re.match(r'^\| [A-Z]+-\d\d ',l)]
states={r[0]:r[1] for r in rows("ETATS")}
sf=[r[1].split(' :')[0] for r in rows("CATALOGUE")]
assert len(states)==126 and len(sf)==29
fonts=''
licenses=''
for p in sorted(src.glob('fonts/*.woff2')):
    fonts+='@font-face{font-family:"'+p.stem+'";src:url(data:font/woff2;base64,'+base64.b64encode(p.read_bytes()).decode()+');font-weight:100 900;}'
    licenses+='\n'+p.stem+'\n'+p.with_suffix('.txt').read_text()
css=fonts+read("roles.css")+read("style.css").replace("col.svg","data:image/svg+xml;base64,"+base64.b64encode((src/"art/col.svg").read_bytes()).decode())
css+=read("edition.css")+read("finition.css")
data={}
for line in read("states.txt").splitlines():
    if line.isalpha(): prefix=line; i=0;continue
    i+=1
    data[f"{prefix}-{i:02}"]=line.split("|")
assert data.keys()==states.keys(),data.keys()^states.keys()
payload=json.dumps(dict(states=states,sf=sf,data=data),ensure_ascii=False)
js='const motionSpec='+read('moves.json')+';const ref='+payload+';\n'+'\n'.join(read(f+'.js') for f in ['icons','engrave','views','library','study','personal','manage','scenes','edition','routes','motion','app'])
(src/'Ilm.html').write_text(f"""<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline';style-src 'unsafe-inline';img-src data:;font-src data:"><title>Ilm · Atlas | Maquette sur données fictives</title><style>{css}</style><body><div id="app"></div><dialog id="lab" aria-label="Galerie"></dialog><div role="status" id="toast"></div><script>{js}</script><!--{licenses.replace('--','—')}--></body></html>""")
