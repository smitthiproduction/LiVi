# 0012 — Premier lancement, offres mensuelles sur le web et dossier pour les financeurs

- Date : 2026-12-12
- Statut : acceptée (réponses du porteur du 12 décembre, après les synthèses des deux revues)

## Contexte

Le porteur a demandé de refaire les neuf documents du dossier (cadrage, cahier des fonctionnalités, business plan, prévisionnel, présentation, parcours, revues et ajustements des maquettes, cahier des charges) pour les rendre présentables à des investisseurs, des banques et des organismes publics. Le dossier a d'abord été vérifié par deux revues indépendantes.

**Comité de lecture (15 experts)** : 518 constats, dont 12 bloquants. Verdict :
- prêt d'honneur et aides : prêt après corrections ;
- banque : pas prêt ;
- business angels et financement participatif : pas prêt ;
- capital-risque : hors cible.

**Contre-expertise (21 agents)** : le dossier n'est pas présentable en l'état.
- Le tableur de 2026 est exact, mais ses hypothèses et ses offres sont dépassées.
- Une fois corrigée, la trésorerie de fin 2029 du scénario central tombe vers −40 k€.
- Le calendrier du MVP à 73 fonctions est intenable pour un fondateur seul.

Les deux synthèses sont hors du dépôt : `livi-dossiers/revue-documents/2026-12-12-LDC/SYN-synthese.md` et `livi-dossiers/contre-expertise/2026-12-12-LDC/SYN-synthese.md`.

## Décision

1. **Pièce qui fait foi** : le catalogue, les règles du dépôt et les décisions 0001 à 0012.
   - Les documents d'octobre et de novembre 2026 sont réécrits à partir de ces pièces.
   - Le cadrage d'octobre (agent autonome, profils, score maison) sort du dossier remis aux financeurs. Il est remplacé par un cadrage réécrit qui dit ce qui est retenu et ce qui est écarté, et pourquoi.

