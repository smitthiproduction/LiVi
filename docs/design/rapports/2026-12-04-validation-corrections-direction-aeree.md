# Validation, corrections des agents et direction aérée — 4 décembre 2026

Ordre du porteur de projet du 4 décembre à 23 h 32, archivé dans `old/ordres/2026-12-04_2336_validation-corrections-des-agents-et-direction-aeree.md`. Décision : [0010](../../suivi/decisions/0010-validation-onglets-dates-et-direction-aeree.md).

## 1. Résumé

- **Validation** : les 136 écrans « à valider » sont validés (inventaire et étiquettes Figma).
- **Liens du prototype** : 31 boutons et 4 barres de navigation reliés ; 44 liens d'onglets dirigés vers les écrans du lancement.
- **Écrans ajoutés** : 9 (MQ-277 à MQ-285).
- **Direction aérée** : un échantillon de 5 écrans attend votre accord.
- **Inventaire** : 285 écrans, dont 193 validés, 9 à valider et 83 à faire.

## 2. Vos choix du 4 décembre

| Question | Réponse | Effet |
| --- | --- | --- |
| Que valide « Valide » ? | Les 136 écrans | Statut « validée » ; un écran repris repasse « à valider » |
| Comment aérer l'interface ? | Échantillon puis tout | Cinq écrans refaits côte à côte avec l'original, extension après accord |
| Barre d'onglets au lancement | Cinq onglets datés | Marchés et LiVi IA montrent ce qui est disponible et ce qui arrive, avec la date |
| Écran des offres | À égalité, annuel | Trois cartes de même poids, sans essai ni formule mensuelle |

## 3. Ce qui a été fait

### 3.1 Validation
- **Étiquettes Figma** : 112 sont passées de « À valider » à « Validée » (95 sur Parcours iPhone, 12 sur Autres formats, 5 sur Web). Les 22 autres de la liste portaient déjà « Validée ».
- **Sans étiquette** : MQ-256, car la page Back-office n'en a pas, et MQ-259, qui a déjà la sienne.
- **Inventaire** : `docs/design/maquettes.json` est à jour, et `maquettes.md` a été régénéré.

### 3.2 Liens du prototype (175 cadres audités sur Parcours iPhone)

| Écran | Bouton | Destination |
| --- | --- | --- |
| MQ-201, MQ-276 | Continuer avec Essentiel ; Choisir Plus | MQ-005 ; MQ-218 |
| MQ-259, MQ-236 | Ajouter une opération ; Importer un fichier | MQ-065 ; MQ-034 |
| MQ-209 | Mettre à jour ; Importer un fichier | MQ-034 |
| MQ-248 ; MQ-249 | Importer un relevé ; Gérer la clé | MQ-039 ; MQ-038 |
| MQ-045 | Modifier la valeur retenue | MQ-271 |
| MQ-066 | Créer une alerte à 185,64 € | MQ-091 |
| MQ-081, MQ-096 | Voir l'aperçu | MQ-083 |
| MQ-085, MQ-122 | Créer une règle ; Choisir une catégorie | MQ-082 |
| MQ-100 | Afficher 14 obligations | MQ-099 |
| MQ-124 | Écrire une consigne | MQ-116 |
| MQ-016 | Gérer l'abonnement ; Changer pour Plus | MQ-269 |
| MQ-269 | Changer pour Plus | MQ-268 |
| MQ-009 | Ajouter une méthode | MQ-013 |
| MQ-087, MQ-088, MQ-091, MQ-094, MQ-095, MQ-018 | Enregistrer, Envoyer, Créer l'alerte, Compris, Valider | Retour |
| MQ-265, MQ-266, MQ-207, MQ-258 | Barre de navigation | Accueil vide ou accueil |
| Toutes les barres d'onglets hors sections 07 et 08 | Marchés ; LiVi IA | MQ-277 ; MQ-212 |
| MQ-010 ; MQ-035 ; MQ-017 | Se déconnecter ; Annuler l'import ; Supprimer définitivement | MQ-279 ; MQ-280 ; MQ-281 |
| MQ-232 (web) | Payer 40,00 € par carte | MQ-283 |

**Laissés sans destination, volontairement**
- **Liens externes** : Conditions d'utilisation, Confidentialité, Lire sur le site de la source, Ouvrir l'espace Horizon Vie, Ouvrir les abonnements de l'App Store. Les pages de Conditions et de Confidentialité restent à écrire.
- **Actions système** : Ajouter au calendrier, Utiliser le code de l'iPhone, Créer une clé d'accès, Exporter une sauvegarde chiffrée, Restaurer mes achats, Choisir une image.
- **Actions sur place** : Ajouter une part, Réinitialiser, Valider ou Modifier une proposition, Fermer une annonce, Relancer le test.
- **Boutons désactivés** : « Disponible en octobre 2027 ».
- **Écrans qui manquent** : Créer un objectif (MQ-047), Écrire une note (MQ-070), Modifier ma cible (MQ-074), Corriger une ligne (MQ-039), Déconnecter les autres appareils (MQ-012).
- **Boutons sous le voile d'une feuille** (MQ-029, MQ-218, MQ-219) : ils ne doivent pas réagir (C18).

### 3.3 Écrans ajoutés

