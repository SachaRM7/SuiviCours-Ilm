"""Typeset the locally reviewed copy. No external resources or scripts."""

import base64
from html import escape
import re
import sys
from course import ROOT, HOME, check, canonical
from editorial import load


def text(s):
    return re.sub(
        r"[\u0600-\u06ff]+(?:[ \t]+[\u0600-\u06ff]+)*",
        lambda m: '<bdi lang="ar" dir="rtl">' + m[0] + "</bdi>",
        escape(s),
    )


def link(target, label):
    return f'<a href="#{target}">{text(label)}</a>'


def asset(name):
    return base64.b64encode((ROOT / "src" / "atlas" / name).read_bytes()).decode(
        "ascii"
    )


def book(data):
    r = data["result"]
    byline = (
        "Codex, sans appel API"
        if data.get("editorial")
        else "Claude · " + data["model"]
    )
    if data.get("origins"):
        byline = "Claude, avec révision et compléments de Codex"
    pages = []

    def page(tag, section, body, trail=""):
        pages.append(
            f'<section id="{tag}"><header><b>Ilm</b>{text(section)}{link("toc", "Sommaire")}</header>'
            f"<article>{body}</article><footer>{trail or 'Édition privée · IA'} <b>{len(pages) + 1:02}</b></footer></section>"
        )

    def src(x):
        n = x["source"]
        return link(f"raw{n}", f"Original · {n}") + link(f"p{n}", "Lecture annotée")

    def para(s):
        return "<p>" + text(s) + "</p>"

    def title(s):
        return "<h1>" + text(s) + "</h1>"

    def label(s):
        return "<small>" + text(s) + "</small>"

    def summary(k, content):
        return (
            '<div class="tile">'
            + content
            + link("raw" + str(k), f"Passage {k} ↗")
            + "</div>"
        )

    def chunks(arr, n):
        for i in range(0, len(arr), n):
            yield i + 1, arr[i : i + n]

    def row(id, s):
        return f'<a class="row" href="#{id}">{text(s)} <i>↗</i></a>'

    page(
        "cover",
        "Bibliothèque privée",
        f'<img alt="" src="data:image/svg+xml;base64,{asset("module-4.svg")}">'
        + label("Séance 01 · Français et arabe")
        + title(data["title"])
        + para(data["subtitle"])
        + row("toc", "Explorer le cours")
        + row("q1", "Commencer la révision"),
        "Lecture personnelle · Hors ligne",
    )
    page(
        "toc",
        "Sommaire",
        title("Votre séance")
        + "".join(
            row(a, b)
            for a, b in [
                ("intro", "Lire cette édition"),
                ("s1", "Synthèse"),
                ("map1", "Cours structuré"),
                ("c1", "Fiches de connaissances"),
                ("g1", "Schémas"),
                ("w1", "Vocabulaire bilingue"),
                ("q1", "Rappel actif et corrigés"),
                ("r1", "Références à contrôler"),
                ("p1", "Transcription corrigée"),
                ("raw1", "Texte original"),
            ]
        ),
    )
    page(
        "intro",
        "Provenance",
        title("Repères de lecture")
        + para(
            "Le texte reçu du propriétaire est déclaré issu de Granola. Il n’a pas été confronté à l’enregistrement ni au service d’origine. Les numéros de passage suivent le texte, sans horodatage."
        )
        + para(
            f"Les supports sont une reformulation pédagogique par {byline}. Les deux transcriptions distinguent l’original de la lecture corrigée. Les incertitudes sont annotées. Aucune référence religieuse n’est authentifiée."
        )
        + para(
            "Pour réviser, répondez sans les notes avant de toucher « Voir le corrigé ». Marquez les pages à reprendre dans votre lecteur."
        )
        + label("SHA-256 · copie source")
        + f"<code>{data['sha']}</code>"
        + label("SHA-256 · édition")
        + f"<code>{data['release']}</code>",
    )
    for i, group in chunks(r["synthesis"], 3):
        page(
            f"s{i}",
            "Synthèse",
            title("À retenir")
            + "".join(summary(x["source"], para(x["point"])) for x in group),
        )
    for i, group in chunks(r["chapters"], 9):
        page(
            f"map{i}",
            "Sommaire du cours",
            title("Le cours")
            + "".join(
                row(f"l{j}", f"{j:02} · " + x["title"]) for j, x in enumerate(group, i)
            )
            + (
                row(f"map{i + 9}", "Suite du sommaire")
                if i + 9 <= len(r["chapters"])
                else ""
            ),
        )
    for i, x in enumerate(r["chapters"], 1):
        page(
            f"l{i}",
            f"Cours · {i:02}",
            title(x["title"])
            + para(x["body"])
            + row("map" + str((i - 1) // 9 * 9 + 1), "Plan du cours"),
            src(x),
        )
    for i, group in chunks(r["cards"], 2):
        page(
            f"c{i}",
            "Fiches",
            "".join(
                summary(
                    x["source"],
                    label(f"Fiche {j:02}")
                    + f"<h2>{text(x['concept'])}</h2>"
                    + para(x["explanation"]),
                )
                for j, x in enumerate(group, i)
            ),
        )
    for i, x in enumerate(r["graphics"], 1):
        page(
            f"g{i}",
            f"Schéma · {i:02}",
            title(x["title"])
            + f'<div class="node">{text(x["left"])}</div><center>↓<br>{text(x["relation"])}<br>↓</center><div class="node">{text(x["right"])}</div>'
            + para(x["context"]),
            src(x),
        )
    for i, group in chunks(r["words"], 2):
        page(
            f"w{i}",
            "Vocabulaire",
            label("Équivalents pédagogiques")
            + "".join(
                summary(
                    x["source"],
                    f"<h2>{text(x['ar'])}</h2><strong>{text(x['fr'])}</strong>"
                    + para(x["use"]),
                )
                for x in group
            ),
        )
    for i, x in enumerate(r["practice"], 1):
        total = len(r["practice"])
        nxt = (
            row(f"q{i + 1}", "Question suivante")
            if i < total
            else row("q1", "Recommencer")
        )
        page(
            f"q{i}",
            f"Rappel · {i} / {total}",
            label("Sans consulter les notes")
            + title(x["question"])
            + para("Formulez votre réponse, puis comparez-la aux critères proposés.")
            + row(f"a{i}", "Voir le corrigé")
            + nxt,
        )
    for i, x in enumerate(r["practice"], 1):
        nxt = (
            row(f"q{i + 1}", "Question suivante")
            if i < total
            else row("s1", "Relire la synthèse")
        )
        page(
            f"a{i}",
            f"Corrigé · {i:02}",
            label("Réponse proposée")
            + para(x["answer"])
            + label("Critères")
            + para(x["criteria"])
            + label("Pourquoi")
            + para(x["explanation"])
            + row(f"q{i}", "Revoir la question")
            + nxt,
            src(x),
        )
    for i, group in chunks(r["references"], 2):
        page(
            f"r{i}",
            "Références",
            title("Extraits à vérifier")
            + label("Texte brut · non authentifié")
            + "".join(summary(x["source"], para(x["proof"])) for x in group),
        )
    for corrected in [True, False]:
        for i, b in enumerate(r["passages"] if corrected else data["blocks"], 1):
            notes = [x for x in r["notes"] if x["source"] == i] if corrected else []
            name = "Lecture corrigée" if corrected else "Texte original"
            body = label(f"{b['speaker']} · {i} / {len(data['blocks'])}") + para(
                b["text"]
            )
            body += "".join(
                "<aside>" + text(x["reading"]) + " · " + text(x["caution"]) + "</aside>"
                for x in notes
            )
            page(
                ("p" if corrected else "raw") + str(i),
                name,
                body,
                link(("raw" if corrected else "p") + str(i), "Comparer · " + str(i)),
            )
    fonts = "".join(
        "@font-face{font-family:"
        + name
        + ";font-weight:100 900;src:url(data:font/woff2;base64,"
        + asset(file + ".woff2")
        + ")}"
        for name, file in [
            ("dm", "dm-sans"),
            ("ss", "source-serif-4"),
            ("ar", "noto-naskh-arabic"),
        ]
    )
    css = """
    @page{size:460px 800px;margin:0}*{box-sizing:border-box}body{margin:0;color:#203651;background:#f7f6ef;font:17px dm}
    section{width:460px;height:799px;break-after:page;padding:22px 29px;display:grid;grid-template-rows:45px 1fr 40px;gap:14px}
    section:last-child{break-after:auto}header,footer,.row{display:flex;align-items:center;justify-content:space-between}
    header,footer{font:600 15px dm;color:#52647a}header{border-bottom:1px solid #cbd4d1}footer{border-top:1px solid #cbd4d1}
    header b{font:600 26px ss;color:#12616a}a,strong,center{color:#12616a}a{text-decoration:none;font:600 16px dm}
    .row{padding:.69em 0;gap:1em;border-bottom:1px solid #cbd4d1;font:600 .97em dm}
    article{align-self:center;overflow-wrap:anywhere;min-width:0;font:21px/1.49 ss}
    code{font:14px monospace;display:block;margin:10px 0;word-break:break-all}bdi{font:500 1.28em/1.55 ar}
    h1,h2{font:550 1.7em/1.15 ss;margin:.25em 0 .65em;letter-spacing:-.03em;text-wrap:balance}
    h2{font-size:1.28em;margin:.32em 0}p{white-space:pre-wrap;margin:.8em 0}
    .tile{margin:.65em 0;border-radius:20px;padding:1em;background:#fffef9;border:1px solid #cbd4d1}
    .tile p{margin:0 0 .45em}.tile strong{display:block;font:600 1em dm;margin-bottom:.6em}
    small{font:650 .78em dm;color:#994a2c;display:block;letter-spacing:.025em}aside{font:500 .9em/1.4 dm;padding:.55em .85em;background:#f8eab9;margin-top:6px;border-radius:10px}
    .node{text-align:center;background:#e4ede7;padding:1em;border-radius:18px;color:#134b54;font-weight:600;font-size:1.16em}
    center{margin:12px auto;font:550 1em/1.45 dm;width:90%}#cover{background:#134b54;color:#fffef9}#cover *{color:#fffef9}
    #cover h1{font-size:2.4em;margin:.3em 0}#cover small{color:#f6d692}img{width:178px;display:block;margin:0 auto 50px}
    """
    return (
        '<!doctype html><html lang="fr"><meta charset="utf-8"><title>Ilm · Étude privée</title><style>'
        + fonts
        + css
        + "</style><body>"
        + "".join(pages)
        + "</body></html>"
    )


if __name__ == "__main__":
    if sys.argv[1] == "Etude-Claude.html":
        from direct import registry, published
        from revision import revision

        db = registry()
        try:
            revised = db.execute(
                "SELECT id FROM receipt WHERE state='revised'"
            ).fetchone()
        finally:
            db.close()
        data = revision() if revised else published()
    else:
        data = load()
    html = (HOME / sys.argv[1]).read_text()
    check(base64.b64encode(canonical(data).encode()).decode() in html)
    sys.stdout.write(book(data))
