"""Concordance IF2 × CR2 avec les reçus de navigation. Aucun accès distant."""
from pathlib import Path
import hashlib, json, re, subprocess
from fontTools.ttLib import TTFont

base = 'e7a9bdadc93d093967d3d2bb5e85dbdc2c3b3bd0'
repo = Path(__file__).resolve().parents[1]
folder = 'docs/ressources/refonte-v2'
out = repo / folder / 'design/atlas/tests'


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
rows=['# Concordance P09 · ATLAS','','Chaque fiche reprend l’intention, les sous-vues, le retour et les variantes attendues dans IF2. Besoins et scénarios sont les liens de contrôle CR2 de la surface. Le numéro sans lien indique un rendu contrôlé en géométrie seule par [Chromium](chromium.json) et [WebKit](webkit.json). Les liens indiquent les captures retenues. Statut par défaut de chaque ligne et des autres sous-vues citées dans IF2, maquette témoin, comportement non qualifié. Les approfondissements et reports sont détaillés dans le [tableau des écarts](../README.md). Une variante numérotée montre une surface témoin, les autres surfaces applicables sont rappelées dans la même ligne.','','[Catalogue](../../P03-F4-CATALOGUE-IF2.md) · [CR2](../../P03-F4-MATRICE-RECETTE.md) · [États](../../P03-F4-ETATS-RECETTE.md) · [Parcours](PARCOURS.md) · [Rapport](../README.md)']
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
rows=['# Concordance de parcours','','Voir aussi les [66 trajets exécutés](RECETTE.md). Liens de revue vers les surfaces. Un écran associé ne valide pas le parcours. [Contrats et 35 constats P01](../../P03-F4-MATRICE-RECETTE.md) · [Rapport](../README.md).','','| Contrat | Intention | Témoins IF2 |','|---|---|---|']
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
    if file.endswith(('.md','.html')):
        data=git('show',base+':'+file)
        inventory[file]=dict(sha256=hashlib.sha256(data).hexdigest(),lines=len(data.splitlines()),refs=sorted(expand(data.decode())))
(out/'references.json').write_text(json.dumps(inventory,indent=2)+'\n')


from PIL import Image,ImageChops,ImageStat
import sys
commit=git('rev-parse',sys.argv[1]+'^{commit}').decode().strip()
def dump(name,obj):
    (out/name).write_text(json.dumps(obj,ensure_ascii=False,indent=2)+'\n')
def load(name):
    return json.loads((out/name).read_text())
def hashfiles(rev,areas):
    files=git('ls-tree','-r','--name-only',rev,*areas).decode().splitlines()
    return {f:hashlib.sha256(git('show',rev+':'+f)).hexdigest() for f in files}
archive={}
for tag,rev in [('ED1','3bfe4fb12176af62ce49fa3ecf5d090899adf7af'),('ED2','330d9de914a9bf9f526dc9dcbfa85dfcd72e411a'),('P09',commit)]:
    archive[tag]=dict(commit=rev,files=hashfiles(rev,['atlas-lab',folder+'/design/'+('atlas' if tag=='P09' else 'p05')]))
dump('empreintes.json',archive)
assert all(hashlib.sha256((repo/p).read_bytes()).hexdigest()==h for p,h in archive['P09']['files'].items())
delta={}
for p in sorted((out/'captures').glob('*.jpg')):
    x,y=[Image.open(f) for f in (p,out.parents[1]/'p05/ed2/captures'/p.name)]
    diff=ImageChops.difference(x,y)
    delta[p.name]=dict(viewport=x.size,bounds=diff.getbbox(),meanRGB=ImageStat.Stat(diff).mean)
dump('comparaison.json',delta)
active=[]
for s in sf:
    n=int(s[-2:])
    src='views' if n in [1,4,5,8] else 'library' if n in [2,3,6,7,9,10] else 'personal' if n in [11,12,13,14,15,19,20,21] else 'study' if n in [16,17,18,28,29] else 'manage'
    for k in ['']+[k for k,v in variants.items() if v[0]==n]:
        code=s+('-'+k if k else '')
        active.append(dict(code=code,version=commit,source=[src+'.js','app.js','edition.js','routes.js','scenes.js','states.txt','style.css','edition.css','finition.css'],render='Ilm.html?sf='+str(n)+'&state='+k,proof={r['engine']:[w for w in [320,390,430,844,1024,1280,1440] if code+'-'+str(w) in r['layouts']] for r in logs},witness=[name for name in delta if name.rsplit('-',1)[0]==code]))
dump('index-actif.json',active)
rc=table('MATRICE-RECETTE',r'RC-\d+')
assert len(rc)==9
runs=[load(engine+'-paths.json') for engine in ['chromium','webkit']]
for r in runs:
    assert not r['errors'] and all(i['ok'] for i in r['results'])
    assert list(paths)==[i['id'] for i in r['results']]
