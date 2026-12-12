from pathlib import Path
import base64, json, hashlib, subprocess, xml.etree.ElementTree as ET
from fontTools.ttLib import TTFont
subprocess.run(['node','catalogue.cjs'],check=True)
def js(o):return json.dumps(o,ensure_ascii=False).replace('</','<\\/')
def encoded(p):return base64.b64encode(Path(p).read_bytes()).decode()
assets=json.loads(Path('art/manifest.json').read_text())
fonts=[];css=''
for p in sorted(Path('fonts').glob('*.woff2')):
    assert 'Open Font License, Version 1.1' in p.with_suffix('.txt').read_text()
    font=TTFont(p)
    axis=next(a for a in font['fvar'].axes if a.axisTag=='wght')
    fonts.append(dict(id=p.stem,file=str(p),notice=str(p.with_suffix('.txt')),license='SIL OFL 1.1',name=font['name'].getDebugName(1),weight=[axis.minValue,axis.maxValue],sha256=hashlib.sha256(p.read_bytes()).hexdigest(),bytes=p.stat().st_size,origin='Fontsource · ED2',usage='SF-01–29 · français, arabe, essai Noto Sans',restriction='Conserver auteur et licence. Aucun choix de production.'))
    css+=f'@font-face{{font-family:{p.stem};src:url(data:font/woff2;base64,{encoded(p)});font-weight:{axis.minValue} {axis.maxValue}}}'
Path('art/fonts.json').write_text(json.dumps(fonts,ensure_ascii=False,indent=2)+'\n')
for a in assets:
    tree=ET.parse(a['file'])
    assert all(not e.tag.endswith(('script','image','foreignObject')) for e in tree.iter())
    a['svg']=Path(a['file']).read_text()
def meta(f):return json.loads(Path(f+'.json').read_text()) if Path(f+'.json').exists() else {}
data=dict(assets=assets,fonts=fonts,system=meta("system"),moves=meta("moves"),journeys=meta("journeys"))
Path('Atelier.html').write_text('<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Ilm · Atelier ATLAS</title><style>'+css+Path('atelier.css').read_text()+'</style><body><header></header><main></main><dialog></dialog><script>'+Path('index.js').read_text()+';const data='+js(data)+';const page64="'+encoded('Ilm.html')+'";'+Path('atelier.js').read_text()+'</script></body></html>')
