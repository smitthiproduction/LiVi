# Revue des maquettes du lot du 5 décembre 2026 (pages 10, 11 et 12)

Agent `revue-maquettes`, à la demande du porteur de projet ([ordre du 10 décembre](../../../old/ordres/2026-12-10_0540_relecture-des-82-nouveaux-ecrans-par-la-revue-des-maquettes-.md)). Fichier Figma « LiVi — Maquettes » (`cR7EtAZKpKCkgOoEqcJ8Wq`), état du 10 décembre 2026. Lot relu : les 82 cadres au statut `a-valider` dessinés le 5 décembre ([rapport de livraison](../../design/rapports/2026-12-05-ecrans-restants.md), PR #43) : page « 10 · Autres formats » (17), « 11 · Web » (40), « 12 · Back-office » (25).

L'avis de conformité est rendu à part : [2026-12-10-conformite-lot-5-dec.md](2026-12-10-conformite-lot-5-dec.md). Cette revue ne refait pas ce travail. Elle porte sur le parcours, les données, l'ergonomie, le design et la cohérence entre surfaces. Quand un constat touche aussi la conformité, il y renvoie. Les points de conformité repérés en passant sont listés à la fin de la section 2, sans être comptés.

**Lecture seule.** Aucune modification durable dans Figma. Pour les captures en Clair et en Pastel, le mode d'un cadre a été changé puis remis dans le même script. Le mode d'origine a été relu après chaque remise : Sombre (`2:0`) pour les pages 10 et 11, Clair (`2:1`) pour la page 12. Seul ce rapport a été écrit dans le dépôt.

## Sources lues

`CLAUDE.md` (§2, §4, §5) ; `docs/suivi/etat-du-projet.md` ; `docs/design/parcours-utilisateur.md` ; `docs/design/maquettes.json` ; `docs/produit/catalogue.json` (fonctions citées par les 82 cadres, offres, LiVi IA, back-office) ; `docs/produit/navigation.md` ; `docs/design/figma.md` (règles 6 et 7, données fictives communes) ; `docs/design/direction-artistique.md`, `accessibilite.md`, `responsive-et-formats.md` ; `docs/reglementation/` (4 pages) ; décisions 0009 et 0010 ; `packages/asset-classes/src/taxonomy.ts` ; `packages/market-data/src/marches.ts` ; `apps/api/src/modules/messages/catalogue.ts` ; ordres du 5 et du 10 décembre dans `old/ordres/` ; rapport de livraison du lot ; revue du 15 novembre (format et barème) ; avis de conformité du 10 décembre.

Cadres de référence relus dans « Parcours iPhone » : MQ-024, MQ-030, MQ-035, MQ-036, MQ-037, MQ-040, MQ-048, MQ-089, MQ-115, MQ-117, MQ-119, MQ-204, MQ-211, MQ-212. Sur les pages 10 et 11, hors lot : MQ-141, MQ-149, MQ-224, MQ-232, MQ-261, MQ-263, MQ-283 à MQ-285.

## Méthode

| Contrôle | Comment | Couverture |
|---|---|---|
| Textes exacts | Script `use_figma` en lecture : textes visibles de chaque cadre, boutons repérés, nombre de réactions | 82 cadres |
| Captures dans le mode d'origine | `screenshot()` dans `use_figma`, échelle 0,38 à 0,5. Les liens rendus par `get_screenshot` pointent vers `figma.com`, que le réseau de la session refuse | 82 cadres |
| Captures dans les deux autres thèmes | Mode changé, capture, mode remis, dans un même script | Échantillon de 11 cadres (voir le résumé) |
| Textes interdits, « ! », emoji, « à concevoir », tiret ASCII devant un chiffre | Script sur tous les textes visibles | 82 cadres |
| Dépassements | Bas du contenu (`ui/contenu`) comparé au haut de la barre d'onglets moins 8, à l'indicateur d'accueil et au bas du cadre | 82 cadres |
| Valeurs codées en dur | Remplissages et traits sans variable ; espacements, marges et rayons sans variable ; textes sans style (hors instances). Mêmes mesures sur MQ-079 et MQ-040 validés, pour comparaison | 82 cadres |
| Espaces dans les nombres | Recherche d'une espace ordinaire (U+0020) entre les groupes de chiffres, devant « € » ou « % » ; comparaison avec MQ-024 et MQ-040 | 82 cadres |
| Prototype | Réactions de chaque cadre ; points de départ des trois pages | 3 pages |
| Calculs | Sommes, pourcentages, tableau d'amortissement, rendement à maturité et duration d'obligation, projection, indice de concentration, revenu récurrent, jours de la semaine, refaits avec Node | Toutes les données citées |
| Dépôt | `node scripts/verifier-docs.mjs` ; `node --test 'packages/*/test/*.test.ts' 'apps/*/test/*.test.ts'` | Voir la section 5 |

Barème (repris de la revue du 15 novembre). **Bloquant** : interdit absolu, impasse, donnée contradictoire, fonction absente. Pour les données, est bloquant un chiffre, une date, une offre, un établissement ou une règle produit (prix, limites, crédits, essai) faux ou contradictoire entre écrans ou avec une décision du porteur ; un écart de calcul de quelques centimes est majeur ; une incohérence interne au scénario fictif du back-office, sans effet sur une règle produit, est majeure. **Majeur** : ergonomie, transition manquante, écart de vocabulaire, surface manquante. **Mineur** : finition.

## 1. Résumé

- **Cadres revus** : 82 sur 82 (textes lus, capture dans le mode d'origine, contrôles automatiques). Thèmes Clair et Pastel (ou Sombre et Pastel pour le back-office) vérifiés **seulement sur un échantillon de 11 cadres** : MQ-131, MQ-142, MQ-234, MQ-144 (Pastel seul) ; MQ-150, MQ-153, MQ-176, MQ-179 ; MQ-183, MQ-192, MQ-241. Aucun texte illisible ni contraste manifestement faible dans l'échantillon, à l'échelle de capture. Les 71 autres cadres n'ont été vus que dans leur mode d'origine.
- **Parcours joués** : les 82 cadres n'ont aucune interaction de prototype. Les parcours ont donc été rejoués sur le contenu, sans liens.
  - Nouvel utilisateur sur le web : MQ-148, puis MQ-225, puis trois branches (MQ-228 ; MQ-154, MQ-155, MQ-156, MQ-229 ; MQ-226, MQ-157), puis MQ-227.
  - Usage quotidien : patrimoine (MQ-150, MQ-151, MQ-161 à MQ-164, MQ-152) ; établissements (MQ-153, MQ-233) ; budget (MQ-158 à MQ-160, MQ-131, MQ-140) ; marchés (MQ-168 à MQ-170, MQ-142, MQ-146) ; recherche (MQ-171) ; analyses, rapports et fiscalité (MQ-173 à MQ-176) ; famille et conseiller (MQ-177, MQ-178) ; LiVi IA (MQ-179, MQ-144, MQ-230) ; réglages (MQ-180) ; notifications et annonce (MQ-231, MQ-243).
  - Cas limites présents dans le lot : valeur ancienne, accès à renouveler, doublons, offre insuffisante, maintenance (back-office). Mode discret et application verrouillée : aucun écran du lot.
  - Le back-office a été rejoué par rubrique.
- **Constats** : 70, dont **14 bloquants**, **32 majeurs**, **24 mineurs**. Les points de conformité listés en 2.5 ne sont pas comptés.
- **Ce qui est solide** :
  - aucun « ! », aucun emoji, aucun bloc « à concevoir », aucun tiret ASCII devant un chiffre ;
  - aucun bouton « Acheter » ou « Vendre » ; les cinq occurrences de « recommand… » sont des négations (« ne recommande aucun placement », « jamais une sélection recommandée », « aucune recommandation », « pas une recommandation ») ;
  - aucun contenu sous une barre d'onglets ou l'indicateur d'accueil (marge minimale de 22 pt) ; aucun remplissage ni trait de couleur hors variable ; les gains et pertes ont un signe et une flèche, sauf en X-09 et P11-18 ;
  - calculs justes : patrimoine net (384 108,13 − 199 787,56 = 184 320,57 €) et somme des établissements ; budget (8 enveloppes, 1 240,00 € sur 1 800,00 €) ; répartitions par classe et par enveloppe (100,0 %) ; ratios de Lumière Industries (cours sur bénéfice 18,0, rendement 2,14 %, marge 13,3 %, rentabilité 16,1 %, capitalisation 18,4 Md €) ;
  - autres calculs justes : coupon couru de 15,29 € ; projection à 60 ans (888 900 €) ; chocs historiques ; frais (292,09 €) ; famille (408 970,87 €) ; plus-values crypto (+212,40 €) ; Livret A (reste 18 629,88 €) ; crédits du jour (11 = 1 + 7 + 3) ; jours de la semaine ; total des abonnés (48 120).
- **Prototype** : la convention le prévoit pour les pages 10 et 11 (`figma.md`, règle 7 : « le prototype se joue sur iPhone, sauf liens internes ajoutés au cas par cas »), pas pour la page 12 (P12-18). La page 11 n'est pas sans liens : hors lot, elle a deux points de départ (« Flow 1 » et « Web · offres, abonnement et résiliation ») et 12 réactions sur MQ-224, MQ-232, MQ-261, MQ-263 et MQ-283 à MQ-285.

### Verdict par page

| Page | Cadres | Verdict | Raisons principales |
|---|---|---|---|
| 10 · Autres formats | 17 | À reprendre | Liste derrière la feuille contradictoire (P10-01) ; valeurs anciennes (X-01) ; méthodes des établissements (X-02) ; barre latérale iPad (P10-02) ; « Activité » (P10-03) |
| 11 · Web | 40 | À reprendre | Exemple d'import hors période (P11-01) ; doublons différents de l'iPhone (P11-02) ; moyenne des courses (P11-03) ; obligation contradictoire (P11-04) ; exposition impossible (P11-05) ; comptes trouvés (P11-06) ; offre de Camille (P11-07) ; EU50 à Paris (X-04) |
| 12 · Back-office | 25 | À reprendre | Crédits IA de Signature à 200 (X-03) ; essai gratuit (P12-01) ; taille maximale d'import (P12-02) ; scénario daté avant le lancement (P12-04) ; navigation incomplète (P12-08) |

## 2. Constats

Identifiants : `P10-…` page 10, `P11-…` page 11, `P12-…` page 12, `X-…` constats qui touchent plusieurs pages. Chaque tableau va du plus grave au moins grave. Les constats X-06 (espaces dans les nombres) et X-07 (valeurs codées en dur) valent pour presque tous les cadres. Ils ne sont pas répétés dans les tableaux par page.

### 2.1 Page « 10 · Autres formats » (17 cadres)

Verdict : **à reprendre**. 1 bloquant propre à la page ; la page est aussi concernée par les bloquants X-01 et X-02.

Ce qui est juste :
- aucun contenu sous la barre d'onglets ou l'indicateur (écart minimal de 22 pt, sur MQ-126 et MQ-128) ;
- répartition par classe juste (somme 384 108,13 €, pourcentages arrondis à 100,0 %) ; budget juste (restes et dépassement de 112,00 €) ;
- PEA Atlas 38 920,15 € = 36 462,56 € de positions + 2 457,59 € de liquidités ; variation +4 337,12 € = +2,41 % ;
- jours de la semaine exacts : samedi 14, jeudi 12 et mardi 10 nov., lundi 4 janv. 2027.

| ID | Gravité | Cadre | Catégorie | Constat | Preuve | Correction proposée |
|---|---|---|---|---|---|---|
| P10-01 | Bloquant | MQ-234 (et MQ-233) | Données | La liste « Mes établissements » derrière la feuille contredit MQ-233, qui est le même écran sans feuille. | MQ-234 : « 6 établissements · 8 comptes » ; Atlas Bourse « À jour », Banque Rivière « À jour », Horizon Vie « En retard » ; 3 lignes. MQ-233 : « 6 établissements et 4 biens · 12 comptes » ; « Clé · hier 18:00 », « À renouveler avant le 20 nov. », « Relevé ancien · 30 sept. » ; 7 lignes. MQ-153 et MQ-024 disent aussi « À renouveler » pour Banque Rivière. | Mettre sous la feuille une copie exacte de la liste de MQ-233 : mêmes compteurs, mêmes états, même vocabulaire (« Relevé ancien », pas « En retard »). |
| P10-02 | Majeur | MQ-142, MQ-143, MQ-144 | Surfaces | La barre latérale de l'iPad paysage montre « Import » et « Rapports ». La décision 0009 les réserve au web, et MQ-141 (accueil iPad paysage) ne les a pas. | Barre latérale lue : « Accueil, Patrimoine, Budget, Marchés, LiVi IA, Import, Rapports » ; MQ-141 : « Accueil, Patrimoine, Budget, Marchés, LiVi IA » ; décision 0009, conséquences : « iPad sans Import ni Rapports ». | Reprendre la barre latérale de MQ-141 sur les trois cadres. |
| P10-03 | Majeur | MQ-137 | Parcours, vocabulaire | L'écran porte l'ancien nom de l'onglet (« Activité »), sans les sous-onglets Budget, Opérations et Abonnements. Son contenu diffère de MQ-089, l'écran iPhone correspondant. | Titre « Activité », pastilles « Tout, Opérations, À catégoriser, Consignes, Alertes ». Inventaire : « Budget : opérations ». `parcours-utilisateur.md` G1 : « Activité » renommé « Budget ». MQ-089 a les sous-onglets « Opérations, Abonnements » et les journées du 13 et du 10 nov. MQ-137 n'a ni l'une ni l'autre, mais affiche « Consigne déclenchée … Ordre préparé, non transmis », sans la mention juridique. Or `navigation.md` envoie les événements système dans les notifications. | Titre « Budget », sous-onglets « Budget · Opérations · Abonnements » avec « Opérations » actif, mêmes lignes que MQ-089. Sortir la consigne déclenchée vers les notifications (voir aussi 2.5). |
| P10-04 | Majeur | MQ-146 | Ergonomie, accessibilité | Le globe sur Fold déplié n'a pas de vue « Liste ». `accessibilite.md` exige une vue liste complète du globe et de la carte. | Sélecteur « Globe, Carte » seulement ; MQ-142 et MQ-168 ont « Globe, Carte, Liste ». | Ajouter le segment « Liste ». |
| P10-05 | Majeur | MQ-233 | Catalogue, surfaces | La liste maître n'a ni montant par établissement ni « Tout mettre à jour ». | Lignes de gauche : nom et fraîcheur seulement. `navigation.md` et `parcours-utilisateur.md` §3 (15) : « un groupe par établissement, total, date de la dernière mise à jour, « Tout mettre à jour » ». MQ-030 et MQ-153 affichent le montant. | Montant sous chaque nom (−183 608,07 €, 38 920,15 €…) et « Tout mettre à jour » en tête de liste. |
| P10-06 | Mineur | MQ-139 (et MQ-150) | Vocabulaire | Le bouton principal de Patrimoine dit « Ajouter un compte ». Le parcours part de l'établissement. | Bouton « Ajouter un compte ». `parcours-utilisateur.md` §2 et §3 (7) : « Ajouter un établissement », « Ajouter un bien ou un crédit ». MQ-040 n'a pas ce bouton. | « Ajouter », qui ouvre la feuille Ajouter (établissement, bien, crédit, opération, fichier), comme le « + » de MQ-128. |
| P10-07 | Mineur | MQ-145 | Vocabulaire | Libellé de classe raccourci. | « Liquidités · 3,0 % » ; `taxonomy.ts` et MQ-128 : « Liquidités et épargne ». | « Liquidités et épargne », sur deux lignes si besoin. |
| P10-08 | Mineur | MQ-147 | Contenu | Une note de conception figure dans l'écran comme un texte d'interface. | Dans `ui/contenu` : « Pli de l'écran » et « En posture table, le graphique reste au-dessus du pli et les commandes passent dessous, sans perdre l'état. » | Sortir ces deux textes du cadre, en annotation de la page. |
| P10-09 | Mineur | MQ-143 | Ergonomie, données | Le réticule n'apparaît que sur 2 des 4 graphiques. Les graphiques n'ont ni valeurs ni axe, et l'écran n'a ni source ni date. | Capture : trait vertical sur « 1 semaine » et « 1 an » seulement ; textes : pas de « clôture du 13 nov. ». MQ-166 (web) a « Données de marché sous licence · séance du vendredi 13 nov. 2026 ». | Même réticule sur les 4 graphiques, avec le cours à la position ; ligne de source et de date sous la grille. |
| P10-10 | Mineur | MQ-135 | Données | Les valeurs O, H, B, C ne disent pas à quelle bougie elles se rapportent, et la source n'est pas datée. | « O 175,60 · H 178,10 · B 174,90 · C 177,44 » ; seule mention : « Intraday selon la licence, sinon clôture quotidienne ». | « Séance du vendredi 13 nov. · fournisseur sous licence » au-dessus des valeurs. |
| P10-11 | Mineur | MQ-131 | Ergonomie | Le lien de la section Enveloppes dit « Les 8 ». La direction aérée prévoit « Voir les 8 enveloppes ». | Texte « Les 8 » ; `direction-artistique.md`, direction aérée : « 5 enveloppes puis « Voir les 8 enveloppes » ». | « Voir les 8 enveloppes » sous la cinquième enveloppe. |

### 2.2 Page « 11 · Web » (40 cadres)

Verdict : **à reprendre**. 7 bloquants propres à la page ; la page est aussi concernée par X-01, X-02 et X-04.

Ce qui est juste :
- import en cinq étapes numérotées dans l'ordre : 8 412 lignes lues = 8 409 prêtes + 3 doublons ; 8 410 importées = 8 409 + 1 doublon gardé ; « 7 ans et 10 mois » ; annulation « retire exactement les 8 410 lignes » ;
- restant dû des deux prêts juste : 56 mensualités sur 300, crédit immobilier à 192 740,59 € ; capital remboursé en novembre : 686,13 + 270,16 = 956,29 € ;
- concentration juste : indice 0,24, équivalent 4,1 lignes, ETF Monde à 35,0 %, Lumière à 10,7 % en direct ;
- fiche enseigne juste : 3 148,60 € = 2 104,20 + 812,90 + 231,50 sur 58 passages ; panier moyen 54,29 € ;
- 3 non lues signalées par trois pastilles ; annonce avec croix et « Fermer ».

| ID | Gravité | Cadre | Catégorie | Constat | Preuve | Correction proposée |
|---|---|---|---|---|---|---|
| P11-01 | Bloquant | MQ-155 | Données | L'exemple de la correspondance des colonnes est une opération du 14 novembre, alors que le fichier s'arrête au 31 octobre. C'est le défaut R-08 de la revue du 15 novembre, reproduit sur le web. | Ligne « Date opé. · 14/11/2026 », « CB MARCHE PLEIN CIEL », « 58,32 » (l'achat du samedi 14 nov. de MQ-137), « Référence 2611140042 », « Solde 4 812,40 » (solde du 15 nov.). MQ-156 et MQ-229 : « Du 2 janv. 2019 au 31 oct. 2026 ». | Exemple tiré du fichier : « 31/10/2026 · CB MARCHE PLEIN CIEL · 71,18 » (première ligne de MQ-156), référence « 2610310042 », solde au 31 octobre. |
| P11-02 | Bloquant | MQ-156 (et MQ-035) | Données, catalogue | Le même import montre d'autres doublons que sur iPhone. Le web n'offre pas « tous les doublons », que demande CPT-04. | MQ-156 : « Doublon possible 1 sur 3 · 12 oct. 2026 · VIR VERS PEA · −300,00 € · synchronisation du 12 oct. », boutons « Garder les deux » et « Écarter celle du fichier ». MQ-035 (iPhone, validé) : « Marché Plein Ciel 30 oct. −42,18 € », « Café Lumière 27 oct. −4,20 € », « Salaire Atelier Nord 31 oct. +2 840,00 € », « Appliquer à : la sélection · 2 / tous les doublons · 3 ». CPT-04 : « l'utilisateur écarte d'un geste la sélection ou tous les doublons ». | Les trois doublons de MQ-035 dans le même ordre ; deux portées « Cette ligne » et « Tous les doublons (3) », comme sur iPhone. |
| P11-03 | Bloquant | MQ-158 (et MQ-229, MQ-211) | Données | Les montants mensuels des courses ne donnent pas la moyenne du budget proposé. | MQ-158 : « Août 389 €, sept. 443 €, oct. 432 € », soit une moyenne de 421,33 €, arrondie à 430 €. MQ-229 et MQ-211 (validé) : « Courses · Moyenne : 446,10 € · 450 € » sur la même période. MQ-175 : courses d'octobre à 432,00 €. MQ-158 : « Moyenne sur 6 mois : 426,37 € », période non dite. | Août 463,90 € et septembre 442,40 €, octobre inchangé à 432,00 € (moyenne : 446,10 €) ; graphique « 464 € · 442 € · 432 € ». Recalculer la moyenne affichée sur les mois du graphique et la nommer (« Moyenne de juin à octobre »). |
| P11-04 | Bloquant | MQ-172 (et MQ-164) | Données | La même obligation a deux notations, deux rendements et deux durations. Le rendement de MQ-164 ne correspond pas à son prix. | MQ-164 : « Notation A– · Agence Notaria, 3 sept. 2026 », « Rendement à maturité 3,36 % », « Duration 4,0 ans », prix 97,09 %. MQ-172 : « Lumière 2,25 % 2031 · BBB+ · 2,64 % · 3,9 ». Recalcul (coupon 2,25 %, échéance 12 mars 2031, prix 97,09 % au 15 nov. 2026) : rendement 2,98 %, duration 4,10 (Macaulay), 3,98 (modifiée). | Une seule source pour les deux écrans : A– (Agence Notaria, 3 sept. 2026), rendement 2,98 %, duration 4,0. |
| P11-05 | Bloquant | MQ-163 (et MQ-151) | Données | L'exposition à Nordvik Énergie est impossible, et l'exposition à Lumière Industries est fausse de 0,10 €. | MQ-163 : Nordvik pèse 1,5 % de l'ETF Monde, soit au moins 1,5 % × 36 160,16 € = 542,40 € par ce seul fonds. Le total affiché via les deux ETF est de 299,26 €. Lumière : « en direct 6 210,40 €, via vos fonds 74,58 € · 6 285,08 € », or 6 210,40 + 74,58 = 6 284,98 €. Même total sur MQ-151. | Recalculer Nordvik (ETF Monde + ETF Europe) et afficher le détail par fonds ; Lumière : 6 284,98 € sur MQ-151 et MQ-163. |
| P11-06 | Bloquant | MQ-228 (et MQ-204, MQ-037) | Données, parcours | La connexion automatique de Banque Rivière ne trouve pas les mêmes comptes que sur iPhone, et n'a pas le même nombre d'étapes. | MQ-228 : « 3 comptes trouvés », 4 étapes (« Consentement, Connexion à la banque, Comptes trouvés, Terminé »). MQ-204 (validé) : « 4 comptes trouvés », dont « Carte à débit différé · déjà incluse dans le compte courant · −318,40 € » non cochée, puis « Ajouter 3 comptes » ; « Étape 3 sur 3 ». MQ-037 : « Étape 2 sur 3 ». | Mêmes trois étapes et mêmes libellés que l'iPhone ; quatre comptes trouvés, la carte décochée avec sa raison, bouton « Ajouter 3 comptes ». |
| P11-07 | Bloquant | MQ-173 | Données, catalogue | L'écran propose l'offre Plus à Camille, qui a Signature. Or Signature comprend tout Plus. | « Pays et devise : avec l'offre Plus ». `figma.md` : « offre de Camille : Signature ». MQ-230 : Signature comprend « Tout ce que comprend Plus ». MQ-180 : « Camille Martin · offre Signature ». | Pour Camille : axes Pays et Devise actifs, ou datés s'ils ne sont pas sortis (« dès octobre 2027 », ANA-01 en V1.5). Garder « avec l'offre Plus » pour l'état Essentiel seulement. |
| P11-08 | Majeur | MQ-152 | Données | Sur trois lignes du tableau d'amortissement, capital et intérêts font 903,74 €, alors que la mensualité est de 903,73 €. | « oct. 2026 · 685,36 € · 218,38 € » ; « nov. 2026 · 686,13 € · 217,61 € » ; « févr. 2027 · 688,45 € · 215,29 € » : 903,74 € chacune. Mensualité affichée : 903,73 €. | Arrondir les intérêts au centime et en déduire le capital (capital = 903,73 € − intérêts arrondis), avec report de l'écart sur le restant dû. |
| P11-09 | Majeur | MQ-159 | Ergonomie | Le panneau de modification d'une règle n'a pas de bouton pour l'enregistrer. Le texte renvoie pourtant à l'enregistrement. | Boutons du panneau « Règle 1 » : « Monter », « Descendre », « Supprimer la règle ». Note : « Le test ne modifie rien tant que vous n'avez pas enregistré la règle. » | « Enregistrer la règle » comme action principale du panneau, et « Annuler ». |
| P11-10 | Majeur | MQ-227 | Catalogue, données | La fiche d'établissement n'a ni « Importer un fichier » ni « Ajouter un compte ». La variation est datée « depuis hier » un dimanche. | Boutons : « Changer de méthode », « Mettre à jour », « Supprimer l'établissement ». Le bloc « Import de fichier » n'affiche que le préréglage. CPT-11 : « fiche d'établissement avec tous ses comptes, sa fraîcheur, la mise à jour et l'import » ; `navigation.md` : « Ajouter un compte ». « ▲ +0,51 % depuis hier » alors que la dernière séance est celle du vendredi 13. | Ajouter « Importer un fichier » dans le bloc d'import et « Ajouter un compte » sous les comptes ; « ▲ +0,51 % sur la séance du vendredi 13 nov. ». |
| P11-11 | Majeur | MQ-180 | Surfaces | Le web n'a pas d'écran de préférences : apparence, langue, devise, mode discret, palette daltonisme, réduire les animations. USR-08 vaut pourtant pour l'iPhone et le web. | Rubriques de MQ-180 : « Compte, Sécurité, Sauvegarde et export, Coffre-fort de documents, Notifications, Offre et facturation, Confidentialité ». `maquettes.json` : USR-08 n'a que MQ-006, MQ-010 et MQ-011, sur iPhone. | Ajouter la rubrique « Préférences » à MQ-180 et un cadre web pour elle à l'inventaire. |
| P11-12 | Majeur | MQ-150, MQ-151, MQ-152, MQ-153, MQ-158, MQ-159, MQ-161 à MQ-164, MQ-175, MQ-177 | Ergonomie | L'en-tête web affiche « Ajouter une opération » en bouton principal (blanc) sur tous les écrans. Chaque page qui a sa propre action principale en montre donc deux. Sur les fiches, la même action apparaît deux fois. | Captures : « Ajouter une opération » blanc dans l'en-tête, plus « Ajouter un compte » (MQ-150), « Ajouter un prêt » (MQ-152), « Ajouter un établissement » (MQ-153), « Nouvelle enveloppe » (MQ-158)… MQ-151 et MQ-161 à MQ-164 : « Ajouter une opération » dans l'en-tête et dans la page. | Bouton de l'en-tête en style Secondaire dans le composant « En-tête web » ; sur les fiches, garder l'action de la page seulement. |
| P11-13 | Majeur | MQ-171 | Données, contenu | La recherche affirme que rien n'est envoyé, alors qu'elle affiche un résultat du référentiel avec son cours. Ce cours n'a ni source ni mention « différé ». | Pied : « recherche exécutée sur cet appareil, rien n'est envoyé ». Section « Référentiel d'actifs · Lumière Industries · 177,44 € ▲ +1,26 % », sans source. REC-01 (local) ; REC-02 : « Résultats signalés « différé » selon la licence ». | « Vos données sont cherchées sur cet appareil ; le référentiel est interrogé sans vos données » ; sous le cours : « clôture du 13 nov. · fournisseur sous licence ». |
| P11-14 | Majeur | MQ-230 (et MQ-212) | Surfaces | LiVi IA sans Signature, sur le web, ne reprend pas l'écran du lancement validé sur iPhone. Le simulateur de seuil de revente, disponible dès juillet 2027, et les dates manquent. Le bouton d'achat relève de la conformité (bloquant chez elle). | MQ-212 : « Dès juillet 2027, avec Plus · Simulateur de seuil de revente · Ouvrir » et « Avec Signature, dès octobre 2027 ». MQ-230 : ni simulateur ni date. Décision 0010, point 2. | Même structure que MQ-212 : simulateur en tête, fonctions de Signature datées. |
| P11-15 | Majeur | MQ-170 | Catalogue | Les indicateurs économiques n'ont pas leur date de publication : l'écran renvoie à la fiche de la zone. MON-06 demande une date pour chaque chiffre. | Tableau « PIB T3, Inflation, Taux directeur, Chômage » sans date ; « Date de publication sous chaque chiffre dans la fiche de la zone ». | Date courte sous chaque valeur (« oct., publié le 30 oct. »), ou une ligne de dates par colonne. |
| P11-16 | Majeur | MQ-172 | Vocabulaire | Le libellé de la classe n'est pas celui de la classification. | Onglet « Fonds et ETF » ; `taxonomy.ts` : « Fonds et ETP » (libellé confirmé), repris par MQ-128, MQ-150, MQ-171. | « Fonds et ETP ». |
| P11-17 | Mineur | MQ-176 | Contenu | L'état « Prêt » sur les revenus de capitaux mobiliers se lit comme « prêt d'argent », puisque la ligne parle des intérêts de Toits Partagés (financement participatif). | Pastille « Prêt » à côté de « 186,20 € · Intérêts de Toits Partagés ». | « Complet ». |
| P11-18 | Mineur | MQ-174 | Ergonomie | Les pertes simulées ont un signe mais pas de flèche. | « −9,8 % · −37 640 € », « −6,1 % · −23 430 € », « −7,4 % · −28 420 € ». `CLAUDE.md` §5 : signe et flèche. Montants justes (9,8 % × 384 108,13 €, arrondi à la dizaine). | « ▼ −9,8 % · −37 640 € », de même pour les deux autres. |
| P11-19 | Mineur | MQ-229 | Contenu | La règle du budget proposé est tronquée par rapport à MQ-211. | MQ-229 : « Essentiel : 5 enveloppes, le reste regroupé ». MQ-211 : « … Plus et Signature : sans limite ». | Reprendre la phrase complète de MQ-211. |
| P11-20 | Mineur | MQ-231 | Contenu | Le réglage « Contenu sur l'écran verrouillé » n'a pas de sens sur le web. « Dimanche dernier » est rangé sous « Cette semaine ». | Réglages par type : « Contenu sur l'écran verrouillé · Masqué par défaut ». Ligne « Votre semaine en un coup d'œil · Dimanche dernier · 18:00 » sous « Cette semaine ». | « Contenu des notifications du navigateur » ; ranger la ligne sous « Semaine précédente ». |
| P11-21 | Mineur | MQ-154 | Données | Le fichier est déposé après l'heure du scénario. | « déposé à 09:52 » ; scénario commun : dimanche 15 nov. 2026, 09:41. | « déposé à 09:38 ». |
| P11-22 | Mineur | MQ-168 | Données | Le taux directeur est « inchangé depuis le 11 juin », sans année. | Carte « Taux directeur 2,00 % · Inchangé depuis le 11 juin ». | « Inchangé depuis le 11 juin 2025 · [banque centrale] ». |
| P11-23 | Mineur | MQ-167 | Accessibilité | La légende désigne un indicateur par sa couleur, qui change selon le thème. | « Moyenne mobile 50 · Courbe jaune ». | Pastille de couleur et libellé « MM 50 » sur la courbe. |
| P11-24 | Mineur | MQ-166 | Ergonomie | Comme P10-09 : le réticule n'apparaît que sur 2 des 4 graphiques. | Capture : traits sur « 1 semaine » et « 1 an » ; « 14:05 · 177,40 € » n'apparaît pas. | Réticule et valeur sur les 4 graphiques. |
| P11-25 | Mineur | MQ-228 | Données | Le consentement est donné « aujourd'hui à 09:38 », alors que le même jour l'accès de Banque Rivière est à renouveler avant le 20 nov. | MQ-228 : « Consentement donné · Aujourd'hui à 09:38 ». MQ-153 et MQ-231 : « accès à renouveler avant le 20 nov. ». | Dater la première connexion du 24 mai 2026, ou retirer l'heure. 180 jours après le 24 mai 2026, on est le 20 nov. |
| P11-26 | Mineur | MQ-177 | Contenu | « Commun » est compté comme un membre du foyer. | « Membres · 3 · Camille, Julien et le commun ». FAM-01 : « jusqu'à 5 membres, patrimoine par membre et commun ». | « Membres · 2 » ; le commun à part. |
| P11-27 | Mineur | MQ-224 (hors lot) | Prototype, documentation | Le point de départ « Flow 1 » de la page 11 n'est ni nommé ni documenté. | Points de départ de la page : « Flow 1 » (MQ-224) et « Web · offres, abonnement et résiliation » (MQ-232). `figma.md` ne cite que le second. | Renommer (« Web · offres après l'inscription ») et l'ajouter à `figma.md`. |

