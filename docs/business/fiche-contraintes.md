# Fiche de contraintes du porteur

- Projet : LiVi
- Date : 2026-12-12
- Statut : établie à partir des décisions et des ordres du porteur ; à valider par le porteur

Cette fiche est le point de départ de tout chiffrage : business plan, prévisionnel, budget, cahier des charges. Une dépense qui la contredit n'entre pas dans le scénario central ; une dépense qu'elle ne couvre pas est montrée à part, comme un choix. Elle se vérifie avec le plugin `realisme-chiffrage` (commande `/realisme-chiffrage:verifier`).

| Rubrique | Contenu | Source | Statut |
|---|---|---|---|
| Qui construit le produit | Le porteur seul, avec Claude Code ; aucun prestataire payé d'avance | Ordre du 12 déc. 2026, 12 h 31 ; décision 0013 | Confirmée |
| Offre gratuite : ce qu'elle fait | Saisie manuelle et import CSV, 5 comptes | Ordre du 12 déc., 12 h 31 ; décision 0012 | Confirmée |
| Offre gratuite : où elle tourne | Sur l'appareil, sans appel serveur pour les données financières | Décision 0011 | Confirmée |
| Données : où elles vivent | Sur l'appareil, chiffrées ; jamais collectées par LiVi | Décision 0011 | Confirmée |
| Sauvegarde : qui la paie | Cloud de l'utilisateur, à sa charge ; serveurs de LiVi inclus dans Signature, en option payante pour Essentiel et Plus | Décision 0011 ; ordre du 12 déc., 12 h 43 | Confirmée |
| Services tiers payés à l'usage | Synchronisation bancaire, IA, sauvegarde serveur, données de marché | Décisions 0011, 0012, 0013 | Confirmée |
| Refacturation de ces services | Compris dans les offres, couverts par leur prix avec une marge ; quota par offre | Ordres du 12 déc., 12 h 31 et 12 h 43 ; décision 0013 | Confirmée (marge chiffrée à confirmer) |
| Agrégateur bancaire | Payé à l'usage, sans forfait minimum | Ordre du 12 déc., 12 h 31 | Confirmée |
| Données de marché | Licence d'affichage dès le lancement | Réponse du 12 déc. « Non, cours dès le lancement » | Confirmée |
| Acquisition | Chaîne YouTube et contenus du fondateur dès janvier 2027 ; aucune publicité payée | Ordre du 12 déc., 12 h 35 ; décision 0013 | Confirmée |
| Rémunération du porteur | Aucune par la société sur 2027-2031 dans le plan | Décision 0013 | Confirmée |
| Embauches | Aucune avant le point mort | Décision 0013 | Confirmée |
| Financement accepté | Apport de 8 000 € ; coussin bancaire ; aucune levée ni aide comptée | Réponse du 12 déc. « Plan sobre au centre » ; décision 0013 | Confirmée (taille du coussin à confirmer) |
| Calendrier | Bêta en juillet 2027, lancement en octobre 2027, V1.5 en avril 2028 | Décision 0012 | Confirmée |
| Prix des offres | Plus 40 € par an ou 4,99 € par mois sur le web ; Signature 150 € par an ou 16,99 € par mois sur le web | Décision 0012 | Confirmée |
| Canaux de vente | App Store en annuel seul (commission de 15 %) ; web avec Stripe | Décision 0012 | Confirmée |
| Obligations légales du secteur | Neutralité, aucun ordre sans validation ordre par ordre, RGPD, médiateur de la consommation, communication commerciale identifiable | `CLAUDE.md` § 2 ; décision 0013 | Confirmée |
| Dépenses refusées | Avocat à 10 000 € et audit à 8 000 € avant le lancement, identité de marque, freelances, publicité, salaire, forfait minimum de l'agrégateur | Décision 0013 | Confirmée |

## Paliers d'utilisateurs à calculer
0 · 100 · 1 000 · 10 000 · 100 000 utilisateurs, en séparant gratuits et payants par offre.

## Questions ouvertes
- Taille du coussin : 15 000 € (couvre le central) ou environ 30 000 € sur 7 ans (8 tirages sur 10 sans mesure de gestion).
- Grille de quotas par offre (comptes synchronisés, crédits d'IA, espace de sauvegarde) et marge visée sur chaque service.
- Prix de l'option serveur LiVi pour Essentiel et Plus.
