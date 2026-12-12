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
root = Path(__file__).resolve().parents[2] / "docs/ressources/refonte-v2/missions/p10-b"
(root / "captures").mkdir(exist_ok=True)
metrics = {}
for width in (320, 390, 430, 844, 1024, 1280, 1440):
    for name in "home long list module session reader detail partial old recall graphic versions annotation knowledge search lexicon book favorites copies sync".split():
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
    ("390-home", "Reprendre le fil", "H2", "Panorama, reprise, accès rapides et navigation basse. Accès aux supports admissibles."),
    ("320-home", "Petit écran", "H2", "Date courte et actions compactes. Le panorama conserve son point focal."),
    ("430-long", "Un intitulé long", "H2", "La partie 3 change le titre et la hauteur du panorama."),
    ("390-list", "Choisir un module", "M1-R", "Filtrage local. Les chevrons distinguent une entrée de liste des actions principales."),
    ("390-module", "Retrouver la séance", "SF-03", "Les quatre séances sont consultables."),
    ("390-session", "Choisir un support", "S1", "Schéma local et versions disponibles. Le texte, la synthèse et la fiche sont lisibles."),
    ("390-partial", "Extrait autonome", "PU2", "Seule la partie 2 est lisible. Le sommaire interne exclut les deux parties différées."),
    ("430-reader", "Deux langues", "L1", "Texte HTML, diacritiques et alternance des directions. Recherche limitée à la partie."),
    ("390-old", "Version conservée", "L1", "La v1 reste lisible. La v2 est signalée sans substitution implicite."),
    ("390-detail", "Un terme en contexte", "A1", "Retour au passage et au contrôle. Occurrences du corpus fictif."),
    ("390-versions", "Remonter à l’original", "SF-06", "L’original fictif et les révisions liées sont consultables par partie."),
    ("390-graphic", "Lire un schéma", "SF-07", "Diagramme local agrandissable avec alternative textuelle. Aucun moteur de production."),
    ("430-search", "Chercher par nature", "SF-09", "Requête vide, suggestion calculée sur la projection et filtre par famille."),
    ("390-lexicon", "Du mot à la séance", "SF-10", "Treize entrées courantes et recherche directe. La référence illustre trois termes."),
    ("320-book", "Un premier carnet", "SF-11", "Le navigateur neuf ouvre un carnet vide. Les supports de cours restent dans Cours."),
    ("390-favorites", "Retrouver un passage", "SF-12", "État vide initial. Le signet agit depuis la lecture."),
    ("390-knowledge", "Conserver un passage", "K2", "Saisie personnelle. Assistance K3 indisponible dans cette livraison."),
    ("390-annotation", "Relire une note", "N3", "Citation, version et brouillon local. La sélection précise est testée séparément."),
    ("390-copies", "Choisir les copies", "O3", "Aucun téléchargement initial. Sélection explicite et ajout des dépendances."),
    ("390-sync", "Distinguer les états", "U3", "File initialement vide. Les actions de recette ne touchent que les données fictives."),
    ("390-recall", "Rappel libre", "FE-01", "Indice facultatif avant révélation. La comparaison et le bilan restent locaux."),
    ("1280-recall", "Concentration", "FE-01", "Largeur limitée à 795 px après correction de la règle de composition sur grand écran."),
    ("844-reader", "Lecture en paysage", "L1", "Hauteur de 390 pixels CSS. Contrôle du repli et des outils du lecteur."),
    ("1024-detail", "Deux volets", "A1", "Le passage reste visible et inerte à gauche pendant la consultation du terme."),
    ("1280-list", "Bibliothèque large", "M1-R", "Sept modules fictifs. Filtrage par groupe et discipline, sans requête réseau."),
    ("1440-home", "Accueil large", "H2", "Le contenu est plafonné en largeur. La colonne de droite regroupe les suggestions."),
]
pdf = Canvas(str(root / "Comparaisons.pdf"), invariant=1, pageCompression=1)
pdf.setTitle("App Ilm V2 | ATLAS et P10-B")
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
    text(32, H-34, f"ILM    /    ATLAS                                      P10-B     ·     {family}", 11, sea, "Bold")
    text(W-95, H-34, f"{i:02}   /   {len(pages)}", 11, rust)
    text(32, H-72, title, 26, ink, "Display")
    text(32, H-94, note, 11)
    scale = min((W-94)/2/w, (H-182)/h) if mobile else min((W-64)/w, (H-220)/2/h)
    for j, (suffix, label) in enumerate([("-atlas", "01    ATLAS    /    3c9f171"), ("", "02    APP ILM V2    /    REACT")]):
        x = (W/2-w*scale-12 if j==0 else W/2+12) if mobile else (W-w*scale)/2
        y = H-137-h*scale-(0 if mobile else j*(h*scale+40))
        text(x, y+h*scale+9, label, 9, sea if not j else rust, "Bold")
        pdf.drawImage(str(shots/(key+suffix+".png")), x, y, w*scale, h*scale)
        pdf.setStrokeColor("#C7D3D0")
        pdf.rect(x, y, w*scale, h*scale)
    text(32, 19, f"{w} × {h} px CSS     /     Chromium     /     Données fictives     /     Mouvement réduit", 9, sea)
    pdf.showPage()
pdf.save()
for key in ["320-home","390-home","390-partial","390-zoom","390-recall","430-reader","1024-detail","1440-home","390-sync","390-versions","390-graphic","390-lexicon","390-copies","390-export","390-notebook-filled","390-notebook-export","390-annotation","320-book"]:
    shutil.copyfile(shots/(key+".png"), root/"captures"/(key+".png"))
