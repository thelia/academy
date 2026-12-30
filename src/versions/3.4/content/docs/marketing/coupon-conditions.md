---
title: Limiter un code promo par des conditions
description: Réserver un code promo à certains paniers, pays ou clients en lui ajoutant une ou plusieurs conditions, par exemple un panier d'au moins 100 €.
sidebar:
  order: 20
thelia: '3.4'
verified: 2026-12-30
sources:
  - capture:marketing/coupon-conditions
  - thelia-templates/default-twig:coupon/edit.html.twig:226
  - thelia-templates/default-twig:coupon/conditions.html.twig:1
  - thelia-templates/default-twig:coupon/conditions.html.twig:9
  - thelia-templates/default-twig:coupon/conditions.html.twig:15
  - thelia-templates/default-twig:coupon/condition-fragments/cart-total-amount-condition.html.twig:7
  - thelia-templates/default-twig:coupon/condition-fragments/countries-condition.html.twig:9
  - thelia-templates/default-twig:assets/controllers/bo-coupon-form_controller.js:160
  - thelia-templates/default-twig:assets/controllers/bo-coupon-form_controller.js:222
  - thelia-templates/default-twig:src/Controller/CouponController.php:291
  - thelia-templates/default-twig:src/Controller/CouponController.php:322
  - thelia-templates/default-twig:src/Service/Coupon/CouponConditionsRenderer.php:170
  - thelia/thelia:core/lib/Thelia/Condition/ConditionEvaluator.php:32
  - thelia/thelia:core/lib/Thelia/Condition/Implementation/MatchForTotalAmount.php:86
  - thelia/thelia:core/lib/Thelia/Condition/Implementation/MatchDeliveryCountries.php:33
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/BaseFacade.php:166
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/Service/PromotionSelector.php:198
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/CouponFactory.php:99
  - thelia/thelia:core/lib/Thelia/Model/Coupon.php:127
  - thelia-templates/default-twig:assets/controllers/bo-coupon-form_controller.js:187
  - thelia-templates/default-twig:assets/controllers/bo-coupon-form_controller.js:198
  - thelia-templates/default-twig:src/Controller/CouponController.php:313
  - thelia-templates/default-twig:coupon/condition-fragments/cart-item-count-condition.html.twig:7
---

Une condition décide dans quels cas un code promo fonctionne, par exemple à partir de 100 € d'achats, pour une livraison en France ou pour certains clients. Sans condition, le code marche pour tous les paniers.

**Avant de commencer :** le code promo doit déjà exister et être enregistré, comme dans [Créer un code promo](/marketing/create-coupon/). Les conditions s'ajoutent sur la page de modification du code, pas sur la page de création.

## Étape 1 : ouvrir le code promo

1. Dans le menu à gauche, cliquez sur **Outils**, puis sur **Codes promo**.
2. Dans la liste, cliquez sur le crayon de la ligne du code à limiter.
3. Faites défiler la page jusqu'au bloc **Conditions d'utilisation**.

À gauche se trouve la liste des conditions du code. Un code qui vient d'être créé n'a que la ligne **Utilisable sans conditions**. Elle est toujours vraie, donc le code vaut pour tous les paniers.

