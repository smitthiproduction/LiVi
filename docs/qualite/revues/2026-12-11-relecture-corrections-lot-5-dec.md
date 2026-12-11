# Relecture du lot du 5 décembre après corrections (11 décembre 2026)

- Agent : `revue-maquettes`, en lecture seule. Rien n'a été modifié dans Figma ni dans le dépôt, sauf ce rapport. Les modes des cadres capturés ont été remis à leur valeur d'origine dans le même script.
- Fichier Figma « LiVi — Maquettes » (`cR7EtAZKpKCkgOoEqcJ8Wq`), branche `fix/corrections-lot-5-dec` (PR n° 45).
- Sources : revue du 10 décembre (`docs/qualite/revues/2026-12-10-revue-maquettes-lot-5-dec.md`, 70 constats) ; avis de conformité du 10 décembre (`docs/qualite/revues/2026-12-10-conformite-lot-5-dec.md`) ; décision 0011 ; rapport des corrections (`docs/design/rapports/2026-12-10-corrections-lot-5-dec.md`) ; `docs/design/figma.md` (données fictives, règle 7).
- Méthode :
  - textes lus par scripts `use_figma`, par lots de 20 cadres au plus ;
  - contrôles automatiques sur les 91 cadres des pages 10 à 12 et sur 20 écrans iPhone touchés : mots interdits, « ! », emoji, espaces ordinaires dans les nombres, espaces insécables, textes sortant de leur cadre de découpe, textes écrasés, auto-layouts en débordement, espacements hors échelle ou non liés, contenu sous la barre d'onglets, liens du prototype ;
  - captures dans les thèmes Clair et Pastel (Sombre et Pastel pour le back-office) ;
  - calculs refaits : amortissement, prêt auto, rendement de l'obligation, moyennes, expositions, sommes par établissement, revenu récurrent, revenu par utilisateur payant, crédits du jour, jours de la semaine.

## 1. Verdict par page

| Page | Cadres relus | Verdict | Ce qui bloque la validation |
|---|---|---|---|
| 10 · Autres formats | 24 | Presque conforme | 2 mineurs (N-13, N-23) sur MQ-233 et MQ-234 ; P10-09 reste en partie (MQ-143). |
| 11 · Web | 38 du lot (+ MQ-224 et MQ-232 en contrôle automatique) | À reprendre | 7 majeurs : MQ-159 et MQ-227 (régressions), action doublée sur 5 fiches, MQ-171, MQ-225 (parcours), MQ-173 (étiquettes), journal de LiVi IA (avec MQ-120). |
| 12 · Back-office | 25 | À reprendre, peu | 2 majeurs (MQ-196, MQ-188), 3 mineurs ; navigation à passer en composant (X-07, annoncé). |
| Parcours iPhone (écrans touchés) | 20 | À reprendre | 1 bloquant (MQ-120), 2 majeurs (MQ-014), 3 mineurs (MQ-115, MQ-282, MQ-222). |

Bilan des 70 constats du 10 décembre :
- 53 corrigés, dont 3 avec un reste mineur (P10-01, P11-08, X-02) ;
- 11 en partie (P10-09, P11-11, P11-12, P11-13, P11-14, P11-20, P11-27, P12-10, X-03, X-07, X-14) ;
- 2 régressions (P11-09, P11-10) ;
- 3 non corrigés, reportés comme annoncé (P11-23, P11-24, P11-25) ;
- 1 refusé par le porteur (P12-13).

Les 4 bloquants de conformité sont corrigés sur le web et le back-office, mais la correction de MQ-179 n'a pas été reportée sur l'écran iPhone MQ-120.

Contrôles du dépôt : `node scripts/verifier-docs.mjs` → « Docs : cohérentes » ; `node --test 'packages/*/test/*.test.ts'` → 43 tests, 43 réussis.

## 2. Constats du 10 décembre : état vérifié

Légende : **corrigé** (vérifié dans Figma) ; **en partie** ; **non corrigé** ; **régression** (la correction a créé un défaut). Les preuves citent le texte lu dans le cadre.

### 2.1 Bloquants de la revue des maquettes (14)

