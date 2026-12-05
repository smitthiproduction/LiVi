# Ordre : Dessiner les écrans restants des autres formats, du web et du back-office

- Reçu le : 2026-12-05T12:54:03.860Z
- Statut : livré

## Texte de l'ordre

Proposition faite au porteur de projet le 5 décembre 2026 : « Ensuite, je peux dessiner directement avec la nouvelle mise en page les écrans encore vides des autres formats, du web et du back-office. »

Réponse du porteur de projet, 5 décembre 2026, 13 h 51 : « ok vas y »

## Interprétation

- Ce qui sera fait :
  - dessiner, dans leurs cadres `MQ-…` existants, les écrans encore « à concevoir » des pages 10 (autres formats, 18 cadres), 11 (web, 40 cadres) et 12 (back-office, 24 cadres avec un cadre), avec la direction aérée acceptée (décision 0010) ;
  - créer le cadre manquant de MQ-213 (annuaire des établissements du back-office) ;
  - réutiliser les composants, variables et styles du fichier ; données fictives ; aucun bouton « Acheter » ou « Vendre », aucune recommandation ;
  - passer chaque écran dessiné au statut « à valider » dans `maquettes.json` et sur sa pastille ;
  - mettre à jour les docs, le journal, le CHANGELOG et l'état du projet ; enregistrer une version Figma.
- Ce qui ne sera pas fait :
  - MQ-214 (fournisseurs d'énergie, V2 iPhone) : hors des pages 10 à 12, reste à faire ;
  - aucune validation à la place du porteur de projet : les écrans restent « à valider ».
- Points à valider avec le porteur de projet :
  - chaque écran dessiné (statut « à valider ») ;
  - les décisions encore ouvertes qui touchent ces écrans (limite de connexions, séparation pro et perso, avis RGPD sur la contribution) sont représentées par des états neutres, sans trancher.

## Plan

| Lot | Agent | Critère d'acceptation |
|---|---|---|
| 1. Autres formats (18 cadres) | design-system | Chaque cadre dessiné avec les composants du fichier, marges de la direction aérée selon la classe de largeur, rien de tronqué |
| 2. Web (40 cadres) | design-system | Coque web commune (barre latérale, en-tête), contenu à 40 de marge, sections espacées de 32 |
| 3. Back-office (24 cadres + MQ-213) | design-system | Coque du back-office commune, tableaux lisibles, aucune donnée financière d'utilisateur identifiable |
| 4. Docs et version | documentaliste | `maquettes.json`, docs générées, journal, CHANGELOG, état du projet à jour, `docs:check` vert, version Figma nommée |

## Fichiers archivés avant modification

- `old/versions/2026-12-05_1354/docs/design/maquettes.json`

## Résultat

Livré le 5 décembre 2026.

- Figma : 82 écrans dessinés et passés « à valider » (page 10 : 17, page 11 : 40, page 12 : 25), cadre de MQ-213 créé (identifiant 308:238), étiquette « Validée » ajoutée sur MQ-256, rangées réalignées. Version Figma « Écrans restants des autres formats, du web et du back-office ».
- Dépôt : `docs/design/maquettes.json` (82 statuts, identifiant de MQ-213), `docs/design/maquettes.md` (régénéré), `docs/design/figma.md` (lot, données du 5 décembre, bibliothèque), `docs/design/rapports/2026-12-05-ecrans-restants.md` (nouveau), `scripts/figma/bibliotheque-maquettes.js` (nouveau), `CHANGELOG.md`, `docs/suivi/journal.md`, `docs/suivi/etat-du-projet.md`.
- Tests : 69 tests verts, `docs:check` vert.
- Écarts par rapport au plan : la page 10 comptait 17 cadres à concevoir (et non 18). Une première passe s'écartait des données fictives communes (établissements, prêts, budget, consignes de LiVi IA, date du jour) ; 51 écrans ont été repris pour s'y aligner. Le back-office garde son propre scénario daté de début décembre. MQ-214 reste à faire (V2).
