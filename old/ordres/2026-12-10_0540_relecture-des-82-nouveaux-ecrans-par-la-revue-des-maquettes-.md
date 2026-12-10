# Ordre : Relecture des 82 nouveaux écrans par la revue des maquettes et la conformité

- Reçu le : 2026-12-10T04:40:21.262Z
- Statut : livré

## Texte de l'ordre

reprise avec connexion navigateur claude et chrome connecté si besoin (10 déc. 2026, 05:35). Reprise de l'étape proposée le 5 déc. : « Ensuite, je peux faire relire ces 82 écrans par l'agent de revue des maquettes, et la fiscalité, LiVi IA et l'éditeur promotionnel par l'agent de conformité, avant votre validation. »

## Interprétation

- Ce qui sera fait : relecture des 82 cadres du lot du 5 déc. (pages 10, 11 et 12) par l'agent `revue-maquettes` ; avis de l'agent `conformite` sur les écrans sensibles (fiscalité, LiVi IA, éditeur promotionnel, puis données tierces, analyses, DSP2, partage, connexion et back-office) ; rapports versés dans `docs/qualite/revues/`.
- Ce qui ne sera pas fait : aucune correction dans Figma ni dans le code ; aucun statut de maquette changé (les 110 écrans restent « à valider »).
- Points à valider avec le porteur de projet : corrections à lancer, décisions listées dans les deux rapports (crédits de Signature, essai gratuit, frais de LiVi IA, valeurs anciennes, méthodes par établissement, prototype hors iPhone).

## Plan

| Lot | Agent | Critère d'acceptation |
|---|---|---|
| Revue des 82 cadres | `revue-maquettes` | Chaque cadre lu, capturé dans son mode d'origine, contrôles automatiques passés ; rapport `docs/qualite/revues/2026-12-10-revue-maquettes-lot-5-dec.md` |
| Écrans sensibles | `conformite` | Avis par écran avec la règle citée ; `docs/qualite/revues/2026-12-10-conformite-lot-5-dec.md` |
| Docs et pull request | agent principal | Journal, CHANGELOG, état du projet, ordre complété ; `docs:check` et tests verts |

## Fichiers archivés avant modification

- Aucun fichier remplacé.

## Résultat

- Revue des maquettes : 70 constats sur le lot (14 bloquants, 32 majeurs, 24 mineurs) ; 56 cadres sur 82 portent au moins un constat bloquant ou majeur ; les trois pages sont à reprendre. Thèmes secondaires vérifiés sur un échantillon de 11 cadres ; aucune modification durable dans Figma.
- Conformité : 30 écrans ; 4 bloquants (MQ-179, MQ-230, MQ-183, MQ-198), 20 conformes avec réserve, 6 conformes. Plafonds de MQ-235 vérifiés en ligne le 10 déc. : exacts pour 2026.
- Fichiers créés : `docs/qualite/revues/2026-12-10-revue-maquettes-lot-5-dec.md`, `docs/qualite/revues/2026-12-10-conformite-lot-5-dec.md`. Modifiés : `CHANGELOG.md`, `docs/suivi/journal.md`, `docs/suivi/etat-du-projet.md`.
- Contrôles : `node scripts/verifier-docs.mjs` (docs cohérentes) ; 69 tests réussis.
- Écart par rapport au plan : la revue des maquettes s'est arrêtée une fois sur la limite d'usage, puis a repris le même jour à 10 h 48 (« Réessayer »).