| Constat | Cadre | État vérifié | Preuve |
|---|---|---|---|
| P10-01 | MQ-234 | Corrigé, avec un reste mineur (N-13) | Derrière la feuille : « 6 établissements et 4 biens · 12 comptes », « Clé · hier 18:00 », « À renouveler avant le 20 nov. », « Relevé ancien · 30 sept. ». Les montants ajoutés à MQ-233 (P10-05) n'y sont pas repris. |
| P11-01 | MQ-155 | Corrigé | « 31/10/2026 », « 71,18 », « 2610310042 ». |
| P11-02 | MQ-156 | Corrigé | « Doublon possible 1 sur 3 », « 30 oct. 2026 · Marché Plein Ciel », « −42,18 € · connexion automatique du 30 oct. », « Cette ligne », « Tous les doublons (3) ». |
| P11-03 | MQ-158, MQ-229 | Corrigé | Graphique « 401 € · 456 € · 464 € · 442 € · 432 € · 312 € (novembre en cours) ». (463,90 + 442,40 + 432,00) / 3 = 446,10 € ; (401 + 456 + 463,90 + 442,40 + 432) / 5 = 439,06 €. MQ-229 : « Moyenne : 446,10 € », « 450 € ». |
| P11-04 | MQ-164, MQ-172 | Corrigé | MQ-164 : « A− · Agence Notaria, 3 sept. 2026 » ; MQ-172 : « Lumière 2,25 % 2031 », « A− », « 2,98 % ». Recalcul (prix 97,09 %, échéance 12 mars 2031) : rendement 2,97 à 2,98 % selon la convention, duration modifiée 3,99. |
| P11-05 | MQ-163, MQ-151, MQ-057 | Corrigé | « Nordvik Énergie · ETF Monde 542,40 €, ETF Europe 187,16 € · 729,56 € » ; « Orion Systems … 1 735,69 € » ; « en direct 6 210,40 €, via vos fonds 74,58 € · 6 284,98 € ». 542,40 + 187,16 = 729,56 ; 6 210,40 + 74,58 = 6 284,98 ; 1,5 % × 36 160,16 = 542,40. Mêmes chiffres sur MQ-151 et MQ-057. |
| P11-06 | MQ-228 | Corrigé | Étapes « Établissement, Autorisation, 3 Comptes trouvés » ; « 4 comptes trouvés » ; « Carte à débit différé · Déjà incluse dans le compte courant · non ajoutée » ; « Ajouter 3 comptes ». 4 812,40 + 4 320,12 − 192 740,59 = −183 608,07 €, comme affiché. |
| P11-07 | MQ-173 | Corrigé | « Pays et devise : dès octobre 2027 ». |
| P12-01 | MQ-183 | Corrigé | « Essai gratuit · Aucun ». |
| P12-02 | MQ-184 | Corrigé | « import.decoupage_auto · Gros fichiers découpés, sans limite visible » ; aucun « 50 Mo ». Message `IMPORT_TROP_VOLUMINEUX` de `catalogue.ts` : « LiVi le lit par parties, sans limite de taille ». |
| X-01 | 12 accueils, MQ-128, MQ-139, MQ-150, MQ-153, MQ-040, MQ-210, MQ-215 | Corrigé | « Mis à jour à 09:41 · 2 valeurs anciennes » sur MQ-024, MQ-127, MQ-130, MQ-134, MQ-138, MQ-141, MQ-149, MQ-237, MQ-239 ; « Total avec 2 valeurs anciennes : Horizon Vie et la montre. » (MQ-040, MQ-150) ; « 2 valeurs anciennes : Horizon Vie et la montre » (MQ-210, MQ-215). |
| X-02 | MQ-036, MQ-202, MQ-203, MQ-220, MQ-264, MQ-282, MQ-225, MQ-234, MQ-213 | Corrigé sur le fond, libellés différents (N-14) | Atlas Bourse : « Connexion · clé · fichier » (iPhone), « Auto, clé, fichier » (web, back-office), « auto, clé, fichier » (iPad). Horizon Vie « Fichier · PDF » ; Toits Partagés « Fichier · saisie » ; Valcrypto « Clé · fichier » ; Banque Rivière « Connexion · fichier ». |
| X-03 | MQ-183, MQ-196 | En partie (N-05) | « 400 crédits IA par mois » ; « Signature · 400 · 40 » ; question 2, consigne 3, rapport 2, catégorisation 1, relevé PDF 2. Manquent « demande de conseil refusée : 1 » et « ordre préparé : 1 » (décision 0011, point 6), que l'utilisateur voit sur MQ-179 et MQ-120. |
| X-04 | MQ-169, MQ-194 | Corrigé | MQ-194 : « Xetra Francfort · DE40, EU50 », « Euronext Paris · FR40 ». MQ-169 : EU50 rattaché à « Xetra Francfort » ; équivalent textuel à 7 lignes. |

### 2.2 Bloquants de la conformité (4) et point MQ-137

| Cadre | État vérifié | Preuve |
|---|---|---|
| MQ-179 | Corrigé sur le web ; **non repris sur l'iPhone** (N-01) | « Ordre préparé en aperçu · non disponible, soumis à l'avis juridique » ; « rien n'a été transmis · 1 crédit » ; « Ether à 2 580,00 € (votre seuil : 2 600 €) · cours différé de 07:40 » ; « rappel, aucun ordre » ; « 1 demande de conseil refusée · 7 crédits » (3 × 2 + 1 = 7) ; « Traduction par LiVi IA, à vérifier avant de valider · 3 crédits » ; « 112 utilisés sur 400 inclus » ; « votre cible 60/40 ». |
| MQ-230 | Corrigé | « Disponible avec l'offre Signature, dès octobre 2027 » ; bouton « Disponible en octobre 2027 » (style Secondaire, aucun bouton principal) ; « 400 crédits par mois inclus, soit 4,00 €, 40 par jour au plus » ; « Documents fiscaux inclus, en 2028 » ; « Aucun ordre transmis » ; « renouvelée automatiquement · résiliation … dans les réglages de l'App Store ». |
| MQ-183 | Corrigé | « Partenaires agréés · comparatif des lieux uniquement, rémunération et format identiques · affiliation désactivée, avis juridique non versé » ; « Conservation sur le serveur LiVi · Prix à fixer · Essentiel, Plus · inclus dans Signature » ; « sorties : Essentiel et Plus en juillet 2027, Signature en octobre 2027 ». |
| MQ-198 | Corrigé | « Seuil : 50 contributeurs par cellule, bruit statistique · publication dès 2029 » ; « ordres transmis : 0 · transmission désactivée, avis juridique non versé » ; « Des comptes Essentiel ». |
| MQ-137 | Corrigé | Plus de « Consigne déclenchée » ; titre « Budget », sous-onglets « Opérations », « Abonnements ». |

