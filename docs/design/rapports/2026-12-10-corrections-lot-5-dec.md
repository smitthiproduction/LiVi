# Corrections du lot du 5 décembre (10 décembre 2026)

Ordre : [old/ordres/2026-12-10_1552_corriger-le-lot-du-5-decembre-apres-debat-sur-les-decisions.md](../../../old/ordres/2026-12-10_1552_corriger-le-lot-du-5-decembre-apres-debat-sur-les-decisions.md) (« ok corrigeons et prenons le temps de débattre et de décider des réponses »). Décisions du porteur : [décision 0011](../../suivi/decisions/0011-donnees-sur-l-appareil-sauvegarde-et-reponses-a-la-revue.md). Revues corrigées : [revue des maquettes](../../qualite/revues/2026-12-10-revue-maquettes-lot-5-dec.md) (70 constats) et [avis de conformité](../../qualite/revues/2026-12-10-conformite-lot-5-dec.md) (4 bloquants, 20 réserves).

Fichier Figma « LiVi — Maquettes », version enregistrée « Corrections du lot du 5 décembre (décision 0011) ».

## Résumé

| Revue | Fait | En partie | Reporté | Refusé par le porteur |
|---|---|---|---|---|
| Revue des maquettes : 14 bloquants | 14 | 0 | 0 | 0 |
| Revue des maquettes : 32 majeurs | 28 | 4 | 0 | 0 |
| Revue des maquettes : 24 mineurs | 16 | 4 | 3 | 1 |
| Conformité : 4 bloquants | 4 | 0 | 0 | 0 |
| Conformité : 20 réserves | 17 | 2 | 1 | 0 |

- **Écrans touchés** : les 82 écrans du lot, plus 21 écrans iPhone alignés sur les nouvelles règles. Les 16 qui étaient validés repassent « à valider » : MQ-014, MQ-036, MQ-040, MQ-048, MQ-057, MQ-115, MQ-120, MQ-202, MQ-203, MQ-210, MQ-215, MQ-220, MQ-222, MQ-245, MQ-264, MQ-282.
- **Inventaire** : 158 écrans validés, 126 à valider, 1 à faire (MQ-214, V2).
- **Aucun écran supprimé.**
- Les 7 écrans validés des pages 10 à 12 gardent leur statut : MQ-224, MQ-232, MQ-256, MQ-260 à MQ-263. Ils n'ont reçu que des espacements ramenés à l'échelle.

## Méthode

- Corrections par scripts `use_figma`, avec les composants, les variables et les styles du fichier, par ordre de gravité : conformité, données, puis majeurs et mineurs.
- Chaque cadre modifié est recalé en hauteur, et son étiquette mise à jour (bibliothèque de construction, `finish`).
- Contrôles automatiques après corrections, sur les pages 10 à 12 et sur le parcours iPhone :
  - aucun mot interdit employé de façon affirmative, aucun point d'exclamation ;
  - aucune ancienne valeur restante (200 crédits, 1 ou 3 valeurs anciennes, « aperçu non disponible », 20 contributeurs, expositions fausses) ;
  - aucun contenu sous une barre d'onglets : MQ-115 et MQ-014 ont été agrandis ;
  - un seul texte écrasé trouvé (MQ-228), puis corrigé.
- Captures vérifiées : MQ-144, MQ-156, MQ-183, MQ-228, MQ-115.

## Conformité

