"""Read the same-viewport PNG pairs from browser.cjs. The captures stay unedited."""
import hashlib
import json
import shutil
import sys
from pathlib import Path

from PIL import Image, ImageChops, ImageStat
from reportlab.pdfgen.canvas import Canvas

# Same typographic preparation as ATLAS carnet.py, using only the local font files.
from io import BytesIO
from reportlab import rl_config
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from fontTools.ttLib import TTFont as Source
from fontTools.varLib.instancer import instantiateVariableFont

rl_config.useA85 = 0
for name, font, weight in [('Ui','dm-sans',450),('Bold','dm-sans',700),('Display','source-serif-4',550)]:
    face = Source(Path(__file__).resolve().parents[1] / 'src/atlas' / (font+'.woff2'))
    face.flavor = None
    buf = BytesIO()
    subset = instantiateVariableFont(face, {'wght': weight})
    subset.recalcTimestamp = False
    subset.save(buf)
    buf.seek(0)
    pdfmetrics.registerFont(TTFont(name, buf))

shots = Path(sys.argv[1])
root = Path(__file__).resolve().parents[2] / "docs/ressources/refonte-v2/missions/p10-d"
(root / "captures").mkdir(exist_ok=True)
metrics = {}
for width in (320, 390, 430, 844, 1024, 1280, 1440):
    for name in (["D-centre","D-dossier","D-protection","D-acces"]+"home long list module session reader detail partial old recall graphic versions annotation knowledge search lexicon book favorites copies sync".split() + ([] if width==844 else ["FE-01","FE-02","FE-04","FE-07"])):
        key = f"{width}-{name}"
        pair = [shots / (key + s + ".png") for s in ("-atlas", "")]
        a, b = [Image.open(p).convert("RGB") for p in pair]
        assert a.size == b.size and a.width == width, key
        diff = ImageChops.difference(a, b)
        metrics[key] = dict(size=a.size, bbox=diff.getbbox(),
                            meanRGB=[round(n, 4) for n in ImageStat.Stat(diff).mean],
                            sha256=[hashlib.sha256(p.read_bytes()).hexdigest() for p in pair])
(root / "proofs/comparison.json").write_text(json.dumps(metrics, indent=2) + "\n")

pages = [
    ("390-D-centre", "Surveiller deux séances", "SF-28", "Comparaison de structure. À droite, les états réels du double remplacent les cas préparés dans ATLAS."),
    ("390-D-dossier", "Lever une ambiguïté", "SF-29", "Deux modules possibles pour un événement. Le banc exige une confirmation avant de rattacher."),
    ("430-D-acces", "Choisir les permissions", "SF-27", "Le jeton de détection et le droit de lecture des cours produits sont indépendants."),
    ("390-D-protection", "Connaître les limites", "SF-26", "Le banc expose les originaux fictifs conservés. Une copie de consultation ne permet aucune restauration."),
    ("1280-D-centre", "Vue de travail", "SF-28", "File et coûts du banc, sur deux colonnes. Les données de supervision diffèrent des scénarios ATLAS."),
    ("320-D-dossier", "Petit écran", "SF-29", "Le report reste disponible. Les secours restent distincts des interventions nécessaires."),
    ("390-FE-02", "Retrouver un mot", "F2 · FE-02", "Même question dans ATLAS et Ilm. La saisie accepte les variantes attestées de l’atelier."),
    ("320-FE-01", "De mémoire", "F2 · FE-01", "Le rappel mental précède la révélation. Les critères apparaissent après l’effort."),
    ("430-FE-04", "Reconnaître une forme", "F2 · FE-04", "Les deux choix sont identiques. Une sélection se vérifie explicitement."),
    ("390-FE-07", "Expliquer avec ses mots", "F2 · FE-07", "Critères et comparaison sans verdict automatique. La réponse reste locale."),
    ("1024-FE-01", "Entrer dans l’exercice", "F2 · FE-01", "Lecture centrée. Le cours d’origine reste accessible avec aide."),
    ("1280-FE-04", "Choisir au clavier", "F2 · FE-04", "La reconnaissance reste une observation distincte du rappel."),
    ("1440-FE-02", "Se concentrer", "F2 · FE-02", "Les contrôles de saisie restent près de la consigne sur grand écran."),
    ("390-home", "Reprendre le fil", "H2", "Panorama et navigation. L’atelier est accessible plus bas dans la page."),
    ("390-session", "Choisir un support", "S1", "Séance de référence conservée. L’atelier possède ses propres sources."),
    ("430-reader", "Deux langues", "L1", "Texte HTML, diacritiques et alternance des directions."),
    ("390-copies", "Choisir les copies", "O3", "Aucun téléchargement initial. Sélection explicite et ajout des dépendances."),
    ("390-sync", "Distinguer les états", "U3", "La file commune distingue opérations en attente et observations confirmées."),
    ("844-reader", "Lecture en paysage", "L1", "Hauteur de 390 pixels CSS. Contrôle du repli et des outils du lecteur."),
    ("1440-home", "Accueil large", "H2", "Le contenu est plafonné en largeur. La colonne de droite regroupe les suggestions."),
]
pdf = Canvas(str(root / "Comparaisons.pdf"), invariant=1, pageCompression=1)
pdf.setTitle("App Ilm V2 | ATLAS et P10-D")
ink, sea, rust = "#1D3856", "#0B646C", "#A74424"

