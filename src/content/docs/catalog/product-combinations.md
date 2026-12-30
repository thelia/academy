---
title: Créer les combinaisons d'un produit (tailles, couleurs)
description: Proposer un même produit en plusieurs couleurs ou tailles, chaque variante ayant son stock, son prix et sa référence.
sidebar:
  order: 160
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:catalog/product-combinations
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:36
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:213
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:227
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:449
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:712
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:758
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:774
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:808
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:827
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:839
  - thelia-templates/default-twig:catalog/product/_combination_row_actions.html.twig:14
  - thelia-templates/default-twig:catalog/product/_combination_row_actions.html.twig:51
  - thelia-templates/default-twig:assets/controllers/bo-combination-creation_controller.js:21
  - thelia-templates/default-twig:assets/controllers/bo-combination-default_controller.js:19
  - thelia-templates/default-twig:src/Service/Product/CombinationsTabContextBuilder.php:351
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:702
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:746
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:920
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:1103
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:1124
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:1153
  - thelia/thelia:core/lib/Thelia/Action/ProductSaleElement.php:85
  - thelia/thelia:core/lib/Thelia/Action/ProductSaleElement.php:100
  - thelia/thelia:core/lib/Thelia/Action/ProductSaleElement.php:433
  - thelia/thelia:core/lib/Thelia/Model/Product.php:216
  - thelia-templates/flexy:components/Organisms/ProductCard/Base.php:86
  - thelia-templates/flexy:components/Organisms/ProductCard/Base.php:94
---

Une combinaison est une variante d'un produit que le client peut acheter séparément, par exemple « Chaise en hêtre, couleur Bleu ». Chaque combinaison a son propre stock, son prix et sa référence, ce qui évite de créer un produit par couleur ou par taille.

**Avant de commencer :** le produit existe et son gabarit contient au moins une déclinaison, par exemple **Couleur**. Une déclinaison est un choix proposé au client (voir [Créer une déclinaison](/catalog/create-attribute/)). Le gabarit regroupe les déclinaisons d'un type de produit (voir [Créer un gabarit de produit](/catalog/product-template/) pour le créer, et [Renseigner les caractéristiques d'un produit](/catalog/product-features/) pour l'appliquer au produit).

## Étape 1 : ouvrir l'onglet Prix et stock

1. Dans le menu de gauche, cliquez sur **Catalogue**, puis sur **Produits**.
2. Cliquez sur le produit à modifier.
3. Cliquez sur l'onglet **Prix et stock**.

Un produit sans combinaison affiche une seule ligne, **Ce produit, sans combinaison**. Cette ligne porte son prix et son stock.

