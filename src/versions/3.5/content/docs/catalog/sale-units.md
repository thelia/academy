---
title: Gérer plusieurs points de vente
description: Déclarer un point de vente (un site sur son propre domaine, un magasin) et lui donner ses propres prix et stocks.
sidebar:
  order: 250
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:catalog/sale-units
  - thelia-templates/default-twig:configuration/index.html.twig:27
  - thelia-templates/default-twig:configuration/sale-unit/list.html.twig:28
  - thelia-templates/default-twig:configuration/sale-unit/list.html.twig:45
  - thelia-templates/default-twig:configuration/sale-unit/list.html.twig:86
  - thelia-templates/default-twig:configuration/sale-unit/edit.html.twig:20
  - thelia-templates/default-twig:configuration/sale-unit/edit.html.twig:55
  - thelia-templates/default-twig:src/Controller/Configuration/SaleUnitController.php:297
  - thelia-templates/default-twig:src/Service/SaleUnit/SaleUnitWriter.php:30
  - thelia-templates/default-twig:src/Service/SaleUnit/SaleUnitWriter.php:72
  - thelia-templates/default-twig:src/Service/SaleUnit/SaleUnitWriter.php:116
  - thelia-templates/default-twig:src/Service/SaleUnit/SaleUnitWriter.php:142
  - thelia-templates/default-twig:src/Service/SaleUnit/SaleUnitWriter.php:147
  - thelia-templates/default-twig:catalog/product/_other_prices.html.twig:4
  - thelia-templates/default-twig:catalog/product/_sale_unit_values.html.twig:8
  - thelia-templates/default-twig:src/Service/Product/SaleUnitValuesContextBuilder.php:27
  - thelia-templates/default-twig:src/Form/Administrator/AdministratorType.php:77
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:95
  - thelia/thelia:core/lib/Thelia/Domain/SaleUnit/Resolver/DomainSaleUnitResolver.php:43
  - thelia/thelia:core/lib/Thelia/Domain/SaleUnit/Stock/SaleUnitStockResolver.php:50
  - thelia/thelia:core/lib/Thelia/Domain/SaleUnit/Pricing/SaleUnitPriceResolver.php:23
  - thelia/thelia:core/lib/Thelia/Domain/SaleUnit/Resolver/ApiHeaderSaleUnitResolver.php:33
  - thelia/thelia:core/lib/Thelia/Domain/SaleUnit/Service/SaleUnitService.php:49
  - thelia/thelia:core/lib/Thelia/Domain/SaleUnit/SaleUnitActivityChecker.php:78
  - thelia/thelia:core/lib/Thelia/Domain/SaleUnit/Access/AdminSaleUnitScope.php:74
  - thelia/thelia:core/lib/Thelia/Domain/Catalog/Stock/LowStockCrossingListener.php:76
  - thelia-templates/default-twig:src/Service/Order/OrderAccess.php:36
  - thelia-templates/default-twig:assets/styles/main.scss:3432
  - thelia/thelia:CHANGELOG.md:76
  - thelia/thelia:CHANGELOG.md:557
  - thelia/thelia:CHANGELOG.md:560
  - thelia/thelia:CHANGELOG.md:174
  - thelia/thelia:docs/sale-unit.md:146
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/Service/CouponSaleUnitScope.php:33
  - thelia-templates/flexy:components/Organisms/SaleUnitSwitchNotice/Base.html.twig
---

Un point de vente est une boutique en ligne ou un magasin qui vend le même catalogue de produits, avec ses propres prix, son propre stock et ses propres commandes. Par exemple, votre site `www.ma-boutique.fr` et votre magasin de Lyon, qui vend les mêmes produits un peu plus cher et avec son propre stock.

**Avant de commencer :** vos produits existent déjà (voir [Créer un produit](/catalog/create-product/)). Si vous vendez sur un seul site, vous n'avez rien à régler ici, car sans point de vente votre boutique fonctionne comme une boutique unique.

## Étape 1 : ouvrir la liste des points de vente

