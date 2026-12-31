---
title: Suivre sa marge et fixer ses prix de vente
description: Lire la marge d'une combinaison, d'une commande et d'une période, puis fixer un prix de vente à partir de son coût, pour une combinaison ou pour plusieurs produits d'un coup.
sidebar:
  order: 400
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:purchasing/follow-margin
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:302
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:317
  - thelia-templates/default-twig:catalog/product/list.html.twig:257
  - thelia-templates/default-twig:catalog/product/price_from_cost_preview.html.twig:65
  - thelia-templates/default-twig:catalog/product/price_from_cost_preview.html.twig:74
  - thelia-templates/default-twig:catalog/product/price_from_cost_preview.html.twig:92
  - thelia-templates/default-twig:order/_margin_card.html.twig:6
  - thelia-templates/default-twig:reports/margin.html.twig:40
  - thelia-templates/default-twig:reports/margin.html.twig:63
  - thelia-templates/default-twig:reports/margin.html.twig:84
  - thelia-templates/default-twig:reports/margin.html.twig:119
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Cost/ReferenceCostProvider.php:27
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Margin/Margin.php:20
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Margin/MarginCalculator.php:34
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Margin/MarginCalculator.php:55
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Margin/MarginCalculator.php:111
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Margin/PriceFromCost.php:21
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Margin/BulkPriceFromCost.php:34
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Margin/BulkPriceFromCost.php:37
  - thelia/thelia:core/lib/Thelia/Core/Security/Resource/AdminResources.php:134
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/SupplierOrder/SupplierOrderReceiver.php:418
---

La marge est ce qu'il vous reste d'une vente une fois le produit payé à votre fournisseur. La boutique la calcule pour une combinaison, pour une commande et pour une période, et elle vous aide à fixer un prix à partir de ce que le produit vous coûte.

Par exemple, le canapé Nigel vous coûte 380 € HT et se vend 638 € HT.

