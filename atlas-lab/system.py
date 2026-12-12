"""Source éditable des rôles et contrats. Les valeurs d'ED2 sont conservées."""
import json,re
from pathlib import Path
src=Path(__file__).parent
raw="""Accueil|.hero|Motif, raison de reprise, séance, trois intentions|Reprendre à la version indiquée|Masquer les autres entrées en cas de suggestion|panolong
Bibliothèque|.module|Couverture, titre, calendrier, filtres|Croiser groupe et discipline|Confondre fonds vide et filtre sans résultat|folder
Module|.opening|Identité, séances, prochaine date|Ouvrir chaque séance indépendamment|Déduire une annulation de l’absence de texte|
Sommaire|.opening|Source, supports, statut par ligne, étude libre|Montrer la portée avant d’ouvrir|Donner accès aux dérivés suspendus|CPUB-09
Lecteur|.tools|Retour, taille, recherche, marquage, colonne|Garder ancre et version en ouvrant les outils|Fond décoré ou remplacement automatique|HC-12
Versions|.title|Original, copies datées, restauration|Modifier une copie puis comparer|Écraser l’original|compare
Relation|.tree|Notion, liens étiquetés, deux rôles, provenance|Lire aussi en texte et zoomer|Inférer une relation par la couleur|
Approfondissement|.detail|Terme, sens, origine, actions volontaires|Fermer vers le mot, panneau à partir de 1024 px|Forcer la création de fiche|origin
Recherche|input|Requête, périmètre, résultats typés|Chercher les graphies et retourner au filtre|Substituer une réponse générée|example
Lexique|.row|Lemme bilingue, sens, occurrences|Distinguer graphie et signification|Fusionner les homonymes|
Recueil|.switch|Onglets, collection, fiche, note|Retrouver les ajouts personnels|Ajouter les supports automatiquement|collection
Favoris|.switch|Passage, ancre, version, retrait|Retrouver la version conservée|Reporter un lien vers la dernière version|active
Fiche assistée|blockquote|Source, demande explicite, proposition, accord|Refuser ou garder séparément|Appeler l’assistant sur ouverture|proposal
Note|textarea|Extrait, commentaire, surlignage|Saisir en contexte sans modifier la source|Attacher la note à une autre version|highlight
Guidage|.steps|Blocs, essai, pause, consultation|Autoriser la sortie sans tentative|Imposer la lecture séquentielle|guided
Révisions|.feature|Raison, choix de charge, activités|Choisir librement le type de rappel|Assimiler fréquence et acquis|RV-01
Exercice|.practice|Consigne, saisie, indice volontaire, sortie|Séparer rappel et reconnaissance|Dévoiler la référence au premier rendu|FE-06
Retour pédagogique|.answer|Critères, référence, réponse et action|Abstention si l’avis manque|Confondre incident technique et erreur pédagogique|CF-09
Bilan|.call|Type d’observation, aide, passages de reprise|Revenir au cours sans recompter|Afficher une note globale|
Progression|.title|Connaissance, observation, historique|Distinguer lecture et rappel|Prétendre mesurer la maîtrise religieuse|
Historique|.call|Date, version, méthode et origine|Lire les tentatives dans leur contexte|Requalifier le passé après correction|
Copie|.row|Version locale, accord, retrait|Distinguer fichier et droit|Promettre une révocation distante instantanée|CP-05
Conflit|.proofs|Deux textes, deux ancres, nouvelle copie|Conserver chaque contribution|Fusionner silencieusement|EXC-11
Export|select|Version, format, périmètre, aperçu|Contrôler la partie admissible|Exporter une partie écartée|CPUB-12
Export du carnet|select|Sélection, annotations, aperçu|Choisir ce qui quitte le carnet|Confondre export et restauration|exportnotes
Sauvegarde|.call|Inventaire, empreintes, blocage|Signaler le média absent|Faire passer une archive pour un secours complet|
Réglages|.row|Compte, autorisations, notifications|Afficher le périmètre avant accord|Rétablir les droits automatiquement|CT-06
Supervision|.deferred|Fraîcheur, file, coûts et journaux|Laisser lire les supports indépendants|Bloquer tout le corpus|CT-10
Arbitrage|.title|Faits, pistes, décision et report|Revalider à la confirmation|Confirmer une décision périmée|EXC-09"""
nodes=[]
for i,row in enumerate(raw.splitlines(),1):
    label,selector,parts,use,avoid,variant=row.split('|')
    nodes.append(dict(id=f'SF-{i:02}',label=label,target=selector,anatomy=parts,use=use,avoid=avoid,variant=variant,shared='base',layout='colonne et retour contextuel' if i in (5,6,9,13,14,17,18,19,21,24,25,26,29) else 'liste ou plan secondaire selon espace'))