### 2.3 Page « 12 · Back-office » (25 cadres)

Verdict : **à reprendre**. 2 bloquants propres à la page ; la page est aussi concernée par X-02, X-03 et X-04.

Ce qui est juste :
- abonnés : 38 708 + 7 120 + 2 292 = 48 120 utilisateurs (MQ-182) ; 9 412 payants (MQ-181) ; 2 292 abonnés Signature (MQ-196) ;
- plafonds réglementés justes (PEA 150 000 €, PEA-PME 225 000 € communs avec le PEA, Livret A 22 950 € depuis 2013, LDDS 12 000 €, LEP 10 000 €) ;
- jours fériés des places plausibles ; dates du scénario justes (samedi 5 déc., dimanche 6 déc., lundi 7 déc. 2026) ;
- identifiants pseudonymisés partout ; `ordres.api` verrouillé ; double validation et journal d'audit visibles.

| ID | Gravité | Cadre | Catégorie | Constat | Preuve | Correction proposée |
|---|---|---|---|---|---|---|
| P12-01 | Bloquant | MQ-183 | Données (règle produit) | Un essai gratuit de 14 jours est réglé sur Plus, alors que le porteur l'a exclu. La conformité classe ce point en réserve ; ici, il est bloquant comme règle produit contredite. | Panneau « Modifier : Plus · Essai gratuit 14 jours », offre à l'état « Modifiée ». Décision 0010, point 3 : « sans mise en avant ni essai gratuit ». | « Essai gratuit : aucun » ; garder le champ pour une décision future (question 5). |
| P12-02 | Bloquant | MQ-184 | Données (règle produit) | Un drapeau limite la taille des fichiers importés, alors que l'import est promis sans limite de taille. | « import.csv.taille_max · Segment Plus · 50 Mo · Relevés volumineux ». CPT-02 : « de n'importe quelle période et de n'importe quelle taille » ; `parcours-utilisateur.md` : « sans limite de date ni de taille ». | Retirer le drapeau, ou le changer en limite technique avec découpage automatique invisible pour l'utilisateur (question 5). |
| P12-03 | Majeur | MQ-183 | Catalogue | La limite d'Essentiel est incomplète : il manque la règle des 2 comptes sans contribution. « Budgets » ne correspond pas au vocabulaire de l'utilisateur. | « Essentiel · 5 comptes, 5 budgets ». CPT-01 : « 5 comptes (2 sans contribution anonyme, sauf option Confidentialité à vie) » ; USR-11 et décision 0009 : « 5 comptes avec contribution ou 2 sans ». Côté utilisateur : « enveloppes ». | « 5 comptes avec contribution, 2 sans · 5 enveloppes ». |
| P12-04 | Majeur | MQ-181, MQ-182, MQ-183, MQ-184, MQ-198, MQ-199, MQ-200, MQ-240 à MQ-242 | Données | Le scénario du back-office est daté de décembre 2026. Il montre pourtant des milliers d'abonnés et des fonctions prévues de 2027 à 2029 en service, alors que LiVi sort en juillet 2027. | « Samedi 5 déc. 2026 » ; 9 412 abonnés payants ; LiVi IA en service (V1.5) ; « marches.globe_3d · Activé · Lancement du module » (V2, 2028) ; 612 souscriptions Famille (V2) ; statistiques anonymes livrées (BO-09, V3) ; espaces B2B (V3) ; cohorte « Juin 2026 » ; campagne Option Famille « 14 – 28 déc. 2026 ». | Dater le scénario après la V2 (par exemple « samedi 2 déc. 2028 ») ou retirer l'année ; décaler les cohortes (question 4). |
| P12-05 | Majeur | MQ-181, MQ-199 (et MQ-183) | Données | Le revenu récurrent ne correspond pas aux abonnés de MQ-183. | MQ-181 : « Revenu récurrent annuel 720 600 € · Plus et Signature, TTC ». MQ-183 : 7 120 × 40 € + 2 292 × 150 € = 628 600 € (659 200 € avec Famille et Société). MQ-199 : « Revenu par utilisateur payant 76,60 € », proche de 720 600 / 9 412 (76,56 €). | 628 600 € et 66,79 € (ou 659 200 € et 70,04 € avec les options), ou ajuster les abonnés. |
| P12-06 | Majeur | MQ-192 | Données (règle produit) | L'arrondi du budget proposé n'est pas celui qu'annoncent les écrans de l'utilisateur. | « Arrondi · À 10 € près ». MQ-211 et MQ-229 : « arrondie à la dizaine supérieure » (194,70 € donne 200 € ; à 10 € près, on obtiendrait 190 €). BO-05 : « arrondi à la dizaine ». | « Arrondi · à la dizaine supérieure ». |
| P12-07 | Majeur | MQ-192 | Surfaces, vocabulaire | L'arbre des catégories n'a pas les libellés vus par l'utilisateur. | Arbre : « Alimentation et courses », « Restaurants », « Transports ». Côté utilisateur (MQ-131, MQ-158) : « Courses », « Restaurants et sorties », « Transport ». « Maison et équipement », « Loisirs » et « Santé » n'apparaissent pas. | Les libellés exacts des enveloppes, ou une colonne « libellé affiché » par catégorie. |
| P12-08 | Majeur | MQ-213, MQ-235, MQ-240, MQ-241, MQ-242 (navigation des 25 cadres) | Parcours | La navigation du back-office a 20 entrées, contre 22 dans `navigation.md`. L'annuaire des établissements, l'éditeur promotionnel et les enveloppes n'ont pas d'entrée propre : ils allument celle d'une autre rubrique. | Entrées lues : « … Modèles CSV, Annuaire, Classes d'actifs … ». MQ-213 allume « Annuaire », comme MQ-192 ; MQ-235 allume « Classes d'actifs » ; MQ-240 à MQ-242 allument « Contenus ». `navigation.md` : « Annuaire des enseignes · Annuaire des établissements · Éditeur promotionnel ». | Entrées « Annuaire des enseignes », « Annuaire des établissements », « Éditeur promotionnel », « Enveloppes et plafonds » ; navigation en composant (voir X-07). |
| P12-09 | Majeur | MQ-190 | Surfaces | Les codes d'erreur ne sont pas ceux de la source de vérité. | MQ-190 : « IMP-004, SYN-012, SYN-020, IA-003, AUT-007 ». `apps/api/src/modules/messages/catalogue.ts` : « AUTH_CODE_EXPIRE », « IMPORT_FORMAT_INCONNU », « OFFRE_REQUISE »… (19 codes). `CLAUDE.md` §4 : catalogue.ts est la source, BO-18 en dérive. | Codes et textes repris de `catalogue.ts` (par exemple « AUTH_CODE_EXPIRE » pour le lien expiré) ; si une nouvelle nomenclature est voulue, la décider et l'appliquer d'abord au code. |
| P12-10 | Majeur | MQ-183 | Surfaces | Offres et tarifs ne permet pas de régler la date de sortie des fonctions, ni de rendre une offre non achetable avant sa sortie. Les écrans de l'utilisateur dépendent pourtant de ces deux réglages. | Colonnes : « Offre, Prix annuel TTC, Limites, Abonnés, État » ; panneau : prix, connexions, essai. Décision 0009, point 1 : dates « réglées dans le back-office (BO-01) » ; USR-11 : « une offre non sortie n'est pas achetable, réglé dans le back-office ». | Colonne « Disponible à partir du » par offre et par fonction, et état « Non achetable avant sa sortie ». |
| P12-11 | Majeur | MQ-213 | Données | Banque Azur est proposée par des utilisateurs comme établissement non listé, alors qu'elle figure déjà dans l'annuaire avec un connecteur. | MQ-213, propositions : « Banque Azur · Banque · proposée 2 fois ». MQ-225 et MQ-234 : « Banque Azur · Banque · auto, fichier » dans l'annuaire ; MQ-195 : connecteur « Agrégateur · Dégradé ». | Remplacer par un établissement absent de l'annuaire (par exemple « Banque des Dunes »). |
| P12-12 | Majeur | MQ-240, MQ-241 | Données | La même campagne a deux périodes. | MQ-240 : « Option Famille · Fiche · À définir ». MQ-241 : « Période · 14 – 28 déc. 2026 ». | Même période dans la liste et dans la fiche. |
| P12-13 | Mineur | MQ-191, MQ-192 | Contenu | Des enseignes réelles (Lidl, Carrefour, EDF, Uber) figurent dans un écran dont la colonne dit « exemple fictif ». Au regard de `CLAUDE.md` §2, c'est **acceptable** : ce sont des noms de marques, pas des données réelles d'utilisateur ni des montants réels. C'est en revanche contraire à la convention des maquettes et incohérent avec les enseignes fictives du côté utilisateur. | MQ-191 : « EXEMPLE FICTIF · CB LIDL LYON · 48,20 ». MQ-192 : Lidl, Carrefour, EDF, Uber, avec logos. `parcours-utilisateur.md` §6 : « Les maquettes gardent des noms fictifs et des monogrammes. L'annuaire réel … sera tenu dans le back-office. » | Enseignes fictives (Marché Plein Ciel, Maison Bleue, Café Lumière…) et monogrammes, ou décision du porteur (question 6). |
| P12-14 | Mineur | MQ-181, MQ-186 (et MQ-195) | Données | La panne de Coffre Crypto est rangée sous l'agrégateur, alors que Coffre Crypto est relié par une clé en lecture. | MQ-181 : « Agrégateur bancaire · Dégradé · 1 établissement en erreur » et alerte « Agrégateur · Coffre Crypto : 100 % d'échecs de clé ». MQ-186 : « provider=aggregator · institution=inst_coffre_crypto ». MQ-195 : « Coffre Crypto · Clé en lecture ». | Service « Clés en lecture » dans la santé des services et dans l'alerte ; `provider=readonly_key` dans le journal. |
| P12-15 | Mineur | MQ-182, MQ-188 | Données | Le nombre de tickets diffère d'un écran à l'autre, alors que les deux écrans partagent la même numérotation. | MQ-182 : « Tickets · 37 ». MQ-188 : « Ouverts · 12 · En cours · 5 ». T-2041 figure dans les deux. | Même total, ou deux files nommées (« Demandes de support », « Bugs »). |
| P12-16 | Mineur | MQ-242 | Design | Le modèle MJML contient une couleur et une taille écrites en dur. | `<mj-body background-color="#F2F2F7">`, `font-size="22px"`. | Variables du modèle alimentées par `tokens.json` (`{{couleur.fond}}`, `{{texte.title-2}}`). |
| P12-17 | Mineur | MQ-199 (et MQ-182) | Données | Un utilisateur sur Android figure dans la liste, mais aucune version Android n'apparaît dans les déploiements. | MQ-182 : « usr_b07e55d9 · Plus · Android ». MQ-199 : versions iPhone et Web seulement (64 + 8 + 24 + 4 = 100 %). | Remplacer « Android » par « iPhone », ou ajouter la version Android. |
| P12-18 | Mineur | Page 12 (25 cadres) | Prototype | Aucun lien sur la page, et la règle 7 de `figma.md` n'exempte que les pages 10 et 11. | Réactions : 0 sur les 25 cadres ; aucun point de départ. Règle 7 : « Exception : les cadres des pages « 10 · Autres formats » et « 11 · Web » ». | Étendre l'exception au back-office dans `figma.md`, ou ajouter les liens de la section 3 (question 7). |