### 2.3 Majeurs de la revue des maquettes (32)

| Constat | État vérifié | Preuve |
|---|---|---|
| P10-02 | Corrigé | Barres latérales de MQ-142 à MQ-144 sans « Import » ni « Rapports ». |
| P10-03 | Corrigé | MQ-137 : « Budget », « Opérations », « Abonnements » ; journées « dimanche 15 nov. », « samedi 14 nov. », « Vendredi 13 nov. », « Jeudi 12 nov. », « Mardi 10 nov. » (jours exacts). |
| P10-04 | Corrigé | MQ-146 : « Globe, Carte, Liste ». |
| P10-05 | Corrigé | MQ-233 : « Tout mettre à jour » et un montant par ligne. 38 920,15 − 183 608,07 + 3 120,00 + 61 204,88 + 2 610,58 − 7 046,97 + 269 120,00 = 184 320,57 €. PEA : 36 462,56 + 2 457,59 = 38 920,15. |
| P11-08 | Corrigé, un centime d'écart (N-15) | Cinq lignes à 903,73 € et restants dus enchaînés. Novembre : 193 426,72 × 1,35 % / 12 = 217,605 € (217,61), affiché 217,60. |
| P11-09 | **Régression** (N-02) | « Annuler », « Enregistrer la règle » ajoutés ; MQ-159 a désormais deux boutons principaux. |
| P11-10 | **Régression** (N-09) : contenu corrigé, mais le nouveau texte est tronqué | MQ-227 : « Ajouter un compte », « Importer un fichier », « ▲ +0,51 % sur la séance du vendredi 13 nov. ». |
| P11-11 | En partie (annoncé) | MQ-180 : rubrique « Préférences » ; aucun cadre web dédié. |
| P11-12 | En partie (N-03) | Composant « En-tête web » : « Importer » et « Ajouter une opération » en `Style=Secondaire`. Sur MQ-151, MQ-161, MQ-162, MQ-163, MQ-164, « Ajouter une opération » apparaît deux fois (en-tête, puis bouton principal de la page). |
| P11-13 | En partie (N-04) | Pied corrigé ; cours du référentiel « 177,44 € » sans source ni « différé ». |
| P11-14 | En partie (annoncé) | Simulateur en tête de MQ-230, fonctions datées ; mise en page de MQ-212 non reprise. |
| P11-15 | Corrigé | MQ-170 : « PIB du 3e trimestre publié le 31 oct. · inflation d'octobre publiée le 30 oct. … · chômage publié le 4 nov. ». |
| P11-16 | Corrigé | MQ-172 : « Fonds et ETP ». |
| P12-03 | Corrigé | « 5 comptes avec contribution, 2 sans · 5 enveloppes ». |
| P12-04 | Corrigé | « Mardi 5 déc. 2028 » (mardi exact) ; tickets, déploiements et campagnes datés de 2028 ; « publication dès 2029 », « Espaces B2B · ouverture en 2029 ». |
| P12-05 | Corrigé | 470 × 40 + 142 × 150 = 40 100 € ; 40 100 / 612 = 65,52 € (MQ-199) ; 6 228 + 470 + 142 = 6 840 comptes. |
| P12-06 | Corrigé | « À la dizaine supérieure ». |
| P12-07 | Corrigé | « Courses », « Restaurants et sorties », « Transport », « Énergie et eau ». |
| P12-08 | Corrigé dans Figma ; doc à suivre (N-16) | Entrée active : « Annuaire des établissements » (MQ-213), « Enveloppes et plafonds » (MQ-235), « Éditeur promotionnel » (MQ-240 à MQ-242). 23 entrées, contre 22 dans `docs/produit/navigation.md`. |
| P12-09 | Corrigé | « IMPORT_FORMAT_INCONNU, SYNCHRO_INDISPONIBLE, SYNCHRO_RECONNEXION, IA_QUOTA_ATTEINT, AUTH_CODE_EXPIRE », tous présents dans `catalogue.ts`. |
| P12-10 | En partie (annoncé) | Dates de sortie dans le sous-titre de MQ-183, sans colonne. |
| P12-11 | Corrigé | « Banque des Dunes · Banque · proposée 2 fois ». |
| P12-12 | Corrigé | « 14 – 28 déc. » (MQ-240) et « 14 – 28 déc. 2028 » (MQ-241). |
| X-05 | Corrigé | Valeurs dérivées justes (Horizon Vie 61 204,88 € sur MQ-233). |
| X-06 | Corrigé | Aucun nombre à espace ordinaire sur les 91 cadres des pages 10 à 12 (script). Voir 3.4 pour l'affichage. |
| X-07 | En partie (annoncé) | Espacements non liés hors échelle : 0 sur les pages 11 et 12, 1 par cadre sur 6 cadres de la page 10, 4 sur MQ-148. |
| X-08 | Corrigé | « GB100 · fermée · ouvre lundi à 08:00 heure locale (09:00 à Paris) · dans 23 h 19 » ; US500 « (15:30 à Paris) · dans 29 h 49 » ; JP225 « (01:00 à Paris) · dans 15 h 19 ». Délais exacts depuis dimanche 09:41. |
| X-09 | Corrigé | MQ-144 : « Vos placements sur 12 mois », « Frais de LiVi IA · crédits consommés, inclus », mention exacte. MQ-115 : « ▲ +7 812,40 € … ▲ +7 799,00 € ». |
| X-10 | Corrigé | Dix onglets sur MQ-126, MQ-133, MQ-161, MQ-162 (MQ-193 : 7 onglets, cadre de réglage). |
| X-11 | Corrigé | « Meilleur prix à la clôture du 13 nov. » (MQ-126, MQ-133, MQ-161) ; MQ-048 : « clôture du 13 nov. ». |
| X-12 | Corrigé | MQ-225 et MQ-234 : types de MQ-036 et « Mon établissement n'est pas listé » ; Crédit du Littoral en « Banque ». |
| X-13 | Corrigé (textes) | « Lumière Industries », « Hors enveloppe · biens », « Financement participatif », « Kéa Financement » lus en entier ; voir captures. |

