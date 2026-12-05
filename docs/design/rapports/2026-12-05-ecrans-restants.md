# Écrans restants des autres formats, du web et du back-office

_5 décembre 2026. Ordre : [old/ordres/2026-12-05_1354_dessiner-les-ecrans-restants-des-autres-formats-du-web-et-du.md](../../../old/ordres/2026-12-05_1354_dessiner-les-ecrans-restants-des-autres-formats-du-web-et-du.md). Direction aérée : décision 0010._

## En bref

- **82 écrans dessinés** dans leurs cadres `MQ-…` : 17 sur la page « 10 · Autres formats », 40 sur la page « 11 · Web », 25 sur la page « 12 · Back-office » (dont le cadre de MQ-213, créé). Tous passent « à valider ».
- **Inventaire** : 285 écrans, 174 validés, 110 à valider, 1 à faire (MQ-214, fournisseurs d'énergie et d'internet, prévu en V2 sur iPhone).
- **Données** : chiffres repris des données fictives communes du fichier (patrimoine net 184 320,57 €, 384 108,13 € d'actifs, 199 787,56 € de dettes, 12 comptes, budget de novembre au 15 nov., consignes et crédits de LiVi IA, séance du vendredi 13 nov.). Aucune donnée réelle.
- **Contrôles** : aucun cadre « à concevoir » restant sur les pages 10 à 12 ; aucun bouton « Acheter » ou « Vendre », aucune recommandation, aucun point d'exclamation ; aucun texte écrasé ; aucun contenu sous une barre d'onglets ; thèmes Clair et Pastel vérifiés par sondage (MQ-150, MQ-131).

## Méthode

- Construction avec les composants du fichier (Bouton, Pastille, Onglet, Variation, Champ de saisie, Ligne de réglage, Statistique, Légende, Interrupteur, Case à cocher, Case radio, Champ de recherche, Barre de navigation, Barre d'onglets, Rail de navigation, Barre latérale web, Bandeau maintenance, Pastille de notification, Poignée de feuille, icônes) et les variables (couleurs, espacements, rayons) et styles de texte. Le globe et la carte 2D reprennent les dessins du parcours iPhone.
- Une bibliothèque de construction unique sert à tous les écrans, pour des marges et des espacements identiques : copie dans `scripts/figma/bibliotheque-maquettes.js`, même code enregistré dans le fichier Figma (données partagées du document, clé `livi/lib`).
- Mise en page aérée : web et back-office à 40 de marge et 32 entre les sections ; autres formats à 12, 20, 24 ou 32 de marge selon la largeur. Thème Sombre sur le web et les autres formats, Clair sur le back-office, comme les cadres déjà validés.
- Un écran plus haut que l'appareil défile : barre système et barre de navigation fixes en haut, barre d'onglets et indicateur ancrés en bas, rail et barre latérale étirés. Les rangées des trois pages ont été réalignées pour qu'aucun cadre agrandi n'en chevauche un autre.

## Page 10 · Autres formats (17)

| Écran | Format | Contenu |
|---|---|---|
| MQ-126 Fiche action : aperçu | iPhone SE | Cours de clôture, onglets, graphique, position, boutons empilés |
| MQ-128 Patrimoine : vue d'ensemble | iPhone Max | Patrimoine net, graphique, six classes, actifs et dettes |
| MQ-129 Se connecter avec Google | Galaxy S | Méthodes de connexion et feuille de choix du compte Google (nom et e-mail seulement) |
| MQ-131 Budget du mois | Galaxy S | Reste à dépenser, cinq enveloppes dont une dépassée |
| MQ-133 Fiche action : aperçu | Fold externe | Même contenu que MQ-126 en largeur étroite (marge 12) |
| MQ-135 Fiche action : graphique | Passeport | Chandeliers, ouverture, haut, bas, clôture, intervalles, échelle |
| MQ-137 Budget : opérations | Flip | Fil d'activité du 12 au 15 nov. |
| MQ-139 Patrimoine : maître-détail | iPad | Classes à gauche, Fonds et ETP à droite |
| MQ-140 Budget : maître-détail | iPad | Huit enveloppes, détail de Maison et équipement |
| MQ-142 Marchés : globe et panneau | iPad paysage | Globe et places fermées le week-end |
| MQ-143 Graphique : périodes multiples | iPad paysage | Quatre graphiques, réticule synchronisé |
| MQ-144 LiVi IA : consignes | iPad paysage | Quatre consignes, coût en temps réel, gain net des frais d'IA |
| MQ-145 Patrimoine : maître-détail | Fold déplié | Version à 601 de large |
| MQ-146 Marchés : globe et panneau | Fold déplié | Globe et places |
| MQ-147 Posture table : graphique | Fold déplié | Graphique au-dessus du pli, commandes dessous |
| MQ-233 Mes établissements : maître-détail | iPad | Six établissements et les biens, fiche d'Atlas Bourse |
| MQ-234 Ajouter un établissement (feuille) | iPad | Feuille sur l'écran des établissements |

## Page 11 · Web (40)

| Écrans | Contenu |
|---|---|
| MQ-148 | Connexion : Apple, Google, clé d'accès, lien par e-mail (barre latérale masquée) |
| MQ-150 à MQ-153 | Patrimoine (classes, établissements), classe Actions, prêts et dettes (deux prêts, tableau d'amortissement), mes établissements et fraîcheur |
| MQ-154 à MQ-157, MQ-229 | Import en cinq étapes du relevé de Banque Rivière (8 412 lignes, 3 doublons, 8 410 opérations), proposition de préréglage pour Caisse du Port, budget proposé |
| MQ-158 à MQ-160 | Budget de novembre (huit enveloppes), règles personnelles, fiche de Marché Plein Ciel |
| MQ-161 à MQ-164 | Fiches de Lumière Industries (aperçu, statistiques clés, données financières), d'ETF Monde (composition, recouvrement) et de Lumière 2,25 % 2031 |
| MQ-165 à MQ-167 | Espace de travail par widgets, périodes multiples, indicateurs et outils de dessin |
| MQ-168 à MQ-170 | Marchés : globe, carte 2D et calques avec équivalent textuel, Europe |
| MQ-171, MQ-172 | Recherche ⌘K, systèmes de sélection |
| MQ-173 à MQ-176 | Analyses, rapports et rapport commenté, fiscalité |
| MQ-177 à MQ-180 | Famille et société, partage avec un conseiller, LiVi IA (consignes et journal), réglages |
| MQ-225 à MQ-228 | Ajouter un établissement, établissement non listé (Caisse du Port), fiche d'Atlas Bourse, connexion automatique |
| MQ-230, MQ-231, MQ-243 | LiVi IA sans Signature, notifications, annonce « Bien démarrer avec LiVi » |

## Page 12 · Back-office (25)

MQ-181 tableau de bord et santé des services ; MQ-182 utilisateurs et support (identifiants pseudonymisés, données financières masquées, accès assisté sur consentement) ; MQ-183 offres et tarifs (prix TTC, partenaires agréés) ; MQ-184 drapeaux et ajustements (double validation, `ordres.api` verrouillé) ; MQ-185 maintenance et tests ; MQ-186 journaux ; MQ-187 erreurs ; MQ-188 tickets ; MQ-189 audits ; MQ-190 messages d'erreur ; MQ-191 modèles CSV ; MQ-192 annuaire des enseignes et catégories ; MQ-193 classes et sous-classes (14 classes, 86 sous-classes) ; MQ-194 référentiel des marchés ; MQ-195 connecteurs ; MQ-196 quotas et routage IA ; MQ-197 contenus et textes légaux ; MQ-198 conformité et consentements ; MQ-199 pilotage ; MQ-200 rôles et espaces B2B ; MQ-213 annuaire des établissements (cadre créé) ; MQ-235 enveloppes et plafonds ; MQ-240 à MQ-242 éditeur promotionnel (campagnes, fiche et bannière avec aperçu, e-mail MJML).

## Points à valider par le porteur de projet

1. Les 82 écrans, en priorité les parcours d'import (MQ-154 à MQ-157, MQ-229) et les fiches (MQ-161 à MQ-164).
2. MQ-148 : la connexion web masque la barre latérale et l'en-tête du gabarit.
3. Back-office : les dates (début décembre) et l'établissement en panne « Coffre Crypto » forment un scénario propre au back-office, distinct de celui de Camille.
4. Décisions encore ouvertes représentées sans être tranchées : limite de connexions (MQ-228 indique « jusqu'à 10 connexions » comme le catalogue), avis RGPD sur la contribution (MQ-198), séparation pro et perso (non représentée).
5. MQ-197 : le texte définitif des documents légaux reste à fournir.

## Limites

- Le prototype de ces pages n'a pas de liens (règle 7 de `docs/design/figma.md` : il se joue sur iPhone).
- Thèmes Clair et Pastel vérifiés par sondage, pas écran par écran.
- MQ-214 reste à faire (V2, page « Parcours iPhone »).