### 2.4 Constats transverses

| ID | Gravité | Cadres | Catégorie | Constat | Preuve | Correction proposée |
|---|---|---|---|---|---|---|
| X-01 | Bloquant | MQ-128, MQ-139, MQ-150, MQ-153 contre MQ-024, MQ-141, MQ-149 | Données | Le nombre de valeurs anciennes change d'un écran à l'autre : 1 sur les accueils, 3 sur Patrimoine et Mes établissements. Sur le web, deux clics séparent les deux chiffres. L'écart vient des écrans de référence : MQ-024 dit 1 et MQ-040 (validé) dit 3. | MQ-024, MQ-141, MQ-149 : « Mis à jour à 09:41 · 1 valeur ancienne ». MQ-128, MQ-139 : « 3 valeurs anciennes ». MQ-150 et MQ-040 : « Total avec 3 valeurs anciennes : montre, Horizon Vie, Toits Partagés. » MQ-153 : « Valeurs anciennes · 3 ». `figma.md` : « Accueil : « 1 valeur ancienne » (Horizon Vie, relevé du 30 sept.) ». | Fixer la règle (question 1), puis le même chiffre partout, iPhone compris : MQ-024 ou MQ-040 repasse « à valider ». |
| X-02 | Bloquant | MQ-225, MQ-234, MQ-213 contre MQ-036 | Données | Les méthodes d'ajout d'un même établissement diffèrent entre l'iPhone et les autres surfaces. | MQ-036 (iPhone, validé) : Atlas Bourse « Clé · fichier », Horizon Vie « Connexion · PDF », Toits Partagés « Fichier ». MQ-225 (web) et MQ-234 (iPad) : Atlas Bourse « Auto, clé, fichier », Horizon Vie « Fichier, PDF », Toits Partagés « Saisie ». MQ-213 (annuaire du back-office, source BO-28) : Atlas « Auto, clé, fichier », Horizon Vie « Fichier, PDF · Sans connecteur ». | Prendre l'annuaire du back-office comme source et aligner MQ-036 (qui repasse « à valider »), ou l'inverse (question 2). |
| X-03 | Bloquant | MQ-183, MQ-196 contre MQ-115, MQ-117, MQ-179, MQ-230 | Données (règle produit) | Le back-office règle 200 crédits par mois pour Signature, contre 400 partout ailleurs. Son coût par tâche ne correspond pas aux coûts montrés à l'utilisateur. La conformité relève aussi les 200 crédits, en réserve. | MQ-183 : « Signature · 200 crédits IA par mois » ; MQ-196 : « Signature · 200 · 40 ». Décision 0009, point 2 : « 400 par mois » ; MQ-179 : « 112 sur 400 » ; MQ-230 : « 400 crédits par mois ». MQ-196 : « Consigne en langage naturel · 1 crédit », « Question sur ses données · 1 ». MQ-117 et MQ-179 : « Traduction : 3 crédits » ; MQ-179 : « 3 questions · 1 conseil refusé · 7 crédits ». | « 400 par mois, 40 par jour » ; coûts par tâche alignés sur l'utilisateur. Par exemple : consigne 3 crédits, question 2, refus 1 (2 + 2 + 2 + 1 = 7), ordre préparé 1, relevé PDF 2, rapport 2 (question 3). |
| X-04 | Bloquant | MQ-169, MQ-194 (contre MQ-142, MQ-168) | Données | L'indice EU50 est rattaché à Euronext Paris, alors que les autres écrans y placent FR40 et que `marches.ts` rattache EU50 à Xetra. L'équivalent textuel de la carte n'a que 5 lignes pour 7 étiquettes. | MQ-169, équivalent textuel : « Euronext Paris · EU50 · ▲ +0,72 % ». MQ-168 et MQ-142 : « Euronext Paris · FR40 · ▲ +0,64 % ». `packages/market-data/src/marches.ts` : `{ code: 'EU50', … place: 'xetra' }`. MQ-194 : « Euronext Paris · FR40, EU50 ». Carte de MQ-169 : 7 étiquettes (avec JP225 et AU200) ; tableau : 5 lignes, sans Tokyo ni Sydney, sous la mention « Mêmes données que la carte ». | MQ-169 : « Euronext Paris · FR40 · ▲ +0,64 % », plus les lignes Tokyo (JP225) et Sydney (AU200). MQ-194 : Paris « FR40 », Xetra « DE40, EU50 ». |
| X-05 | Majeur | MQ-139, MQ-145, MQ-163, MQ-173, `figma.md` | Données | La ligne ETF Monde d'Horizon Vie vaut 14 820,64 €, alors que les totaux validés supposent 14 820,40 €. Écart : 0,24 €. | MQ-139 : lignes 21 339,76 + 14 820,64 + 8 912,40 = 45 072,80 €, sous un total affiché de 45 072,56 €. Horizon Vie : 14 820,64 + 32 410,00 + 9 120,00 + 4 854,48 = 61 205,12 €, au lieu de 61 204,88 €. `figma.md` : les 9 lignes listées font 103 245,27 €, au lieu des 103 245,03 € annoncés. MQ-163 calcule Orion Systems sur 36 160,40 €. | Ligne ETF Monde d'Horizon Vie à 14 820,40 € (ETF Monde au total : 36 160,16 € ; Orion Systems : 1 735,69 €). Corriger la liste de `figma.md`. |
| X-06 | Majeur | 59 cadres sur 82 (556 textes : 113 dans 14 cadres de la page 10, 360 dans 32 cadres de la page 11, 83 dans 13 cadres de la page 12) | Contenu | Les nombres du lot utilisent des espaces ordinaires (U+0020), entre les milliers et devant « € » et « % ». Les cadres iPhone utilisent l'espace fine insécable (U+202F) et l'espace insécable (U+00A0). Un nombre se coupe déjà en fin de ligne. | Script : « 184␣320,57␣€ », « ▲␣+1,26␣% »… Même script sur MQ-024 et MQ-040 : aucun texte à espace ordinaire, 13 textes à espace fine, 13 à espace insécable. Capture de MQ-131 : « 1 240,00 € sur 1 » puis « 800,00 € » à la ligne. | U+202F entre les groupes de chiffres et devant « % », U+00A0 devant « € », dans la bibliothèque de construction (`scripts/figma/bibliotheque-maquettes.js`), puis sur les 82 cadres. |
| X-07 | Majeur | Les 3 pages | Design | Des espacements, des marges et des rayons ne sont pas liés aux variables, et des textes n'ont pas de style. La navigation du back-office est un cadre dupliqué, pas un composant. Les cadres validés n'ont aucun écart de ce type. | Auto-layouts sans variable : 15 cadres sur 17 (page 10), 37 sur 40 (page 11), 25 sur 25 (page 12), avec des valeurs hors échelle (2, 7, 14). Rayons sans variable : 18 ou 19 par cadre du back-office (entrées de « navigation back-office », rayon 10), 6 à 8 sur les globes et cartes, 3 sur MQ-228. Textes sans style : 12 à 14 étiquettes du globe et de la carte (MQ-142, MQ-146, MQ-168, MQ-169). MQ-079 et MQ-040 validés : 0 sur 18 et 0 sur 8. Remplissages et traits : tous liés. | Lier espacements et rayons aux variables `espacement/` et `rayon/` dans la bibliothèque (valeurs de l'échelle seulement) ; composant « Navigation back-office » ; style `Chiffres/figure-sm` pour les étiquettes du globe et de la carte. |
| X-08 | Majeur | MQ-142, MQ-146, MQ-168 | Catalogue | Les places n'indiquent pas le temps avant l'ouverture (MON-04), et l'heure locale est notée différemment d'un écran à l'autre. | MQ-142 : « Londres · fermée · lundi 08:00 » ; MQ-146 : « lundi 08:00 heure locale » ; MQ-168 : « ouvre lundi 08:00 heure locale ». MON-04 : « avec l'heure locale et le temps avant l'ouverture ou la clôture ». | Format unique : « Fermée · ouvre lundi à 08:00, heure de Londres (09:00 à Paris) · dans 23 h 19 ». |
| X-09 | Majeur | MQ-144, MQ-179 (repris de MQ-115, validé) | Ergonomie | Dans LiVi IA, « Gain sur 1 an » et « Gain net » se lisent comme un résultat de l'IA. Les montants n'ont ni signe, ni flèche, ni période, et rien ne dit qu'il s'agit de vos placements. Le volet conformité est traité à part. | MQ-144 : carte « Net des frais d'IA : Gain sur 1 an 7 812,40 € · Frais de LiVi IA −13,40 € · Gain net 7 799,00 € », sans signe ni flèche (capture). MQ-179 : « gain sur 1 an net des frais d'IA (13,40 €) : 7 799,00 € », en petite note sous les crédits. `CLAUDE.md` §5 : signe et flèche obligatoires. Calcul juste : 7 812,40 − 13,40 = 7 799,00. | Titre « Vos placements sur 12 mois », lignes « ▲ +7 812,40 € », « Frais de LiVi IA −13,40 € », « Après frais ▲ +7 799,00 € », avec la période ; formulation exacte : voir la conformité (MQ-144). |
| X-10 | Majeur | MQ-126, MQ-133, MQ-161, MQ-162, MQ-193 | Surfaces, catalogue | Les onglets de la fiche action ne sont pas ceux de la classification, et diffèrent d'un format à l'autre. Les onglets du MVP manquent sur le web. | `taxonomy.ts` (Actions) : « Aperçu, À propos, Statistiques clés, Données financières, Dividendes, Événements, Actualités, Mes opérations, Consignes, Notes et documents ». MQ-126 et MQ-133 : « Aperçu, Statistiques, Opérations, Consignes, Notes ». MQ-161 et MQ-162 : les sept premiers, sans « Mes opérations, Consignes, Notes et documents », alors que FIC-01 les met au MVP. MQ-193 : « Aperçu, Statistiques, Données financières, Dividendes, Mes opérations, Consignes, Notes et documents ». | Les dix onglets de `taxonomy.ts`, dans l'ordre, sur tous les formats (rangée défilante en compact) ; MQ-193 les affiche tels quels. |
| X-11 | Majeur | MQ-126, MQ-133, MQ-161 (contre MQ-048) | Surfaces | La carte du meilleur prix de la fiche action (décision 0008) n'existe que sur iPhone. La fraîcheur du cours diffère aussi d'un écran à l'autre. | MQ-048 : « Achat 177,46 € · vente 177,42 € · Meilleur prix sur 4 lieux · Xetra et LS Exchange · EuroCTP · temps réel ». MQ-126, MQ-133, MQ-161 : pas de carte, cours « clôture du vendredi 13 nov. ». MQ-048 dit « temps réel » un dimanche, alors que les places sont fermées. | Carte du meilleur prix sur les trois cadres, reliée aux écrans web existants (MQ-261, MQ-263) ; sur MQ-048, « clôture du 13 nov. » le dimanche. |
| X-12 | Majeur | MQ-225, MQ-234, MQ-213 (contre MQ-036) | Vocabulaire | Les types d'établissement et le lien vers un établissement non listé ne portent pas les mêmes libellés selon le format. | MQ-036 : « Banques, Néobanques, Courtiers, Assurance vie, Crypto, Prêt et financement participatif, Épargne salariale » et « Mon établissement n'est pas listé ». MQ-225 : « Banques, Courtiers, Assureurs, Crypto, Financement participatif » et « Votre établissement n'est pas dans la liste ? Créer un établissement ». MQ-234 : « Banques, Courtiers, Assureurs, Crypto ». MQ-225 classe Crédit du Littoral en type « Crédit », sans pastille. | Les types de MQ-036 partout (défilants en largeur étroite) et « Mon établissement n'est pas listé » comme lien unique. |
| X-13 | Majeur | MQ-151, MQ-173, MQ-192, MQ-213 | Ergonomie | Des textes sont tronqués ou écrasés, alors que le rapport de livraison annonçait « aucun texte écrasé ». | Captures. MQ-151 : « Lumière Ind. » dans le tableau. MQ-173 : « Hors enveloppe · bi… », « Financement particip… ». MQ-192 : colonne « Enseigne » écrasée, en-tête sur quatre lignes (« EN / SE / IG / NE ») et noms coupés à une lettre. MQ-213 : « Kéa Financemer ». | Largeurs de colonne en remplissage, avec un minimum ; libellés sur deux lignes plutôt que coupés. |
| X-14 | Mineur | MQ-233, MQ-153, MQ-225 ; MQ-173, MQ-174 | Parcours | L'entrée active de la navigation ne suit pas le parcours iPhone. Mes établissements et l'ajout d'un établissement allument « Patrimoine », alors que sur iPhone on y arrive par l'accueil. Les analyses allument « Rapports », alors qu'elles s'ouvrent depuis Patrimoine. | Rail de MQ-233 et barre latérale de MQ-153 et MQ-225 sur « Patrimoine » ; MQ-173 et MQ-174 sur « Rapports ». `navigation.md` : Analyses « ouverts depuis Patrimoine » ; étape 3 du parcours « Accueil et établissements ». | « Accueil » pour Mes établissements et l'ajout ; « Patrimoine » pour les analyses (ou question 8). |

### 2.5 Points de conformité repérés en passant (non comptés)

L'avis de conformité du 10 décembre couvre déjà MQ-179 (mention de l'ordre préparé), MQ-230 (bouton d'achat avant la sortie), MQ-183 (affiliation) et MQ-198 (seuil de 20 contributeurs au lieu de 50), tous bloquants chez elle. Deux points sortent de son périmètre :

- **MQ-137** : « Consigne déclenchée : Ether sous 2 600 € · Ordre préparé, non transmis · 07:41 », sans la mention « non disponible, soumis à l'avis juridique » (IA-04, `navigation.md`). MQ-231 l'a. À soumettre à l'agent `conformite`.
- **MQ-172 et MQ-164** : la notation n'est pas désactivable sur le web, alors que MQ-055 (iPhone) l'est. La conformité l'a vu en réserve. Côté données, la contradiction entre les deux écrans est P11-04.

## 3. Liens manquants du prototype

Les 82 cadres n'ont aucune interaction (contrôle du 10 décembre : 0 réaction). La règle 7 de `figma.md` exempte les pages 10 et 11, sauf liens internes ajoutés au cas par cas. La liste ci-dessous donne les liens que la revue juge nécessaires pour jouer les parcours propres à ces surfaces. Ce ne sont pas des bloquants. Pour le web, la transition proposée est un fondu de 0,28 s (`duration-base`), sans glissement ; pour l'iPad, ce sont celles de `navigation.md`.

**iPad et pliables (page 10)**
- MQ-233 › « Ajouter » › MQ-234 › feuille, animation intelligente 0,42 s (`ui/feuille`, `ui/voile`).
- MQ-234 › « Annuler », voile › MQ-233 › fermeture de la feuille, 0,42 s.
- MQ-234 › « Mon établissement n'est pas listé » › MQ-226 (équivalent web, faute de cadre iPad) › glissement depuis la droite, 0,42 s.
- MQ-139 › ligne « Fonds et ETP » › MQ-139 (détail) › fondu 0,28 s ; MQ-145 › idem.
- MQ-142 › « Liste » › (cadre à créer) › fondu 0,28 s.

**Web (page 11)**
- MQ-148 › « Continuer avec Apple » › MQ-224 (hors lot, déjà relié à MQ-149) › fondu.
- MQ-149 › « Ajouter un établissement » › MQ-225 › fondu.
- MQ-225 › « Continuer avec la clé en lecture » › MQ-227 › fondu ; tuile Banque Rivière, puis « Connexion automatique » › MQ-228 › fondu ; « Créer un établissement » › MQ-226 › fondu.
- MQ-226 › « Créer l'établissement » › MQ-154 (import sans préréglage) › fondu ; « Annuler » › MQ-225.
- MQ-154 › « Continuer » › MQ-155 › « Continuer » › MQ-156 › « Importer les opérations » › MQ-229 › « Valider ce budget » › MQ-158 › fondu ; chaque « Retour » vers l'étape précédente.
- MQ-229 › « Annuler cet import » › confirmation (cadre web à créer, équivalent de MQ-280) › superposition, fondu.
- MQ-155 (import sans préréglage de Caisse du Port) › fin d'import › MQ-157 › fondu.
- En-tête web › « Rechercher partout ⌘K » › MQ-171 › superposition, fondu ; Échap › écran d'origine.
- En-tête web › cloche › MQ-231 › fondu ; MQ-231 › ligne « Nouveauté : bien démarrer avec LiVi » › MQ-243 › superposition, fondu ; croix ou « Fermer » › MQ-231.
- Barre latérale › Patrimoine › MQ-150 ; Budget › MQ-158 ; Marchés › MQ-168 ; LiVi IA › MQ-179 ; Import › MQ-154 ; Rapports › MQ-175 › fondu (sur tous les cadres web).
- MQ-150 › « Mes établissements » › MQ-153 ; « Analyser » › MQ-173 ; ligne de classe › MQ-151 ; ligne Banque Rivière ou Crédit du Littoral › MQ-152 › fondu.
- MQ-151 › ligne Lumière Industries › MQ-161 ; MQ-161 › onglet « Données financières » › MQ-162 › fondu.
- MQ-153 › ligne Atlas Bourse › MQ-227 ; « Renouveler l'accès » › MQ-228 › fondu.
- MQ-158 › ligne Marché Plein Ciel › MQ-160 ; règles (entrée à ajouter) › MQ-159 › fondu.
- MQ-168 › « Carte » › MQ-169 ; onglet « Europe » › MQ-170 › fondu.
- MQ-173 › « Exporter en PDF » ; MQ-174 › (même rubrique) › fondu.
- MQ-230 › « Comparer les offres » › MQ-224 ; « Passer à Signature » › MQ-232 › fondu.
- Avatar › MQ-180 › fondu.

**Back-office (page 12)**
- Navigation › chaque rubrique › son cadre › fondu (25 cadres).
- MQ-181 › « Ouvrir l'incident » › MQ-195 ; MQ-187 › « Ouvrir le ticket T-2050 » › MQ-188 ; MQ-182 › « Ticket T-2041 » › MQ-188 › fondu.
- MQ-184 › « Examiner » › MQ-189 (audit de la demande) › fondu.
- MQ-240 › ligne « Option Famille » › MQ-241 ; ligne « Nouveautés de décembre » › MQ-242 › fondu.
- MQ-213 › proposition « Caisse du Port » › « Ajouter » › MQ-191 (préréglage) › fondu.

## 4. Questions pour le porteur de projet

1. **Valeurs anciennes** (X-01). Qu'est-ce qui compte comme valeur ancienne ? Un relevé de plus de 30 jours, une saisie à la main de plus de N jours, un bien « à réévaluer » ? Selon la réponse, l'accueil affiche 1 ou 3 valeurs, partout.
2. **Méthodes par établissement** (X-02). Atlas Bourse doit-il offrir la connexion automatique en plus de la clé en lecture ? Horizon Vie : connexion automatique, ou relevé PDF seulement ? Toits Partagés : fichier ou saisie ?
3. **Coût des tâches de LiVi IA** (X-03). Combien coûte la traduction d'une consigne : 1 crédit (back-office) ou 3 (écrans de l'utilisateur) ? Et une question, une demande de conseil refusée ?
4. **Date du scénario du back-office** (P12-04). Le dater après la V2 (décembre 2028), ou retirer l'année ?
5. **Essai gratuit et taille des imports** (P12-01, P12-02). Confirmez-vous l'absence d'essai (décision 0010) ? L'import reste-t-il « sans limite de taille » pour l'utilisateur, une limite technique éventuelle restant invisible ?
6. **Marques réelles dans les maquettes du back-office** (P12-13). Faut-il des noms fictifs partout, ou des marques réelles en usage nominatif dans les écrans d'administration ?
7. **Prototype hors iPhone** (P12-18, section 3). Étendre l'exception de la règle 7 au back-office, ou relier quelques parcours web (import, ajout d'un établissement) et la feuille iPad ?
8. **Place de Mes établissements** (X-14). Sur iPad et sur le web, Mes établissements relève-t-il de l'accueil, comme sur iPhone, ou de Patrimoine ?

