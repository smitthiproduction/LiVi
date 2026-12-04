# 0010 — Validation des lots de novembre, cinq onglets datés et direction aérée

- Date : 2026-12-04
- Statut : acceptée (points 1 à 3 le 4 décembre à 23 h 40 ; point 4 le 5 décembre à 0 h 11, après l'échantillon : « c'est davantage mieux »)

## Contexte
Le rapport d'ajustement du 26 novembre (`docs/design/rapports/2026-11-26-ajustements-maquettes.md`) laissait 136 écrans « à valider » et 16 décisions au porteur. Le 4 décembre, le porteur valide les écrans et demande de reprendre toutes les corrections relevées par les agents, puis de retravailler le design pour une meilleure lisibilité, en s'inspirant de Revolut sans le copier, avec une interface plus aérée.

Au catalogue, LiVi IA sort en octobre 2027 (IA-01 à IA-03, V1.5) et le module Marchés mondiaux en 2028 (MON-01 à MON-12, V2). Au lancement de juillet 2027, seuls la recherche dans le référentiel (REC-02, REC-08), les fiches d'actif (FIC-01) et le simulateur de seuil de revente (IA-07) relèvent de ces deux onglets.

## Décision
1. **Validation** : les 136 écrans « à valider » au 4 décembre passent en « validée ». Une version Figma est enregistrée. Un écran repris ensuite repasse « à valider ».
2. **Cinq onglets datés** : la barre d'onglets garde Accueil, Patrimoine, Budget, Marchés, LiVi IA sur tous les formats (décision 0009). Au lancement, Marchés ouvre la recherche d'actifs et les fiches, et présente ce qui arrive avec sa date (filtres par classe et statistiques clés dès octobre 2027 ; Monde, globe, carte et découverte en 2028). LiVi IA présente l'offre Signature datée d'octobre 2027 et donne accès au simulateur de seuil de revente, disponible dès le lancement. Les dates sont réglées dans le back-office (BO-01) et retirées à la sortie.
3. **Offres à égalité, paiement annuel** : Essentiel (gratuit), Plus (40 € par an) et Signature (150 € par an) restent trois cartes de même poids, un bouton chacune, sans mise en avant ni essai gratuit, sans formule mensuelle (décisions 0005 et 0009).
4. **Direction aérée** (acceptée sur échantillon) : marges latérales et espaces plus grands, lignes de liste plus hautes, moins d'éléments par écran et « Tout voir » pour le reste, titres de section plus lisibles, plancher de 13 pt pour les informations critiques. Elle est d'abord dessinée sur cinq écrans (Accueil, Patrimoine, Budget, fiche d'un actif, offres), à côté de l'existant, puis étendue à tout le fichier après accord du porteur. Les nouvelles valeurs entrent dans `tokens.json` à ce moment-là seulement.

## Conséquences
- Maquettes : statuts mis à jour dans `docs/design/maquettes.json` et dans les cadres Figma ; nouvel écran Marchés daté ; LiVi IA (MQ-212) relu ; échantillon de la direction aérée sur une page dédiée du fichier.
- Les reportés du rapport du 26 novembre sont traités par priorité, avec les liens du prototype et les écrans manquants.
- Restent au porteur : limite de connexions (C22), ce que compte la limite d'Essentiel (N-002), séparation du pro et du perso sans l'option Société, avis RGPD sur la contribution, calendrier, financement, positionnement et visibilité du dépôt.
- Extension du 5 décembre : les 181 écrans de « Parcours iPhone » reçoivent les espacements de l'échantillon (marge 20, sections 32, lignes 16 / 20, titres de section en `Interface/title-3`), une hauteur ajustée au contenu et des barres fixes au défilement (barre d'onglets, barre d'action et indicateur ancrés en bas, barre système en haut). L'accueil et ses états reçoivent les actions rapides et la carte « Évolution », le budget la barre du mois et l'en-tête « Enveloppes ».
- Statuts : l'application des espacements approuvés sur l'échantillon ne change pas le statut d'un écran ; un écran dont la structure change repasse « à valider » (MQ-024, MQ-027, MQ-028, MQ-029, MQ-237, MQ-239, MQ-079, MQ-272).
- Code : marge de 20 pt sur iPhone (`apps/mobile/src/theme/formats.ts`), 32 pt entre les sections (`Ecran`), mêmes valeurs sur le web en petite largeur ; usages des jetons d'espacement précisés dans `tokens.json` (aucune valeur nouvelle).
- Extension du 5 décembre, suite : pages « 10 · Autres formats », « 11 · Web » et « 12 · Back-office ». Marges selon la classe de taille (12 pt sous 360 pt, 20 en compacte, 24 en moyenne, 32 en étendue, 40 px sur le web), 32 entre les sections, mêmes lignes et titres ; l'accueil de chaque format reçoit les actions rapides et la carte « Évolution » (sur le web, la carte seule : Importer et Ajouter sont déjà dans l'en-tête) ; rail et barre latérale fixes et étirés. Les 11 accueils restructurés repassent « à valider » (MQ-125, MQ-127, MQ-130, MQ-132, MQ-134, MQ-136, MQ-138, MQ-141, MQ-246, MQ-247, MQ-149).
