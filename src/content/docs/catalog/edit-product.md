---
title: Modifier ou supprimer un produit
description: Ouvrir la fiche d'un produit pour la corriger, enregistrer sans rien perdre, ou supprimer le produit.
sidebar:
  order: 70
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:catalog/edit-product
  - thelia-templates/default-twig:catalog/product/edit.html.twig:31
  - thelia-templates/flexy:components/Layouts/ProductDetails/Base.html.twig:47
  - thelia-templates/default-twig:catalog/product/edit.html.twig:60
  - thelia-templates/default-twig:catalog/product/edit.html.twig:128
  - thelia-templates/default-twig:catalog/product/edit.html.twig:140
  - thelia-templates/default-twig:catalog/product/edit.html.twig:244
  - thelia-templates/default-twig:catalog/product/edit.html.twig:499
  - thelia-templates/default-twig:catalog/product/edit.html.twig:512
  - thelia-templates/default-twig:_unsaved_changes_modal.html.twig:42
  - thelia-templates/default-twig:catalog/product/list.html.twig:221
  - thelia-templates/default-twig:catalog/product/list.html.twig:454
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:239
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:298
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:404
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:751
  - thelia-templates/default-twig:src/Form/Product/ProductType.php:46
  - thelia-templates/default-twig:src/Form/Product/ProductType.php:70
  - thelia-templates/default-twig:src/Repository/ProductRepository.php:189
  - thelia-templates/default-twig:components/SaveModeToolbar/SaveModeToolbar.html.twig:36
  - thelia-templates/default-twig:components/ConfirmDialog/ConfirmDialog.html.twig:24
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:1334
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2148
  - thelia-templates/default-twig:assets/controllers/bo-unsaved-changes_controller.js:172
  - thelia-templates/default-twig:catalog/product/edit.html.twig:118
  - thelia-templates/default-twig:catalog/product/edit.html.twig:462
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:77
  - thelia/thelia:core/lib/Thelia/Action/Product.php:551
  - thelia/thelia:core/lib/Thelia/Domain/Media/DeletedItemMedia.php:46
  - thelia-templates/default-twig:assets/controllers/bo-unsaved-changes_controller.js:22
---

La fiche d'un produit regroupe tout ce que le client voit sur la page du produit : titre, textes, catégorie, marque. Ce tutoriel explique comment la corriger en gardant vos changements, et comment supprimer un produit dont vous ne voulez plus.

**Avant de commencer :** il faut un produit existant (voir [Créer un produit](/catalog/create-product/)). Pour le retrouver dans une longue liste, voir [Retrouver un produit dans la liste](/catalog/find-products/).

## Étape 1 : ouvrir la fiche

1. Dans le menu, cliquez sur **Catalogue**, puis sur **Produits**.
2. Sur la ligne du produit, cliquez sur son titre ou sur son bouton **Modifier ce produit** (le crayon, dans la colonne **Actions**).