### 2.4 Mineurs de la revue des maquettes (24)

| Constat | État vérifié | Preuve |
|---|---|---|
| P10-06 | Corrigé | MQ-139 : « Ajouter ». |
| P10-07 | Corrigé | MQ-145 : « Liquidités et épargne ». |
| P10-08 | Corrigé | Aucun texte « Pli » ni « posture » dans MQ-147. |
| P10-09 | En partie (annoncé) | Source « séance du vendredi 13 nov. 2026 » ; réticule non commun. |
| P10-10 | Corrigé | « Séance du vendredi 13 nov. · fournisseur sous licence ». |
| P10-11 | Corrigé | « Voir les 8 enveloppes ». |
| P11-17 | Corrigé | « Complet ». |
| P11-18 | Corrigé | « ▼ −9,8 % · −37 640 € » et deux autres. |
| P11-19 | Corrigé | Phrase complète sur MQ-229. |
| P11-20 | En partie | « Contenu des notifications du navigateur » ; restent « contenu masqué sur l'écran verrouillé par défaut » en en-tête et « Dimanche dernier » sous « Cette semaine ». |
| P11-21 | Corrigé | « déposé à 09:38 ». |
| P11-22 | Corrigé | « Inchangé depuis le 11 juin 2025 · Banque centrale européenne ». |
| P11-23, P11-24, P11-25 | Non corrigés (reportés) | « Courbe jaune » ; un seul réticule ; « Aujourd'hui à 09:38 ». |
| P11-26 | Corrigé | « Camille et Julien · le commun à part ». |
| P11-27 | En partie (annoncé) | Point de départ « Web · offres après l'inscription ». |
| P12-13 | Refusé (décision 0011, point 15) | Lidl, Carrefour toujours présents (MQ-192). |
| P12-14 | Corrigé | « Clés en lecture » (MQ-181), `provider=readonly_key` (MQ-186). |
| P12-15 | Corrigé | « Tickets · 17 » = 12 ouverts + 5 en cours. |
| P12-16 | Corrigé | `{{couleur.fond}}`, `{{texte.title-2}}`. |
| P12-17 | Corrigé | « Android 1.0.3 · 6 % » ; 58 + 6 + 8 + 24 + 4 = 100 %. |
| P12-18 | Corrigé | Règle 7 de `figma.md` étendue aux pages 10 à 12. |
| X-14 | En partie (N-23) | Web corrigé (« Accueil » sur MQ-225, MQ-227, MQ-228 ; « Patrimoine » sur MQ-173, captures). Le rail de MQ-233 et MQ-234 (iPad) reste sur `Actif=Patrimoine`. |

### 2.5 Réserves de conformité vérifiées en passant

MQ-144, MQ-115, MQ-176, MQ-175, MQ-231, MQ-240 à MQ-242, MQ-163, MQ-164, MQ-168, MQ-172, MQ-174, MQ-148, MQ-178, MQ-182, MQ-196, MQ-235 : textes conformes à ce qu'annonce le rapport des corrections. Écarts : N-17 (libellé de la mention sur MQ-115), N-18 (expéditeur de MQ-242).

## 3. Nouveaux constats

Classés du plus grave au moins grave. « Régression » : défaut créé par une correction du 10 décembre.

### 3.1 Bloquant (1)

