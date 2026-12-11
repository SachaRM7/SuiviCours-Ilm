# P01-A.1 — Relevés synthétiques

Les sorties ci-dessous proviennent des assertions du harnais sur des fixtures fictives. Les données d’émulateur brutes, les identifiants des objets et les fichiers audio ne sont pas publiés. Les résultats VM/stub et les écritures contre émulateurs sont distingués dans le [rapport](P01-A1-COMPLEMENT.md).

## Créations, versions et Storage

Sortie `integrity.json`.

```json
{
  "creationDoublon": {
    "avant": null,
    "retours": [
      "m-audit-40",
      "m-audit-40"
    ],
    "apres": "Concurrent B"
  },
  "compteur": {
    "ordre": [
      43,
      42
    ],
    "compteurs": [
      43,
      42
    ],
    "deuxDocuments": true
  },
  "versionsConcurrentes": {
    "avant": [
      "v1",
      "v2"
    ],
    "v3Intermediaire": "Sauvegarde A",
    "v3Final": "Sauvegarde B",
    "apres": [
      "v1",
      "v2",
      "v3"
    ]
  },
  "recreation": {
    "restentSansTete": [
      "v1",
      "v2",
      "v3"
    ],
    "v1Ecrasee": "Recréation C",
    "v2Ecrasee": "Première version fictive.",
    "restaureeDepuis": 1
  },
  "interruptionVersion": {
    "tete": "Tête sans historique",
    "historiqueV3": "Sauvegarde B",
    "fait": false
  },
  "audio": {
    "objetsAvant": 0,
    "objetsApresUploadInterrompu": 1,
    "partiesApresUploadInterrompu": 0,
    "objetsApresSuppressionInterrompue": 1,
    "partiePointeVersFichierSupprime": true
  }
}
```

## Sources et obsolescence

Sortie `sources.json`.

```json
{
  "parseur": {
    "zero": 0,
    "malforme": 0,
    "statuts": [
      [
        "",
        "exacte"
      ],
      [
        "inconnu",
        "exacte"
      ],
      [
        "non exacte",
        "exacte"
      ],
      [
        "introuvable",
        "introuvable"
      ]
    ],
    "pipe": "كتاب",
    "horsTable": 1
  },
  "choixDeuxOnglets": {
    "avant": "Document fictif A",
    "apresA": "Source fictive changée",
    "apresB": "Document fictif A",
    "fiche": [
      true,
      false
    ],
    "image": [
      true,
      false
    ]
  },
  "validationPartielle": {
    "premiere": "Premier changement fictif",
    "seconde": "Autre source fictive",
    "route": true
  },
  "lotCourt": {
    "ref1Valide": false,
    "ref2Valide": true,
    "ref2Source": "Autre source fictive"
  },
  "zero": {
    "sources": [
      true,
      false
    ],
    "nombreReferences": 2
  },
  "malforme": {
    "sources": [
      true,
      false
    ],
    "nombreReferences": 2
  },
  "restauration": {
    "depuis": 1,
    "version": 3,
    "sources": [
      true,
      false
    ],
    "fiche": [
      true,
      false
    ]
  },
  "relancePuisEdition": {
    "synthese": [
      true,
      false
    ],
    "sources": [
      true,
      true
    ],
    "fiche": [
      true,
      true
    ]
  }
}
```

## Handlers Functions avec dépendances factices en mémoire

Sortie `worker.json`.

```json
{
  "identite": {
    "anonyme": "unauthenticated",
    "uidDifferent": "permission-denied",
    "configurationVide": "entrée en file avec identité fictive différente"
  },
  "workerUidDifferent": {
    "status": "failed",
    "appelsStub": 0
  },
  "doublons": {
    "deuxJobs": true,
    "appelsParalleles": 2,
    "texteFinal": "Résultat fictif 2",
    "rejeuSequentiel": "failed"
  },
  "echecFile": {
    "status": "failed",
    "promptConserve": true
  },
  "interruption": {
    "etatPendantAttente": "running",
    "tentativesConfigurees": 1
  }
}
```

## Jobs tardifs, brouillons et reprise audio par stub callable

Sortie `jobs-ui.json`.

```json
{
  "resultatTardif": {
    "avant": "Révision locale fictive",
    "apres": "Résultat retardé fictif",
    "acquitte": true
  },
  "brouillonEcrase": {
    "apres": {
      "synthese": "Valeur ancienne onglet D"
    }
  },
  "audio": {
    "appels": [
      1,
      2,
      1,
      2
    ],
    "premiereApresEchec": "Partie fictive 1",
    "fin": "Partie fictive 1\n\nPartie fictive 2"
  }
}
```

## Inventaire de l’export ZIP applicatif

Sortie `zip.json`.

