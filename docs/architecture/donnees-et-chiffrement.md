# Données et chiffrement

| Donnée | Où | Protection |
|---|---|---|
| Transactions, positions, soldes, biens, saisies, fichiers importés, consignes | Appareil (jamais collectés par LiVi) | SQLite chiffré (SQLCipher), clé aléatoire dans le trousseau, accessible seulement appareil déverrouillé |
| Sauvegarde et synchro, au choix (décision 0011) | Cloud externe de l'utilisateur (Google Drive, OneDrive, iCloud, NAS Ugreen, Synology, Dropbox, kDrive, pCloud, Proton Drive), toutes offres | Fichier chiffré côté client (clé dérivée de la clé de récupération), illisible pour LiVi et pour le cloud |
| Option de conservation sur le serveur LiVi (fichiers CSV importés, saisies manuelles) | Serveur UE ; incluse dans Signature, payante pour Essentiel et Plus, après acceptation de ses conditions générales | Chiffrée côté client, illisible pour LiVi |
| Partage avec un conseiller, option Famille, instantané pour le support | Relais chiffré temporaire, serveur UE | Copie chiffrée sur l'appareil, clé dans le lien, effacée à l'expiration ou à la révocation |
| Diagnostic pour le support | Envoyé par l'utilisateur | Comptes, sources, erreurs et versions, sans montant ni libellé |
| Données de l'agrégateur | Relais serveur | Chiffrées pour l'appareil puis effacées du relais |
| Extrait envoyé à LiVi IA | API Claude, le temps de la tâche | Minimisé, montré à l'utilisateur avant envoi quand il touche ses montants |
| Compte, offre, sessions, consentements | Serveur UE | Chiffrement au repos du fournisseur, accès restreint |
| Agrégats anonymes (si consentement) | Serveur UE | Compteurs sans identifiant, publication au-delà de 50 contributeurs, bruit statistique |

## Règles
- TLS partout ; HSTS sur le web.
- Aucune donnée financière dans les journaux, erreurs, tickets, analyses.
- Chaque transaction porte sa source (synchro, CSV, saisie) : seules les sources CSV et saisie alimentent les statistiques anonymes (DSP2, article 67).
- Export complet (CSV, JSON) et suppression du compte depuis l'app.
- Perte de l'appareil sans sauvegarde = perte des données : l'accueil impose un choix de sauvegarde (cloud externe, serveur LiVi ou export).
- iCloud ne s'ouvre que sur les appareils Apple : le web et Android passent par un autre cloud, le serveur LiVi ou l'export.