## 5. Contrôles du dépôt

- `node scripts/verifier-docs.mjs` : « Docs : cohérentes. »
- `node --test 'packages/*/test/*.test.ts' 'apps/*/test/*.test.ts'` : 69 tests, 69 réussis, 0 échec.
- Écart de documentation relevé en passant, hors lot : `docs/suivi/etat-du-projet.md` annonce « 14 classes, 85 sous-classes ». `taxonomy.ts` en compte 86, comme MQ-193.
- Écart de documentation relevé en passant, hors lot : `responsive-et-formats.md` (tableau « Accueil par format ») décrit la barre latérale de MQ-141 avec « Réglages » et dans l'ancien ordre. Le cadre suit pourtant la décision 0009.

## 6. Synthèse par cadre

Verdict : « à reprendre » si le cadre porte au moins un constat bloquant ou majeur qui lui est propre ; « conforme sous réserve » s'il n'est concerné que par les corrections globales (X-06, X-07) ou par des mineurs. X-06 et X-07 valent pour presque tous les cadres et ne sont pas répétés.

| Cadre | Format | Écran | Verdict | Constats |
|---|---|---|---|---|
| MQ-126 | iPhone SE | Fiche action : aperçu | À reprendre | X-10 (M), X-11 (M) |
| MQ-128 | iPhone Max | Patrimoine : vue d'ensemble | À reprendre | X-01 (B) |
| MQ-129 | Galaxy S | Se connecter avec Google | Conforme sous réserve | — |
| MQ-131 | Galaxy S | Budget du mois | Conforme sous réserve | P10-11 (m) |
| MQ-133 | Fold externe | Fiche action : aperçu | À reprendre | X-10 (M), X-11 (M) |
| MQ-135 | Passeport | Fiche action : graphique | Conforme sous réserve | P10-10 (m) |
| MQ-137 | Flip | Budget : opérations | À reprendre | P10-03 (M) |
| MQ-139 | iPad | Patrimoine : maître-détail | À reprendre | X-01 (B), X-05 (M), P10-06 (m) |
| MQ-140 | iPad | Budget : maître-détail | Conforme sous réserve | — |
| MQ-142 | iPad paysage | Marchés : globe et panneau côte à côte | À reprendre | P10-02 (M), X-08 (M) |
| MQ-143 | iPad paysage | Graphique : périodes multiples | À reprendre | P10-02 (M), P10-09 (m) |
| MQ-144 | iPad paysage | LiVi IA : consignes | À reprendre | P10-02 (M), X-09 (M) |
| MQ-145 | Fold déplié | Patrimoine : maître-détail | À reprendre | X-05 (M), P10-07 (m) |
| MQ-146 | Fold déplié | Marchés : globe et panneau | À reprendre | P10-04 (M), X-08 (M) |
| MQ-147 | Fold déplié | Posture table : graphique | Conforme sous réserve | P10-08 (m) |
| MQ-233 | iPad | Mes établissements : maître-détail | À reprendre | P10-01 (B), P10-05 (M), X-14 (m) |
| MQ-234 | iPad | Ajouter un établissement (feuille) | À reprendre | P10-01 (B), X-02 (B), X-12 (M) |
| MQ-148 | Web | Se connecter | Conforme sous réserve | — |
| MQ-150 | Web | Patrimoine | À reprendre | X-01 (B), P11-12 (M), P10-06 (m) |
| MQ-151 | Web | Patrimoine : classe Actions | À reprendre | P11-05 (B), P11-12 (M), X-13 (M) |
| MQ-152 | Web | Prêts et dettes | À reprendre | P11-08 (M), P11-12 (M) |
| MQ-153 | Web | Mes établissements et fraîcheur | À reprendre | X-01 (B), P11-12 (M), X-14 (m) |
| MQ-154 | Web | Import de fichier : fichier et préréglage | Conforme sous réserve | P11-21 (m) |
| MQ-155 | Web | Import de fichier : réglages de lecture et correspondance | À reprendre | P11-01 (B) |
| MQ-156 | Web | Import de fichier : aperçu et doublons | À reprendre | P11-02 (B) |
| MQ-157 | Web | Proposer un préréglage | Conforme sous réserve | — |
| MQ-158 | Web | Budget et catégories | À reprendre | P11-03 (B), P11-12 (M) |
| MQ-159 | Web | Règles personnelles | À reprendre | P11-09 (M), P11-12 (M) |
| MQ-160 | Web | Fiche enseigne | Conforme sous réserve | — |
| MQ-161 | Web | Fiche action : aperçu et statistiques clés | À reprendre | P11-12 (M), X-10 (M), X-11 (M) |
| MQ-162 | Web | Fiche action : données financières | À reprendre | P11-12 (M), X-10 (M) |
| MQ-163 | Web | Fiche ETF : composition et recouvrement | À reprendre | P11-05 (B), P11-12 (M), X-05 (M) |
| MQ-164 | Web | Fiche obligation | À reprendre | P11-04 (B), P11-12 (M) |
| MQ-165 | Web | Espace de travail par widgets | Conforme sous réserve | — |
| MQ-166 | Web | Graphique : périodes multiples | Conforme sous réserve | P11-24 (m) |
| MQ-167 | Web | Graphique : indicateurs et outils de dessin | Conforme sous réserve | P11-23 (m) |
| MQ-168 | Web | Marchés : globe et panneau | À reprendre | X-08 (M), P11-22 (m) |
| MQ-169 | Web | Marchés : carte 2D et calques | À reprendre | X-04 (B) |
| MQ-170 | Web | Marchés : Europe, indices et indicateurs | À reprendre | P11-15 (M) |
| MQ-171 | Web | Recherche ⌘K | À reprendre | P11-13 (M) |
| MQ-172 | Web | Systèmes de sélection | À reprendre | P11-04 (B), P11-16 (M) |
| MQ-173 | Web | Analyse : répartition, concentration, recouvrement | À reprendre | P11-07 (B), X-05 (M), X-13 (M), X-14 (m) |
| MQ-174 | Web | Analyse : frais, projection, corrélations | Conforme sous réserve | P11-18 (m), X-14 (m) |
| MQ-175 | Web | Rapports PDF et rapport commenté | À reprendre | P11-12 (M) |
| MQ-176 | Web | Fiscalité : plus-values, crypto, revenus | Conforme sous réserve | P11-17 (m) |
| MQ-177 | Web | Famille et société | À reprendre | P11-12 (M), P11-26 (m) |
| MQ-178 | Web | Partage avec un conseiller et espace conseiller | Conforme sous réserve | — |
| MQ-179 | Web | LiVi IA : consignes et journal | À reprendre | X-09 (M) |
| MQ-180 | Web | Réglages : sécurité, sauvegarde, export | À reprendre | P11-11 (M) |
| MQ-225 | Web | Ajouter un établissement : annuaire et méthode | À reprendre | X-02 (B), X-12 (M), X-14 (m) |
| MQ-226 | Web | Établissement non listé : créer | Conforme sous réserve | — |
| MQ-227 | Web | Fiche d'établissement | À reprendre | P11-10 (M) |
| MQ-228 | Web | Connexion automatique : consentement et comptes trouvés | À reprendre | P11-06 (B), P11-25 (m) |
| MQ-229 | Web | Import de fichier : fin d'import et budget proposé | À reprendre | P11-03 (B), P11-19 (m) |
| MQ-230 | Web | LiVi IA sans Signature | À reprendre | P11-14 (M) |
| MQ-231 | Web | Notifications | Conforme sous réserve | P11-20 (m) |
| MQ-243 | Web | Annonce : fiche consultable | Conforme sous réserve | — |
| MQ-181 | Back-office | Tableau de bord | À reprendre | P12-04 (M), P12-05 (M), P12-14 (m) |
| MQ-182 | Back-office | Utilisateurs et support | À reprendre | P12-04 (M), P12-15 (m), P12-17 (m) |
| MQ-183 | Back-office | Offres et tarifs | À reprendre | P12-01 (B), X-03 (B), P12-03 (M), P12-04 (M), P12-05 (M), P12-10 (M) |
| MQ-184 | Back-office | Drapeaux et ajustements | À reprendre | P12-02 (B), P12-04 (M) |
| MQ-185 | Back-office | Maintenance et tests | Conforme sous réserve | — |
| MQ-186 | Back-office | Journaux techniques | Conforme sous réserve | P12-14 (m) |
| MQ-187 | Back-office | Erreurs et plantages | Conforme sous réserve | — |
| MQ-188 | Back-office | Bugs et tickets | Conforme sous réserve | P12-15 (m) |
| MQ-189 | Back-office | Audits | Conforme sous réserve | — |
| MQ-190 | Back-office | Messages d'erreur | À reprendre | P12-09 (M) |
| MQ-191 | Back-office | Modèles CSV et préréglages par établissement | Conforme sous réserve | P12-13 (m) |
| MQ-192 | Back-office | Annuaire des enseignes, catégories et budget proposé | À reprendre | P12-06 (M), P12-07 (M), X-13 (M), P12-13 (m) |
| MQ-193 | Back-office | Classes et sous-classes d'actifs | À reprendre | X-10 (M) |
| MQ-194 | Back-office | Référentiel des marchés | À reprendre | X-04 (B) |
| MQ-195 | Back-office | Connecteurs | Conforme sous réserve | P12-14 (m) |
| MQ-196 | Back-office | Quotas et routage IA | À reprendre | X-03 (B) |
| MQ-197 | Back-office | Contenus et textes légaux | Conforme sous réserve | — |
| MQ-198 | Back-office | Conformité et consentements | À reprendre | P12-04 (M) |
| MQ-199 | Back-office | Pilotage | À reprendre | P12-04 (M), P12-05 (M), P12-17 (m) |
| MQ-200 | Back-office | Rôles et accès | À reprendre | P12-04 (M) |
| MQ-213 | Back-office | Annuaire des établissements (logos, méthodes, préréglages, statut réglementaire) | À reprendre | X-02 (B), P12-08 (M), P12-11 (M), X-12 (M), X-13 (M) |
| MQ-235 | Back-office | Enveloppes et plafonds | À reprendre | P12-08 (M) |
| MQ-240 | Back-office | Éditeur promotionnel : campagnes | À reprendre | P12-04 (M), P12-08 (M), P12-12 (M) |
| MQ-241 | Back-office | Éditeur promotionnel : fiche et bannière, avec aperçu | À reprendre | P12-04 (M), P12-08 (M), P12-12 (M) |
| MQ-242 | Back-office | Éditeur promotionnel : e-mail MJML ou HTML, avec aperçu | À reprendre | P12-04 (M), P12-08 (M), P12-16 (m) |