**Avant de commencer :** vos fournisseurs et leurs prix d'achat sont saisis. Voir [Créer ses fournisseurs et les rattacher à ses produits](/purchasing/create-suppliers/). Les prix d'achat et les marges ne s'affichent qu'aux profils qui ont le droit correspondant (voir [Créer un profil d'administration](/settings/admin-profiles/)).

## Ce que la boutique appelle marge

Tout est hors taxes (HT), dans la devise de la boutique.

- Le **coût** d'une combinaison est son prix d'achat. À défaut, c'est le prix chez son fournisseur principal, converti dans la devise de la boutique si besoin. La réception d'une commande fournisseur peut recalculer le prix d'achat en coût moyen, comme l'explique [Commander à un fournisseur et réceptionner la marchandise](/purchasing/order-from-supplier/). Sans prix d'achat ni prix fournisseur, le coût est inconnu et aucune marge n'est calculée. La boutique ne prend jamais un coût inconnu pour un coût de zéro.
- La **marge** est le prix moins le coût : 638 € moins 380 € donnent 258 €.
- Le **taux de marque** est la marge divisée par le prix : 258 sur 638 donnent 40,44 %.
- Le **coefficient** est le prix divisé par le coût : 638 sur 380 donnent 1,68.

## Étape 1 : lire la marge d'une combinaison

1. Ouvrez le produit, par exemple Nigel, puis cliquez sur l'onglet **Prix et stock**.
2. Regardez sous le prix d'une combinaison.

![Prix d'une combinaison, avec dessous la marge, le taux de marque et le coefficient](../../../assets/captures/fr/purchasing/follow-margin/product-margin.png)

La ligne sous le prix donne la marge, le **Taux de marque** et le **Coefficient**. Elle se recalcule quand vous tapez un autre prix, avant même d'enregistrer.

## Étape 2 : fixer le prix d'une combinaison depuis son coût

Sous le prix, le sélecteur et le champ **Depuis le coût** calculent le prix à votre place.

1. Dans le sélecteur, choisissez **Coefficient** ou **Taux de marque (%)**.
2. Saisissez la valeur dans le champ, par exemple 40 pour un taux de marque de 40 %.
3. Le prix hors taxes se remplit. Vérifiez-le, puis cliquez sur **Enregistrer les modifications**. Rien n'est enregistré avant.

![Champ Depuis le coût : taux de marque de 40 % saisi, le prix se recalcule](../../../assets/captures/fr/purchasing/follow-margin/price-from-cost.png)

Avec un coût de 380 € et un taux de marque de 40 %, le prix est de 633,33 €, soit le coût divisé par 0,6. Avec un coefficient de 1,8, il serait de 684 €, soit le coût multiplié par 1,8. Le prix est arrondi au centime.

Si le prix saisi est sous le coût, l'écran affiche **Prix sous le coût. La revente à perte est encadrée par la loi en France.** Le prix s'enregistre quand même, car l'écran avertit sans bloquer.

## Étape 3 : fixer les prix de plusieurs produits d'un coup

1. Dans le menu de gauche, cliquez sur **Catalogue**, puis sur **Produits**.
2. Cochez les produits concernés.
3. Dans la liste d'actions groupées, choisissez **Fixer le prix depuis le coût**.
4. Dans **Cible**, choisissez **Coefficient** ou **Taux de marque (%)**.
5. Saisissez la **Valeur**, par exemple 1.8.
6. Cliquez sur **Aperçu des prix**.

![Fenêtre Fixer le prix depuis le coût, avec la cible et la valeur](../../../assets/captures/fr/purchasing/follow-margin/bulk.png)

Un aperçu s'affiche avec, pour chaque combinaison, le **Coût HT**, le **Prix actuel** et le **Nouveau prix**. Rien n'est écrit tant que vous n'avez pas validé.

![Aperçu des prix : coût, prix actuel et nouveau prix de chaque combinaison](../../../assets/captures/fr/purchasing/follow-margin/preview.png)

7. Relisez l'aperçu. Une colonne **Attention** signale les prix qui passent sous le coût.
8. Cliquez sur **Appliquer** avec le nombre de prix, par exemple **Appliquer 6 prix**.

Seuls les prix dans la devise de la boutique changent, et les prix promotionnels ne sont jamais touchés. Une combinaison dont le coût est inconnu ou égal à zéro est laissée de côté, comme un pack dont le prix est calculé depuis ses composants. L'aperçu les liste à part avec la raison.

Les prix s'écrivent tous ensemble, et si l'un est refusé, aucun ne change.

## Étape 4 : lire la marge d'une commande

Sur la page d'une commande, le bloc **Marge** donne ce que la commande vous a rapporté.

![Bloc Marge d'une commande : produits HT, coût, marge, taux de marque et coefficient](../../../assets/captures/fr/purchasing/follow-margin/order-margin.png)

Le bloc compte les produits, remises déduites, sans les frais de port, et retire ce qui a été remboursé. Le coût est celui qui était en vigueur quand la commande a été passée, pas celui d'aujourd'hui. Changer un prix d'achat ne modifie donc pas les marges passées.

Une ligne sans coût connu est exclue de la marge et comptée à part, avec un message du type **1 ligne(s) sans coût connu, exclue(s) de la marge**. Si aucune ligne n'a de coût, le bloc indique **Coût inconnu : aucune marge ne peut être calculée pour cette commande.** Pour une commande non payée, le bloc précise **Commande non payée : marge indicative**.

## Étape 5 : suivre la marge sur une période

1. Dans le menu de gauche, cliquez sur **Statistiques**, puis sur **Marges**.
2. Choisissez la période avec les boutons (**30 jours**, **Cette année**…) ou avec les champs **De** et **à**, puis cliquez sur **Appliquer**.
3. Choisissez le regroupement : **Par produit**, **Par catégorie** ou **Par fournisseur principal**.

![Rapport Marges : marge, taux de marque et chiffre d'affaires, par catégorie](../../../assets/captures/fr/purchasing/follow-margin/report.png)

En haut s'affichent la **Marge HT**, le **Taux de marque** et le **Chiffre d'affaires HT avec coût connu**. Le **Chiffre d'affaires sans coût connu** montre la part des ventes dont la marge n'est pas calculable, et plus il est petit, plus le rapport est fiable. Le tableau donne, par ligne, la quantité, le chiffre d'affaires, le coût, la marge, le taux de marque et le coefficient.

Seules les commandes payées comptent. Le bouton **Exporter** télécharge les marges de la période en fichier CSV.

## Le résultat

Vous voyez la marge de chaque combinaison à côté de son prix, celle de chaque commande, et celle de votre activité par produit, catégorie ou fournisseur. Vos prix se fixent depuis le coût, avec un aperçu avant tout changement.