2. **Premier lancement sur iPhone seul**, pour deux cibles : l'épargnant et le foyer, et l'investisseur actif. Le MVP compte 46 entrées du catalogue.
   - **36 fonctions** :
     - comptes : CPT-01, CPT-02, CPT-03, CPT-04, CPT-08, CPT-12 ;
     - patrimoine : PAT-01, PAT-02, PAT-03, PAT-04, PAT-06, PAT-07, PAT-08 ;
     - investissement : INV-01, ANA-01 ;
     - budget : BUD-01, BUD-02, BUD-03, BUD-04, BUD-06 ;
     - tableau de bord : STA-01, STA-05 ;
     - recherche : REC-01, REC-02 ;
     - sécurité : SEC-01, SEC-02, SEC-03, SEC-07, SEC-08 ;
     - compte : USR-01, USR-03, USR-07, USR-08, USR-11, USR-13, USR-14.
   - **8 outils de back-office** : BO-01, BO-03, BO-04, BO-07, BO-08, BO-11, BO-13, BO-21.
   - **2 exigences transverses** : FMT-01, FMT-06.
   - **Fonctions intégrées à d'autres** :
     - une vue « Positions » dans PAT-01 : un même titre détenu sur plusieurs comptes sur une ligne ;
     - les menus de fiche (FIC-01) dans PAT-02 ;
     - la recherche tolérante (REC-08) dans REC-01 et REC-02 ;
     - les dividendes, coupons et intérêts comme types d'opération dans CPT-01 ;
     - l'épargne de précaution dans BUD-06 ;
     - le signalement d'un problème (USR-10) dans l'aide.
   - **Sauvegarde au lancement** : iCloud et un second cloud externe. Les autres clouds et l'option serveur LiVi arrivent ensuite.
   - **Cours** : de clôture ou différés au MVP. Le meilleur prix d'achat et de vente (FIC-12) passe en V2 (2029), sur devis de licence.
   - **Reportées**, et datées dans le catalogue :
     - au web : la connexion Google, le web adaptatif, les appareils et sessions, la double authentification ;
     - au reste du produit : le centre de notifications (la décision 0007 est modifiée sur ce point, les notifications système restent), les statistiques avancées, le simulateur de seuil de revente (à corriger d'abord), le fil d'activité, la fiche enseigne et la remontée de corrections, l'annuaire public des établissements ;
     - en attente d'avis juridique : la contribution aux statistiques anonymes et l'option Confidentialité à vie ;
     - au back-office : les autres outils, dont une partie sera remplacée au début par des services du marché (suivi des erreurs, page d'état).

3. **Calendrier, scénario central**
   - Juillet 2027 : bêta fermée par TestFlight.
   - Octobre 2027 : lancement public sur l'App Store.
   - Avril 2028 (V1.5) : web, avec l'abonnement mensuel, connexion Google, synchronisation bancaire, Signature et LiVi IA.
   - 2029 (V2), puis 2030 (V3).

   Le scénario favorable garde un lancement public en juillet 2027, le défavorable le place en janvier 2028. Ces dates sont indicatives : elles seront recalées sur la vitesse de développement mesurée pendant la bêta.

4. **Offres**
   - Essentiel : gratuit.
   - Plus : 40 € par an, ou 4,99 € par mois sur le web.
   - Signature : 150 € par an, ou 16,99 € par mois sur le web.
   - L'App Store ne vend que l'abonnement annuel ; la formule mensuelle n'existe que sur le web, plus chère pour couvrir les frais de paiement et une résiliation plus forte.
   - Aucun essai gratuit (décisions 0010 et 0011, confirmées).
   - La preuve de demande passe par la liste d'attente, des entretiens avec de vrais utilisateurs et la bêta. Une pré-commande a été proposée mais n'est pas retenue.
   - Les prix sont confirmés après le calcul du prévisionnel. Des prix plus élevés (49 € ou 59 € pour Plus) réduisaient le besoin de financement, mais le porteur garde 40 € et 150 €.
   - Le point 3 de la décision 0010 est modifié pour la seule formule mensuelle sur le web. Les trois cartes restent de même poids, sans offre présélectionnée.

5. **Revenus annexes hors du scénario central** : affiliation vers les courtiers (désactivée jusqu'à l'avis juridique et l'ORIAS, décision 0008), statistiques anonymes, offre conseillers et option Confidentialité à vie.
   - Ils sont chiffrés à part, dans un scénario « options » qui dit à quelle condition chacun s'ouvre.
   - Au lancement, la contribution anonyme n'existe pas encore : la limite d'Essentiel est de 5 comptes pour tous.

6. **Financement** : trois leviers combinés.
   - **Un plan de dépenses encore réduit**, décidé après le premier calcul du prévisionnel :
     - aucune rémunération du fondateur avant janvier 2030 ;
     - données de marché limitées aux cours de clôture jusqu'en 2029 ;
     - services du marché à la place d'une partie du back-office.
   - **Des prêts et des aides** :
     - apport de 8 000 € ;
     - prêt d'honneur de 30 000 € apporté en compte courant ;
     - prêt bancaire de 15 000 € avec 6 mois de différé ;
     - Bourse French Tech calculée sur les dépenses éligibles du programme (environ 13,9 k€ au central), à faire valider par Bpifrance.
   - **Deux levées conditionnées à des jalons** :
     - 70 000 € en juillet 2028, si au moins 150 abonnés payants en juin 2028 ;
     - 90 000 € en avril 2030, si au moins 600 abonnés payants en mars 2030.

   Le prévisionnel 2027-2031 (hors dépôt) montre que le scénario central n'atteint pas l'équilibre en 2031, même avec ces deux levées. Sans levée, le besoin médian est d'environ 150 k€ au-delà des prêts et des aides (10 000 tirages). Si le jalon 1 n'est pas atteint, un plan d'économies et une réorientation s'appliquent.

7. **Rémunération du fondateur** : aucune avant janvier 2030 (d'abord « avant mi-2029 », reportée par le porteur après le calcul du prévisionnel). Ses revenus personnels pendant cette période sont décrits à part dans le business plan.

8. **Fiscalité et création de la société**
   - Option pour la TVA dès l'immatriculation, au régime réel avec déclaration mensuelle.
   - Capital de 8 000 € entièrement libéré, condition du taux réduit d'impôt sur les sociétés.
   - Code, maquettes et design system créés avant la société : ils lui sont cédés par un acte écrit.

9. **Pays de vente**
   - Union européenne et Espace économique européen seulement, sur l'App Store comme sur le web, à commencer par la France.
   - LiVi IA est réservé aux résidents de l'Union.
   - L'App Store est fermé hors de cette zone. Le formulaire fiscal américain d'Apple est rempli avec la convention France–États-Unis.

10. **Nom et dépôt**
    - Une recherche d'antériorité sur le nom « LiVi » précède tout dépôt de marque, et un nom de repli est préparé.
    - Le dépôt de code passe en privé. Le changement est à faire par le porteur, car l'accès GitHub de la session ne permet pas de modifier les paramètres.

## Conséquences

- **Catalogue** : 46 entrées au MVP. Les étapes deviennent :
  - MVP (oct. 2027) ;
  - V1.5 (avr. 2028) ;
  - V2 (2029) ;
  - V3 (2030).
- **Fonctions réécrites** : PAT-01, PAT-02, CPT-01, BUD-06, SEC-02, USR-11, USR-14, BO-01. `scripts/generer-docs.ts` est mis à jour.
- **Prévisionnel 2027-2031** : nouveau tableur hors dépôt.
  - Sur 60 mois, en trois scénarios.
  - Il suit les encaissements, la TVA, l'impôt, le bilan et la capacité de remboursement.
  - Hypothèses sourcées, sensibilités et probabilités.
  - Les revenus annexes sont dans un scénario séparé.
- **Documents réécrits hors dépôt** : business plan, présentation, cahier des charges, cahier des fonctionnalités, parcours, revues et ajustements des maquettes, cadrage. `docs/business/README.md` renvoie vers les nouvelles versions.
- **Maquettes** : les écrans des fonctions sorties du MVP gardent leur statut. L'accueil, les offres et l'abonnement (USR-11, USR-14) sont à reprendre pour la formule mensuelle sur le web.
- **Code** : les défauts relevés par la contre-expertise sont traités dans un lot séparé :
  - rendement personnel qui inverse le signe des fortes pertes ;
  - seuil de revente qui impose une perte ;
  - lecture de « -12.50 » ;
  - plage de versions de Next.js exposée à la CVE-2025-55182 ;
  - absence de fichier de verrouillage des dépendances.
- **Décisions encore ouvertes** :
  - prix de l'option serveur LiVi ;
  - montage de la contribution anonyme (après avis) ;
  - lieu de traitement de LiVi IA (API directe aux États-Unis ou région européenne d'un cloud) ;
  - alertes de consigne quand l'application est fermée ;
  - synchronisation entre plusieurs appareils (au MVP, un seul iPhone écrit) ;
  - seuil du point de décision qui suit le lancement.
