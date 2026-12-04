# Direction artistique

LiVi parle le langage des fintech mobiles (référence assumée : Revolut) avec une signature propre : fond noir profond, gros chiffres en gras, cartes opaques arrondies, contrôles en verre liquide qui flottent au-dessus du contenu, et un orbe liquide aqua et cobalt réservé à l'accueil et à LiVi IA.

## Références
- **Design system publié** : https://claude.ai/artifact/WXAbZ6Zdqy8tcwMUtw31AX (jetons copiés dans `packages/design-tokens/src/tokens.json`).
- **Maquettes** (21 écrans mobile, web, back-office, trois thèmes) : https://claude.ai/artifact/2JwSn4myZHNdof24VFEMYx.
- **Version abandonnée** : v1 « liquid glass ivoire, Instrument Serif, accent champagne », jugée trop journalistique (archivée dans `old/ordres/`).

## Principes visuels
1. **Le chiffre d'abord** : un montant héros par écran, décimales et devise réduites.
2. **Contenu opaque, contrôles en verre** : cartes et listes sur `surface` ; boutons ronds, barre d'onglets, barre d'action et en-tête replié en verre.
3. **Une seule couleur d'intention** : `accent` (aqua en sombre, bleu profond en clair, outremer en pastel) pour liens, état actif, LiVi IA.
4. **Gains et pertes** : `gain` et `loss`, toujours avec signe et flèche ; palette daltonisme en option.
5. **Trois thèmes de même rang** : Sombre (défaut), Clair (usage quotidien, même soin), Pastel (widgets teintés menthe, lilas, pêche, ciel, beurre).

## Typographie
Manrope (interface et chiffres, 500 à 800), Geist Mono (ISIN, colonnes CSV, libellés bancaires). Échelle : hero 52, display-title 34, title-1 28, title-2 22, title-3 17, body 16.

## Mouvement
Rapide (160 ms) pour les pressions, base (280 ms) pour les segments, lent (420 ms) pour les feuilles ; ressort pour les poignées. « Réduire les animations » : fondus courts, globe en 2D.

## Direction aérée (acceptée le 5 décembre 2026)

Le porteur de projet demande une interface plus aérée, inspirée de Revolut sans la copier (décision 0010, point 4). Échantillon sur la page Figma « Direction aérée · échantillon » : Accueil, Patrimoine, Budget, fiche action et offres, chacun à côté de son original.

| Élément | Avant | Proposé |
|---|---|---|
| Marge latérale mobile | 16 (`space-4`) | 20 (`space-5`) |
| Espace entre sections | 16 à 24 | 32 (`space-8`) |
| Ligne de liste ou de réglage | 12 / 16 | 16 en haut et en bas, 20 sur les côtés |
| Titre de section | Petites capitales (`Interface/overline`) | Phrase (`Interface/title-3`), action « Tout voir » à droite |
| Accueil | Montant, période, courbe, établissements | Montant à gauche (signature de LiVi, Revolut le centre), quatre actions rapides, carte « Évolution », établissements |
| Budget | Montant avec variation, liste de 8 enveloppes | Montant sans variation, barre du mois, en-tête « Enveloppes » (Modifier, Nouvelle), 5 enveloppes puis « Voir les 8 enveloppes » |
| Écrans longs | Contenu tassé dans 852 pt | Défilement, barre d'action ou d'onglets toujours au-dessus du contenu |

Accord du porteur le 5 décembre. Aucune valeur nouvelle : les jetons existants (`space-5`, `space-8`, `space-3`, `space-4`) changent d'usage dans `tokens.json`. Appliqué aux 181 écrans de « Parcours iPhone » le même jour ; les autres formats, le web et le back-office suivent.

## Ce que LiVi ne montre jamais
Bouton « Acheter » ou « Vendre », jauge de « suggestion », bandeau « recommandé », compte à rebours commercial, emoji.

## Maquettes

Les 285 maquettes se dessinent dans Figma avec les variables, styles et composants générés depuis `tokens.json` : voir [figma.md](figma.md) et l'inventaire [maquettes.md](maquettes.md).
