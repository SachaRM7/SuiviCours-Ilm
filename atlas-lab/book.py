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
    subset=instantiateVariableFont(face,{'wght':weight})
    subset.recalcTimestamp=False
    subset.save(buf)
    buf.seek(0)
    pdfmetrics.registerFont(TTFont(name,buf))

from reportlab.lib.utils import ImageReader
from reportlab.lib.utils import simpleSplit
import subprocess
repo=Path(__file__).resolve().parents[1]
baseline='3bfe4fb12176af62ce49fa3ecf5d090899adf7af'
dest=folder/'ed2'
pages=[
('01','Quatre façons de commencer','Le panorama garde sa place. Réviser, préparer et découvrir passent avant la liste, à portée de main.'),
('04-CPUB-09','Distinguer le texte de sa portée','La partie 2 peut être lue. Les deux autres restent à l’écart, chacune avec son motif. Le détail explique cette limite.'),
('04-GP-10','Continuer sans le schéma','Le texte est disponible en entier. Le complément et le visuel portent leur propre état, sans commande d’ouverture.'),
('05-HC-12','Lire sans changer de version','Le repère v1 reste près du texte. Ouvrir les versions permet de comparer et de choisir quand passer à la v2.'),
('17-FE-06','Reconstruire deux relations','Deux verbes à choisir, une cible commune. Une vue linéaire et le clavier permettent de travailler les mêmes liens.'),
('23-EXC-11','Préserver deux contributions','Chaque note mène à sa version du cours. Une troisième formulation peut être conservée à part dans la démo.'),
('28-CT-10','Circonscrire une suspension','Le plafond concerne la source 09. La lecture de la séance 04 reste proposée près de la limite et des coûts.'),
('02','Parcourir une bibliothèque','Trois modules en cours, deux à venir et deux terminés. Les motifs et les titres distinguent les entrées.')]
ink='#203651'
sea='#12616a'
rust='#994a2c'
muted='#52647a'
c=Canvas(str(dest/'Atlas-ED2.pdf'),invariant=1)
c.setTitle("Ilm   /   ATLAS   ·   P05-E   /   Deuxième édition")
def label(x,y,t,font='Ui',size=13,col=ink):
    c.setFillColor(HexColor(col));c.setFont(font,size);c.drawString(x,y,t)
def start(n,code,title,desc,w=720,h=940):
    c.setPageSize((w,h))
    c.setFillColor(HexColor('#f7f6ef'));c.rect(0,0,w,h,fill=1,stroke=0)
    c.setStrokeColor(HexColor('#bec9c8'));c.line(36,h-58,w-36,h-58)
    label(36,h-40,'ILM     /     ATLAS      +      P05-E     ·     02','Bold',13,sea)
    label(w-226,h-40,code,'Bold',13,rust)
    label(36,h-107,title,'Display',31)
    for i,line in enumerate(simpleSplit(desc,'Ui',14,w-72)):
        label(36,h-135-19*i,line,'Ui',14,muted)
    label(36,24,'DONNÉES FICTIVES     /     CHROMIUM      ·      MAQUETTES SOUMISES À REVUE','Bold',10,muted)
    label(w-83,24,'%02d   /   09'%n,'Bold',11,sea)
def show(key,x,y,w,h,old=False):
    name='captures/SF-'+key+'.jpg'
    data=subprocess.check_output(['git','show',baseline+':'+str(folder.relative_to(repo)/name)],cwd=repo) if old else (dest/name).read_bytes()
    pic=ImageReader(BytesIO(data))
    a,b=pic.getSize()
    scale=min(w/a,h/b)
    u,v=x+(w-a*scale)/2,y+h-b*scale
    c.drawImage(pic,u,v,width=a*scale,height=b*scale)
    c.setStrokeColor(HexColor('#ccd4cf'));c.rect(u,v,a*scale,b*scale)
for n,(id,title,desc) in enumerate(pages,1):
    wide=id=='02'
    px=1440 if wide else 390
    w,h=(1560,735) if wide else (720,940)
    start(n,'SF-'+id+'     /     '+str(px)+' px',title,desc,w,h)
    col=(w-96)/2
    for i,t in enumerate(['01     /     AVANT','02     /     APRÈS']):
        x=36+i*(col+24)
        label(x,h-188,t,'Bold',12,rust if not i else sea)
        show(id+'-'+str(px),x,48,col,h-250,i==0)
    c.showPage()
start(9,'SF-01    +    SF-05','Aux limites de la page','À gauche, le titre long sur deux formats. À droite, le lecteur réglé sur 30 px, avec un passage vocalisé et le focus dans la barre fixe.',1142,970)
for key,x,w,h,t in [('01-panolong-320',36,312,568,'320 × 568   /   ACCUEIL'),('01-panolong-430',380,382,932,'430 × 932   /   ACCUEIL'),('05-30px-320',794,312,568,'320 × 568   /   LECTURE')]:
    label(x,796,t,'Bold',13,sea)
    show(key,x,60,w,720)
c.showPage()
c.save()
