# Ordre : Refonte du dossier pour les financeurs et décisions du 12 décembre

- Reçu le : 2026-12-12T10:14:00.887Z
- Statut : en cours

## Texte de l'ordre

Ordre du 12 décembre 2026, 9 h 42 :
« continue l'ensemble de tes taches ensuite : garde en memoire l'ensemble des documents afin de les corriger, creer ou modifier correctement avec une version plus coherente, precise, juste, viable et sourcé de maniere detaillé au paigne fin : Projet Saas patrimoine & agent IA - Document de cadrage, LiVi Cahier des fonctionnalités, LiVi Business Plan, Livi previsionnel 3 ans, Livi Présentation du business plan, parcours utilisateur, Revue Maquettes, rapport d'ajustement et de mise à jour des maquettes, Cahier des charges LiVi, que tu as tout celà en memoire on va faire en sorte de refaire l'ensemble de ces documents afin de les mettres a jour, leur redonner de la modernité en terme de design et d'apporter des elements neufs, plus juste et mieux rechercher afin de creer un document viable pour des investisseurs, des banques, des organismes complet et entier et des possiblité d'apporter des ajustement, eclaircissement, precison etc... etc... pour celà on va lancer les agents qu'il faut /revue-documents-experts:comite-complet /contre-expertise:tout-verifier »

Précision du 12 décembre 2026, 9 h 56 :
« sur le navigateur claude je te previens tu as en plusfinary, revolut invest, et autres sites d'inspiration qui ont servi pour LiVi et dont tu dois garder l'inspiration qui sont ouvert tu peux interagir et naviguer pour mieux comprendre l'exigence attendu, la propreté du design rechercher et les elements qui manque pour pouvoir concurencer avec des fonctionnalités supplémentaires et necessaire de l'application web et mobile »

Réponses du porteur aux questions (12 décembre 2026, après les synthèses du comité de lecture et de la contre-expertise) :
- Premier lancement : iPhone seul, 25 à 30 fonctions (recommandé), puis liste de 36 fonctions et 8 outils de back-office « validée telle quelle ».
- Paiement : ajouter un mensuel sur le web, « mensuel plus cher pour compenser » ; prix retenus : Plus 4,99 € par mois, Signature 16,99 € par mois (TTC).
- Affiliation et statistiques anonymes : hors du scénario central.
- Financement : combiner dépenses réduites, prêts et aides, puis une petite levée sur des jalons chiffrés.
- Cible : « épargnant foyer + investisseur actif je veux les deux quitte à augmenter un peu le nombre de fonction ».
- Rémunération du fondateur : rien avant mi-2029.
- Dépôt de code : le rendre privé maintenant (changement à faire par le porteur, l'accès GitHub de la session ne permettant pas de modifier les paramètres).
- Calendrier : bêta en juillet 2027, lancement public en octobre 2027 dans le scénario central.

## Interprétation

- Ce qui sera fait :
  - Revue des 9 documents par le comité de lecture (15 experts) et par la contre-expertise (21 agents), avec leurs synthèses (dossiers hors dépôt : `livi-dossiers/revue-documents/2026-12-12-LDC` et `livi-dossiers/contre-expertise/2026-12-12-LDC`).
  - Relevé des sites d'inspiration (Finary, Revolut Invest), en lecture seule et sans aucun montant du porteur.
  - Décision 0012 : premier lancement, calendrier, offres, revenus annexes, financement, cible, TVA, pays de vente, pièce qui fait foi.
  - Catalogue recalé sur la décision 0012 (MVP de 46 entrées : 36 fonctions sur iPhone, 8 outils de back-office, 2 exigences transverses ; étapes décalées).
  - Puis, hors dépôt : nouveau prévisionnel 2027-2031, business plan, présentation, cahier des charges, cahier des fonctionnalités, parcours, revues et ajustements des maquettes, cadrage réécrit.
- Ce qui ne sera pas fait :
  - Aucune correction de code dans ce lot : les défauts relevés par la contre-expertise (rendement personnel, seuil de revente, lecture des montants, version de Next.js) sont listés pour un lot séparé.
  - Visibilité du dépôt : à changer par le porteur dans GitHub.
- Points à valider avec le porteur de projet :
  - Prix de l'option serveur LiVi ; montage de la contribution anonyme ; lieu de traitement de LiVi IA ; alertes de consigne application fermée (décisions ouvertes, voir 0012).

## Plan

| Lot | Agent | Critère d'acceptation |
|---|---|---|
| Revues | comité de lecture, contre-expertise | 36 rapports et 2 synthèses présents et non vides |
| Décisions | chef-de-projet, documentaliste | Décision 0012 écrite, catalogue et docs générées à jour, `verifier-docs` sans erreur |
| Prévisionnel | analyste (session principale) | Tableur recalculé sans erreur, hypothèses sourcées, chiffres repris à l'identique dans le business plan et la présentation |
| Documents | session principale | Chaque chiffre des documents retrouvé dans le tableur ; aucune promesse contraire à la décision 0011 ou 0012 |

## Fichiers archivés avant modification

- `old/versions/2026-12-12_1114/docs/produit/catalogue.json`
- `old/versions/2026-12-12_1114/scripts/generer-docs.ts`
- `old/versions/2026-12-12_1114/docs/suivi/etat-du-projet.md`
- `old/versions/2026-12-12_1114/docs/business/README.md`

## Résultat

- Revues : comité de lecture (15 experts, 518 constats) et contre-expertise (21 agents), synthèses hors dépôt (`livi-dossiers/`).
- Relevé de Finary et de Revolut Invest (document du projet `claude/livi-benchmark-finary-revolut.md`).
- Décision 0012, catalogue recalé (46 entrées au MVP), docs générées ; commits 0227c59 et 1121995.
- Prévisionnel 2027-2031 refait hors dépôt (`LiVi_previsionnel_2027-2031.xlsx`, 13 onglets, environ 20 670 formules, bilan équilibré, 10 000 tirages).
- Documents réécrits, publiés comme artefacts privés : business plan, présentation (15 diapositives), cahier des fonctionnalités, cahier des charges, cadrage, parcours utilisateur au lancement, état des maquettes et ajustements ; liens dans `docs/business/README.md`.
- Écarts par rapport au plan : la revue des maquettes et le rapport d'ajustement sont réunis en un seul document ; la lettre de demande par financeur n'est pas faite (optionnelle) ; le parcours et les revenus du porteur restent à compléter par lui.
- Vérifications : `node scripts/verifier-docs.mjs` et tests des paquets et des applications.