```json
{
  "reconstructionMemoire": {
    "synthese": "texte identique",
    "fiche": "texte identique",
    "transcription_corrigee": "texte identique"
  },
  "imagesAnnoncees": 3,
  "imagesArchivees": 2,
  "artefactsAnnonces": [
    "fiche",
    "prompt_image",
    "synthese",
    "transcription_brute",
    "transcription_corrigee"
  ],
  "fichiers": [
    "m-audit/fiches/01-seance-fictive.md",
    "m-audit/images/01-seance-fictive-1.png",
    "m-audit/images/01-seance-fictive-2.png",
    "m-audit/module.json",
    "m-audit/syntheses/01-seance-fictive.md",
    "m-audit/transcriptions/01-seance-fictive.md"
  ]
}
```

## Inventaire avant export émulateur

Sortie `backup-avant.json`.

```json
{
  "collections": {
    "professeurs/p-audit/modules/m-audit/cours": {
      "n": 7,
      "sha256": "2e90c47bdec29c139f6f5430a87b64901b221b0cc5f48a0bffd7b7c715597536"
    },
    "professeurs/p-audit/modules/m-audit/cours/m-audit-1/artefacts": {
      "n": 5,
      "sha256": "42f05940f0d1487d8f32b75df4e137b9dfa1e09f74013aa4ed3f439554752f81"
    },
    "professeurs/p-audit/modules/m-audit/cours/m-audit-1/artefacts/synthese/versions": {
      "n": 4,
      "sha256": "a390d15388a0008dceed2272944ca33c4d3de6129f7f2a4e3c53cf64c5d8fdfd"
    },
    "professeurs/p-audit/modules/m-audit/cours/m-audit-1/references": {
      "n": 2,
      "sha256": "2259ab0cad11e468577d44b342bdcb0d86cf72d173a1aa63428ac1f366a05779"
    },
    "professeurs/p-audit/modules/m-audit/cours/m-audit-1/images": {
      "n": 3,
      "sha256": "7484a8083816544750022ccf409f2aac5a60568db811f5e928d00af60b6d7ed8"
    },
    "prompts": {
      "n": 1,
      "sha256": "3235e5329e3eddfe4e22c962f811ed21c8bc793b99eab4e9efacf889f0309179"
    },
    "vocabulaire": {
      "n": 1,
      "sha256": "825e73c7370f2a3861149ffcea4cbfbddbb19af5b66684aa2fad27af214e77be"
    },
    "reviewMarks": {
      "n": 0,
      "sha256": "44136fa355b3678a1146ad16f7e8649e94fb4fc21fe77e8310c060f61caaff8a"
    },
    "users/audit-owner/aiJobs": {
      "n": 1,
      "sha256": "c6031c13f02b2c015ba94418bf731d5f15e56b5bb913c27d87411c6d408dc614"
    },
    "users/audit-owner/appState": {
      "n": 2,
      "sha256": "a9d2e5eb15c749ed9be416b93dad7515f695d873f23a3076af7729d71f44e472"
    }
  },
  "media": [
    "3d6b49ccdf09074e32a149b5eb97367366070843b9bc1821385ebb6166cbf8ce",
    "cad752505fb7c5f16f10ba5f947fa748c74c0d6e4c25b9c1b761f4eeebdb5079",
    "f16d05ec6b29248d2c61adb1e9263f78e4f7bace1b955014a2d17872cfe4064d"
  ],
  "lectureAuthentifiee": true
}
```

## Inventaire après redémarrage avec import

Sortie `backup-apres.json`.

```json
{
  "collections": {
    "professeurs/p-audit/modules/m-audit/cours": {
      "n": 7,
      "sha256": "2e90c47bdec29c139f6f5430a87b64901b221b0cc5f48a0bffd7b7c715597536"
    },
    "professeurs/p-audit/modules/m-audit/cours/m-audit-1/artefacts": {
      "n": 5,
      "sha256": "42f05940f0d1487d8f32b75df4e137b9dfa1e09f74013aa4ed3f439554752f81"
    },
    "professeurs/p-audit/modules/m-audit/cours/m-audit-1/artefacts/synthese/versions": {
      "n": 4,
      "sha256": "a390d15388a0008dceed2272944ca33c4d3de6129f7f2a4e3c53cf64c5d8fdfd"
    },
    "professeurs/p-audit/modules/m-audit/cours/m-audit-1/references": {
      "n": 2,
      "sha256": "2259ab0cad11e468577d44b342bdcb0d86cf72d173a1aa63428ac1f366a05779"
    },
    "professeurs/p-audit/modules/m-audit/cours/m-audit-1/images": {
      "n": 3,
      "sha256": "7484a8083816544750022ccf409f2aac5a60568db811f5e928d00af60b6d7ed8"
    },
    "prompts": {
      "n": 1,
      "sha256": "3235e5329e3eddfe4e22c962f811ed21c8bc793b99eab4e9efacf889f0309179"
    },
    "vocabulaire": {
      "n": 1,
      "sha256": "825e73c7370f2a3861149ffcea4cbfbddbb19af5b66684aa2fad27af214e77be"
    },
    "reviewMarks": {
      "n": 0,
      "sha256": "44136fa355b3678a1146ad16f7e8649e94fb4fc21fe77e8310c060f61caaff8a"
    },
    "users/audit-owner/aiJobs": {
      "n": 1,
      "sha256": "c6031c13f02b2c015ba94418bf731d5f15e56b5bb913c27d87411c6d408dc614"
    },
    "users/audit-owner/appState": {
      "n": 2,
      "sha256": "a9d2e5eb15c749ed9be416b93dad7515f695d873f23a3076af7729d71f44e472"
    }
  },
  "media": [
    "3d6b49ccdf09074e32a149b5eb97367366070843b9bc1821385ebb6166cbf8ce",
    "cad752505fb7c5f16f10ba5f947fa748c74c0d6e4c25b9c1b761f4eeebdb5079",
    "f16d05ec6b29248d2c61adb1e9263f78e4f7bace1b955014a2d17872cfe4064d"
  ],
  "lectureAuthentifiee": true
}
```

