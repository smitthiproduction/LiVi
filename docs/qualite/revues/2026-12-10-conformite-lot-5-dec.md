# Revue de conformité — écrans sensibles du lot du 5 déc. 2026

- **Date** : 10 déc. 2026
- **Revue** : agent `conformite` (skill `livi-conformite`). Ce document signale des écarts aux règles du dépôt ; ce n'est pas un avis juridique.
- **Objet** : maquettes Figma « LiVi — Maquettes » au statut « à valider », dessinées le 5 déc. 2026 (`docs/design/rapports/2026-12-05-ecrans-restants.md`).

## Périmètre

30 écrans, d'après les textes extraits du fichier Figma le 10 déc. 2026.

- Examinés en priorité : MQ-176 (fiscalité) ; MQ-179, MQ-230, MQ-144, MQ-175, MQ-231 (LiVi IA) ; MQ-240, MQ-241, MQ-242, MQ-243 (éditeur promotionnel et annonce).
- Examinés plus rapidement : MQ-161, MQ-163, MQ-164, MQ-168, MQ-172 (fiches et données tierces) ; MQ-173, MQ-174 (analyses) ; MQ-228 (DSP2) ; MQ-178 (partage avec un conseiller) ; MQ-148, MQ-129 (connexion) ; MQ-182, MQ-183, MQ-184, MQ-186, MQ-196, MQ-197, MQ-198, MQ-213, MQ-235 (back-office).

## Sources lues