| N° | Cadre | Catégorie | Constat | Preuve | Correction proposée |
|---|---|---|---|---|---|
| N-01 | MQ-120 (iPhone, repassé « à valider ») | Interdit, conformité | Le journal de LiVi IA garde les libellés que la conformité a jugés bloquants sur MQ-179. La mention imposée manque (IA-04), et la validation de la consigne peut se lire comme une validation d'ordre. Le contrôle du rapport des corrections (« aperçu non disponible ») n'a pas trouvé « Aperçu non disponible », avec une majuscule. | « 07:41 · Ordre préparé · Aperçu non disponible · 0,31 ETH · 1 crédit » ; « 07:12 · Consigne validée · Face ID · ETF Monde, 300 € le 12 » ; « 07:40 · Condition remplie · Ether à 2 580,00 € (seuil 2 600 €) ». MQ-179 : « Aperçu · 0,31 ETH, votre quantité · rien n'a été transmis », « rappel, aucun ordre », « (votre seuil : 2 600 €) · cours différé de 07:40 ». | Reprendre mot pour mot les trois lignes de MQ-179 : « Ordre préparé en aperçu · non disponible, soumis à l'avis juridique » et « rien n'a été transmis » ; « Face ID · ETF Monde, 300 € le 12 · rappel, aucun ordre » ; « votre seuil : 2 600 € · cours différé de 07:40 ». Refaire la recherche sans tenir compte de la casse sur tout le fichier. |

### 3.2 Majeurs (11)

| N° | Cadre | Catégorie | Constat | Preuve | Correction proposée |
|---|---|---|---|---|---|
| N-02 | MQ-159 | Ergonomie (régression de P11-09) | Deux boutons principaux sur l'écran. | Boutons de style `Principal` : « Ajouter une règle » et « Enregistrer la règle » (script sur les variantes). | Passer « Ajouter une règle » en Secondaire tant que le panneau de modification est ouvert, ou ouvrir le panneau en feuille modale. |
| N-03 | MQ-151, MQ-161, MQ-162, MQ-163, MQ-164 | Ergonomie (P11-12 en partie) | La même action apparaît deux fois : en-tête (Secondaire) et bouton principal de la page. | « Ajouter une opération » compté 2 fois sur chacun des 5 cadres ; le composant « En-tête web » est bien en `Style=Secondaire`. | Sur ces fiches, garder l'action de la page et la préciser (« Ajouter une opération sur cette ligne »), ou masquer le bouton de l'en-tête quand la page porte la même action. |
| N-04 | MQ-171 | Données, catalogue (P11-13 en partie) | Le cours du référentiel n'a ni source ni mention « différé » (REC-02, `CLAUDE.md` §5). | « Référentiel d'actifs · Lumière Industries · Action · FR00140LUMI5 · LUMI · Euronext Paris · 177,44 € » ; aucune autre ligne sous le cours. | Sous le cours : « clôture du 13 nov. · fournisseur sous licence » (formule de MQ-161). |
| N-05 | MQ-196 | Surfaces, données (X-03 en partie) | Deux coûts montrés à l'utilisateur ne sont pas réglables dans le back-office (décision 0011, point 6 : « réglable dans le back-office (BO-02) »). | Tâches lues : question 2, consigne 3, rapport 2, catégorisation 1, relevé PDF 2. MQ-179 et MQ-120 affichent « 1 demande de conseil refusée » et « Ordre préparé · 1 crédit ». | Ajouter les lignes « Demande de conseil refusée · 1 » et « Ordre préparé en aperçu · 1 ». |
| N-06 | MQ-014 | Contenu, conformité | La phrase de tête est inexacte quand l'option serveur est active : LiVi conserve une copie chiffrée. La décision 0011 dit « ne sont pas collectées » et « LiVi ne peut pas les lire ». | « LiVi ne garde aucune donnée de vos actifs. » et, plus bas, « Serveur LiVi chiffré · Inclus dans Signature · fichiers et saisies, activé le 2 nov. 2026 » (interrupteur activé). | « LiVi ne peut pas lire vos données : la copie du serveur LiVi est chiffrée avec votre clé. » À soumettre à l'agent `conformite`. |
| N-07 | MQ-014 | Ergonomie | Le choix du cloud est présenté comme un interrupteur. On ne peut ni voir clairement le cloud choisi, ni en changer. | Ligne « Cloud de sauvegarde · Proton Drive · Google Drive, OneDrive, iCloud, Dropbox, kDrive, pCloud, NAS » avec un interrupteur (captures Clair et Pastel). | Ligne « Cloud de sauvegarde · Proton Drive » avec chevron vers un sélecteur des 9 clouds de la décision 0011 (Ugreen et Synology nommés). |
| N-08 | MQ-225 (prototype web) | Parcours | L'utilisateur choisit Atlas Bourse, puis arrive sur les écrans de Banque Rivière. | Panneau « Atlas Bourse · Méthodes disponibles ». Lien « Connexion automatique » vers MQ-228 (« Connexion automatique · Banque Rivière ») ; lien « Fichier CSV ou Excel » (« Préréglage Atlas v2 ») vers MQ-154 (« Préréglage reconnu : Banque Rivière »). | Faire partir ces deux liens d'un état de MQ-225 où Banque Rivière est sélectionnée (vignette reliée), ou dessiner les variantes Atlas de MQ-228 et MQ-154. |
| N-09 | MQ-227 | Ergonomie (régression de P11-10) | Texte tronqué dans la carte Valeur, dans les trois thèmes. | Texte « ▲ +0,51 % sur la séance du vendredi 13 nov. » sorti de son cadre « indicateur Valeur » (script) ; à l'écran : « … sur la séance du vendredi 13 ». | « ▲ +0,51 % · séance du 13 nov. », ou retour à la ligne. |
| N-10 | MQ-173 | Ergonomie | Deux étiquettes de l'axe se touchent et se lisent « ETF MondeFonds € ». | « ETF Monde » x = 2594, largeur 65 ; « Fonds € » x = 2659 : écart nul. Visible en Sombre, Clair et Pastel. | Étiquettes de largeur fixe (celle de la barre), centrées, sur deux lignes si besoin. |
| N-11 | MQ-188 | Ergonomie | Pastille d'état coupée. | Ligne T-2049 : pastille « En attente fournisseu… » coupée par la cellule (cellule de 130 pour un contenu de 150, script et capture). | Colonne « État » plus large, ou libellé « Attente fournisseur ». |
| N-12 | MQ-120 contre MQ-179 | Données | Le journal du même jour diffère entre l'iPhone et le web. Les totaux concordent (11 crédits), mais pas leur détail. | iPhone : « 07:10 · Consigne reprise · 3 crédits », absente du web. Web : brouillon « Traduction par LiVi IA … 3 crédits » et 1 + 7 = 8 crédits au journal. Si les deux tâches ont eu lieu, le total serait 14. | Même journal sur les deux surfaces : ajouter « 07:10 · Consigne reprise » à MQ-179 et présenter la traduction en cours comme non encore décomptée, ou l'inverse. |

