---
title: Offrir des produits (X achetés, Y offerts)
description: Créer un code promo qui offre des articles, en entier ou avec une remise, quand le panier en contient un certain nombre, par exemple 3 chaises achetées et 1 offerte.
sidebar:
  order: 30
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:marketing/buy-x-get-y
  - thelia-templates/default-twig:coupon/type-fragments/buy-x-get-y.html.twig:30
  - thelia-templates/default-twig:coupon/type-fragments/buy-x-get-y.html.twig:96
  - thelia-templates/default-twig:coupon/type-fragments/buy-x-get-y.html.twig:132
  - thelia-templates/default-twig:coupon/type-fragments/buy-x-get-y.html.twig:179
  - thelia-templates/default-twig:src/Service/Coupon/CouponInputsRenderer.php:352
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/Type/BuyXGetY.php:155
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/Type/BuyXGetY.php:185
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/Type/BuyXGetY.php:192
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/Type/BuyXGetY.php:246
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/Type/BuyXGetY.php:250
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/Type/BuyXGetY.php:408
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/Type/BuyXGetY.php:462
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/Type/BuyXGetY.php:608
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/Type/BuyXGetY.php:611
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/Service/OfferedCartLineService.php:54
  - thelia/thelia:core/lib/Thelia/Config/I18n/fr_FR.php:993
---

Ce type de code promo offre des articles quand le client en met un certain nombre dans son panier, par exemple « pour 3 chaises achetées, 1 chaise offerte ». Il sert à vendre plus d'exemplaires du même produit ou à faire découvrir un autre produit.

**Avant de commencer :** vous savez créer un code promo, avec son code, son titre, ses dates et ses limites d'utilisation, comme dans [Créer un code promo](/marketing/create-coupon/). Cette page ne détaille que ce qui change avec ce type.

## Étape 1 : choisir le type « X achetés, Y offerts »

1. Dans le menu à gauche, cliquez sur **Prix et promotions**, puis sur **Codes promo**.
2. Cliquez sur **Créer un nouveau code promo**.
3. Dans **Type de code promo**, choisissez **X achetés, Y offerts**.

Le texte gris sous la liste résume le type, et trois blocs apparaissent sous **Paramètres du code promo**.

![Le type X achetés, Y offerts choisi](../../../assets/captures/fr/marketing/buy-x-get-y/type.png)

4. Remplissez **Code promo** et **Titre** comme pour un code classique, par exemple `CHAISES3POUR2` et `Chaises en hêtre : 3 achetées, 1 offerte`.

## Étape 2 : dire ce qui déclenche l'offre

Le premier bloc, **Lot déclencheur**, décrit ce que le client doit acheter. Un lot est le groupe d'articles qui déclenche l'offre. Si l'offre demande trois chaises, trois chaises forment un lot.

1. Dans **Ce qui déclenche l'offre**, choisissez ce qui compte pour former le lot :
   - **Un produit** : un seul produit, choisi dans **Produit déclencheur**.
   - **Une ou plusieurs catégories** : tous les produits des catégories choisies dans la liste qui apparaît. Gardez la touche Ctrl enfoncée pour en choisir plusieurs.
   - **Une sélection de produits** : les produits choisis dans la liste qui apparaît, avec la touche Ctrl enfoncée pour en choisir plusieurs.
   - **Tout le panier** : n'importe quel article.
2. Dans **Quantité nécessaire pour déclencher l'offre**, saisissez le nombre d'articles du lot, par exemple `3`.

Les noms de produits et de catégories des listes s'affichent dans la langue de votre administration.

L'offre se répète pour chaque lot complet. Avec une règle « 3 achetées, 1 offerte », un panier de 6 chaises donne 2 chaises offertes. Avec **Tout le panier**, l'offre ne s'applique qu'une seule fois, et la quantité devient le nombre minimum d'articles.

Les articles déjà offerts par une promotion ne comptent pas dans le lot. Les produits en promotion n'y comptent que si **S'applique aux produits en promotion** est coché.

## Étape 3 : dire ce qui est offert

Le deuxième bloc, **Ce qui est offert**, propose trois choix.

1. Choisissez ce qui est offert :
   - **Des articles des produits déclencheurs** : des articles pris dans le lot lui-même (3 chaises achetées, 1 de ces chaises offerte).
   - **Les articles les moins chers du lot** : même principe, sur un lot de plusieurs produits différents.
   - **Un autre produit** : un produit différent est ajouté au panier, par exemple un second article du catalogue pour 2 chaises achetées.
2. Dans **Quantité offerte par lot**, saisissez combien d'articles sont offerts pour chaque lot, par exemple `1`.

![Formulaire rempli : 3 chaises déclenchent 1 chaise offerte](../../../assets/captures/fr/marketing/buy-x-get-y/lot.png)

Dans les deux premiers cas, les articles offerts sont pris parmi ceux du lot, les moins chers d'abord. Le formulaire refuse donc une **Quantité offerte par lot** égale ou supérieure à la **Quantité nécessaire pour déclencher l'offre**, avec le message « La quantité offerte doit être inférieure à la quantité déclenchante quand l'offre est prise parmi les produits déclencheurs ».

## Étape 4 : offrir un autre produit

Avec **Un autre produit**, un champ **Produit offert** apparaît.

1. Dans **Produit offert**, choisissez le produit à offrir.
2. Réglez **Quantité offerte par lot**.

Ce produit est ajouté au panier du client automatiquement, et le client ne peut pas le modifier. Si le produit offert n'est plus en stock, il n'est pas ajouté.

## Étape 5 : régler la remise sur ce qui est offert

Le troisième bloc, **Remise appliquée à ce qui est offert**, dit si l'article est offert en entier ou seulement remisé.

1. Choisissez l'une des trois lignes :
   - **Gratuit** : l'article offert ne coûte rien.
   - **Remise en pourcentage** : saisissez dans **Valeur de la remise** un pourcentage supérieur à 0 et au plus égal à 100, par exemple `50` pour un article à moitié prix.
   - **Remise en montant** : saisissez dans **Valeur de la remise** un montant, retiré du prix de chaque article offert, sans jamais dépasser son prix. Ce montant se saisit dans la devise par défaut et il est converti au taux de la devise du panier.

![Un autre produit (Travis) à moitié prix pour 2 chaises achetées](../../../assets/captures/fr/marketing/buy-x-get-y/other-product.png)

Sous les trois blocs, un encadré gris reformule la règle en une phrase, par exemple « Pour 2 article(s) du produit sélectionné, 1 unité(s) du produit offert bénéficient de 50 % de remise. ». Relisez-la. Si elle ne dit pas ce que vous voulez, un champ est mal rempli.

## Étape 6 : régler le reste et enregistrer

Dates, limite d'utilisation, port offert et cumul avec les autres promotions se règlent comme pour un code classique. Voir [Créer un code promo](/marketing/create-coupon/) et [Choisir l'ordre et le cumul des promotions](/marketing/promotion-priority/).

1. Cliquez sur **Enregistrer** ou sur **Enregistrer et fermer**.
2. Si un champ est incomplet, un message l'indique, par exemple « Merci de choisir le produit offert ». Corrigez-le et enregistrez à nouveau.

## Le résultat

Le code apparaît dans la liste des codes promo avec le type **X achetés, Y offerts**. Un client qui saisit le code avec le nombre d'articles demandé dans son panier voit les articles offerts déduits du total.

![Le code CHAISES3POUR2 dans la liste des codes promo](../../../assets/captures/fr/marketing/buy-x-get-y/result.png)
