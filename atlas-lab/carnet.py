"""Carnet de revue ATLAS. Rendus issus des tests, sans recadrage."""
from pathlib import Path
from reportlab.pdfgen.canvas import Canvas
from reportlab import rl_config
rl_config.useA85 = 0
from reportlab.lib.colors import HexColor

folder = Path(__file__).resolve().parents[1]/'docs/ressources/refonte-v2/design/atlas'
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
W,H=860,680
c=Canvas(str(folder/'Atlas-revue.pdf'),pagesize=(W,H),invariant=True)
c.setTitle("ATLAS  /  L’étude en mouvement   •   P06 à P09")
ink,sea,rust,paper='#203651','#12616a','#994a2c','#f7f6ef'
def line(x,y,s,font='Ui',size=13,color=ink):
    c.setFillColor(HexColor(color))
    c.setFont(font,size)
    c.drawString(x,y,s)
def frame(i,phase,title,body,pics):
    c.setFillColor(HexColor(paper))
    c.rect(0,0,W,H,fill=1,stroke=0)
    line(32,643,"ILM     /     ATLAS      +      "+phase,'Bold',12,sea)
    line(781,643,f'{i:02}   /   06','Bold',11,rust)
    line(31,596,title,'Display',33)
    for n,s in enumerate(simpleSplit(body,'Ui',14,790)):line(32,568-n*19,s,'Ui',14)
    width=790/len(pics)
    for j,(file,name) in enumerate(pics):
        im=ImageReader(str(folder/file))
        w,h=im.getSize()
        scale=min((width-10)/w,470/h)
        x=35+j*width+(width-scale*w)/2
        y=51+(470-scale*h)/2
        c.drawImage(im,x,y,w*scale,h*scale)
        line(x,26,name,'Bold',11,sea)
    c.showPage()
a='captures/P0'
b='tests/captures/SF-'
frame(1,"P06    /    PATRIMOINE","Du paysage au signe de lecture","Le col reste réservé à l’accueil. Les couvertures distinguent les cours. Les scènes secondaires quittent la page dès que la lecture commence.",[(a+'6-planches.jpg',"Patrimoine    /    Atelier local")])
frame(2,"P07    /    SYSTÈME","Conserver le rythme de lecture","Le panorama, le lecteur agrandi et les relations du cours reprennent les compositions validées. La version linéaire du schéma propose les mêmes liens.",[(b+'01-390.jpg','Accueil   /   390 px'),(b+'05-30px-320.jpg','Lecture 30 px   /   320 px'),(b+'17-FE-06-390.jpg','Relations   /   390 px')])
frame(3,"P08    /    MOUVEMENT","Un retour qui conserve le contexte","Rejouer les vingt interactions dans Atelier. La séquence M04 ouvre le détail depuis un terme. M03 permet de revenir à l’ancre. Voir aussi le film ATLAS.mp4.",[(a+'7-outils.jpg',"Point de départ   /   lecteur et outils")])
frame(4,"P09    /    CONTINUITÉ","Des repères à soi","Comparer les versions avant de reprendre une note. Classer plusieurs extraits puis traverser trois séances, sans confondre réponse ambiguë et erreur.",[(a+'9-ancre.jpg','SF-14   /   proposition de copie'),(a+'9-collection.jpg','SF-11   /   collection Langue'),(a+'9-traversee.jpg','SF-19   /   bilan de la traversée')])
frame(5,"P09    /    LIMITES","Montrer ce qui reste utilisable","Le motif de suspension reste près de l’objet concerné. La copie de chaque appareil reste identifiable. Le plafond de la source 09 laisse la séance 04 accessible.",[(b+'04-CPUB-09-390.jpg','SF-04   /   extrait autonome'),(b+'23-EXC-11-390.jpg','SF-23   /   conflit de copies'),(b+'28-CT-10-390.jpg','SF-28   /   plafond atteint')])
frame(6,"P09    /    RECETTE","À essayer dans l’Atelier","Quinze trajets guidés et une exploration libre. Les données sont fictives. Les opérations sensibles restent simulées. Safari sur iPhone et VoiceOver restent à éprouver.",[(a+'9-atelier.jpg','P06 à P09   /   proposition à revoir avec le propriétaire')])
c.save()