| Écran | Avis | Correction |
|---|---|---|
| MQ-179 | Bloquant · fait | Mention « Ordre préparé en aperçu · non disponible, soumis à l'avis juridique ». Journal : « rappel, aucun ordre » sur la consigne validée, « rien n'a été transmis » sur l'ordre préparé, seuil et cours différé datés, « 1 demande de conseil refusée », traduction présentée comme résultat de LiVi IA, « 112 utilisés sur 400 inclus », « votre cible 60/40 ». |
| MQ-230 | Bloquant · fait | « Disponible avec l'offre Signature, dès octobre 2027 » ; bouton inactif « Disponible en octobre 2027 » ; 400 crédits = 4,00 €, au plus 40 par jour ; documents fiscaux « en 2028 » ; « Aucun ordre transmis » ; renouvellement automatique et lieu de résiliation (App Store). |
| MQ-183 | Bloquant · fait | Partenaires « comparatif des lieux uniquement, rémunération et format identiques · affiliation désactivée, avis juridique non versé » ; 400 crédits ; aucun essai gratuit ; Essentiel « 5 comptes avec contribution, 2 sans · 5 enveloppes » ; option « Conservation sur le serveur LiVi » (prix à fixer, incluse dans Signature) ; dates de sortie des offres. |
| MQ-198 | Bloquant · fait | Seuil de 50 contributeurs avec bruit statistique ; « Ordres préparés en aperçu · ordres transmis : 0 » ; contribution comptée sur les comptes Essentiel ; statistiques anonymes livrées à partir de 2029 (BO-09, V3). |
| MQ-137 | Signalé par la revue · fait | La consigne déclenchée quitte l'écran Opérations ; elle reste dans les notifications avec la mention complète (MQ-231). |
| MQ-144, MQ-115 | Réserve · fait | « Vos placements sur 12 mois », période datée, signe et flèche, frais = crédits consommés inclus, mention « Performance passée de vos placements. Elle ne mesure pas un effet de LiVi IA. » ; « Aucun ordre n'est transmis ». |
| MQ-176 | Réserve · fait | Règles datées, « ce récapitulatif ne couvre pas le PEA », IFI « Sous le seuil » avec assiette estimée « à vérifier », phrase sur la déclaration, pastille « Complet ». « Inclus dans Signature » sans date : l'écran montre le module en service. |
| MQ-175, MQ-231, MQ-240, MQ-241, MQ-242 | Réserve · fait | Mention de LiVi IA sur le rapport ; mention complète dans la notification ; campagne « Rapport commenté » limitée aux abonnés à l'actualité ; prix « TTC, sur Plus ou Signature » ; pied d'e-mail avec consentement, désabonnement en un clic et expéditeur. |
| MQ-163, MQ-164, MQ-168, MQ-172, MQ-174 | Réserve · fait | Sources et dates sous les cours, les frais, l'inflation et le taux directeur ; notation donnée tierce, masquable ; tri « selon vos filtres, sans avis de LiVi » ; projection « rendement que vous avez saisi », euros courants, avant impôts, retrait de 4 % par an, « ni prévision ni garantie ». |
| MQ-148, MQ-178, MQ-182, MQ-196, MQ-235 | Réserve · fait | Politique de confidentialité séparée de l'acceptation ; partage par copie chiffrée et relais temporaire ; support par diagnostic sans montants et instantané chiffré ; packs de crédits « prix réglé ici » ; plafond daté « information, pas un conseil ». |
| MQ-161, MQ-228 | Réserve · en partie | Carte du meilleur prix ajoutée et finalité de la connexion écrite. Le fournisseur de cours et l'agrégateur ne sont pas nommés : aucun contrat n'est signé. |
| MQ-213 | Réserve · reporté | Source et date de vérification de chaque statut réglementaire, à afficher quand les registres seront choisis. |

## Revue des maquettes

### Bloquants (14, tous faits)