### 3.3 Mineurs (15)

| N° | Cadre | Constat et preuve | Correction proposée |
|---|---|---|---|
| N-13 | MQ-234 | La liste derrière la feuille n'a pas les montants ajoutés à MQ-233 (P10-05). Elle affiche « Atlas Bourse · Clé · hier 18:00 », contre « 38 920,15 € · clé · hier 18:00 » sur MQ-233. | Copier les lignes de MQ-233. |
| N-14 | MQ-225, MQ-234, MQ-213 contre MQ-036 | Trois écritures des mêmes méthodes : « Connexion · clé · fichier » (iPhone), « Auto, clé, fichier » (web, back-office), « auto, clé, fichier » (iPad). Le vocabulaire du parcours dit « connexion automatique ». | Écriture de l'iPhone partout. |
| N-15 | MQ-152 | Ligne de novembre : 193 426,72 × 1,35 % / 12 = 217,605 06 €, soit 217,61 € d'intérêts. L'écran affiche 217,60. | Octobre : restant dû 193 426,71 € ; novembre : capital 686,12 €, intérêts 217,61 € (restant dû 192 740,59 € inchangé) ; « Capital remboursé en novembre » : 956,28 €. |
| N-16 | `docs/produit/navigation.md` contre la navigation du back-office | 23 entrées dans Figma, 22 dans la doc. « Enveloppes et plafonds » manque à la doc, « Ajustements » s'appelle « Drapeaux et ajustements » dans la doc et dans le titre de MQ-184, et « Éditeur promotionnel » n'est pas au même rang. | Mettre la doc à jour (skill `livi-mise-a-jour-docs`) et choisir un seul libellé pour les ajustements. |
| N-17 | MQ-115 | Mention de performance différente de celle validée par la conformité : « Performance passée, elle ne mesure pas un effet de LiVi IA. », contre « Performance passée de vos placements. Elle ne mesure pas un effet de LiVi IA. » (MQ-144, décision 0011). | Texte exact de la décision. |
| N-18 | MQ-242 | Pied d'e-mail « LiVi SA ». La chronique du projet prévoit une SASU (`docs/chronique/business/2026-11-06-business-plan.md`). | Raison sociale à confirmer ; en attendant, « LiVi » seul. |
| N-19 | MQ-282 | Deux textes à espaces ordinaires (« jusqu'à 5 comptes … Plus, à 40 € par an », « Choisir Plus · 40 € par an »). Le prix s'écrit aussi « 40 €/an » sur MQ-203 et MQ-264. | Espaces insécables, et une seule écriture du prix. |
| N-20 | MQ-228 | « Offre Plus · jusqu'à 10 connexions », alors que Camille a Signature (P11-07, `figma.md`). | « Incluse dans votre offre Signature · jusqu'à 10 connexions ». |
| N-21 | MQ-183 | Plus est à l'état « Modifiée », mais le panneau montre les valeurs publiées (40,00 €, 10 connexions, essai « Aucun »). La modification d'origine, l'essai de 14 jours, a été retirée. | État « Publiée », ou montrer le champ modifié. |
| N-22 | MQ-169 | L'équivalent textuel dit « Fermée · week-end » sur ses 7 lignes, sans l'heure d'ouverture ni le délai (MON-04). MQ-168 les donne (X-08). | Format de MQ-168. |
| N-23 | MQ-233, MQ-234 | Le rail de navigation est sur `Actif=Patrimoine` pour Mes établissements. Le rapport des corrections situe ce reste sur le Fold ; il est sur l'iPad. | `Actif=Accueil` (X-14). |
| N-24 | MQ-173 | Les segments « Pays » et « Devise » ont l'air actifs, alors que la note dit « Pays et devise : dès octobre 2027 ». | Segments en état désactivé, avec la date. |
| N-25 | Pages 10 à 12 contre l'iPhone | Séparateur des milliers différent : espace insécable U+00A0 sur les pages 10 à 12, espace fine U+202F sur l'iPhone. Or l'espace fine s'affiche bien en Manrope sur l'iPhone (captures ×4 et ×5 de MQ-040 et MQ-115 : « 384 108,13 € », « +7 812,40 € »). | Vérifier l'espace fine sur une page 11 avec la même méthode ; si elle s'affiche, revenir à U+202F pour les milliers, comme sur l'iPhone. |
| N-26 | MQ-231 | En-tête « 3 non lues · contenu masqué sur l'écran verrouillé par défaut », et « Dimanche dernier » toujours sous « Cette semaine » (P11-20, en partie). | « contenu des notifications du navigateur masqué par défaut » ; ranger la ligne sous « Semaine précédente ». |
| N-27 | MQ-222 | « Sauvegarde chiffrée · Chaque nuit sur Proton Drive, chiffrée » : « chiffrée » répété. | « Chaque nuit sur Proton Drive ». |

### 3.4 Points de la consigne vérifiés sans défaut

- **Contenu sous une barre d'onglets** : aucun sur les 20 écrans iPhone ni sur les cadres de la page 10. MQ-115 est juste à la limite : bas du contenu à 950, barre d'onglets à 958 − 8.
- **Espacements ramenés à l'échelle** :
  - aucun auto-layout en débordement visible, hors les cas N-10 et N-11 ;
  - débordements de 3 points sur les segments de MQ-150 et MQ-135, sans texte coupé (captures ×2) ;
  - débordements voulus des rangées défilantes (onglets de MQ-126 et MQ-133, pastilles de MQ-137).
- **Espace insécable U+00A0 (pages 10 à 12)** : elle s'affiche comme une espace normale (captures de MQ-227, MQ-228, MQ-233 : « 38 920,15 € », « −192 740,59 € »). Aucun nombre à espace ordinaire.
- **Espace fine U+202F (iPhone)** : elle s'affiche, étroite, en Manrope SemiBold et Bold (voir N-25).
- **Bouton « Ajouter une opération » en Secondaire** :
  - lisible dans les trois thèmes (pilule grise en Clair, lavande en Pastel) ;
  - les pages sans action propre n'ont plus de bouton principal : MQ-149, MQ-166 à MQ-171, MQ-173, MQ-174, MQ-176, MQ-180, MQ-230, MQ-231.
- **Mots interdits, « ! », emoji** : aucune occurrence affirmative. Les seules occurrences sont négatives : « ne recommande aucun placement », « aucune recommandation », « Aucune recommandation de placement ».

## 3 bis. Liens du prototype

Les 20 liens du point de départ « Web · connexion, ajout d'un établissement et import » sont présents. Ils mènent au bon cadre, en fondu de 200 ms, et aucune destination n'est introuvable sur la page 11 (32 liens au total). Sur les 20 écrans iPhone touchés, aucun lien n'est cassé.

Liens manquants (écran › élément › destination › transition) :
- MQ-149 › bouton « Ajouter » de l'accueil › MQ-225 › fondu 200 ms (déjà noté par le rapport des corrections) ;
- MQ-225 › vignette « Banque Rivière » › état de MQ-225 avec Banque Rivière sélectionnée, d'où partent « Connexion automatique » (MQ-228) et « Fichier CSV ou Excel » (MQ-154) › fondu 200 ms (N-08) ;
- MQ-227 › barre latérale « Accueil » ou titre « Mes établissements » › MQ-153 › fondu 200 ms (aujourd'hui aucune sortie) ;
- MQ-158 › barre latérale « Accueil » › MQ-149 › fondu 200 ms (fin du parcours d'import, aucune sortie) ;
- MQ-014 › « Clé de récupération › » › écran de la clé (absent de l'inventaire) › glissement depuis la droite ;
- MQ-014 › « Cloud de sauvegarde » › sélecteur de cloud (à créer, N-07) › glissement depuis la droite.

## 4. Thèmes

16 cadres capturés dans les deux thèmes autres que celui d'origine, soit 32 captures. Le mode d'origine a été rétabli après chaque capture et vérifié par script (Sombre `2:0` pour les pages 10, 11 et l'iPhone, Clair `2:1` pour le back-office).

| Page | Cadres | Thèmes capturés | Résultat |
|---|---|---|---|
| 10 | MQ-137, MQ-144, MQ-233 | Clair, Pastel | Lisible et contrasté. Barres du graphique « Coût en temps réel » visibles, interrupteurs visibles, flèches ▲ présentes sur la carte « Vos placements sur 12 mois ». |
| 11 | MQ-156, MQ-158, MQ-179, MQ-225, MQ-227, MQ-228, MQ-230, MQ-173 | Clair, Pastel | Lisible. Barres de MQ-158 sombres et nettes dans les deux thèmes. Case décochée de MQ-228 visible (contour). Bouton inactif de MQ-230 visible (pilule grise, libellé gris lisible). Bandeau d'information de MQ-230 et encadré « LiVi ne déplace jamais d'argent » de MQ-179 lisibles. Défauts identiques dans tous les thèmes : N-09, N-10. |
| 12 | MQ-183, MQ-198, MQ-213 | Sombre, Pastel | Lisible. Pastilles « Publiée », « Modifiée », « En panne », « À vérifier », « Agréé · vérifié » contrastées. « Kéa Financement » sur deux lignes, sans coupure (X-13 corrigé). |
| iPhone | MQ-014, MQ-115 | Clair, Pastel | Lisible. Bandeau vert de MQ-014 lisible. La note de performance de MQ-115 tient au-dessus de la barre d'onglets. |

Aucun contraste insuffisant ni élément qui disparaît n'a été vu dans ces 32 captures. Le thème Sombre des pages 10, 11 et de l'iPhone n'a pas été recapturé : c'est le mode d'origine, non modifié par cette relecture.

## 5. Écrans prêts à valider

Sont « prêts » les écrans sans constat ouvert, ni ancien ni nouveau. Ceux qui ne sont pas dans la liste des captures ont été vérifiés par leurs textes et par les contrôles automatiques seulement.

- **Page 10 (21)** : MQ-126, MQ-127, MQ-128, MQ-129, MQ-130, MQ-131, MQ-132, MQ-133, MQ-134, MQ-135, MQ-136, MQ-137, MQ-138, MQ-139, MQ-140, MQ-141, MQ-142, MQ-144, MQ-145, MQ-146, MQ-147.
- **Page 11 (20)** : MQ-148, MQ-150, MQ-153, MQ-154, MQ-155, MQ-156, MQ-157, MQ-160, MQ-165, MQ-168, MQ-170, MQ-172, MQ-174, MQ-175, MQ-176, MQ-177, MQ-178, MQ-180, MQ-226, MQ-229.
- **Page 12 (20), sous réserve de X-07 (navigation à passer en composant, annoncé)** : MQ-181, MQ-182, MQ-184, MQ-185, MQ-186, MQ-187, MQ-189, MQ-190, MQ-191, MQ-192, MQ-193, MQ-194, MQ-195, MQ-197, MQ-198, MQ-199, MQ-200, MQ-235, MQ-240, MQ-241.
- **iPhone (15)** : MQ-024, MQ-036, MQ-040, MQ-048, MQ-057, MQ-202, MQ-203, MQ-210, MQ-215, MQ-220, MQ-237, MQ-238, MQ-239, MQ-245, MQ-264.

À valider seulement si le porteur accepte le reste annoncé ou un lien manquant : MQ-143 (P10-09), MQ-149 (lien d'ajout), MQ-158 (aucune sortie du parcours d'import), MQ-230 (P11-14), MQ-166 (P11-24), MQ-167 (P11-23).

Non prêts (constat ouvert) :
- page 10 : MQ-233, MQ-234 ;
- page 11 : MQ-151, MQ-152, MQ-159, MQ-161 à MQ-164, MQ-169, MQ-171, MQ-173, MQ-179, MQ-225, MQ-227, MQ-228, MQ-231 ;
- page 12 : MQ-183, MQ-188, MQ-196, MQ-213 (N-14), MQ-242 ;
- iPhone : MQ-014, MQ-115, MQ-120, MQ-222, MQ-282.

## 6. Limites de la revue

- **Captures** : 16 cadres sur 111 relus, dans deux thèmes. Les autres cadres n'ont été vérifiés que par leurs textes et par scripts. Un chevauchement de textes sans cadre de découpe, comme N-10, ne se voit qu'en capture : d'autres peuvent exister sur les cadres non capturés.
- **Détection des textes coupés** : par cadre de découpe et par débordement des auto-layouts fixes. Un texte coupé dans une instance de composant à largeur fixe peut échapper au script, comme la pastille de MQ-188, trouvée grâce au débordement de sa cellule.
- **Espace fine** : vérifiée sur trois textes iPhone en Manrope SemiBold et Bold. Elle n'a pas été testée sur les pages 10 à 12 : une relecture ne crée aucun nœud dans Figma.
- **Prototype** :
  - web : liens et transitions lus par script, sans jouer le prototype ;
  - iPhone : comptage des liens et des retours seulement ;
  - « Réduire les animations » non vérifié.
- **Données** : calculs refaits sur les chiffres corrigés (amortissement, prêt auto, obligation, moyennes, expositions, totaux par établissement, revenu, crédits, dates). Les autres montants du lot n'ont pas été recalculés.
- **Non vérifiés** :
  - entrées actives de MQ-153 et MQ-174, non capturées ;
  - cibles de 44 points ;
  - formats moyens et étendus hors cadres existants ;
  - cadres hors lot de la page 11 (MQ-243, MQ-261, MQ-263, MQ-283 à MQ-285), sauf leurs liens.
- Le texte exact attendu par la conformité pour N-06 reste à faire valider par l'agent `conformite`.