Bilan : 56 cadres à reprendre, 26 conformes sous réserve des corrections globales X-06 et X-07.

## 7. Limites de la revue

- **Thèmes.** Clair et Pastel (Sombre et Pastel pour le back-office) n'ont été vérifiés que sur l'échantillon de 11 cadres cité au résumé. Les 71 autres cadres n'ont été vus que dans leur mode d'origine. Les contrastes n'ont pas été calculés : jugement à l'œil sur les captures.
- **Captures.** Faites avec `screenshot()` dans `use_figma`, à l'échelle 0,38 à 0,5. Les liens rendus par `get_screenshot` pointent vers `figma.com`, que le réseau de la session refuse. Les petits textes (12,5 pt) et les troncatures fines ont été jugés à cette échelle. Une troncature d'un ou deux caractères a pu échapper, hors des cas relevés en X-13.
- **Prototype.** Les 82 cadres n'ont aucun lien. Les parcours ont été rejoués sur le contenu seulement, sans transitions à vérifier. Les liens hors lot de la page 11 (MQ-224, MQ-232, MQ-283 à MQ-285) ont été comptés, pas rejoués. MQ-261 et MQ-263 portent chacun une réaction sans destination, probablement « Retour », non vérifiée.
- **Valeurs codées en dur.** Contrôlés : remplissages, traits, espacements et marges d'auto-layout, rayons, styles de texte, hors instances. Non contrôlés : effets, opacités, tailles fixes. Le nombre de textes sous 13 pt a été compté (style `Interface/caption` à 12,5 pt, aussi employé par les cadres validés), sans juger chaque information critique.
- **Calculs.** Refaits à partir des valeurs affichées, donc arrondies. Le rendement à maturité de l'obligation suppose un prix pied de coupon et un règlement au 15 nov. 2026, sur une base de jours exacts. Le seuil de 4 % qui donne 57 ans pour l'indépendance financière est une hypothèse de la revue : l'écran ne la donne pas.
- **Conformité.** Non refaite. L'avis du 10 décembre fait foi ; seuls les recoupements utiles aux données et à l'ergonomie sont cités.
- **Contrôle cadre par cadre.** Les questions oui ou non de la fiche (parcours, catalogue, données, ergonomie, design, transitions, surfaces) sont regroupées dans la synthèse par cadre et dans les constats, sans tableau de 82 lignes par question.
- **Références iPhone.** Les écrans de « Parcours iPhone » servent de référence et n'ont pas été revus. Quand ils sont eux-mêmes en cause (MQ-024 contre MQ-040, MQ-036, MQ-048 « temps réel » un dimanche), le constat le dit, et la correction peut demander de les repasser « à valider ».