| Écran | Contenu | Constats traités |
| --- | --- | --- |
| MQ-277 · Marchés au lancement | Recherche (vers MQ-098) ; vos actifs, avec Lumière Industries (vers MQ-048) ; à venir avec leur date : filtres et statistiques en octobre 2027, Monde et Découverte en 2028 ; aperçu de Monde | D-015, P-009, C36, P-012 |
| MQ-212 · LiVi IA (repris) | Simulateur de seuil de revente avec Plus, dès juillet 2027 (vers MQ-066) ; Signature datée d'octobre 2027, avec un aperçu des consignes et de l'assistant ; mention de neutralité | D-015, C36, N-015 |
| MQ-278 · Nouvelle enveloppe (feuille) | Catégorie, montant par mois, report, alerte, total recalculé | D-010, C37 |
| MQ-279 · Se déconnecter | Confirmation, bouton rouge, « Annuler » | A-006 |
| MQ-280 · Annuler l'import | Confirmation qui rappelle les 8 410 opérations, « Continuer l'import » | A-003 |
| MQ-281 · Supprimer le compte | Confirmation : effacement sous 30 jours, définitif, abonnement à résilier dans l'App Store | A-006, conformité App Store |
| MQ-282 · Limite d'Essentiel atteinte | 5 comptes sur 5, règle avec ou sans contribution, Plus sans limite, « Gérer mes comptes » | C31, N-002 (en partie) |
| MQ-283 · Web : abonnement Plus activé | Offre, montant TTC, échéance, reçu ; « Gérer ou résilier » | C2 |
| MQ-284 · Web : gérer ou résilier | Fin d'accès à l'échéance, données conservées, « Garder Plus » | C5, résiliation en trois clics |
| MQ-285 · Web : résiliation confirmée | Date de fin, repassage sur Essentiel, réactivation possible | C5 |

### 3.4 Échantillon de la direction aérée

Il est sur la page Figma « Direction aérée · échantillon ». Les valeurs proposées sont dans `docs/design/direction-artistique.md`, à la section « Direction aérée ».

| Écran | Changements |
| --- | --- |
| Accueil | Marges de 20, sections à 32, quatre actions rapides (Ajouter, Importer, Analyses, Établissements), carte « Évolution », titre « Mes établissements » lisible, lignes plus hautes |
| Patrimoine | Mêmes espacements, note des valeurs anciennes en légende neutre au lieu d'un texte orange |
| Budget | Montant sans la variation, qui n'avait pas de sens, barre du mois à 69 %, en-tête « Enveloppes » avec Modifier et Nouvelle, 5 enveloppes puis « Voir les 8 enveloppes » |
| Fiche action | La barre « Ajouter une opération · Créer une consigne » est descendue en bas et ne recouvre plus « Ma position » |
| Offres | Cartes espacées, liens légaux en bas, défilement |

## 4. Ce qui reste des rapports des agents

Les constats « faits » du 26 novembre restent faits. Voici ceux qui restent, du plus urgent au moins urgent.

1. **Vos décisions** :
   - limite de connexions automatiques (C22) ;
   - ce que compte exactement la limite d'Essentiel : un compte bancaire, un placement, un bien (N-002) ;
   - séparation du pro et du perso sans l'option Société, prévue en 2028 ;
   - avis RGPD sur la contribution anonyme (P-001, C33) ;
   - croix de l'écran des offres (C17) : par défaut, elle ramène à l'écran précédent ;
   - calendrier, financement, positionnement face à Finary et visibilité du dépôt (E-02, E-03, E-05, E-08 à E-10).
2. **Extension de la direction aérée**, après votre accord : jetons dans `tokens.json`, composants (Ligne de liste, Ligne de réglage, en-têtes de section), puis les 181 écrans du parcours iPhone, les autres formats et le web, et les zones de toucher de 44 pt recalculées.
3. **Lecture** : plancher de 13 pt pour les informations critiques (A-001, C7) ; texte agrandi pour Budget et Opérations (A-002).
4. **Parcours gratuit** :
   - états entre l'accueil vide et l'accueil plein (C35, N-004) ;
   - tri manuel des opérations « À catégoriser » sans Signature (N-010) ;
   - guide pour obtenir son fichier par établissement (N-006) ;
   - étapes 2 et 3 sautées quand un préréglage existe (N-007).
5. **Achat** :
   - relevé PDF marqué « Avec Signature » (C32) ;
   - formule « Prix réglables » à retirer (C10) ;
   - double authentification après l'achat (C21) ;
   - état sélectionné sur MQ-005 (C14).
6. **Écrans à concevoir** : 34 cadres web, les écrans « à faire » de la page 10 (fiches, budget, marchés et LiVi IA sur les autres formats), MQ-240 à MQ-243, les écrans manquants listés au 3.2.
7. **Textes à fournir** : Conditions d'utilisation et politique de confidentialité, relues par un juriste.

## 5. Vérifications

- Captures de contrôle de MQ-212, de MQ-277 à MQ-285 et de l'échantillon, en thème sombre : aucun contenu sous la barre d'onglets, aucun texte coupé.
- **Prototype** : 620 liens sur Parcours iPhone, aucun cassé, tous vers des cadres de la même page. Il compte maintenant 16 points de départ : « Marchés » et « LiVi IA » partent des écrans du lancement, avec deux points en plus pour les aperçus « Marchés en 2028 » et « LiVi IA avec Signature ». Un doublon créé par une copie a été retiré. Un point de départ « Web · offres, abonnement et résiliation » a été ajouté.
- **Animation des feuilles** : les feuilles du 4 décembre s'ouvrent par un fondu. L'animation intelligente (copie invisible de la feuille dans l'écran parent) sera alignée lors de l'extension.
- Dépôt : `node scripts/verifier-docs.mjs` (docs cohérentes) et tests verts.
- Pas encore fait : la version Figma, à enregistrer par le menu Fichier, et les captures en thèmes Clair et Pastel, prévues à l'extension.
