# 0011 — Données sur l'appareil, sauvegarde au choix et réponses à la revue du 10 décembre

- Date : 2026-12-10
- Statut : acceptée (réponses du porteur entre 15 h 51 et 16 h 15)

## Contexte
Les revues du 10 décembre sur les 82 écrans du lot du 5 décembre (`docs/qualite/revues/2026-12-10-revue-maquettes-lot-5-dec.md`, `docs/qualite/revues/2026-12-10-conformite-lot-5-dec.md`) laissaient des règles produit contradictoires entre écrans : crédits de Signature, essai gratuit, valeurs anciennes, méthodes d'ajout par établissement. Elles posaient aussi des questions de produit au porteur. Le porteur a demandé de débattre et de décider avant de corriger (« ok corrigeons et prenons le temps de débattre et de décider des réponses »). Il a ajouté que les données des actifs restent sur le téléphone et ne sont pas collectées par LiVi, et qu'une sauvegarde chiffrée peut être faite sur un cloud externe.

## Décision
1. **Données des actifs sur l'appareil** : les données des actifs (comptes, opérations, positions, biens, saisies, fichiers importés) sont enregistrées sur l'appareil, chiffrées, et ne sont pas collectées par LiVi.
2. **Sauvegarde et synchronisation au choix de l'utilisateur** :
   - **cloud externe**, sur toutes les offres : Google Drive, OneDrive, iCloud, NAS Ugreen, Synology, Dropbox, kDrive, pCloud, Proton Drive. Le fichier est chiffré sur l'appareil, et la clé reste chez l'utilisateur (clé de récupération) ;
   - **serveur LiVi chiffré**, en option : conservation chiffrée des fichiers CSV importés et des saisies manuelles des actifs. LiVi ne peut pas les lire. L'option est incluse dans Signature et payante pour Essentiel et Plus, à un prix réglé dans le back-office (BO-01). Elle s'active après acceptation des conditions générales propres à ce service ;
   - l'export de sauvegarde chiffrée (SEC-03) reste gratuit pour tous.
   iCloud ne s'ouvre que sur les appareils Apple : le web et Android passent par un autre cloud, le serveur LiVi ou l'export.
3. **Partages** : le partage avec un conseiller (B2B-01) et l'option Famille (FAM-01) passent par un relais chiffré temporaire. La copie est chiffrée sur l'appareil, la clé est dans le lien et LiVi ne peut pas la lire. La copie est effacée à l'expiration ou à la révocation.
4. **Support** (BO-08) : l'accès assisté du back-office est remplacé par deux moyens, tous deux à l'initiative de l'utilisateur :
   - par défaut, un **diagnostic sans montants**, envoyé depuis l'appareil (comptes, sources, erreurs, versions, sans montant ni libellé) ;
   - sur demande, un **instantané chiffré temporaire** que l'utilisateur ouvre au support pour 30 minutes, en lecture, sur le même relais que les partages, révocable et journalisé.
5. **Crédits de LiVi IA** : 400 crédits par mois et 40 par jour pour Signature, comme valeur par défaut (décision 0009). La valeur reste réglable dans le back-office (BO-02). Elle sera fixée d'après les charges, les marges et la stratégie financière du business model.
6. **Coût des tâches de LiVi IA**, aligné sur ce que voit l'utilisateur :
   - traduction d'une consigne : 3 crédits ;
   - question sur ses données : 2 crédits ;
   - demande de conseil refusée : 1 crédit ;
   - ordre préparé : 1 crédit ;
   - lecture d'un relevé PDF : 2 crédits ;
   - rapport commenté : 2 crédits.
   Réglable dans le back-office (BO-02).
7. **Frais de LiVi IA** (IA-08) : il s'agit de la valeur des crédits consommés sur la période (1 crédit = 0,01 €), présentée comme incluse dans l'abonnement. Les packs achetés s'y ajoutent. La performance nette s'affiche avec la période, le signe et la flèche, et avec la mention de la conformité : « Performance passée de vos placements. Elle ne mesure pas un effet de LiVi IA. »
8. **Aucun essai gratuit** : la décision 0010 (point 3) est confirmée. Le champ « Essai gratuit » du back-office reste à « aucun ».
9. **Valeurs anciennes** (CPT-08) : une valeur est ancienne quand sa dernière mise à jour dépasse le délai de sa méthode :
   - connexion automatique ou clé en lecture : 3 jours sans mise à jour réussie ;
   - relevé ou fichier : 31 jours ;
   - saisie manuelle : 90 jours ;
   - bien : 12 mois sans réévaluation.
   Un crédit calculé à partir de ses conditions n'est jamais ancien. Dans les données fictives (dimanche 15 nov. 2026), cela donne 2 valeurs anciennes : Horizon Vie (relevé du 30 sept.) et la montre (22 mois). Le chiffre est le même sur tous les écrans.
10. **Méthodes d'ajout par établissement** : l'annuaire du back-office (BO-28) fait foi. Dans les données fictives :
    - Atlas Bourse : connexion automatique (Plus), clé en lecture, fichier ;
    - Horizon Vie : fichier et relevé PDF, sans connexion ;
    - Toits Partagés : fichier et saisie.
    L'écran iPhone validé (MQ-036) est aligné et repasse « à valider ».
11. **Import sans limite visible** : aucune limite de taille n'est montrée à l'utilisateur (CPT-02). Un découpage technique éventuel reste invisible. Le drapeau de 50 Mo du back-office est retiré.
12. **Mes établissements sous Accueil** : sur iPad et sur le web, Mes établissements et l'ajout d'un établissement relèvent de l'Accueil, comme sur iPhone. Les analyses relèvent de Patrimoine.
13. **Prototype** : sur le web, les parcours de connexion, d'ajout d'un établissement et d'import en 5 étapes sont reliés. Les autres écrans des pages « 10 · Autres formats », « 11 · Web » et « 12 · Back-office » sont exemptés de liens (règle 7 de `docs/design/figma.md`).
14. **Scénario du back-office** : il est daté de début décembre 2028, après la V2. Ses chiffres sont ramenés à l'ordre de grandeur du prévisionnel (1 005 abonnés payants visés fin 2029).
15. **Enseignes réelles au back-office** : le porteur n'a pas retenu le remplacement par des noms fictifs. L'annuaire des enseignes du back-office garde des marques réelles en usage nominatif.

## Conséquences
- Catalogue : SEC-01, SEC-02, SEC-03, B2B-01, FAM-01, BO-01, BO-02, BO-08, IA-08 et CPT-08 réécrits.
- Architecture : `docs/architecture/donnees-et-chiffrement.md` mis à jour (sauvegarde au choix, relais chiffré, diagnostic).
- Maquettes : les 82 écrans du lot sont corrigés par ordre de gravité. Les écrans iPhone validés touchés par ces règles (méthodes, valeurs anciennes, frais d'IA) repassent « à valider ».
- Restent ouverts : prix de l'option serveur LiVi ; conditions générales du service de conservation (texte à fournir par le porteur et son conseil) ; avis juridiques listés par la conformité (ordres, affiliation, contribution anonyme, e-mails promotionnels, fiscalité, DSP2 et IA).
