"""Concordance IF2 × CR2 avec les reçus de navigation. Aucun accès distant."""
from pathlib import Path
import hashlib, json, re, subprocess
from fontTools.ttLib import TTFont

base = 'b1b858e38f0c198e04c895780cfbd40051892754'
repo = Path(__file__).resolve().parents[1]
folder = 'docs/ressources/refonte-v2'
out = repo / folder / 'design/p05/ed2'


def git(*args):
    return subprocess.check_output(['git', *args], cwd=repo)


def table(name, pattern):
    data = git('show',base+':'+folder+'/design/P03-F4-'+name+'.md').decode()
    return {r[0]:r[1:] for l in data.splitlines() if l.startswith('| ')
            for r in [[x.strip() for x in l.split('|')[1:-1]]] if re.fullmatch(pattern,r[0])}


def expand(s):
    return {f'{prefix}-{i:02}' for prefix, start, end in re.findall(r'([A-Z]+)-(\d\d)(?:–(\d\d))?', s)
            for i in range(int(start),int(end or start)+1)}


def write(file, rows):
    (out/file).write_text('\n'.join(rows)+'\n')


sf=table('CATALOGUE-IF2',r'SF-\d+')
states=table('ETATS-RECETTE',r'[A-Z]+-\d+')
needs=table('MATRICE-RECETTE',r'B-A\d+')
paths=table('MATRICE-RECETTE',r'(PC|PD|PE|FT)-\d+')
cases=table('MATRICE-RECETTE',r'EX-\d+')
assert list(map(len,[sf,states,needs,paths,cases]))==[29,126,37,66,24]
variants=json.loads((out/'variants.json').read_text())
assert states.keys() <= variants.keys()
logs=[json.loads((out/(b+'.json')).read_text()) for b in ['chromium','webkit']]
assert all(not r['errors'] for r in logs)
links={}
rows=['# Concordance P05 · édition 2','','Chaque fiche reprend l’intention, les sous-vues, le retour et les variantes attendues dans IF2. Besoins et scénarios sont les liens de contrôle CR2 de la surface. Le numéro sans lien indique un rendu contrôlé en géométrie seule par [Chromium](chromium.json) et [WebKit](webkit.json). Les liens indiquent les captures retenues. Statut par défaut de chaque ligne et des autres sous-vues citées dans IF2, maquette témoin, comportement non qualifié. Les approfondissements et reports sont détaillés dans le [tableau des écarts](README.md#écarts-et-preuves). Une variante numérotée montre une surface témoin, les autres surfaces applicables sont rappelées dans la même ligne.','','[Catalogue](../../P03-F4-CATALOGUE-IF2.md) · [CR2](../../P03-F4-MATRICE-RECETTE.md) · [États](../../P03-F4-ETATS-RECETTE.md) · [Parcours](PARCOURS.md) · [Rapport](README.md)']
for key,(title,scope,back,adaptive,journeys,rc) in sf.items():
    n=int(key[-2:])
    related=[k for k,v in needs.items() if key in expand(v[1])]
    linked=sorted({e for k in related for e in expand(needs[k][3])})
    links[key]=expand(journeys)
    group='A' if n in [1,4,5,8,16,17,18,28,29] else 'B' if n in [2,3,6,7,9,10] else 'C' if n<=21 else 'D'
    rows+=['',f'## {key}', '', title, '',f'P05-{group}. {scope}', '',back,'',adaptive,'',
           f"Contrats associés — {', '.join(related)}. {', '.join(linked)}.",'',
           '| Variante | Situation | Périmètre source | Parcours et contrôles | Rendus CSS (px) |','|---|---|---|---|---|']
    for k,label in [('', 'Entrée directe')]+[(k,v[1]) for k,v in variants.items() if v[0]==n]:
        code=key+('-'+k if k else '')
        area,j,control=states[k][2:5] if k in states else (key,journeys,rc)
        assert key in expand(area),(key,k,area)
        links[key].update(expand(j))
        proof=[]
        for w in [390,1440]:
            tag=f'{code}-{w}'
            assert all(tag in r['layouts'] for r in logs)
            target='captures/'+tag+'.jpg'
            proof.append(f'[{w}]({target})' if (out/target).is_file() else str(w))
        rows.append(f"| {k or 'Nominal'} | {label} | {area} | {j} · {control} | {' · '.join(proof)} |")