| Constat | Correction |
|---|---|
| P10-01 | Liste derrière la feuille de MQ-234 : « 12 comptes », « Clé · hier 18:00 », « À renouveler avant le 20 nov. », « Relevé ancien · 30 sept. ». |
| P11-01 | Exemple de colonnes tiré du fichier : 31/10/2026, 71,18, référence 2610310042. |
| P11-02 | Doublons de MQ-035 (Marché Plein Ciel, 30 oct., −42,18 €), lignes dans l'ordre des dates, portée « Cette ligne » ou « Tous les doublons (3) ». |
| P11-03 | Courses d'août à octobre : 464, 442 et 432 € (moyenne 446,10 €) ; graphique recalé ; « Moyenne de juin à octobre : 439,06 € ». |
| P11-04 | Obligation Lumière 2031 : A−, rendement 2,98 %, duration 4,0 sur MQ-164 et MQ-172. |
| P11-05 | Nordvik 729,56 € (ETF Monde 542,40 €, ETF Europe 187,16 €), Orion 1 735,69 €, Lumière 6 284,98 €. Également sur MQ-151 et sur MQ-057 (iPhone). |
| P11-06 | Connexion automatique en 3 étapes (Établissement, Autorisation, Comptes trouvés) ; 4 comptes, la carte à débit différé décochée avec sa raison ; « Ajouter 3 comptes ». |
| P11-07 | « Pays et devise : dès octobre 2027 » pour Camille (Signature). |
| P12-01 | Essai gratuit : aucun. |
| P12-02 | Drapeau « import.decoupage_auto · Tous · Activé · Gros fichiers découpés, sans limite visible ». Message `IMPORT_TROP_VOLUMINEUX` réécrit dans le code. |
| X-01 | 2 valeurs anciennes partout (Horizon Vie et la montre) : 12 accueils, Patrimoine, Mes établissements (6 comptes à jour), réponses de LiVi IA (MQ-210, MQ-215). |
| X-02 | Méthodes de l'annuaire sur l'iPhone (MQ-036, MQ-202, MQ-203, MQ-220, MQ-264, MQ-282), le web et l'iPad. |
| X-03 | 400 crédits au back-office (MQ-183, MQ-196) ; coûts par tâche : consigne 3, question 2, relevé PDF 2, rapport 2, catégorisation 1. |
| X-04 | EU50 rattaché à Xetra sur la carte (MQ-169) et le référentiel (MQ-194) ; équivalent textuel à 7 lignes (Tokyo et Sydney ajoutés). |

### Majeurs (32 : 28 faits, 4 en partie)

- **Faits** :
  - P10-02 : Import et Rapports masqués sur l'iPad paysage ;
  - P10-03 : MQ-137 devient « Budget » avec ses sous-onglets et les lignes de MQ-089 ;
  - P10-04 : segment « Liste » ;
  - P10-05 : montants dans la liste maître et « Tout mettre à jour » ;
  - P11-08 : tableau d'amortissement au centime ;
  - P11-09 : « Annuler » et « Enregistrer la règle » ;
  - P11-10 : « Importer un fichier », « Ajouter un compte », séance du 13 nov. ;
  - P11-12 : bouton de l'en-tête web en style Secondaire, dans le composant ;
  - P11-13 : texte de la recherche ;
  - P11-15 : dates de publication des indicateurs ;
  - P11-16 : « Fonds et ETP » ;
  - P12-03 à P12-09 : limites d'Essentiel, scénario de 2028, chiffres cohérents, arrondi, enveloppes, navigation du back-office complétée, codes de `catalogue.ts` ;
  - P12-11 : « Banque des Dunes » ;
  - P12-12 : périodes de la campagne Famille ;
  - X-05 : ETF Monde d'Horizon Vie à 14 820,40 € ;
  - X-06 : 610 textes en espaces insécables ;
  - X-08 : ouverture des places avec heure locale et délai ;
  - X-09 : carte de performance de LiVi IA ;
  - X-10 : dix onglets de fiche ;
  - X-11 : meilleur prix sur MQ-126, MQ-133, MQ-161, et clôture sur MQ-048 ;
  - X-12 : types et lien « Mon établissement n'est pas listé » ;
  - X-13 : textes coupés de MQ-151, MQ-173, MQ-192, MQ-213.
- **En partie** :
  - **P11-11** : la rubrique « Préférences » est ajoutée à MQ-180. Son cadre web reste à créer et à inscrire à l'inventaire.
  - **P11-14** : le simulateur de seuil de revente figure en tête de MQ-230, et les fonctions sont datées. La mise en page de MQ-212 n'est pas reprise entièrement.
  - **P12-10** : les dates de sortie des offres sont dans le sous-titre de MQ-183, mais il n'y a pas encore de colonne dédiée.
  - **X-07** : 2 513 espacements hors échelle (2, 6, 7, 10, 14…) sont ramenés à la valeur la plus proche et liés aux variables. 2 344 rayons et 1 373 espacements de l'échelle sont liés aux variables. Restent : la navigation du back-office à passer en composant, et le style `Chiffres/figure-sm` des étiquettes du globe.

### Mineurs (24 : 16 faits, 4 en partie, 3 reportés, 1 refusé)