1. Dans le menu de gauche, cliquez sur **Configuration**.
2. Dans le groupe **Votre boutique**, cliquez sur **Points de vente**.

![Page Configuration, partie Votre boutique](../../../assets/captures/fr/catalog/sale-units/menu.png)

La liste est vide tant que vous n'en avez pas créé. L'écran le rappelle : « Tant qu'aucun point de vente n'est actif, la boutique fonctionne comme une boutique unique. »

## Étape 2 : créer un point de vente

1. Cliquez sur **Ajouter un point de vente**.
2. Dans **Code**, saisissez un nom court, sans espace ni accent, par exemple `boutique-lyon`. Seuls les lettres, les chiffres, le point, le tiret et le tiret bas sont acceptés, 64 caractères au plus. Chaque point de vente a son propre code.
3. Dans **Titre**, saisissez le nom que vous lui donnez, par exemple `Boutique de Lyon`.
4. Dans **Adresse du site**, saisissez le domaine de sa boutique en ligne, c'est-à-dire le nom de l'adresse du site sans `https://`, par exemple `lyon.ma-boutique.fr`. Laissez le champ vide seulement si une application reliée à votre boutique choisit elle-même le point de vente, car la boutique en ligne ne propose pas au visiteur de choisir un point de vente.
5. Dans **Description**, saisissez un texte libre, par exemple `Magasin de la rue de la République`.
6. Cochez ou décochez **Ce point de vente est actif**.
7. Cliquez sur **Créer**.

![Formulaire de création d'un point de vente](../../../assets/captures/fr/catalog/sale-units/create.png)

Trois points à connaître avant de cliquer sur **Créer** :

- La case **Ce point de vente est actif** est cochée d'office. Un point de vente actif est servi dès l'enregistrement aux visiteurs qui arrivent par son adresse. Décochez la case tant que vous n'avez pas réglé ses prix et ses stocks.
- Si vous collez une adresse complète (`https://lyon.ma-boutique.fr/accueil`), seul le domaine est gardé. Un domaine déjà pris par un autre point de vente est refusé, de même qu'un code déjà pris.
- Le domaine doit déjà mener à votre boutique. Ce réglage se fait chez votre hébergeur, pas dans le back-office.

Le **Code** sert aux outils qui doivent désigner le point de vente, par exemple une application reliée à votre boutique. Choisissez-le une fois et changez-le seulement en accord avec eux.

## Étape 3 : régler ou modifier un point de vente

Après la création, la fiche du point de vente s'ouvre. Pour y revenir plus tard, cliquez sur le bouton de modification (le crayon) dans la colonne **Actions** de la liste.

![Fiche d'un point de vente](../../../assets/captures/fr/catalog/sale-units/edit.png)

1. Modifiez les champs voulus : **Code**, **Adresse du site**, **Titre**, **Description**.
2. Pour activer ou désactiver le point de vente, utilisez le commutateur **Ce point de vente est actif**.
3. Cliquez sur **Enregistrer**.

Sous le titre, l'écran indique combien de commandes ont été passées sur ce point de vente. Un point de vente inactif n'est jamais servi aux visiteurs.

Pour activer ou désactiver un point de vente sans ouvrir sa fiche, cliquez sur le rond de la colonne **Actif** dans la liste.

![Liste des points de vente](../../../assets/captures/fr/catalog/sale-units/list.png)

## Étape 4 : donner ses prix et son stock à un point de vente

Par défaut, un point de vente vend aux prix et avec le stock du catalogue. Vous réglez ses propres valeurs produit par produit.

1. Dans le menu de gauche, cliquez sur **Catalogue**, puis sur **Produits**.
2. Ouvrez le produit.
3. Cliquez sur l'onglet **Prix et stock**. Une combinaison est une variante du produit, par exemple une couleur (voir [Créer les combinaisons d'un produit](/catalog/product-combinations/)).
4. Sous la liste, dans le bloc **Autres prix**, cliquez sur l'onglet **Points de vente**.
5. Dans **Point de vente**, choisissez le point de vente à régler. Un point de vente inactif est suivi de « (inactif) ».