## Parcours visuels et mesures du lecteur

Sortie `ux.json`.

```json
[
  [
    "desktop",
    "lecture",
    {
      "viewport": [
        1440,
        900
      ],
      "articleTop": 602,
      "chevauchement": true,
      "arabe": [
        "",
        "rtl"
      ],
      "polices": [
        "Amiri",
        "Amiri",
        "Inter",
        "Inter",
        "Inter",
        "Cormorant Garamond",
        "Cormorant Garamond"
      ],
      "table": 990,
      "zoom": "width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover",
      "focus": {
        "on": "← Retour au cours",
        "visible": true
      },
      "retourClavier": true
    }
  ],
  [
    "desktop",
    "captures",
    15
  ],
  [
    "mobile",
    "lecture",
    {
      "viewport": [
        390,
        844
      ],
      "articleTop": 933,
      "chevauchement": true,
      "arabe": [
        "",
        "rtl"
      ],
      "polices": [
        "Amiri",
        "Amiri",
        "Inter",
        "Inter",
        "Inter",
        "Cormorant Garamond",
        "Cormorant Garamond"
      ],
      "table": 300,
      "zoom": "width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover",
      "geste": false,
      "focus": {
        "on": "← Retour au cours",
        "visible": true
      },
      "retourClavier": true
    }
  ],
  [
    "mobile",
    "captures",
    15
  ]
]
```

## Vérification complémentaire sous Chromium et résultats axe

Sortie `chromium.json`.

```json
[
  {
    "engine": "chromium",
    "version": "156.0.8078.79",
    "viewport": [
      1440,
      900
    ],
    "retourClavier": true,
    "rechercheArabe": true,
    "vueSources": true,
    "rtl": "rtl",
    "lang": "",
    "table": [
      990,
      990
    ],
    "polices": 3,
    "axe": [
      [
        "color-contrast",
        3
      ],
      [
        "label-content-name-mismatch",
        1
      ],
      [
        "meta-viewport",
        1
      ],
      [
        "region",
        1
      ]
    ]
  },
  {
    "engine": "chromium",
    "version": "156.0.8078.79",
    "viewport": [
      390,
      844
    ],
    "retourClavier": true,
    "rechercheArabe": true,
    "vueSources": true,
    "rtl": "rtl",
    "lang": "",
    "table": [
      300,
      300
    ],
    "polices": 3,
    "axe": [
      [
        "color-contrast",
        1
      ],
      [
        "meta-viewport",
        1
      ],
      [
        "region",
        2
      ]
    ]
  }
]
```

## Vérification complémentaire sous WebKit et résultats axe

Sortie `webkit.json`.

```json
[
  {
    "engine": "webkit",
    "version": "27.2",
    "viewport": [
      1440,
      900
    ],
    "retourClavier": true,
    "rechercheArabe": true,
    "vueSources": true,
    "rtl": "rtl",
    "lang": "",
    "table": [
      990,
      990
    ],
    "polices": 3,
    "axe": [
      [
        "color-contrast",
        3
      ],
      [
        "label-content-name-mismatch",
        1
      ],
      [
        "meta-viewport",
        1
      ],
      [
        "region",
        1
      ]
    ]
  },
  {
    "engine": "webkit",
    "version": "27.2",
    "viewport": [
      390,
      844
    ],
    "retourClavier": true,
    "rechercheArabe": true,
    "vueSources": true,
    "rtl": "rtl",
    "lang": "",
    "table": [
      300,
      300
    ],
    "polices": 3,
    "axe": [
      [
        "color-contrast",
        1
      ],
      [
        "meta-viewport",
        1
      ],
      [
        "region",
        2
      ]
    ]
  }
]
```
