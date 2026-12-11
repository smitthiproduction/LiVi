# Ordre : Corriger le lot du 5 décembre après débat sur les décisions

- Reçu le : 2026-12-10T14:52:20.309Z
- Statut : livré

## Texte de l'ordre

ok corrigeons et prenons le temps de debatre et de decider des reponses (10 déc. 2026, 15:51). Réponse à la synthèse des revues du 10 déc. (revue des maquettes : 70 constats dont 14 bloquants ; conformité : 4 bloquants), qui proposait de trancher six décisions (crédits de Signature, essai gratuit, frais de LiVi IA, valeurs anciennes, méthodes par établissement, prototype hors iPhone) et cinq questions secondaires avant de corriger les 82 écrans par ordre de gravité.

## Interprétation

- Ce qui sera fait : débat et décisions du porteur en trois séries de questions (décision 0011), puis correction des 82 écrans du lot par ordre de gravité (conformité, données, majeurs, mineurs), alignement des écrans iPhone touchés par les nouvelles règles, liens des parcours web clés, documentation.
- Ce qui ne sera pas fait : aucune validation d'écran (le porteur valide) ; aucun texte juridique rédigé.
- Points à valider avec le porteur de projet : prix de l'option serveur LiVi et ses conditions générales ; écrans à valider ; restes listés dans le rapport.

## Plan

| Lot | Agent | Critère d'acceptation |
|---|---|---|
| Décisions | agent principal avec le porteur | Réponses consignées dans la décision 0011, catalogue et architecture à jour |
| Corrections Figma | agent principal (`design-system`, skill `livi-maquette-figma`) | Bloquants faits, contrôles automatiques sans écart, version Figma enregistrée |
| Docs et pull request | agent principal (`documentaliste`) | Rapport, journal, CHANGELOG, état du projet ; `docs:check` et tests verts |

## Fichiers archivés avant modification

- Aucun fichier remplacé.

## Résultat

- Décision 0011 (15 points, réponses du porteur entre 15 h 51 et 16 h 15) ; catalogue (SEC-01, SEC-02, SEC-03, B2B-01, FAM-01, BO-01, BO-02, BO-08, IA-08, CPT-08), `docs/architecture/donnees-et-chiffrement.md`, `docs/design/figma.md`, `docs/produit/navigation.md`, message `IMPORT_TROP_VOLUMINEUX` dans `apps/api/src/modules/messages/catalogue.ts`.
- Figma : 70 constats de la revue (58 faits, 8 en partie, 3 reportés, 1 refusé par le porteur) ; conformité (4 bloquants faits, 17 réserves faites, 2 en partie, 1 reportée) ; 21 écrans iPhone alignés, dont 16 validés repassés à valider ; 20 liens web ; version « Corrections du lot du 5 décembre (décision 0011) ».
- Inventaire : 158 validés, 126 à valider, 1 à faire.
- Rapport : `docs/design/rapports/2026-12-10-corrections-lot-5-dec.md`.
- Contrôles : `node scripts/verifier-docs.mjs` (docs cohérentes) ; 69 tests réussis.
- Écarts : la pull request n° 44 (revues) n'était pas fusionnée ; cette branche part d'elle.
