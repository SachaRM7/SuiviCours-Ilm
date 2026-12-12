"""Comparatif de revue. Les deux JPEG de chaque planche sont intégrés sans recadrage."""
from pathlib import Path
from reportlab.pdfgen.canvas import Canvas
from reportlab import rl_config
rl_config.useA85 = 0
from reportlab.lib.colors import HexColor

folder = Path(__file__).resolve().parents[1]/'docs/ressources/refonte-v2/design/p05'
from io import BytesIO
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from fontTools.ttLib import TTFont as Source
from fontTools.varLib.instancer import instantiateVariableFont
for name, font, weight in [('Ui','dm-sans',450),('Bold','dm-sans',700),('Display','source-serif-4',550)]:
    face=Source(Path(__file__).parent / 'fonts' / (font+'.woff2'))
    face.flavor=None
    buf=BytesIO()
    instantiateVariableFont(face,{'wght':weight}).save(buf)
    buf.seek(0)
    pdfmetrics.registerFont(TTFont(name,buf))

pages = [
    ('01','Aujourd’hui','Reprendre au passage conservé, ou choisir librement une autre activité.'),
    ('01-editorial','L’autre composition','Le frontispice ramène les autres intentions en tête de liste. Étude écartée.'),
    ('04','Une séance, plusieurs entrées','Le sommaire réunit les supports utilisables, les versions et le guidage facultatif.'),
    ('05','Lire dans les deux sens','Une colonne de lecture, un extrait vocalisé, des outils discrets.'),
    ('08-origin','Approfondir sans perdre le fil','La définition occupe le premier plan sur téléphone et la marge sur ordinateur.'),
    ('05-HC-12','Une nouvelle version arrive','L’ancienne lecture reste en place. La comparaison est volontaire.'),
    ('16','Réviser à sa mesure','La suggestion indique son motif. Les huit formats restent accessibles.'),
    ('17','Un temps pour se souvenir','Le rappel précède toute aide. Le signet est un repère de page.'),
    ('18','Comparer et nuancer','La référence est distincte de l’appréciation de l’étudiant.'),
    ('28','Observer en retrait','La séance à examiner et les traitements en cours ont des statuts séparés.'),
    ('29','Deux séances possibles','La divergence entre titre et créneau est visible avant le choix.'),
    ('29-EXC-09','Une décision dépassée','Aucun choix de rattachement sur un planning devenu obsolète.'),
    ('02','Les modules','Les couvertures deviennent des repères compacts dans la liste mobile.'),
    ('03','Retrouver une séance','Le contexte, les archives et la préparation restent réunis.'),
    ('06','L’original et ses versions','Conserver la source et travailler sur une copie.'),
    ('07','Représenter un lien','Trois notions, deux relations nommées et une alternative textuelle.'),
    ('09-example','Rechercher un terme','Une même requête peut mener au lexique et au texte d’origine.'),
    ('10','Le vocabulaire','Graphie arabe, translittération, sens et occurrence.'),
    ('11','Un carnet personnel','Le recueil est vide tant que personne ne choisit de conserver une fiche.'),
    ('12-active','Les favoris','Un lien vers le passage reste distinct de la connaissance personnelle.'),
    ('13-proposal','La proposition','L’étudiant peut comparer, conserver ou renoncer.'),
    ('14-highlight','Annoter après le cours','Une note est rattachée à un passage et une version.'),
    ('15-guided','Étudier par blocs','Une étape de lecture avec exercice volontaire et sortie libre.'),
    ('17-FE-06','Reconstruire la relation','La sélection explicite permet de répondre au clavier.'),
    ('19-PR-10','Après la séance','Un rappel avec aide est décrit comme tel.'),
    ('20','Une observation située','La période et la notion délimitent la portée des observations.'),
    ('21','Garder la trace','Une réponse ancienne reste liée au texte utilisé.'),
    ('22-CP-04','Une copie partielle','Le texte disponible et le schéma manquant sont distingués.'),
    ('23-EXC-11','Deux versions locales','La comparaison précède toute résolution du conflit.'),
    ('24-custom','Choisir le contenu','Les annotations restent facultatives et identifiées dans l’aperçu.'),
    ('25-exportnotes','Exporter le carnet','Le périmètre personnel est explicite. Aucun fichier réel créé.'),
    ('26','Préserver le patrimoine','Une empreinte absente bloque la restauration.'),
    ('27','Réglages et accès','Le contrôle reste accessible en dehors des cinq destinations.'),
    ('05-night','Lecture de nuit','Adaptation exploratoire de la palette.'),
    ('05-typography','Étude typographique','Noto Sans et Noto Sans Arabic, à comparer avec la quatrième planche.'),
]
c=Canvas(str(folder/'Atlas.pdf'),pagesize=(1350,810),invariant=True)
c.setTitle('Ilm   /   ATLAS   •   Maquettes P05')
for i,(key,title,caption) in enumerate(pages,1):
    def line(x,y,t,font='Ui',size=14,color='#203651'):
        c.setFillColor(HexColor(color))
        c.setFont(font,size)
        c.drawString(x,y,t)
    c.bookmarkPage(key)
    c.addOutlineEntry(title,key)
    c.setFillColor(HexColor('#e8ede7'))
    c.rect(0,0,1350,810,fill=1,stroke=0)
    line(48,756,'I L M    /    A T L A S      +      P 0 5       /       SF-'+key,'Bold',13,'#12616a')
    line(48,702,title,'Display',min(40,560/pdfmetrics.stringWidth(title,'Display',1)))
    line(636,710,caption,'Ui',min(15,660/pdfmetrics.stringWidth(caption,'Ui',1)))
    for w,h,x,dw in [(390,844,48,282),(1440,930,358,944)]:
        c.drawImage(str(folder/f'captures/SF-{key}-{w}.jpg'),x,61,dw,dw*h/w)
        line(x,34,f'{w} × {h}    /    Chromium','Ui',12,'#52647a')
    line(950,34,'Données fictives   •   Étude de conception','Ui',12,'#52647a')
    line(1240,34,f'{i:02} / {len(pages)}','Bold',13)
    c.showPage()
c.save()