def text(x, y, label, size=10, color=ink, face="Ui"):
    pdf.setFillColor(color)
    pdf.setFont(face, size)
    pdf.drawString(x, y, label)

for i, (key, title, family, note) in enumerate(pages, 1):
    w, h = metrics[key]["size"]
    mobile = w < h
    W, H = (730, 868) if mobile else (800, 1150 if w == 1024 else 1060)
    pdf.setPageSize((W, H))
    pdf.bookmarkPage(key)
    pdf.addOutlineEntry(title, key)
    text(32, H-34, f"ILM    /    ATLAS                                      P10-D     ·     {family}", 11, sea, "Bold")
    text(W-95, H-34, f"{i:02}   /   {len(pages)}", 11, rust)
    text(32, H-72, title, 26, ink, "Display")
    text(32, H-94, note, 11)
    scale = min((W-94)/2/w, (H-182)/h) if mobile else min((W-64)/w, (H-220)/2/h)
    for j, (suffix, label) in enumerate([("-atlas", "01    ATLAS    /    3c9f171" + ("    ·    Question adaptée" if "-FE-" in key else "")), ("", "02    APP ILM V2    /    REACT")]):
        x = (W/2-w*scale-12 if j==0 else W/2+12) if mobile else (W-w*scale)/2
        y = H-137-h*scale-(0 if mobile else j*(h*scale+40))
        text(x, y+h*scale+9, label, 9, sea if not j else rust, "Bold")
        pdf.drawImage(str(shots/(key+suffix+".png")), x, y, w*scale, h*scale)
        pdf.setStrokeColor("#C7D3D0")
        pdf.rect(x, y, w*scale, h*scale)
    text(32, 19, f"{w} × {h} px CSS     /     Chromium     /     Données fictives     /     Mouvement réduit", 9, sea)
    pdf.showPage()
pdf.save()
for key in ["390-D-"+name for name in "travail seance mot result unknown schema export centre dossier centre-atlas dossier-atlas".split()]+["320-diagram","390-diagram","390-alternative","390-guided","390-arabic","390-feedback2","390-feedback7","390-progress","390-observations","390-withdrawn","390-targeted","390-FE-02-atlas","390-FE-02","390-FE-04","390-FE-07","390-export","390-notebook-export"]:
    shutil.copyfile(shots/(key+".png"), root/"captures"/(key+".png"))