- **Faits** :
  - P10-06, P10-07, P10-08 : annotations de MQ-147 sorties du cadre ;
  - P10-10, P10-11 ;
  - P11-17, P11-18, P11-19, P11-21, P11-22, P11-26 ;
  - P12-14 : service « Clés en lecture », `provider=readonly_key` ;
  - P12-15 : 17 tickets ;
  - P12-16 : variables du modèle d'e-mail ;
  - P12-17 : version Android 1.0.3 ;
  - P12-18 : règle 7 de `figma.md`.
- **En partie** :
  - P10-09 : source ajoutée, réticule commun non dessiné ;
  - P11-20 : libellé corrigé, ligne non déplacée ;
  - P11-27 : le point de départ « Flow 1 » devient « Web · offres après l'inscription », le cadre MQ-224 n'est pas renommé ;
  - X-14 : entrées actives corrigées sur le web, rail du Fold non corrigé (instance de composant).
- **Reportés** :
  - P11-23 : étiquette « MM 50 » sur la courbe ;
  - P11-24 : réticule sur les 4 graphiques ;
  - P11-25 : date de la première connexion de Banque Rivière.
- **Refusé** : P12-13. Le porteur garde des enseignes réelles au back-office (décision 0011, point 15).

## Liens du prototype

Page « 11 · Web », point de départ « Web · connexion, ajout d'un établissement et import », 20 liens en fondu de 200 ms :
- MQ-148 › « Continuer avec Apple » et « Recevoir un lien de connexion » › MQ-149 ;
- MQ-149 › « Mes établissements » › MQ-153 › « Ajouter un établissement » › MQ-225 ;
- MQ-225 › « Continuer avec la clé en lecture » › MQ-227 ; « Connexion automatique » › MQ-228 ; « Fichier CSV ou Excel » › MQ-154 ; « Mon établissement n'est pas listé » › MQ-226 ;
- MQ-228 › « Ajouter 3 comptes » › MQ-153, « Annuler » › MQ-225 ;
- MQ-226 › « Créer l'établissement » › MQ-154, « Annuler » › MQ-225 ;
- MQ-154 › MQ-155 › MQ-156 › MQ-229 (« Continuer », « Importer les opérations »), avec « Retour » et « Annuler » ;
- MQ-229 › « Valider ce budget » › MQ-158, « Plus tard » › MQ-153.

Manque un lien depuis le bouton d'ajout de l'accueil web (MQ-149), introuvable par son nom.

## Limites

- Les thèmes Clair et Pastel n'ont pas été recapturés après les corrections. Les couleurs ajoutées viennent toutes des variables.
- Les cinq captures vérifiées ne couvrent pas tous les écrans touchés. Un passage de la revue des maquettes sur le lot corrigé est recommandé avant validation.
- Restent au porteur :
  - le prix de l'option serveur LiVi ;
  - ses conditions générales ;
  - les avis juridiques listés par la conformité ;
  - le nom de l'agrégateur et du fournisseur de cours.

## Suite de la relecture du 11 décembre

La relecture du lot corrigé (`docs/qualite/revues/2026-12-11-relecture-corrections-lot-5-dec.md`) a vérifié les corrections et trouvé 27 nouveaux constats : 1 bloquant, 11 majeurs et 15 mineurs. Elle a aussi relevé 2 régressions et 11 corrections partielles. Tous les nouveaux constats ont été corrigés le 11 décembre, sauf mention contraire.

