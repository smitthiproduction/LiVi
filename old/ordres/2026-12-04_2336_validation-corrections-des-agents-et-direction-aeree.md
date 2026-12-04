# Ordre : Validation, corrections des agents et direction aérée

- Reçu le : 2026-12-04T22:36:21.355Z
- Statut : en cours

## Texte de l'ordre

Valide + Fais l’ensemble des correction nécessaire, des vérifications, des manquements, des connexions boutons, connecteurs, slide etc… déconnecter ou manquants des pages nécessaire et oublier. Reprend ce que les agents ont noter comme correction à faire et à travailler à revoir à débattre ou à retravailler en profondeur fais l’ensemble de tout ce qu’il faut ! Repose les questions dont tu as besoin et n’hésite pas à me faire savoir ce qui faut et manque etc… il faut de la cohérence et du respect sur le cahier des charges et surtout sur les dernières mises à jour et modifications et instructions à prendre en compte depuis les agents pour les maquettes et page figma. Retravaille le design pour une meilleure lisibilité et un meilleur parcours utilisateur et une meilleur gestion dans l’application inspire toi de Revolut sans copier totalement par exemple car il faut aérer d’avantage l’interface pour une meilleure navigation et lisibilité par exemple

Réponses aux questions (4 déc. 2026, 23 h 40) :
- « Valide » : les 136 écrans à valider (Recommandé).
- Refonte : échantillon puis tout (Recommandé).
- Onglets : 5 onglets datés.
- Offres : à égalité, annuel (Recommandé).

## Interprétation

- Ce qui sera fait : passer les 136 écrans « à valider » en « validée » (inventaire et cadres Figma) et enregistrer une version ; contrôler tous les liens du prototype et relier les boutons sans destination ; concevoir les écrans manquants relevés par les agents (onglet Marchés daté, confirmation et résiliation sur le web, limite atteinte, enveloppe créée à la main, catégorisation à la main, confirmations destructives, états intermédiaires de l'accueil) ; traiter les reportés du rapport du 26 novembre par priorité ; dessiner un échantillon de cinq écrans en direction aérée (Accueil, Patrimoine, Budget, fiche d'un actif, offres) ; décision 0010 ; docs et rapport.
- Ce qui ne sera pas fait : l'extension de la direction aérée aux 276 écrans avant l'accord du porteur sur l'échantillon ; les décisions qui restent au porteur (limite de connexions, ce que compte la limite d'Essentiel, séparation pro et perso, avis RGPD, calendrier, financement, positionnement, visibilité du dépôt) ; la relance des tests de personas, prévue après la refonte.
- Points à valider avec le porteur de projet : l'échantillon de la direction aérée ; les décisions listées ci-dessus.

## Plan

| Lot | Agent | Critère d'acceptation |
|---|---|---|
| 1. Validation des 136 écrans | `design-system` | Statuts « validée » dans `maquettes.json` et les cadres, version Figma enregistrée |
| 2. Liens du prototype | `design-system`, `revue-maquettes` | Aucun bouton principal, onglet ou retour sans destination dans le parcours iPhone ; points de départ conservés |
| 3. Écrans manquants et reportés prioritaires | `design-system`, `conformite` | Chaque écran dans l'inventaire, relié, vérifié dans les trois thèmes |
| 4. Échantillon de la direction aérée | `design-system` | Cinq écrans côte à côte avec l'existant, captures envoyées au porteur |
| 5. Docs et pull request | `documentaliste`, `qa-tests` | `pnpm verifier` vert, rapport d'avancement, décision 0010 |

## Fichiers archivés avant modification

- `old/versions/2026-12-04_2336/docs/design/maquettes.json`
- `old/versions/2026-12-04_2336/docs/produit/navigation.md`
- `old/versions/2026-12-04_2336/docs/design/direction-artistique.md`

## Résultat

- Livré dans la nuit du 4 au 5 décembre, sur la branche `feat/validation-corrections-direction-aeree` (pull request vers `main`).
- Figma : 112 étiquettes passées en « Validée » ; 31 boutons et 4 barres de navigation reliés ; 44 liens d'onglets vers MQ-277 et MQ-212 ; MQ-277 à MQ-285 créés ; MQ-212 repris ; 16 points de départ sur Parcours iPhone, 1 ajouté sur Web ; page « Direction aérée · échantillon » (cinq écrans).
- Dépôt : décision 0010, `maquettes.json` (285 écrans : 193 validés, 9 à valider, 83 à faire), `navigation.md`, `direction-artistique.md`, `figma.md`, rapport `docs/design/rapports/2026-12-04-validation-corrections-direction-aeree.md`, CHANGELOG, journal, état du projet. 69 tests verts, docs cohérentes.
- Écarts : la version Figma n'a pas pu être enregistrée (aucun navigateur joignable) ; captures en thèmes Clair et Pastel reportées à l'extension de la direction aérée ; feuilles du 4 décembre ouvertes par un fondu, sans animation intelligente.