![Ligne d'un produit dans la liste](../../../assets/captures/fr/catalog/edit-product/list.png)

La fiche s'ouvre. Elle est montrée ici avec le produit de démo **Travis**.

![Fiche d'un produit, onglet Général](../../../assets/captures/fr/catalog/edit-product/card.png)

En haut, le titre du produit est suivi de son numéro. À droite, les boutons servent à :

- passer au produit précédent ou suivant dans sa catégorie par défaut (les flèches) ;
- voir la page du produit sur la boutique (**Prévisualisation**) ;
- créer une copie du produit (**Cloner le produit**, voir [Dupliquer un produit](/catalog/clone-product/)) ;
- revenir à la liste (**Retour à la liste**).

## Étape 2 : choisir l'onglet

Les onglets sous le titre se partagent la fiche :

![Onglets d'une fiche produit](../../../assets/captures/fr/catalog/edit-product/tabs.png)

- **Général** : référence, titre, textes, catégorie, marque, mise en ligne. C'est l'onglet décrit ci-dessous.
- **Prix et stock** : les variantes vendues du produit (une taille, une couleur), avec leur prix et leur stock. Elles ne se modifient pas dans **Général** : voir [Fixer le prix, la TVA et le stock d'un produit](/catalog/set-price-stock/).
- **Fournisseurs** : les fournisseurs du produit et leurs prix d'achat, si votre compte a le droit de les voir.
- **Images** : voir [Ajouter des images à un produit](/catalog/add-product-images/).
- **Déclinaisons et caractéristiques**, **Associés**, **Documents**, **SEO** : voir [Créer un produit](/catalog/create-product/).
- **Plus** : ouvre les onglets qui ne tiennent pas sur la ligne.

## Étape 3 : modifier l'onglet Général

Dans **Général**, vous pouvez changer, entre autres :

- **Référence produit** : le code interne du produit, par exemple `TSHIRT-BIO-01` ;
- **Titre du produit** : le nom affiché aux clients, par exemple « T-shirt coton bio » ;
- **Résumé** : une ou deux phrases ;
- **Description détaillée** : le texte complet ;
- **Conclusion** : un texte libre en plus de la description. Le thème Flexy, l'apparence de boutique installée avec Thelia, ne l'affiche pas sur la page d'un produit ;
- **Ce produit est en ligne** : décochez pour cacher le produit aux clients (voir [Mettre un produit en ligne ou hors ligne](/catalog/publish-product/)) ;
- **Catégorie par défaut**, **Gabarit du produit** et **Marque / Fournisseur** : choisissez une autre valeur dans la liste. Le gabarit est le modèle qui indique les déclinaisons et les caractéristiques utilisables sur la fiche.

Le titre, le résumé, la description et la conclusion s'écrivent langue par langue. La langue en cours d'édition est celle du drapeau à droite des onglets, ici FR. Pour corriger le texte anglais, cliquez sur ce drapeau, choisissez **English**, puis modifiez les textes. La référence est la même dans toutes les langues.

Si vous changez le **Gabarit du produit**, un message **Attention** s'ouvre : certaines combinaisons du produit peuvent être supprimées et leurs prix sont à refaire. Lisez-le avant de continuer, car le nouveau gabarit s'applique dès que vous enregistrez.

## Étape 4 : enregistrer

![Boutons d'enregistrement en bas de la fiche](../../../assets/captures/fr/catalog/edit-product/save.png)

Les mêmes boutons se trouvent en haut et en bas de l'onglet.

1. Cliquez sur **Enregistrer** pour garder vos changements et rester sur la fiche.
2. Ou cliquez sur **Enregistrer et fermer** pour les garder et revenir à la liste.

Le bouton **Fermer** revient à la liste sans enregistrer.

Chaque onglet qui contient un formulaire a son propre bouton : **Enregistrer le SEO** dans l'onglet **SEO**, par exemple. Enregistrer **Général** n'enregistre donc pas ce que vous avez tapé dans un autre onglet.

## Si vous quittez sans enregistrer

Quand vous avez tapé quelque chose et que vous cliquez sur **Fermer** ou sur une flèche précédent ou suivant, la fenêtre **Modifications non enregistrées** s'ouvre.

![Fenêtre Modifications non enregistrées](../../../assets/captures/fr/catalog/edit-product/unsaved.png)

- **Continuer** : vous restez sur la fiche pour terminer.
- **Quitter sans enregistrer** : vous partez, vos changements sont perdus.
- **Enregistrer** : vos changements sont gardés et la fiche se recharge. Vous restez sur la fiche.

Cette fenêtre surveille l'onglet **Général**, l'onglet **Prix et stock**, l'onglet **SEO** et les caractéristiques de l'onglet **Déclinaisons et caractéristiques**. Elle nomme les onglets modifiés. Si vous en avez modifié plusieurs, ou deux blocs de l'onglet **Prix et stock**, le bouton **Enregistrer** n'apparaît pas. Cliquez alors sur **Continuer**, puis enregistrez chaque partie avec son propre bouton.

Elle s'ouvre aussi quand vous enregistrez un onglet alors qu'un autre contient des modifications. Elle nomme les onglets dont les modifications seraient perdues et propose **Continuer** ou **Abandonner ces modifications**.

Les autres formulaires, ceux des images et des documents par exemple, ne sont pas surveillés. Enregistrez-les avant de quitter.

Si vous fermez l'onglet du navigateur ou changez d'adresse, le navigateur pose aussi la question.

## Supprimer un produit

La suppression se fait depuis la liste, pas depuis la fiche.

1. Dans **Catalogue**, **Produits**, repérez la ligne du produit.
2. Cliquez sur le bouton **Supprimer ce produit** (la corbeille, dans la colonne **Actions**).
3. Dans la fenêtre **Supprimer ce produit**, lisez la question : **Voulez-vous vraiment supprimer ce produit ?**
4. Cliquez sur **Supprimer**. Cliquez sur **Annuler** pour renoncer.

![Fenêtre de confirmation de suppression](../../../assets/captures/fr/catalog/edit-product/delete.png)

La suppression est définitive : le produit disparaît de la boutique et ses images, documents et vidéos sont supprimés avec lui. Si vous voulez seulement le retirer de la vente pour un temps, mettez-le plutôt hors ligne.

Pour supprimer plusieurs produits à la fois, cochez-les dans la liste, puis choisissez **Supprimer** dans **Actions groupées**. Une confirmation est demandée. Les actions groupées sont détaillées dans [Modifier plusieurs produits d'un coup](/catalog/bulk-edit-products/).

## Le résultat

Après **Enregistrer**, la fiche se recharge avec vos changements. Après une suppression, le produit ne figure plus dans la liste de **Catalogue**, **Produits**.