assert runs[0]['results']==runs[1]['results']
rows=['# Recette P09 · gestes réellement joués','','[Chromium](chromium-paths.json) · [WebKit](webkit-paths.json) · [Objectifs CR2 et surfaces](PARCOURS.md) · [Source de test](../../../../../../atlas-lab/paths.cjs).','','Statut des lignes ci-dessous, test simulé réussi sur les deux moteurs, limité au chemin et à l’assertion indiqués. Les nombres dans les colonnes de départ et de fin sont les SF. Les étapes sont les commandes data-act du laboratoire. @ désigne un champ, avec espaces codés par des tirets bas. Les conditions exactes sont enregistrées dans les deux reçus. Après le point • figure la frontière non exécutée, à revoir au jalon indiqué. Toute autre branche reste à éprouver à P09 puis P12.','','| ID | Départ | Séquence | Fin | Objet et limite |','|---|---|---|---|---|']
for r in runs[0]['results']:
    rows.append('| {id} | {scene} | `{steps}` | {end} | {scope} |'.format(**r))
rows+=['','## Les 24 exercices de référence','','Voir [la correspondance avec audit.cjs](PARCOURS.md) et les contrôles complémentaires de [depth.cjs](chromium-depth.json). Les observations ci-dessous sont partielles.','','| EX | Contrôle du laboratoire | Reste à vérifier |','|---|---|---|']
ex=[
('Prochaine date, absence et relecture','T02 calendrier réel'),
('Arrivée, sélection et nœud conservés','T03 livraison et notification'),
('Lecture mixte, détail et annotation','P09/P12 confort physique'),
('Graphies, terme et requête restaurée','P12 recherche à grande échelle'),
('Choix erroné et contestation','T07 recommandation et annulation'),
('Retour v1 et rapprochement explicite de copie','T08 ancres réelles'),
('Coûts, montant inconnu et pause','T04 crédits et autorisation'),
('États représentés, texte non vide uniquement','P12 lenteur et réseau'),
('Taille, focus, gestes à la souris','P09/P12 VoiceOver et plusieurs appareils'),
('Archive distincte de la restauration et aperçus PC-15/16','T01 et P12 fichiers'),
('Alternative, guidage et sortie','T06 diagramme réel'),
('Absence de commande obligatoire avant la séance','Écoute hors Ilm non applicable ici, T02 pour la suite'),
('K2, origine, retraits et K3 séparé','T04 assistance réelle'),
('Premier contact représenté, accès libre PD-09/10','T07 adaptation'),
('Extrait sans partie différée','T04 publication effective'),
('Abstention et revalidation PE-14','T03 décision concurrente'),
('Ancienne version conservée et retour tardif PE-16','T04/T08 requalification effective'),
('Cours clair accessible sans référence','T04 qualité de restitution'),
('Recherche infructueuse visible, enseignement accessible','T04 preuve externe'),
('Dérivés absents, original consultable','T04 isolation de toutes les dépendances'),
('Copies, révocation simulée et consultation','T08/P12 ouverture froide'),
('Accusé, contributions et troisième copie','T08 conflits réels et déduplication'),
('Aperçu propre, options, échec et export fictif','P12 PDF, SVG, confidentialité réelle'),
('Empreinte manquante et restauration verrouillée','T01/D016 sauvegarde privée interdite ici')]
for i,(a,b) in enumerate(ex,1):rows.append(f'| EX-{i:02} | {a} | {b} |')
rows+=['','## Contrats maintenus','','[CR2 de référence](../../P03-F4-MATRICE-RECETTE.md). Les réserves D016 restent entières.','','| Besoin | Groupe | Scénarios | Parcours |','|---|---|---|---|']
for k,v in needs.items():rows.append(f'| {k} | {v[2]} | {v[3]} | {v[4]} |')
refpath=repo/folder/'design/P03-F4-MATRICE-RECETTE.md'
lines=refpath.read_text().splitlines()
for name,pattern in [('Groupes','RC-'),('Familles jouées dans audit.cjs','FE-'),('Constats P01 à maintenir','A-')]:
    content=[l for l in lines if l.startswith('| '+pattern)]
    if pattern=='A-':
        nums=[int(n) for l in content for n in re.findall(r'\d+',l.split(' —')[0])]
        assert sorted(nums)==list(range(1,36))
    if pattern=='FE-':assert len(content)==8
    idx=lines.index(content[0])
    rows+=['','### '+name,'',*lines[idx-2:idx],*content]
write('RECETTE.md',rows)
print(len(active),len(paths),len(ex),len(inventory))