- Textes des écrans : extraction du fichier Figma du 10 déc. 2026 (fichier de travail hors dépôt).
- `CLAUDE.md` : §2 (interdits absolus), §5 (ton, sources et fraîcheur, signe et flèche).
- `docs/reglementation/` : `README.md`, `ordres-courtiers.md`, `donnees-et-consentement.md`, `donnees-tierces-et-licences.md`.
- `docs/suivi/decisions/` : 0002, 0004, 0005, 0006, 0007, 0008, 0009, 0010.
- `docs/produit/catalogue.json` : IA-01 à IA-10, STA-04, FIS-01 à FIS-05, INV-07, ANA-02, ANA-03, ANA-07, REC-04, FIC-07, FIC-09, FIC-13, CPT-06, CPT-11, FAM-01, B2B-01, B2B-02, SEC-02, SEC-04, SEC-05, SEC-09, USR-02, USR-03, USR-09, USR-11, USR-12, USR-14, PAT-04, BO-01, BO-02, BO-08, BO-09, BO-10, BO-11, BO-15, BO-20, BO-27, BO-28, BO-29, BO-30.
- Compléments : `docs/produit/navigation.md` (règles d'affichage), `docs/design/maquettes.md` (priorité de chaque écran), `docs/architecture/donnees-et-chiffrement.md`, `apps/api/src/modules/messages/catalogue.ts` (`IA_DEMANDE_DE_CONSEIL`, `ORDRE_NON_DISPONIBLE`), `docs/suivi/etat-du-projet.md`, `rapports-ux/_synthese.md`, `.claude/skills/livi-conformite/SKILL.md`.

## Synthèse

| Avis | Nombre | Écrans |
|---|---|---|
| Bloquant | 4 | MQ-179, MQ-230, MQ-183, MQ-198 |
| Conforme avec réserve | 20 | MQ-176, MQ-144, MQ-175, MQ-231, MQ-240, MQ-241, MQ-242, MQ-161, MQ-163, MQ-164, MQ-168, MQ-172, MQ-174, MQ-228, MQ-178, MQ-148, MQ-182, MQ-196, MQ-213, MQ-235 |
| Conforme | 6 | MQ-243, MQ-173, MQ-129, MQ-184, MQ-186, MQ-197 |

Aucun bouton « Acheter » ou « Vendre », aucun mot interdit employé de façon affirmative, aucun lien commercial dans LiVi IA ni dans les écrans de marché. Les blocages portent sur :
- l'ordre préparé sans la mention imposée, avec une validation de consigne qui peut passer pour une validation d'ordre (MQ-179) ;
- une offre non sortie présentée comme achetable (MQ-230) ;
- l'affiliation montrée sans son état désactivé (MQ-183) ;
- un seuil de publication des statistiques anonymes inférieur à la règle (MQ-198).

## Réponses aux questions posées

1. **Conseil.** Aucun texte ne recommande un actif. Trois formulations restent à risque :
   - le « gain net des frais d'IA » (MQ-144) peut laisser croire que LiVi IA produit la performance ;
   - la projection de MQ-174 doit dire que le rendement vient de l'utilisateur et donner la règle de calcul de l'âge d'indépendance ;
   - MQ-172 est neutre, mais le filtre de notation doit afficher son agence et rester désactivable.

   Le texte extrait de MQ-179 ne contient pas de gain net des frais d'IA : seul MQ-144 l'affiche, et MQ-174 affiche les frais.
2. **Ordres.** Rien n'est transmis : « Non transmis » au journal, `ordres.api` verrouillé en MQ-184. Trois problèmes en MQ-179 :
   - la mention imposée « non disponible, soumis à l'avis juridique » manque (IA-04, `navigation.md`) ;
   - « aperçu non disponible » a un double sens ;
   - le journal enchaîne « Consigne validée · Face ID » puis « Ordre préparé » sans dire que la validation de la consigne ne vaut pas validation d'un ordre (règles 2 et 3 de `ordres-courtiers.md`).

   La formulation n'est pas assez claire : bloquant. MQ-231 et MQ-144 sont plus clairs, avec réserve.
3. **Fiscalité.** « Pas un conseil fiscal » et « à vérifier » sont présents, sans optimisation. Il manque l'année et la date des règles appliquées. « Le PEA n'est pas concerné » est une affirmation fiscale générale. L'estimation IFI conclut « Non concerné » sans les règles d'abattement datées qu'exige FIS-04.
4. **IA.**
   - L'IA est signalée (« LiVi IA », badge en MQ-175).
   - Le journal est non modifiable et exportable (MQ-179).
   - Le refus de conseil est annoncé (MQ-230) et journalisé (MQ-179), mais « 1 conseil refusé » est ambigu.
   - Avant l'achat (MQ-230), « 150 € par an TTC » et « 400 crédits par mois » sont clairs. Manquent la valeur en euros des crédits, le plafond quotidien et le prix des packs.
   - Le back-office annonce 200 crédits (MQ-183, MQ-196), ce qui contredit la décision 0009.
5. **Publicité.**
   - L'éditeur exclut la promotion de produit financier et impose la double validation (MQ-240, MQ-241).
   - La campagne « Rapport commenté » vise tous les abonnés Signature, sans filtre de consentement.
   - Le pied d'e-mail est conforme sur le fond (MQ-242).
   - Les partenaires « Lien commercial » (MQ-183) ont un agrément vérifié. Mais l'affiliation n'est ni montrée désactivée, ni limitée au comparatif des lieux (décision 0008).
6. **Données.**
   - DSP2 : correct sur le fond ; l'agrégateur est à nommer avec son statut exact (MQ-228).
   - Statistiques anonymes : l'exclusion des données synchronisées est affichée, mais le seuil est de 20 au lieu de 50 (MQ-198).
   - Journaux : conformes (MQ-186).
   - Accès assisté : consenti, limité et journalisé ; la cohérence avec le chiffrement de bout en bout reste à confirmer (MQ-182).
   - Partage temporaire : conforme à B2B-01 ; l'authentification du professionnel est à préciser (MQ-178).
7. **Abonnement.** Prix TTC (MQ-230, MQ-183), résiliation en trois clics et rappel avant renouvellement (MQ-230). Manquent :
   - le renouvellement automatique et le lieu de résiliation en cas d'achat sur l'App Store (MQ-230) ;
   - la période des prix (MQ-183).

   L'essai gratuit de 14 jours (MQ-183) s'écarte de la décision 0010.
8. **Plafonds (MQ-235).** Le dépôt ne donne aucune valeur de plafond : rien à comparer, donc aucune contradiction relevée. La date et la source de chaque règle doivent apparaître (PAT-04). Voir aussi le complément en fin de document.

## Avis par écran

Chaque ligne porte l'avis d'un constat. L'avis de l'écran est le plus sévère de ses lignes (voir la synthèse).

### Fiscalité

| Écran | Avis | Règle et page citées | Constat | Correction proposée (formulation exacte) |
|---|---|---|---|---|
| MQ-176 | Conforme avec réserve | `docs/reglementation/README.md` (Documents fiscaux : aide au calcul « à vérifier », aucune optimisation) ; FIS-01 à FIS-04 | Mentions « à vérifier par vous · pas un conseil fiscal » présentes ; aucune optimisation. Ni l'année des revenus ni la date des règles ne sont affichées. | « Aides au calcul à partir de vos opérations · revenus 2025, règles fiscales en vigueur au [date] · à vérifier par vous · pas un conseil fiscal » |
| MQ-176 | Conforme avec réserve | FIS-01 (aide au calcul, pas un conseil fiscal) | « le PEA n'est pas concerné » énonce une règle fiscale générale, qui peut être inexacte selon la situation (retrait). | « Plus-values mobilières : aucune cession sur compte-titres · ce récapitulatif ne couvre pas le PEA » |
| MQ-176 | Conforme avec réserve | FIS-04 (« Estimation indicative ; règles d'abattement datées ») | « Non concerné » tranche la situation fiscale de l'utilisateur, sans seuil, sans abattements, sans date des règles. | « Estimation IFI · indicative · Assiette nette estimée à partir de vos biens saisis : 71 380 € · sous le seuil d'imposition selon les règles au [date] (abattements appliqués : [liste]) · à vérifier, notamment pour les biens détenus par une société et les dettes déductibles » |
| MQ-176 | Conforme avec réserve | FIS-01 ; README (aide « à vérifier ») | « Ces montants préparent votre déclaration » peut se lire comme des montants prêts à reporter. | « Ces montants vous aident à préparer votre déclaration de revenus. Vérifiez-les avant de les reporter : ils ne remplacent ni votre déclaration ni l'avis d'un professionnel. » (garder la phrase sur les 37 lignes à catégoriser) |
| MQ-176 | Conforme avec réserve | Décision 0009 (point 1) ; décision 0010 (point 2) | « Inclus dans Signature » sans date, alors que FIS-01 à FIS-03 sortent en 2028 et FIS-04 en 2029. | Avant la sortie : « Inclus dans Signature, en 2028 » (IFI : « en 2029 ») |

### LiVi IA

| Écran | Avis | Règle et page citées | Constat | Correction proposée (formulation exacte) |
|---|---|---|---|---|
| MQ-179 | Bloquant | `ordres-courtiers.md` (statut désactivé) ; IA-04 et `navigation.md` (mention « non disponible, soumis à l'avis juridique ») | La ligne de consigne dit « aperçu non disponible » : la mention imposée manque, et le texte peut se lire « l'aperçu ne s'affiche pas ». | « Ether : vente sous 2 600 € · ordre préparé en aperçu · non disponible, soumis à l'avis juridique » |
| MQ-179 | Bloquant | `ordres-courtiers.md` (règle 2 : validation au moment de l'exécution, avec authentification forte ; règle 3 : aucun mandat) | Le journal enchaîne « 07:12 Consigne validée · Face ID » et « 07:41 Ordre préparé ». L'utilisateur peut croire que la validation de la consigne vaut validation de l'ordre. | « 07:12 Consigne validée avec Face ID · surveillance du seuil, aucun ordre », puis « 07:41 Ordre préparé en aperçu · 0,31 ETH · non transmis : la transmission d'ordres n'est pas disponible, elle est soumise à l'avis juridique. Passez l'ordre vous-même chez [plateforme] si vous le décidez. » |
| MQ-179 | Conforme avec réserve | IA-03 (cours différés) ; `donnees-tierces-et-licences.md` (fournisseur et fraîcheur) ; `CLAUDE.md` §5 | Le cours qui déclenche la condition n'a ni source ni fraîcheur. | « 07:40 Condition remplie : Ether à 2 580,00 € (votre seuil : 2 600 €) · cours différé, [fournisseur sous licence], 07:40 » |
| MQ-179 | Conforme avec réserve | `ordres-courtiers.md` (règle 1 : ni actif, ni seuil, ni montant proposés) ; README (Crypto-actifs : ordres limités aux prestataires autorisés MiCA) | Rien n'indique que 0,31 ETH vient de l'utilisateur, ni quelle plateforme est visée, ni son autorisation MiCA. | « Ether : vendre 0,31 ETH (votre quantité) sous 2 600 € (votre seuil) · [plateforme], autorisée MiCA » |
| MQ-179 | Conforme avec réserve | `ordres-courtiers.md` (règle 4 : ordres natifs du courtier) ; IA-06 | « Programmé · PEA Atlas » peut se lire comme un investissement exécuté par LiVi. | Si LiVi envoie un rappel : « ETF Monde : 300 € le 12 · rappel programmé · PEA Atlas Bourse ». S'il s'agit du plan du courtier : « ETF Monde : 300 € le 12 · plan d'investissement chez Atlas Bourse, suivi par LiVi » |
| MQ-179 | Conforme avec réserve | IA-01 ; décision 0002 (`IA_DEMANDE_DE_CONSEIL`) | « 1 conseil refusé » peut se lire comme un conseil donné par LiVi et refusé par l'utilisateur. | « 06:58 Lecture · 3 questions · 1 demande de conseil refusée » |
| MQ-179 | Conforme avec réserve | README (IA signalée) ; IA-02 | La traduction de la consigne n'est pas présentée comme un résultat de l'IA, à vérifier. | « Traduction par LiVi IA, à vérifier avant de valider · 3 crédits, soit 0,03 € » ; « Horizon Vie : votre cible 60/40 » |
| MQ-179 | Conforme avec réserve | IA-08 | « 112 sur 400 » : crédits utilisés ou restants ? | « Crédits de novembre : 112 utilisés sur 400 inclus, soit 1,12 € · 1 crédit = 0,01 € » |
| MQ-179 | Conforme | IA-09 ; README (IA journalisée) | Journal non modifiable et exportable ; « LiVi ne déplace jamais d'argent ». | — |
| MQ-230 | Bloquant | Décision 0009 (point 1 : une offre qui n'est pas sortie n'est pas achetable, son bouton dit « Disponible en octobre 2027 ») ; décision 0010 (point 2) ; USR-11 ; `docs/design/maquettes.md` (MQ-230 au MVP) | Écran du lancement (juillet 2027) : bouton « Passer à Signature » actif, sans date, alors que LiVi IA sort en octobre 2027 et les documents fiscaux en 2028. | En-tête : « Disponible avec l'offre Signature, dès octobre 2027 · LiVi IA lit vos données et n'agit que sur vos consignes validées » ; bouton : « Disponible en octobre 2027 » (inactif) ; « Documents fiscaux inclus, en 2028 » |
| MQ-230 | Conforme avec réserve | Décision 0009 (point 2 : crédits IA inclus affichés avant l'achat) ; IA-08 | 400 crédits annoncés sans valeur en euros, sans plafond quotidien, sans règle de dépassement. | « LiVi IA avec 400 crédits par mois inclus, soit 4,00 € · au plus 40 par jour · au-delà, packs de 100 ou 500 crédits à [prix TTC] » |
| MQ-230 | Conforme avec réserve | README (Abonnements : résiliation en trois clics, rétractation 14 jours) ; USR-11 (renouvellement automatique et lieu de résiliation) ; décision 0009 (point 2) | Le renouvellement automatique n'est pas écrit ; le lieu de résiliation dépend du canal d'achat. | « Facturation annuelle, renouvelée automatiquement · résiliation en trois clics dans Offres et abonnement, ou dans les réglages de l'App Store si vous avez payé sur iPhone · rappel avant le renouvellement » |
| MQ-230 | Conforme avec réserve | `ordres-courtiers.md` (statut désactivé) ; message `ORDRE_NON_DISPONIBLE` | « Aucun ordre sans vous » laisse entendre que des ordres sont transmis après validation. | « Aucun ordre transmis : la transmission d'ordres n'est pas disponible ; LiVi vous rappelle l'ordre à passer vous-même » |
| MQ-230 | Conforme | IA-01 ; README (IA) | « Aucun conseil en investissement : elle refuse et explique pourquoi » ; prix TTC ; exemple marqué « Données fictives ». | — |
| MQ-144 | Conforme avec réserve | `CLAUDE.md` §2 (aucun conseil) et §5 (signe et flèche) ; IA-08 | Le « gain sur 1 an » à côté des frais d'IA peut laisser croire que LiVi IA produit la performance. Ni période datée, ni signe, ni flèche. | « Vos placements sur 12 mois (1er déc. 2025 – 30 nov. 2026) : ▲ +7 812,40 € · frais de LiVi IA sur la période : −13,40 € · après frais d'IA : ▲ +7 799,00 €. Performance passée de vos placements. Elle ne mesure pas un effet de LiVi IA. » |
| MQ-144 | Conforme avec réserve | Décision 0009 (point 2) ; `rapports-ux/_synthese.md` | Des « frais » de 13,40 € alors que les crédits sont inclus dans l'abonnement : l'utilisateur peut croire à un coût en plus des 150 €. | « frais de LiVi IA : −13,40 € (valeur des crédits consommés, inclus dans votre abonnement) », ou « (packs de crédits achetés) » selon la définition retenue |
| MQ-144 | Conforme avec réserve | `ordres-courtiers.md` (statut désactivé) | « Rien ne s'exécute sans votre validation » peut laisser entendre qu'un ordre validé s'exécute. | « Aucun ordre n'est transmis : la transmission d'ordres n'est pas disponible, elle est soumise à l'avis juridique. LiVi prépare le détail de l'ordre ; vous le passez vous-même chez votre courtier. » |
| MQ-175 | Conforme avec réserve | README (IA signalée et journalisée) ; STA-04 | Badge « LiVi IA », constats chiffrés, coût affiché. Le PDF téléchargé ou partagé doit garder la mention de l'IA et sa date. La journalisation de la tâche n'est pas visible ici ; elle relève du journal IA-09 (MQ-179). | En tête et en pied du PDF : « Rédigé par LiVi IA à partir de vos données, le [date] · constats chiffrés, aucune recommandation » |
| MQ-231 | Conforme avec réserve | IA-04 ; `navigation.md` ; IA-03 ; SEC-09 | Contenu masqué sur l'écran verrouillé : conforme. La mention est proche de la mention imposée, mais « soumis à l'avis juridique » seul ne dit pas quoi faire, et le cours n'a pas de fraîcheur. | « Consigne déclenchée : Ether sous 2 600 € (votre seuil, cours différé) · ordre préparé en aperçu, non disponible, soumis à l'avis juridique : rien n'a été transmis. Passez l'ordre vous-même si vous le décidez. » |

### Éditeur promotionnel et annonce

| Écran | Avis | Règle et page citées | Constat | Correction proposée (formulation exacte) |
|---|---|---|---|---|
| MQ-240 | Conforme avec réserve | `donnees-et-consentement.md` (Communications promotionnelles) ; BO-29 ; décision 0006 | Double validation et exclusion des produits financiers affichées. La campagne « Rapport commenté (e-mail, Signature) » vise tous les abonnés Signature, sans filtre de consentement. | Ciblage : « Signature · abonnés à l'actualité ». La traiter en message de service seulement après l'avis sur l'exception des services analogues. |
| MQ-240 | Conforme avec réserve | BO-29 (aucun contenu qui ressemble à un conseil) | « Comparaison des indices » : le contenu n'est pas visible. Une promotion qui compare des performances d'indices peut se lire comme une incitation. | La campagne présente la fonction, sans chiffre de performance ni classement d'indices ; relecture de la conformité obligatoire. |
| MQ-241 | Conforme avec réserve | BO-01 (prix TTC) ; skill `livi-conformite` (prix TTC affiché) ; décision 0009 (point 1) ; FAM-01 | « Contenu validé, Conformité en attente » : double validation conforme. Le prix n'indique pas « TTC ». | « Jusqu'à 5 membres, chacun choisit ce qu'il partage. Option Famille : 30 € par an TTC, sur Plus ou Signature. » Si la campagne est diffusée avant la sortie de l'option (2028), la dater (« en 2028 ») sans proposer l'achat. |
| MQ-242 | Conforme avec réserve | `donnees-et-consentement.md` (consentement, désinscription en un clic, article L. 34-5 du CPCE) ; BO-29 | Variables sans donnée financière ; motif d'envoi et lien de désabonnement présents. Manquent l'identité de l'expéditeur, un désabonnement sans connexion et le statut de validation. | Pied : « Vous recevez cet e-mail car vous avez accepté de suivre l'actualité de LiVi. Se désabonner en un clic. [Raison sociale], [adresse]. » Dans l'éditeur : « Contenu : [statut] · Conformité : [statut] », comme en MQ-241. |
| MQ-243 | Conforme | USR-12 ; décisions 0006 et 0007 | Annonce identifiée (« Annonce de LiVi »), datée, sans produit financier ni conseil, fermeture visible. La rencontre en ligne devra suivre les mêmes règles. | — |

### Fiches d'actifs et données tierces

| Écran | Avis | Règle et page citées | Constat | Correction proposée (formulation exacte) |
|---|---|---|---|---|
| MQ-161 | Conforme avec réserve | `donnees-tierces-et-licences.md` (fournisseur et fraîcheur affichés) ; décision 0008 | « Créer une consigne » et « Ajouter une opération » (décision 0002) ; source et date sous chaque bloc. Le fournisseur n'est pas nommé : acceptable en maquette, aucun contrat n'étant signé. | « Dernier cours · Euronext Paris · [nom du fournisseur sous contrat] · clôture du 13 nov. 2026 », et de même pour chaque bloc |
| MQ-163 | Conforme avec réserve | `donnees-tierces-et-licences.md` ; ANA-02 ; `CLAUDE.md` §5 | Recouvrement présenté comme « un constat, pas un conseil ». Le cours (150,28 €) et les frais courants n'ont ni source ni date dans l'extrait. | Sous le cours : « [lieu] · [fournisseur sous licence] · clôture du 13 nov. 2026 » ; « frais courants 0,20 % par an · source : émetteur, [date du document] » |
| MQ-164 | Conforme avec réserve | `donnees-tierces-et-licences.md` (notations sourcées, datées, désactivables, activées après validation juridique) ; FIC-09 | Notation sourcée et datée. Aucune commande pour la masquer ; rendement et duration sans origine. | « Notation de l'émetteur : A– · Agence Notaria, 3 sept. 2026 · donnée tierce, pas un avis de LiVi · Masquer les notations » ; « Rendement à maturité 3,36 %, duration 4,0 ans · calculés par LiVi au cours du 13 nov. 2026 » |
| MQ-168 | Conforme avec réserve | `donnees-tierces-et-licences.md` (codes neutres d'indices, fournisseur affiché) | Codes neutres, signe et flèche présents. Inflation et taux directeur sans source. | « Inflation 2,1 % (octobre, [source], publiée le 30 oct.) » ; « Taux directeur 2,00 % ([banque centrale], en vigueur au [date]) » |
| MQ-172 | Conforme avec réserve | REC-04 ; FIC-09 ; décision 0002 | Tri de données, sans sélection mise en avant ; une valeur absente n'est pas comptée comme zéro. Le filtre de notation n'affiche pas son agence et n'est pas présenté comme désactivable ; il attend l'avis juridique et la licence. | « Combinez des filtres par classe, triez, enregistrez · un tri de données selon vos filtres, sans avis de LiVi » ; filtre : « Notation BBB− ou mieux · [agence], notations datées · donnée tierce, désactivable » |

### Analyses

| Écran | Avis | Règle et page citées | Constat | Correction proposée (formulation exacte) |
|---|---|---|---|---|
| MQ-173 | Conforme | ANA-02, ANA-03 | « Des constats chiffrés, pas des conseils » ; recouvrement : « un constat, pas un conseil ». | — |
| MQ-174 | Conforme avec réserve | INV-07 (scénarios calculés à partir des hypothèses de l'utilisateur, présentés comme tels) ; `CLAUDE.md` §2 | Scénario présenté comme tel. Rien n'indique que le rendement de 4,0 % est saisi par l'utilisateur : une valeur par défaut de LiVi se lirait comme une attente de rendement. L'âge de 57 ans dépend d'une règle de retrait, de l'inflation et des impôts, non affichés. | « Projection selon vos hypothèses : épargne de 1 100 € par mois, rendement de 4,0 % par an que vous avez saisi, en euros courants, avant impôts → patrimoine net à 60 ans : 888 900 € · revenu visé de 2 500 € par mois atteint à 57 ans avec un retrait de [x] % par an · scénario, ni prévision ni garantie ». Aucun rendement prérempli par LiVi. |

### Données bancaires, partage et connexion

| Écran | Avis | Règle et page citées | Constat | Correction proposée (formulation exacte) |
|---|---|---|---|---|
| MQ-228 | Conforme avec réserve | README (Données bancaires : DSP2, usage limité au service demandé) ; `donnees-et-consentement.md` ; CPT-06 ; BO-28 (statut affiché tel quel) | Lecture seule, durée, retrait et exclusion des statistiques : conformes. L'agrégateur n'est pas nommé ; ni son statut exact (agrément ou enregistrement) ni la finalité ne sont écrits. Les comptes précochés sont une sélection dans le service demandé, validée par « Ajouter 3 comptes » : acceptable. | « Votre consentement : [nom de l'agrégateur], [statut tel qu'il figure au registre officiel] pour l'information sur les comptes (DSP2) · Données lues : soldes et opérations, en lecture seule, uniquement pour afficher vos comptes dans LiVi » |
| MQ-178 | Conforme avec réserve | B2B-01 (durée limitée, journalisé, révocable) ; B2B-02 ; BO-14 ; décision 0008 | Durée, journal, révocation, lecture seule et périmètre minimal par défaut : conformes. Rien ne dit comment le professionnel s'authentifie ni quand le lien expire. Le professionnel est choisi par l'utilisateur : une liste de cabinets proposée par LiVi relèverait de l'affiliation. | « Lien de lecture temporaire, ouvert par le professionnel après vérification de son adresse e-mail · expire le [date] · chaque consultation est journalisée · révocable à tout moment ». À revoir avec l'agent `securite`. |
| MQ-148 | Conforme avec réserve | `donnees-et-consentement.md` (RGPD) ; USR-01, USR-03 | Rappel de neutralité présent ; Apple proposé avec Google. « Vous acceptez […] la Politique de confidentialité » lie une information RGPD à une acceptation. | « En continuant, vous acceptez les Conditions d'utilisation. La Politique de confidentialité explique comment LiVi traite vos données. » |
| MQ-129 | Conforme | USR-02 | « LiVi reçoit uniquement votre nom et votre adresse e-mail. » | — |

### Back-office

| Écran | Avis | Règle et page citées | Constat | Correction proposée (formulation exacte) |
|---|---|---|---|---|
| MQ-182 | Conforme avec réserve | BO-08 ; `CLAUDE.md` §2 ; SEC-02 (LiVi ne détient pas la clé) | Données masquées par défaut ; accès assisté consenti, de 30 minutes, en lecture seule, journalisé. Il manque la fin anticipée par l'utilisateur. La cohérence avec le chiffrement de bout en bout reste à confirmer. | « L'utilisateur reçoit la demande dans l'application et peut y mettre fin à tout moment ; l'accès dure 30 minutes au plus, en lecture, et chaque écran ouvert est journalisé et visible par l'utilisateur. » |
| MQ-183 | Bloquant | Décision 0008 (point 4 : affiliation désactivée jusqu'à l'avis, limitée au comparatif des lieux, rémunération et format identiques, activation réservée à la conformité) ; README (Affiliation, ORIAS) ; BO-10 ; `docs/suivi/etat-du-projet.md` | Les partenaires portent le badge « Lien commercial » sans état d'activation, sans périmètre (comparatif des lieux) et sans mention de rémunération identique. Le registre n'est pas nommé. | « Partenaires agréés, comparatif des lieux uniquement : Atlas Bourse, Nordia Invest · courtier · agrément vérifié au registre [nom] le 1er déc. 2026 · rémunération et format identiques · badge « Lien commercial » · affiliation désactivée : avis juridique non versé · activation réservée à la conformité » |
| MQ-183 | Conforme avec réserve | Décision 0010 (point 3 : « sans mise en avant ni essai gratuit ») | « Plus · Essai gratuit 14 jours » s'écarte de la décision du porteur. | Retirer l'essai, ou prendre une nouvelle décision qui remplace le point 3 de la décision 0010. |
| MQ-183 | Conforme avec réserve | Décision 0009 (point 2 : 400 crédits) ; décision 0010 (point 3) ; BO-01 | « 200 crédits IA par mois » contredit les 400 affichés à l'utilisateur ; les prix n'ont pas de période. | « Plus 40,00 € par an (10 connexions bancaires) ; Signature 150,00 € par an (400 crédits IA par mois) » |
| MQ-184 | Conforme | `ordres-courtiers.md` (statut désactivé) ; BO-20 | `ordres.api` désactivé et verrouillé, « avis juridique non versé » ; double validation ; journal d'audit. Suggestion : y montrer aussi le drapeau `affiliation-courtiers` (« Désactivé · avis juridique non versé · activation réservée à la conformité »). | — |
| MQ-186 | Conforme | `CLAUDE.md` §2 ; BO-15 | Aucune donnée financière ni secret ; pseudonymes ; rétention de 30 jours. | — |
| MQ-196 | Conforme avec réserve | Décision 0009 (point 2) ; BO-02 ; `donnees-et-consentement.md` (contrats de sous-traitance, hébergement UE) | Coupe-circuit avec information des utilisateurs : conforme. « Signature : 200 par mois » contredit les 400 annoncés ; prix des packs absent. Le fournisseur d'IA doit figurer au registre des sous-traitants. | « Signature : 400 par mois, 40 par jour » ; « Packs de crédits : 100 crédits à [prix TTC], 500 crédits à [prix TTC] » |
| MQ-197 | Conforme | BO-11 | Versions tracées ; texte définitif attendu du porteur et de son conseil ; Politique de confidentialité v5 à relire par la conformité. | — |
| MQ-198 | Bloquant | `donnees-et-consentement.md` (« publiés seulement au-delà de 50 contributeurs, avec bruit statistique ») ; `docs/architecture/donnees-et-chiffrement.md` | Le seuil affiché, 20 contributeurs par cellule, est inférieur à la règle. Le bruit statistique n'est pas mentionné. | « Cellules publiées 312 · seuil de 50 contributeurs par cellule, bruit statistique appliqué · cellules sous le seuil jamais publiées » |
| MQ-198 | Conforme avec réserve | `ordres-courtiers.md` (règle 5, statut désactivé) ; BO-27 ; SEC-05 | « Ordres préparés et validés 1 204 » laisse croire à des ordres validés pour exécution. « 41,8 % des comptes » : la contribution ne concerne que l'Essentiel. L'avis RGPD n'est pas obtenu. | « Ordres préparés en aperçu : 1 204 · ordres transmis : 0 · transmission désactivée, avis juridique non versé » ; « Contribution anonyme : 41,8 % des comptes Essentiel · consentement à valider par un avocat RGPD avant le lancement » |
| MQ-213 | Conforme avec réserve | BO-28 (statut affiché tel quel, avec sa source et sa date) ; README (MiCA) | Statuts distincts (agréé, autorisé MiCA, à vérifier) ; propositions reçues sans donnée d'utilisateur. La source et la date de chaque statut ne sont pas visibles. | « Agréé · [autorité], registre [nom], vérifié le [date] » ; « Autorisé MiCA · registre [nom], vérifié le [date] » |
| MQ-235 | Conforme avec réserve | PAT-04 (règles datées, affichées comme information, pas comme conseil) ; FIS-05 | Le dépôt ne contient aucune valeur de plafond : pas de contradiction relevable. La date et la source de chaque règle ne sont pas visibles ; l'aperçu utilisateur n'est pas daté. | « Livret A · reste à verser 18 629,88 € · plafond de 22 950 € en vigueur au [date], source : [texte officiel] · information, pas un conseil » |

## Points qui demandent un avis juridique ou une décision du porteur

### Avis juridiques (à verser dans `docs/reglementation/`)

1. **Ordres** (`ordres-courtiers.md`, avis non versé). Dire si trois choses restent hors réception-transmission d'ordres (MQ-179, MQ-231, MQ-198) : la surveillance d'un seuil fixé par l'utilisateur, la préparation d'un ordre avec sa quantité, et sa présentation en aperçu. Dire aussi si, pour la crypto, l'ordre natif d'une plateforme autorisée MiCA doit primer sur la surveillance par LiVi (règle 4).
2. **Affiliation** (décision 0008, statut ORIAS) : avis préalable à toute activation des partenaires de MQ-183.
3. **Contribution anonyme** (`donnees-et-consentement.md`) : avis RGPD sur « consentir ou payer ». Un seuil inférieur à 50 (MQ-198) exige d'abord de modifier la règle, avec cet avis.
4. **E-mails** (`donnees-et-consentement.md`) : exception des services analogues (article L. 34-5 du CPCE) pour un e-mail adressé à tous les abonnés Signature (campagne « Rapport commenté », MQ-240).
5. **Notations et consensus** (FIC-09, `donnees-tierces-et-licences.md`) : validation juridique et licence de diffusion avant activation (MQ-164, MQ-172).
6. **Fiscalité** : faire relire par un professionnel du droit fiscal les formulations du module avant la sortie de FIS-01 à FIS-04 (IFI « sous le seuil », méthode crypto, exclusion du PEA).
7. **DSP2 et IA** : confirmer que la lecture des données synchronisées par LiVi IA reste dans le « service demandé » (article 67), et que le fournisseur d'IA est encadré comme sous-traitant, avec un hébergement conforme (MQ-196, MQ-230).

### Décisions du porteur

1. **Crédits inclus dans Signature** : 400 (décision 0009, MQ-230, MQ-179) ou 200 (MQ-183, MQ-196). Fixer une valeur unique et la reporter partout.
2. **Essai gratuit de 14 jours sur Plus** (MQ-183) : le retirer, ou prendre une nouvelle décision qui remplace le point 3 de la décision 0010.
3. **« Frais de LiVi IA »** dans la performance nette (IA-08, MQ-144, MQ-174) : choisir la définition (valeur des crédits consommés, packs achetés ou part de l'abonnement).
4. **État représenté par MQ-230** : écran du lancement (alors daté et non achetable) ou état après octobre 2027 (alors à reclasser dans `docs/design/maquettes.json`).
5. **Projection** (INV-07, MQ-174) : aucun rendement prérempli ; fixer la règle de calcul de l'âge d'indépendance (taux de retrait, inflation, impôts).
6. **Accès assisté et partage** (MQ-182, MQ-178) : mécanisme compatible avec le chiffrement de bout en bout, et authentification du professionnel. À voir avec l'agent `securite` (skill `livi-securite`).
7. **Textes légaux** (MQ-197) : texte définitif à fournir ; Politique de confidentialité v5 à relire par la conformité.
8. **Plafonds** (MQ-235) : valeurs à dater dans le back-office ; le dépôt ne contient aucune référence (voir le complément ci-dessous).

## Limites de la revue

- La revue porte sur les textes extraits le 10 déc. 2026, pas sur les écrans. Restent invérifiables : la hiérarchie visuelle, le poids égal des boutons (« Annuler » et « Ajouter 3 comptes », « Passer à Signature » et « Comparer les offres »), la taille des mentions (plancher de 13 pt, décision 0010), les couleurs, les signes et les flèches. L'extraction omet les valeurs d'un seul caractère.
- Le statut Figma, les liens du prototype et les états autres que nominal n'ont pas été vérifiés.
- Écrans liés, absents du lot et non revus : assistant de lecture (IA-01), récapitulatif d'achat et information sur la rétractation (MQ-218, MQ-219, MQ-264), choix de contribution à l'accueil, lieux et courtiers (MQ-254).
- Sans accès au web : plafonds réglementaires, statuts aux registres, seuils fiscaux et textes de loi non vérifiés par l'agent.
- Aucun avis juridique n'est versé dans `docs/reglementation/`. Les avis ci-dessus appliquent les règles internes du dépôt et ne valent pas avis d'avocat.
- Les établissements et partenaires cités (Atlas Bourse, Nordia Invest, Agence Notaria, Valcrypto, Cabinet Ardoise, Toits Partagés) sont fictifs : leur statut réel n'est pas en cause.

## Complément : vérification des plafonds de MQ-235 (10 déc. 2026)

Vérification faite en ligne par l'agent principal, hors revue de l'agent `conformite`. Les plafonds affichés correspondent aux règles en vigueur en 2026 :

| Enveloppe | Plafond affiché | Source consultée |
|---|---|---|
| Livret A | 22 950 € | economie.gouv.fr, service-public.fr (via goodvest.fr, nalo.fr) |
| LDDS | 12 000 € | economie.gouv.fr ; caisse-epargne.fr |
| LEP | 10 000 €, sous condition de revenus | Banque de France, rapport sur l'épargne réglementée 2025 |
| PEA | 150 000 € | economie.gouv.fr |
| PEA et PEA-PME | 225 000 € ensemble | economie.gouv.fr |

Les réserves demeurent : la date et la source doivent figurer sur l'écran, et ces valeurs restent à reporter, datées, dans le back-office.