![Onglet Prix et stock d'un produit sans combinaison, avec les boutons Ajouter une combinaison et Générateur de combinaison](../../../assets/captures/fr/catalog/product-combinations/empty.png)

Les boutons **Ajouter une combinaison** et **Générateur de combinaison** n'apparaissent que si le gabarit du produit contient une déclinaison. S'ils manquent, appliquez d'abord un gabarit.

## Étape 2 : générer toutes les combinaisons d'un coup

Le générateur crée une combinaison pour chaque valeur cochée. C'est le plus rapide quand le produit existe en plusieurs couleurs ou tailles.

1. Cliquez sur **Générateur de combinaison**.
2. Cochez les valeurs à proposer, par exemple `Bleu`, `Rouge` et `Vert` pour **Couleur**.
3. Dans **Référence**, saisissez la référence, par exemple `CHAISE-HETRE`. Toutes les combinaisons créées reçoivent cette même référence, que vous pourrez changer ligne par ligne à l'étape 4. Laissée vide, la référence du produit est reprise.
4. Dans **Prix (HT)**, saisissez le prix hors taxes, par exemple `79`.
5. Dans **Stock**, saisissez la quantité de chaque combinaison, par exemple `10`. Le minimum est 1.
6. Contrôlez le compteur, ici **3 combinaisons seront générées.**
7. Cliquez sur **Créer des combinaisons**.

![Fenêtre Générateur de combinaison avec trois couleurs cochées et le compteur entouré](../../../assets/captures/fr/catalog/product-combinations/builder.png)

Les autres champs sont facultatifs : **Prix promotionnel (HT)**, **Poids**, **GTIN**, qui est le code-barres (voir [Saisir le code-barres d'une combinaison](/catalog/product-gtin/)), **En promotion** et **Nouveau produit**. Tout ce que vous saisissez ici s'applique à toutes les combinaisons créées. Le bouton **Créer des combinaisons** reste grisé tant qu'aucune valeur n'est cochée.

Avec plusieurs déclinaisons, le générateur croise toutes les valeurs cochées : 3 couleurs et 2 tailles donnent 6 combinaisons.

La première combinaison créée est la combinaison par défaut.

Si le produit a déjà des combinaisons, la fenêtre affiche un avertissement, car elles sont supprimées, puis recréées d'après les valeurs cochées. Leurs prix, leurs stocks et leurs références actuels sont donc perdus.

![Avertissement du générateur sur un produit qui a déjà des combinaisons](../../../assets/captures/fr/catalog/product-combinations/warning.png)

## Étape 3 : ajouter une seule combinaison

Pour ajouter une variante sans toucher aux autres, par exemple une nouvelle couleur :

1. Cliquez sur **Ajouter une combinaison**.
2. Dans la liste de chaque déclinaison, choisissez la valeur, par exemple `Bleu` pour **Couleur**. **- Non utilisé -** laisse la déclinaison de côté.
3. Cliquez sur **Créer cette combinaison**.

![Fenêtre Ajouter une combinaison avec la liste Couleur](../../../assets/captures/fr/catalog/product-combinations/add.png)

**Créer cette combinaison** reste grisé tant qu'aucune valeur n'est choisie.

Ce que fait le bouton dépend du produit :

- Produit sans combinaison : la ligne **Ce produit, sans combinaison** devient la combinaison choisie et garde son prix et son stock.
- Produit qui a déjà des combinaisons : une nouvelle ligne est ajoutée avec un prix à 0, un stock à 0 et la référence du produit. Renseignez-les dans la grille (voir l'étape 4).

## Étape 4 : régler chaque combinaison

La grille liste une ligne par combinaison, nommée d'après ses valeurs, par exemple **Couleur: Bleu**.

![Grille des combinaisons avec le repère Par défaut et le bouton en forme d'œil entourés](../../../assets/captures/fr/catalog/product-combinations/grid.png)

1. Modifiez **Réf.**, **Stock**, **Poids**, **Prix HT** ou **Prix TTC** sur la ligne. Le prix TTC, toutes taxes comprises, est le prix hors taxes plus la TVA. La TVA se règle avec **Règle de taxe** (voir [Fixer le prix, la TVA et le stock d'un produit](/catalog/set-price-stock/)).
2. Pour retirer une combinaison de la boutique sans la supprimer, cliquez sur le bouton en forme d'œil (**Visible en boutique**) de sa ligne.
3. Cliquez sur **Enregistrer les modifications**, en bas de l'onglet. Ce bouton apparaît dès que vous changez un champ.

Les autres champs d'une ligne, comme la référence fabricant, le stock à zéro ou le seuil de stock bas, sont repliés. Pour les afficher, cliquez sur **Voir les autres champs** sur la ligne, ou activez **Afficher tous les champs** au-dessus de la grille.

Pour donner la même valeur à plusieurs combinaisons, cliquez sur **Modification multiple**, cochez les lignes, remplissez les champs, puis cliquez sur **Appliquer à la sélection**. Enregistrez ensuite la grille avec **Enregistrer les modifications**.

La combinaison marquée **Par défaut** fournit le prix affiché sur la vignette du produit, c'est-à-dire sa petite fiche dans les listes de la boutique. Pour en changer :

1. Cliquez sur les trois points de la combinaison voulue.
2. Cliquez sur **Définir par défaut**.
3. Cliquez sur **Enregistrer les modifications**.

![Menu d'une combinaison avec Définir par défaut et Supprimer la combinaison entourés](../../../assets/captures/fr/catalog/product-combinations/menu.png)

Le même menu propose d'associer des images, des documents, des vidéos ou un document virtuel à la combinaison, et **Supprimer la combinaison**. La suppression demande une confirmation (**Voulez-vous vraiment supprimer cette combinaison ?**) et s'applique tout de suite, sans passer par **Enregistrer les modifications**.

## Le résultat

L'onglet **Prix et stock** liste une ligne par variante, avec son stock et son prix, et le repère **Par défaut** sur l'une d'elles. Un produit qui garde une seule ligne **Ce produit, sans combinaison** n'a aucune variante.