![Prix et stocks d'un produit par point de vente](../../../assets/captures/fr/catalog/sale-units/product-values.png)

Pour chaque combinaison, la ligne **Catalogue** rappelle les valeurs du catalogue. La ligne en dessous porte le nom du point de vente, et c'est là que vous saisissez ses valeurs.

- **Prix HT** : son prix hors taxes, par exemple `239`.
- **Prix promotionnel HT** : son prix hors taxes en promotion. Il ne sert que si la combinaison est en promotion dans le catalogue (mention **En promotion dans le catalogue**).
- **Stock** : son propre stock, par exemple `12`.
- **Seuil de stock bas** : quand le stock de ce point de vente descend à ce nombre ou en dessous, l'alerte de stock bas se déclenche, par exemple `3`.

Un champ laissé vide garde la valeur du catalogue, affichée en gris dans le champ. Les prix sont hors taxes.

6. Cliquez sur **Enregistrer les valeurs de ce point de vente**. Le bouton **Annuler les modifications** apparaît dès que vous changez un champ. Il remet les champs comme à l'ouverture de la page.

L'onglet **Points de vente** du bloc **Autres prix** n'apparaît que si vous avez créé au moins un point de vente.

## Étape 5 : limiter un administrateur à certains points de vente

Quand des points de vente existent, la fiche d'un administrateur montre une liste **Points de vente**. Cochez ceux sur lesquels il travaille. Sans case cochée, il a accès à tous.

Un administrateur limité ne voit plus les commandes passées hors de tout point de vente. Il ne peut pas non plus gérer les comptes administrateurs, lancer un import, ni modifier ce qui vaut pour tous les points de vente, comme les prix et le stock du catalogue.

Un **Superadministrateur** n'est jamais limité, et la limite ne joue que si au moins un point de vente est actif. La création et la modification d'un compte sont décrites dans [Gérer les comptes administrateurs](/settings/admin-users/).

## Supprimer un point de vente

Dans la liste, cliquez sur la corbeille de la colonne **Actions**. Ses prix et ses stocks propres sont supprimés avec lui. Trois cas l'empêchent :

- des commandes ont été passées sur ce point de vente : désactivez-le plutôt ;
- des administrateurs sont limités à ce point de vente : retirez-le d'abord de leur fiche, ou désactivez-le ;
- des promotions lui sont réservées : supprimez-les ou rattachez-les ailleurs d'abord.

## Coupons et promotions automatiques par point de vente

Une promotion (code promo ou promotion automatique) est soit nationale, soit réservée à un point de vente. Celles que vous avez déjà créées sont nationales.

- **Un code national** vaut sur tous les points de vente.
- **Un code réservé à un point de vente** vaut sur ce point de vente seulement. Sur un autre, la boutique le refuse comme un code qui n'existe pas.
- **Un même code peut exister pour plusieurs points de vente**, avec pour chacun ses dates, ses conditions, sa remise et son nombre d'utilisations. Un point de vente sans promotion à ce code garde le code national, s'il existe.
- **Une promotion automatique** réservée à un point de vente ne s'applique que sur lui, alors qu'une promotion automatique nationale s'applique partout.

Un visiteur qui change de point de vente garde son panier, et la boutique relit les codes saisis sur le nouveau point de vente. Un code qui n'y désigne aucune promotion quitte le panier, puis la remise est recalculée.

Avec le thème Flexy, un message dit ensuite au visiteur ce qui a changé dans son panier.

Le back-office ne permet pas encore de choisir le point de vente d'une promotion. Le formulaire de code promo crée des promotions nationales, et le rattachement à un point de vente passe pour l'instant par un développement sur mesure.

## Le résultat

La liste **Points de vente** affiche votre point de vente avec son code, son adresse et son état. Sur la fiche d'un produit, l'onglet **Points de vente** montre ses prix et son stock. Le visiteur est servi par le point de vente dont le domaine est celui de la page qu'il visite, tant que ce point de vente est actif.