for name,selector,parts,use,avoid,n,v in [
 ('Navigation NT2','nav','Cinq destinations, contexte, entrée explicite','Toucher le nom de l’espace ou Index','Réinitialiser par retap',5,''),
 ('Action de reprise','.primary','Libellé, direction, état pressé','Réserver à la proposition principale','Multiplier les actions primaires',1,''),
 ('Sommaire interne','dialog','Titre, fermeture et passages','Échapper ou choisir un passage','Déplacer le texte avant le choix',5,'menu'),
 ('Provenance','.meta','Origine, référence et version','Distinguer parole et ajout','Inventer une source',8,'CPUB-03'),
 ('Consentement','dialog','Portée, coût, accord et abandon','Expliquer avant la demande','Forcer un envoi',13,'agreement'),
 ('Journal','dialog','Horodatage, action et portée','Rétablir les faits connus','Présumer un résultat',28,'history'),
 ('Alerte locale','.deferred','Motif, ressource et repli','Distinguer refus et attente','Alerte globale pour un seul objet',4,'GP-10'),
 ('Confirmation','dialog','Cible, version, conséquence, annulation','Réexaminer les droits','Valider par défaut',29,'approve')]:
    nodes.append(dict(id=f'SF-{n:02}',label=name,target=selector,anatomy=parts,use=use,avoid=avoid,variant=v,shared='base',layout='adaptatif, dialogue borné à 86 dvh'))
colors=dict(ivory='#f7f6ef',paper='#fffef9',ink='#203651',slate='#52647a',petrol='#12616a',mist='#e4ede7',line='#cbd4d1',clay='#994a2c',deep='#134b54',highlight='#f8eab9',alarm='#633f2c',peach='#f7e7d6',white='#ffffff',night='#152737',nightPaper='#1e3244',lagoon='#92dace',apricot='#efaa80')
roles=dict(base='ivory',sheet='paper',ink='ink',muted='slate',sea='petrol',pale='mist',line='line',rust='clay',hover='deep',selection='highlight',warning='alarm',warningBg='peach',focus='clay',onAction='white')
metrics=dict(hit='44px',space1='4px',space2='8px',space3='12px',space4='16px',space6='24px',space8='32px',smallRadius='9px',actionRadius='12px',coverRadius='16px',largeRadius='22px',shadowLeaf='0 6px var(--pale)',reader='674px',width='1160px',pad='5vw',rule='1px',focusRing='3px',icon='24px',dense='14px',body='16px',reading='20px',leading='1.5',prose='1.72',vowels='1.85',serif='"source-serif-4",serif',sans='"dm-sans",sans-serif',arab='"noto-naskh-arabic",serif',press='120ms',shift='210ms',ease='cubic-bezier(.2,.8,.2,1)')
data=dict(version='1.0-candidat',colors=colors,roles=roles,metrics=metrics,breakpoints=[370,600,900,1024,1090],components=nodes,base=dict(focus='Contour 3 px, ouverture sur titre ou contenu, retour à la commande',keyboard='Tab, Maj+Tab, activation native, Échap pour fermer',touch='Cible 44 px minimum, alternative sans geste',bidi='fr LTR, bdi arabe RTL, saisie auto',state='Les variantes sont fournies par index.js pour chaque SF.'))
Path('system.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
def rules(d):return ''.join('--'+k+':'+str(v)+';\n' for k,v in d.items())
Path('roles.css').write_text(':root{\n'+rules({'p-'+k:v for k,v in colors.items()})+rules({k:'var(--p-'+v+')' for k,v in roles.items()})+rules(metrics)+'}\n')

