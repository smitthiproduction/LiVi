# 0013 — Plan sobre : lancement sans levée, chaîne YouTube et services payés à l'usage

- Date : 2026-12-12
- Statut : acceptée (ordre du porteur du 12 décembre, 12 h 31 à 12 h 46, et réponses aux questions du même jour)
- Modifie : décision 0012, points 6 (financement) et 7 (rémunération du fondateur)

## Contexte

Le prévisionnel de la décision 0012 montrait un scénario central déficitaire jusqu'en 2031, financé par deux levées. Le porteur a contesté ce résultat : LiVi doit pouvoir se lancer sans aucun soutien financier dans un scénario plausible.

La vérification n'a trouvé aucune erreur de calcul. L'erreur était de cadrage. Le plan avait été monté « pour des financeurs » et chargeait des dépenses que le porteur n'avait pas décidées :
- avocat à 10 000 € et test d'intrusion à 8 000 € avant le lancement ;
- identité de marque et freelances ;
- publicité payée, avec un rapport valeur sur coût de 0,80 ;
- rémunération du fondateur dès 2030 ;
- forfait minimum de 250 € par mois chez l'agrégateur bancaire.

Le modèle réel du porteur est différent :
- il code lui-même avec Claude Code ;
- l'offre gratuite fonctionne en local, avec saisie et import de fichiers CSV ;
- la sauvegarde passe par le cloud de l'utilisateur ;
- la synchronisation et les autres services tiers sont payés à l'usage et couverts par l'abonnement, avec une marge.

## Décision

1. **Le plan sobre devient le scénario central** de tout le dossier.
   - Aucune levée, aucune aide comptée.
   - Apport de 8 000 €.
   - Un coussin pour passer le creux de 2028-2029 : un prêt bancaire de 15 000 € sur 60 mois, ou un apport porté à environ 14 100 €.
   - Prêt d'honneur et Bourse French Tech restent des options. Une levée n'est envisagée qu'après le point mort, pour accélérer.
2. **Aucune rémunération du fondateur par la société sur 2027-2031** dans le plan. Il se rémunère sur les bénéfices, après le point mort.
3. **Charges fixes limitées à l'obligatoire et au nécessaire**, au niveau d'usage atteint :
   - modèles juridiques relus au forfait (1 000 € en 2027) ;
   - revue de sécurité externe avant l'ouverture de la synchronisation bancaire (2 000 € en 2028, puis 3 000 € par an), revue interne outillée avant le lancement ;
   - expert-comptable en ligne, assurance, médiateur, comptes développeur ;
   - aucun freelance ni prestataire payé d'avance ;
   - charges fixes de 7,4 k€ en 2027 et de 20,0 k€ en 2031, imprévus de 5 % compris.
4. **Cours de marché sous licence d'affichage dès le lancement** (1 900 € en 2027), comme avant.
5. **Services payés à l'usage, compris dans les offres et couverts par leur prix**, avec une marge :
   - synchronisation bancaire (Plus et Signature), sans forfait minimum : offre à l'usage exigée de l'agrégateur ;
   - LiVi IA (Signature), crédits plafonnés et recharges payantes ;
   - sauvegarde sur les serveurs de LiVi : incluse dans Signature, en option payante pour Essentiel et Plus (décision 0011, confirmée) ;
   - un quota par offre pour chaque service, pour qu'un gros utilisateur ne coûte jamais plus qu'il ne paie.
6. **Acquisition sans publicité payée** : une chaîne YouTube et des contenus sur la finance personnelle, tenus par le fondateur dès janvier 2027.
   - Pédagogie seulement : aucune recommandation sur un instrument financier, aucune promotion d'un placement ou d'un prestataire financier.
   - Le lien du fondateur avec LiVi est dit dans chaque vidéo qui en parle.
   - L'avis de l'avocat sur cette communication est obtenu avant la première vidéo.
   - Une page d'attente publique, avec les vrais prix, note la source de chaque inscrit.
   - La publicité ne sera testée que sur les bénéfices, et seulement si un abonné obtenu coûte moins que sa marge sur sa durée de vie (82,68 €).
7. **Points de contrôle sans levée** :
   - juin 2028 : abonnés payants (136 au central) ; sinon, report des dépenses de croissance ;
   - octobre 2028 : premier renouvellement (45 %) ;
   - octobre 2029 : point mort ;
   - décembre 2029 : moins de 200 abonnés payants déclenchent l'arrêt ou la réorientation, avant toute dette nouvelle.

   Les seuils exacts restent à fixer par le porteur.

## Conséquences

- **Prévisionnel 2027-2031, version 3 « plan sobre »** (hors dépôt). Scénario central :
  - 478 abonnés payants fin 2029, 1 344 fin 2031 ;
  - chiffre d'affaires 2031 : 70 282 € ;
  - excédent brut d'exploitation 2031 : +28 509 € ;
  - rentable chaque mois dès octobre 2029.
- **Trésorerie** : avec l'apport seul, son point bas est de −6 038 € en mai 2029. Avec le prêt de 15 000 €, il est de +2 292 €, et la trésorerie finit 2031 à 47 159 €.
- **Prudent** : jamais rentable. **Ambitieux** : rentable chaque mois dès juin 2028.
- **10 000 tirages** :
  - besoin médian au-delà de l'apport : 11 451 € ;
  - excédent brut d'exploitation 2031 positif dans 98,9 % des tirages ;
  - sans mesure de gestion, trésorerie négative avant fin 2031 dans 70 % des tirages, même avec le prêt.

  Couvrir 8 tirages sur 10 demanderait environ 30 000 € sur 7 ans : la taille du coussin reste à décider par le porteur.
- **Documents du dossier mis à jour le même jour** :
  - business plan ;
  - présentation ;
  - cahier des charges ;
  - cadrage ;
  - cahier des fonctionnalités ;
  - parcours ;
  - état des maquettes.
- **Fiche de contraintes du porteur** : `docs/business/fiche-contraintes.md`. Elle est le point de départ de toute vérification de chiffrage. Le plugin `realisme-chiffrage` (agent « Vérificateur du réalisme des coûts ») la lit avant tout chiffre.
- **Maquettes** : la page d'attente publique est à ajouter à l'inventaire (web) avant le printemps 2027.
- **Décisions encore ouvertes** :
  - taille du coussin ;
  - grille de quotas par offre et coût de chaque quota ;
  - prix de l'option serveur LiVi pour Essentiel et Plus ;
  - seuils des points de contrôle.
