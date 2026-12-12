"""Corpus synthétique fermé, annoté à la main. Aucun contenu religieux."""
from hashlib import sha256
import json

# Oracle serveur. Le fichier partagé est l'entrée à contrôler, jamais cet oracle.
RECTANGLE = dict(schema="ilm.pu2/1", synthetic=True, account="demo", professor="prof",
                 module="formes", course="atelier", source="fixture", revision=1,
                 unit="rectangle", version=1, voice="teacher", reference="unspecified",
                 status="available", epoch=1)
SOURCES = {
    "rectangle": "Le rectangle (مُسْتَطِيل) a quatre angles droits. Son aire est longueur × largeur si les longueurs sont dans la même unité.",
    "aire": "Pour un rectangle, convertir les longueurs dans la même unité avant "
            "de multiplier longueur et largeur. Le résultat est en unités carrées.",
    "lexique": "Dans cet atelier, مُسْتَطِيل (mustaṭīl) signifie rectangle.",
    "arbre": "Dans notre classement, Formes a deux branches, Disques et Polygones. "
             "Les triangles se rangent dans Polygones.",
}
PARENTS = {k: dict(RECTANGLE, unit=k) for k in SOURCES}


def canonical(data):
    return json.dumps(data, ensure_ascii=False, sort_keys=True, allow_nan=False,
                      separators=(",", ":"))


def token(item):
    return sha256(canonical(item).encode()).hexdigest()


def item(number, block, concept, mode, prompt, hint, criteria, variants, feedback,
         *, version=1, origin="derived_from_teaching"):
    return dict(schema="ilm.exercise/1", synthetic=True, family=f"FE-{number:02}",
                version=version, dependencies=([RECTANGLE] if block == "aire" else []) + [PARENTS[block]], origin=origin,
                context="Géométrie · atelier fictif", block=block, knowledge=concept,
                mode=mode, prompt=prompt, hint=hint, criteria=criteria,
                variants=variants, explanation=feedback, prepared=True)


CATALOG = [
    item(1, "aire", "calcul", "mental",
         "Rappelez mentalement la règle de calcul de l’aire du rectangle.",
         "Vérifiez les unités.", ["conversion préalable", "produit", "unité carrée"],
         [SOURCES["aire"]], "Sans harmonisation, le produit ne suffit pas."),
    item(2, "lexique", "mot", "recall",
         "FR → AR. Dans l’atelier de géométrie, comment dit-on rectangle ?",
         "Le mot commence par م.", ["terme arabe ou translittération préparée"],
         ["مُسْتَطِيل", "مستطيل", "mustaṭīl"], "Le terme désigne ici la figure plane."),
    item(3, "aire", "unité", "recall",
         "Complétez la reformulation. Après conversion en cm des deux longueurs, "
         "le produit donnant l’aire du rectangle s’exprime en …",
         "Unité de surface.", ["unité complète"], ["cm²", "centimètres carrés"],
         "Chaque facteur est en cm, le produit en cm²."),
    item(4, "arbre", "triangle", "recognition",
         "Où classer le triangle dans notre arbre ? A. Disques ou B. Polygones.",
         "Ses côtés sont des segments.", ["une lettre parmi A, B"], ["B"],
         "B. Le triangle est un polygone. A désigne la branche des disques."),
    item(5, "aire", "ordre", "ordering",
         "Avant le calcul de l’aire du rectangle en cm², ordonnez ces actions "
         "par lettres. X convertir la longueur en cm, Y convertir la largeur "
         "en cm, P multiplier.",
         "Le produit exige les deux conversions.", ["une fois chaque lettre"],
         ["XYP", "YXP"], "Les conversions sont indépendantes et précèdent le produit."),
    item(6, "arbre", "branche", "relation",
         "Reconstruisez le lien manquant en texte. Formes → Disques et Formes → […] "
         "→ Triangles. Écrivez le nom de la branche.",
         "Cette branche regroupe des figures à côtés droits.", ["branche parente"],
         ["Polygones", "polygones"], "Les triangles appartiennent aux Polygones."),
    item(7, "aire", "calcul", "open",
         "Expliquez avec vos mots les étapes du calcul de l’aire du rectangle.",
         "Pensez aux unités.", ["même unité avant calcul", "produit", "unité carrée"],
         [SOURCES["aire"]], "Comparez aussi la condition préalable avec votre réponse."),
    item(8, "aire", "application", "application",
         "Exemple d’application fictif. Rectangle de 3 cm sur 2 cm. Écrivez le "
         "calcul et son résultat en cm² sous la forme a×b=c cm².",
         "Les deux longueurs sont déjà en cm.", ["produit et résultat avec unité"],
         ["3×2=6 cm²", "2×3=6 cm²"], "Les unités coïncident, 3 × 2 donne 6 cm².",
         origin="ai_application"),
]
REVISED = dict(CATALOG[1], version=2, hint="Première lettre du terme arabe · م")
APPROVED = {token(x): x for x in CATALOG + [REVISED]}
