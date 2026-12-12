function more(n) {
  return {
    2: catalogue,
    3: moduleView,
    6: versions,
    7: graphic,
    9: searchPage,
    10: lexical,
    11: notebook,
    12: favorites,
    13: compose,
    14: annotation,
    15: guided,
    19: results,
    20: progress,
    21: attempts,
    22: copies,
    23: syncView,
    24: exporter,
    25: exporter,
    26: backup,
    27: settings,
    16: review,
    17: drill,
    18: feedback,
    28: control,
    29: arbitration,
  }[n]();
}
function copies() {
  return (
    back("Retour") +
    head(
      "Téléchargements",
      "Espace de démonstration · appareil simulé",
      "Hors ligne",
    ) +
    (S.partial ? restriction() : "") +
    group(
      "Séance 04",
      row(
        S.copied ? "resume" : "copy",
        S.partial ? "Extrait autonome · Partie 2 · v2" : "Cours structuré · v2",
        S.copied ? "Sur cet appareil · Ouvrir" : "En ligne · Préparer la copie",
        "book",
      ) +
        row(
          "policy",
          "Choix des supports",
          "Téléchargement contextuel sur accord",
          "tuning",
        ) +
        (S.copied
          ? btn("inspectLocal", "Simuler l’ouverture hors ligne", "book")
          : "") +
        (S.copied ? btn("remove", "Retirer la copie locale", "close") : "") +
        note(
          "Les droits locaux seront contrôlés à l’ouverture. Une révocation à distance ne peut pas être connue immédiatement sans réseau.",
        ),
    ) +
    row(
      23,
      "Continuité et synchronisation",
      "Notes, lectures et tentatives",
      "stack",
    )
  );
}
function syncView() {
  let conflict = ["SU-06", "EXC-11"].includes(S.scene);
  return (
    back("Retour") +
    head(
      "Continuité",
      "Dernier échange confirmé · 12 décembre à 09 h 15",
      "Sur cet appareil",
    ) +
    group(
      "Note de lecture",
      conflict
        ? box(
            "Deux copies conservées",
            note(
              "iPhone · v1 « Revoir la distinction ». Ordinateur · v2 « Ajouter un exemple ».",
            ) + btn("compareNotes", "Comparer les contributions", "stack"),
            "alert",
          )
        : note(
            S.sync
              ? "Réception confirmée en simulation · aucun envoi."
              : "Les notes et tentatives restent associées à leur version d’origine.",
          ),
    ) +
    row(21, "Tentatives et versions", "Historique de la séance", "time") +
    (!conflict && !S.sync && !["SU-03", "SU-05"].includes(S.scene)
      ? btn("sync", "Simuler un accusé de réception", "tick")
      : "")
  );
}
function exporter() {
  let personal = page === 25,
    graphic = S.mode === "graphic";
  return (
    back("Retour") +
    head(
      personal
        ? "Exporter le carnet"
        : graphic
          ? "Exporter le schéma"
          : "Exporter le support",
      "Prévisualisation fictive · aucune création ou transmission de fichier.",
      personal ? "Données personnelles" : edition(S.version || 2),
    ) +
    (!personal && S.partial ? restriction() : "") +
    select("format", "Format", graphic ? ["SVG", "PNG"] : ["PDF", "Markdown"]) +
    (graphic
      ? ""
      : select(
          "include",
          "Contenu",
          personal
            ? [
                "Connaissances",
                "Sélection personnelle",
                "Avec favoris et notes",
              ]
            : ["Texte propre", "Avec mes annotations"],
        )) +
    (S.preview
      ? '<div class="paper">' +
        cap("Aperçu · " + esc(S.format || (graphic ? "SVG" : "PDF"))) +
        "<h2>" +
        (personal
          ? "Carnet"
          : S.partial
            ? "Définir une notion · Extrait 2"
            : title) +
        "</h2>" +
        note(esc(S.include || "Sélection par défaut")) +
        "<p>" +
        (graphic
          ? mapPlate()
          : personal && !S.saved
            ? "Aucune fiche sélectionnée."
            : definition) +
        "</p>" +
        (S.include?.startsWith("Avec")
          ? note(
              S.comment
                ? "Annotation personnelle · " + esc(S.comment)
                : "Aucune annotation sélectionnée.",
            )
          : "") +
        (personal && !S.saved ? "" : Ar("التعريف")) +
        note("Origine · " + edition(S.version || 2)) +
        "</div>"
      : "") +
    actions(
      primary("show", "Prévisualiser"),
      S.preview ? btn("mockExport", "Simuler l’export", "down") : "",
    ) +
    note(
      "Versions et provenance incluses. Les éléments indisponibles restent exclus. Ce fichier ne permettrait pas de restaurer le compte.",
    )
  );
}
function backup() {
  return (
    back("Retour") +
    head("Sauvegardes", "Inventaire fictif · cible isolée", "Espace privé") +
    box(
      "Restauration verrouillée",
      note(
        "Une sauvegarde exige un inventaire complet et des empreintes concordantes. Une archive de consultation ne suffit pas.",
      ),
      "alert",
    ) +
    group(
      "Inventaire de contrôle",
      row(
        "inventory",
        "Données et versions",
        "Originaux, notes, tentatives",
        "stack",
      ) +
        row("missing", "Objets et médias", "Empreinte audio absente", "flag") +
        btn("testBackup", "Examiner la procédure", "list"),
    )
  );
}
function settings() {
  return (
    back("Retour") +
    head("Menu", "", "Ilm · Démonstration") +
    group(
      "Mon espace",
      row(22, "Téléchargements", "Copies locales et synchronisation", "down") +
        row(26, "Sauvegardes", "Inventaire et restauration", "stack") +
        row(28, "Centre de contrôle", "Imports, décisions et coûts", "tuning"),
    ) +
    group(
      "Préférences et accès",
      row("account", "Session fictive", "Connexion et persistance", "tag") +
        row(
          "rights",
          "Autorisations",
          S.revoked ? "Droit de dépôt retiré" : "Périmètre du Dot",
          "list",
        ) +
        row(
          "alerts",
          "Disponibilités",
          S.alerts
            ? S.profile === "CT-06"
              ? "Bilan différé · période calme. Aucun envoi confirmé. Prochaine fenêtre à 18 h."
              : "Bilan interne à 18 h"
            : "Notifications désactivées",
          "time",
        ) +
        row(
          "gallery",
          "Galerie de revue",
          "Scénarios et formats de démonstration",
          "compass",
        ),
    )
  );
}
function handle(a) {
  if (
    reviewAction(a) ||
    controlAction(a) ||
    libraryAction(a) ||
    personalAction(a)
  )
    return;
  const dialogs = {
    copy: [
      "Préparer le cours v2",
      "Copier le texte admissible seulement. Images et audio exclus de cette simulation.",
      "copyOk",
    ],
    remove: [
      "Retirer de cet appareil ?",
      "Vos annotations et le cours d’origine restent conservés.",
      "removeOk",
    ],
    policy: [
      "Copie contextuelle",
      "Uniquement sur accord, pour la séance à venir si les droits et la capacité le permettent. Préférence sans effet réel.",
      "policyOk",
    ],
    inventory: [
      "Inventaire fictif",
      "Versions v1 et v2 identifiées. Historique et contributions à rapprocher des objets.",
    ],
    missing: [
      "Audio · partie 2",
      "Contrôle d’intégrité impossible. Conserver la sauvegarde précédente.",
    ],
    testBackup: [
      "Procédure T01",
      "Sur accord séparé, vérifier le périmètre, comparer les empreintes, restaurer sur une cible isolée puis rouvrir les objets. Test non lancé.",
    ],
    account: [
      "Compte de démonstration",
      "Aucune identité connectée. Les préférences disparaissent au rechargement.",
      "signout",
    ],
    rights: [
      "Droits du Dot",
      S.revoked
        ? "Dépôt suspendu. Aucun rétablissement automatique."
        : "Retirer le droit de dépôt pour le module Méthodologie. Les prochaines importations seront suspendues.",
      S.revoked ? null : "revoke",
    ],
    alerts: [
      "Information facultative",
      S.alerts
        ? "Désactiver le bilan. Les supports restent accessibles."
        : "Simuler un bilan interne à 18 h, heure de Paris, regroupant les nouveautés utilisables. Aucune sollicitation de nuit.",
      "toggleAlerts",
    ],
    compareNotes: [
      "Conserver les deux versions",
      "Aucune fusion automatique. Les deux contributions et leurs ancres restent consultables.",
    ],
    mockExport: [
      "Simulation terminée",
      "Aucun fichier créé ou partagé. Contrôler le contenu sélectionné avant tout futur export.",
    ],
  };
  if (dialogs[a]) {
    let [title, desc, yes] = dialogs[a];
    return modal(
      title,
      note(desc) +
        actions(
          yes
            ? primary(
                yes,
                yes === "signout"
                  ? "Simuler la déconnexion"
                  : "Confirmer en démo",
              )
            : "",
          btn("dismiss", yes ? "Annuler" : "Fermer"),
        ),
    );
  }
  if (["copyOk", "removeOk", "sync", "toggleAlerts", "revoke"].includes(a))
    S.scene = "";
  if (a === "copyOk") S.copied = true;
  if (a === "removeOk") S.copied = false;
  if (a === "sync") S.sync = true;
  if (a === "policyOk") notice("Préférence simulée · Aucun téléchargement");
  if (a === "toggleAlerts") S.alerts = !S.alerts;
  if (a === "revoke") {
    S.revoked = true;
    S.paused = true;
  }
  if (a === "signout") return openScene(27, "lock");
  if (a === "show") S.preview = true;
  if (a === "again" || a === "unlock") return openScene(1);
  draw(scrollY);
}