![Bloc des conditions d'un code sans condition](../../../assets/captures/fr/marketing/coupon-conditions/empty.png)

## Étape 2 : ajouter une condition sur le montant du panier

Dans cet exemple, le code `PANIER100` (10 % de remise) ne marche qu'à partir de 100 € d'achats.

1. À droite, dans **Catégorie de condition**, choisissez **Montant total du panier**. Le texte gris sous la liste explique la condition.
2. Dans la première liste, choisissez **Supérieur ou égal à**. La liste s'ouvre sur **Inférieur à**, et si vous la laissez ainsi, le code ne marche que pour les petits paniers.
3. Dans le champ suivant, saisissez le montant, par exemple `100`.
4. Dans la dernière liste, vérifiez la devise, par exemple **€**. La condition n'est remplie que pour un panier dans cette devise.
5. Cliquez sur **Enregistrer cette condition**.

![Condition « montant total du panier supérieur ou égal à 100 € »](../../../assets/captures/fr/marketing/coupon-conditions/add.png)

La condition est enregistrée tout de suite et s'ajoute à la liste : il n'y a pas d'autre bouton à cliquer. Si elle n'apparaît pas dans la liste, un champ est vide ou mal rempli : aucun message ne s'affiche, corrigez le champ et cliquez à nouveau. Le montant comparé est celui des produits du panier, taxes comprises. Les produits offerts n'y comptent pas, les produits en promotion oui.

## Étape 3 : ajouter une condition sur le pays de livraison

Avec le même code, limitez maintenant la remise à une livraison en France métropolitaine.

1. Dans **Catégorie de condition**, choisissez **Pays de livraison**.
2. Dans la première liste, laissez **Dans** : le code vaut pour les pays choisis. **Pas dans** fait l'inverse.
3. Dans **Filtrer...**, tapez le début du nom du pays pour raccourcir la liste. Les noms de pays s'affichent dans la langue par défaut de la boutique : si c'est l'anglais, tapez `France`.
4. Cliquez sur le pays dans la liste. Choisissez un seul pays : même si l'écran propose Ctrl+clic pour en choisir plusieurs, seul le pays placé le plus haut dans la liste est enregistré. Après l'enregistrement, vérifiez la phrase dans la liste.
5. Cliquez sur **Enregistrer cette condition**.

![Condition « pays de livraison »](../../../assets/captures/fr/marketing/coupon-conditions/country.png)

Cette condition ne se vérifie qu'à partir du moment où le client est connecté et a choisi son adresse de livraison. Tant que ce n'est pas le cas, la condition n'est pas remplie et la remise ne s'applique pas.

## Les autres conditions

La liste **Catégorie de condition** propose aussi, avec leur explication affichée sous la liste :

- **Nombre d'articles dans le panier** et **Nombre d'articles quantité incluse dans le panier**.
- **Valable si le panier contient certains produits** et **Valable si le panier contient/ne contient pas des produits appartenant à certaines catégories**.
- **Valable pour un ou plusieurs clients** et **Valable pour un ou plusieurs groupes de clients**. Un visiteur sans compte appartient au groupe par défaut.
- **Pays de facturation** et **Mode de livraison**.
- **Date de début** : le code vaut à partir d'une date.

Elles s'ajoutent comme les deux précédentes : choisir la catégorie, remplir les champs qui apparaissent, puis **Enregistrer cette condition**. Dans leurs listes de produits, catégories, clients, groupes ou modes de livraison, un seul élément est enregistré, celui placé le plus haut dans la liste, comme pour les pays.

## Étape 4 : comprendre comment les conditions se combinent

Toutes les conditions de la liste doivent être vraies en même temps. Le mot **Et** devant chaque ligne ajoutée le rappelle. Dans l'exemple, le code marche pour un panier d'au moins 100 € livré en France métropolitaine, et pas pour un panier de 150 € livré en Belgique.

Ne créez donc pas deux conditions **Pays de livraison**, l'une pour la France, l'autre pour la Belgique. Une livraison ne va que dans un pays, et aucun panier ne remplirait les deux.

## Étape 5 : modifier ou supprimer une condition

1. Pour modifier une condition, cliquez sur le crayon de sa ligne (info-bulle **Modifier cette condition**). Ses champs apparaissent à droite : changez-les, puis cliquez sur **Enregistrer cette condition**. Pour **Montant total du panier** et les deux conditions sur le nombre d'articles, la première liste revient sur **Inférieur à** : choisissez à nouveau la bonne comparaison avant d'enregistrer.
2. Pour la supprimer, cliquez sur la corbeille (**Supprimer cette condition**) et confirmez.

La corbeille n'apparaît que lorsque la liste compte plusieurs conditions, car un code garde toujours au moins une condition. La ligne **Utilisable sans conditions** reste dans la liste après l'ajout des autres. Comme elle est toujours vraie, elle ne change rien.

## Le résultat

La liste du bloc **Conditions d'utilisation** montre chaque condition en une phrase, par exemple « Si le total du panier est Supérieur ou égal à 100 EUR » puis « Si le pays de livraison Dans France métropolitaine ».

![Liste des conditions du code PANIER100](../../../assets/captures/fr/marketing/coupon-conditions/result.png)