write('MATRICE.md',rows)
rows=['# Concordance de parcours','','Liens de revue vers les surfaces. Un écran associé ne valide pas le parcours. [Contrats et 35 constats P01](../../P03-F4-MATRICE-RECETTE.md) · [Rapport](README.md).','','| Contrat | Intention | Témoins IF2 |','|---|---|---|']
for k,v in paths.items():
    refs=' '.join(f'[{s}](MATRICE.md#{s.lower()})' for s in sf if k in links[s])
    rows.append(f"| {k} | {v[0]} | {refs or 'Transversal, vérifier la matrice CR2'} |")
rows+=['','## Scénarios de référence','','| Cas | Point à revoir | Exercice partiel dans audit.cjs | Dépendances |','|---|---|---|---|']
for k,v in cases.items():
    found=[s for s in logs[0]['flows'] if s.startswith('EX-') and k[-2:] in s[3:].split('/')]
    if k=='EX-02':found=['arrival']
    assert found and all(x in logs[1]['flows'] for x in found)
    rows.append(f"| {k} | {v[-1]} | {', '.join(found)} | {v[1]} · {v[3]} |")
write('PARCOURS.md',rows)
inventory={}
for file in git('ls-tree','-r','--name-only',base,'AGENTS.md',folder).decode().splitlines():
    if file.endswith(('.md','.html')) and ('missions/' not in file or 'P05-P09-' in file):
        data=git('show',base+':'+file)
        inventory[file]=dict(sha256=hashlib.sha256(data).hexdigest(),lines=len(data.splitlines()),refs=sorted(expand(data.decode())))
(out/'references.json').write_text(json.dumps(inventory,indent=2)+'\n')


def luminance(h):
    x=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return sum(a*(v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4) for a,v in zip([.2126,.7152,.0722],x))


def contrast(a,b):
    v=sorted([luminance(a),luminance(b)])
    return round((v[1]+.05)/(v[0]+.05),2)


rows=['# Contrôles de palette et caractères','','Calcul sRGB sur aplats par concordance.py. Les séparateurs décoratifs ne sont pas des limites de contrôle. Les superpositions avec le panorama doivent être revues à part.']
for fg,bg in [('203651 52647a 12616a 994a2c','f7f6ef fffef9 e4ede7 eeeee3'),('ffffff','12616a 134b54 176674'),('633f2c 12616a','f7e7d6'),('faf5e8 becdd6 92dace efaa80','152737 1e3244 294357')]:
    rows+=['','| Texte | '+' | '.join(bg.split())+' |','|---|'+'---|'*len(bg.split())]
    for f in fg.split():
        rows.append('| '+f+' | '+' | '.join(str(contrast(f,b)) for b in bg.split())+' |')
rows+=['','## Fichiers embarqués et couverture du témoin','','Contrôle cmap hors espaces. La présence d’un glyphe ne valide pas le façonnage.','']
for p in sorted((repo/'atlas-lab/fonts').glob('*.woff2')):
    sample='التَّعْرِيفُ يُبَيِّنُ مَعْنَى الْمَفْهُومِ، وَالْمِثَالُ يُوَضِّحُهُ.' if 'arabic' in p.name else 'ÉèêÎœÀçû Définir l’étude – Méthodologie'
    cmap=TTFont(p).getBestCmap()
    missing=''.join(sorted(set(c for c in sample if ord(c) not in cmap and not c.isspace())))
    rows.append(f'- {p.name} · {p.stat().st_size} octets · {sample} · absents {missing or "aucun"}')
write('CONTROLES.md',rows)
print(len(sf),len(variants),len(paths),len(inventory))