| Constat | Correction |
|---|---|
| N-01 (bloquant), MQ-120 | Journal de LiVi IA sur iPhone aligné sur MQ-179 : « Aperçu · 0,31 ETH, votre quantité · rien n'a été transmis : soumis à l'avis juridique », « rappel, aucun ordre », « votre seuil » et « cours différé de 07:40 ». |
| N-02, MQ-159 | « Ajouter une règle » passe en style Secondaire : un seul bouton principal. |
| N-03, MQ-151, MQ-161 à MQ-164 | Le bouton « Ajouter une opération » de l'en-tête est masqué sur ces fiches, qui portent déjà l'action. |
| N-04, MQ-171 | « clôture du 13 nov. · fournisseur sous licence » sous le cours du référentiel. |
| N-05, MQ-196 | Lignes « Ordre préparé en aperçu · 1 » et « Demande de conseil refusée · 1 » réglables dans le back-office. |
| N-06, MQ-014 | « LiVi ne peut pas lire vos données : la copie du serveur LiVi est chiffrée avec votre clé. » Formulation à confirmer par l'agent `conformite`. |
| N-07, MQ-014 | La ligne « Cloud de sauvegarde » devient une ligne à chevron, « Proton Drive · changer pour Google Drive, OneDrive, iCloud, NAS Ugreen ou Synology, Dropbox, kDrive ou pCloud ». |
| N-08, MQ-225 | Le panneau montre Banque Rivière, sélectionnée dans la liste, avec ses méthodes : connexion automatique, fichier (préréglage Banque Rivière v5), saisie. Le bouton « Continuer avec la connexion automatique » mène à MQ-228. Les écrans suivants restent cohérents. |
| N-09, MQ-227 | « ▲ +0,51 % · séance du 13 nov. ». |
| N-10, MQ-173 | Étiquettes de l'axe à largeur fixe, centrées, sur deux lignes au besoin. |
| N-11, MQ-188 | « Attente fournisseur ». |
| N-12, MQ-179 | Ligne « 07:10 · Consigne reprise · 3 crédits » ajoutée au journal web. La traduction en cours est « décomptée à la validation ». Le journal est le même sur iPhone et sur le web : 11 crédits. |
| N-13, MQ-234 | Montants de MQ-233 copiés dans la liste derrière la feuille. |
| N-14, MQ-225, MQ-234, MQ-213 | Méthodes écrites comme sur l'iPhone : « Connexion · clé · fichier », « Fichier · PDF », etc. |
| N-15, MQ-152, MQ-175, MQ-043, MQ-044 | Intérêts de novembre à 217,61 € (193 426,71 × 1,35 % / 12), capital 686,12 €, restant dû d'octobre 193 426,71 €. Capital remboursé en novembre : 956,28 €. Février : 688,44 € et 190 677,58 €. Le restant dû de novembre, 192 740,59 €, ne change pas. MQ-043 et MQ-044 (iPhone) repassent « à valider ». |
| N-16 | Entrée « Drapeaux et ajustements » sur les 26 écrans du back-office ; `docs/produit/navigation.md` liste les 23 entrées dans l'ordre de Figma. |
| N-17, MQ-115 | Mention exacte : « Performance passée de vos placements. Elle ne mesure pas un effet de LiVi IA. » |
| N-18, MQ-242 | Pied d'e-mail signé « LiVi », en attendant la raison sociale. |
| N-19, MQ-282, MQ-203, MQ-264 | Prix écrit « 40 € par an » partout, espace insécable avant €. |
| N-20, MQ-228 | « Incluse dans votre offre Signature · jusqu'à 10 connexions ». |
| N-21, MQ-183 | Plus à l'état « Publiée ». |
| N-22, MQ-169 | Colonne « Ouverture » de l'équivalent textuel : heure locale, heure de Paris et délai, pour les 7 places. |
| N-23, MQ-233, MQ-234 | Rail de l'iPad sur Accueil. |
| N-24, MQ-173 | Segments « Pays » et « Devise » atténués, en accord avec « dès octobre 2027 ». |
| N-25, pages 10 à 12 | Retour à l'espace fine insécable (U+202F) pour les milliers et avant %, comme sur l'iPhone ; espace insécable (U+00A0) avant € (466 textes). Mesure en Manrope 28 pt : l'espace fine fait environ 3 px, contre 5 px pour une espace ordinaire. La séparation est donc discrète sur les grands chiffres. Pour une séparation plus visible, il faudrait passer à U+00A0 partout, iPhone compris (choix du porteur ou de l'agent `design-system`). |
| N-26, MQ-231 | « contenu des notifications du navigateur masqué par défaut » ; résumé hebdomadaire du dimanche 8 nov. rangé sous « Semaine précédente ». |
| N-27, MQ-222 | « Chaque nuit sur Proton Drive ». |

Restent ouverts après cette passe (connus et annoncés) :
- P10-09 : réticule commun aux 4 graphiques ;
- P11-11 : cadre web « Préférences » ;
- P11-14 : MQ-230 sur le modèle de MQ-212 ;
- P11-23, P11-24, P11-25 ;
- P11-27 : nom du cadre MQ-224 ;
- P12-10 : colonne des dates de sortie ;
- X-07 : navigation du back-office en composant ;
- la confirmation de N-06 par la conformité.
