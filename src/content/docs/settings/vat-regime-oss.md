---
title: Choisir son régime de TVA et suivre le seuil du guichet unique
description: Dire à Thelia comment taxer les particuliers des autres pays de l'Union européenne, surveiller le seuil de 10 000 € et relever la TVA par pays pour la déclaration.
sidebar:
  order: 11
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:settings/vat-regime-oss
  - thelia/thelia:docs/one-stop-shop.md
  - thelia-templates/default-twig:src/Form/Configuration/ConfigStoreType.php:321
  - thelia-templates/default-twig:src/Form/Configuration/ConfigStoreType.php:333
  - thelia-templates/default-twig:src/Form/Configuration/ConfigStoreType.php:507
  - thelia-templates/default-twig:configuration/store/index.html.twig:61
  - thelia-templates/default-twig:configuration/index.html.twig:50
  - thelia-templates/default-twig:configuration/one-stop-shop/index.html.twig:47
  - thelia-templates/default-twig:configuration/one-stop-shop/index.html.twig:64
  - thelia-templates/default-twig:configuration/one-stop-shop/index.html.twig:115
  - thelia-templates/default-twig:configuration/one-stop-shop/index.html.twig:150
  - thelia-templates/default-twig:src/Controller/Configuration/OneStopShopController.php
  - thelia-templates/default-twig:src/Service/Taxation/OneStopShopScreen.php:69
  - thelia-templates/default-twig:src/Service/Taxation/OneStopShopThresholdCache.php:32
  - thelia-templates/default-twig:src/UiComponents/OneStopShopNotice/OneStopShopNotice.php:45
  - thelia/thelia:core/lib/Thelia/Domain/Taxation/OneStopShop/OneStopShopThreshold.php:31
  - thelia/thelia:docs/one-stop-shop.md:1
---

Une boutique établie dans l'Union européenne qui vend à des particuliers d'un autre pays de l'Union choisit comment les taxer. Ce tutoriel explique les trois régimes, le suivi du seuil de ventes et la lecture de la TVA par pays pour votre déclaration.

**Avant de commencer :** il vous faut un compte administrateur avec le droit sur les taxes, et le pays de votre boutique doit être renseigné (voir [Renseigner les informations de sa boutique](/getting-started/store-info/)). Les règles de taxes sont décrites dans [Régler la TVA](/settings/tax-rules/).

## Les trois régimes

Un particulier est un client qui n'achète pas pour son activité professionnelle. Le seuil de 10 000 € par an s'applique à l'ensemble de vos ventes hors taxes aux particuliers des autres pays de l'Union.

- **Règles de taxe par pays** : le fonctionnement des versions précédentes. Chaque ligne est taxée par les règles de taxe de son pays de livraison. C'est le réglage d'origine, donc rien ne change tant que vous n'en choisissez pas un autre.
- **National** : sous le seuil, vous facturez la TVA de votre pays, même à un client d'un autre pays de l'Union.
- **Guichet unique (OSS)** : au-dessus du seuil, ou si vous le préférez, vous facturez la TVA du pays du client. Vous la déclarez en une fois, auprès de votre service des impôts, par le guichet unique (en anglais *One-Stop Shop*, OSS).

Pour un produit qui n'est pas expédié, comme un fichier à télécharger, les régimes **National** et **Guichet unique (OSS)** regardent l'adresse de facturation à la place de l'adresse de livraison.

Dans les trois cas, une vente hors de l'Union garde le pays de destination, et une vente dans votre propre pays garde la TVA de votre pays.

## Étape 1 : choisir le régime

1. Dans le menu de gauche, cliquez sur **Configuration**.
2. Dans le groupe **Votre boutique**, cliquez sur **Informations de la boutique**.
3. Vérifiez que **Pays**, dans le bloc d'adresse, est bien celui de votre boutique.
4. Dans **Régime de TVA des particuliers des autres États membres**, choisissez le régime.
5. Dans **Seuil annuel des ventes aux particuliers des autres États membres, hors TVA**, vérifiez le montant. La valeur d'origine est `10000`, dans la devise de la boutique.
6. Cliquez sur **Enregistrer**.

![Le régime de TVA et le seuil dans les informations de la boutique](../../../assets/captures/fr/settings/vat-regime-oss/store-regime.png)

Choisir un régime dans Thelia ne déclare rien à l'administration. L'inscription au guichet unique se fait à part, dans votre espace professionnel sur impots.gouv.fr. Le réglage change en revanche la TVA des prochaines commandes. Les commandes déjà passées gardent le taux et le pays qui les ont taxées.

Si le pays de la boutique n'est pas dans l'Union, **National** et **Guichet unique (OSS)** sont refusés et l'erreur s'affiche sous le champ.

Si votre boutique est hors de la zone euro, saisissez dans le seuil l'équivalent de 10 000 €, car Thelia lit le montant dans la devise de la boutique et ne le convertit pas.

## Étape 2 : donner une taxe à chaque pays (guichet unique)

Sous le guichet unique, un client d'un pays pour lequel votre règle de taxe ne contient aucune taxe ne paie aucune TVA. Thelia vous prévient sur l'écran du guichet unique.

1. Dans **Configuration**, groupe **Taxes et comptabilité**, cliquez sur **Guichet unique OSS**.
2. Lisez le cadre rouge, qui liste, règle par règle, les pays de l'Union sans taxe.
3. Ouvrez chaque règle dans **Règles de taxes** et ajoutez au pays concerné la taxe au taux de ce pays.

![Les pays sans taxe, dans une règle](../../../assets/captures/fr/settings/vat-regime-oss/uncovered.png)

Le cadre disparaît quand chaque règle couvre tous les autres pays de l'Union.

## Étape 3 : suivre le seuil

Le cadre **Seuil** de l'écran **Guichet unique OSS** compare vos ventes de l'année aux particuliers des autres États membres au seuil.

![Le seuil de l'année, ses ventes et ce qu'il reste](../../../assets/captures/fr/settings/vat-regime-oss/threshold.png)

Le badge dit où vous en êtes : **Sous le seuil**, **Seuil approché** à partir de 80 % du seuil, **Seuil franchi** au-delà. Thelia compte les factures de l'année civile, moins les avoirs, hors TVA et port compris. La date de facture est celle du paiement de la commande. Les ventes exonérées à des professionnels ne comptent pas.

Le seuil vaut pour l'année en cours et la précédente. Si vous l'avez franchi l'an dernier, le badge reste donc sur **Seuil franchi** jusqu'à la fin de cette année.

Franchir le seuil ne change aucune TVA, car le régime reste celui que vous avez choisi. C'est à vous de passer au guichet unique.

Tant que le seuil est approché ou franchi et que vous n'êtes pas sous le guichet unique, l'accueil du back-office affiche un avertissement, avec un bouton vers l'écran. Seuls les administrateurs qui ont le droit sur les taxes le voient. Les ventes de l'année sont recalculées toutes les dix minutes au plus, et dès qu'une commande change de statut.

![L'avertissement de l'accueil](../../../assets/captures/fr/settings/vat-regime-oss/home-notice.png)

## Étape 4 : lire la TVA par pays

Le cadre **TVA par pays de taxation** donne la TVA d'une période pour chaque pays et chaque taux.

1. Choisissez un trimestre avec les boutons **2026 Q4**, **2026 Q3**… À l'ouverture, l'écran affiche le dernier trimestre terminé. Pour une autre période, saisissez **De** et **À**, puis cliquez sur **Appliquer**.
2. Lisez le tableau. La colonne **Vente** dit de quoi il s'agit : **Nationale**, **Autre État membre** ou **Exonérée, autoliquidation**.
3. Cliquez sur **Exporter en CSV** pour obtenir le même tableau dans un fichier.

![La TVA du trimestre par pays](../../../assets/captures/fr/settings/vat-regime-oss/vat-by-country.png)

Les lignes **Autre État membre** sont celles que vous déclarez au guichet unique. Leur total est repris dans la ligne **Autres États membres**. La ligne **Toutes les ventes de la période** s'accorde, au centime, avec le journal des ventes de la même période.

Une commande passée avant la 3.5.0 n'a pas gardé son pays de taxation. Thelia lui donne donc son pays de livraison, la compte dans la colonne **Reconstituées** et l'indique dans un cadre bleu.

## Ce qui n'est pas géré

- **Un avoir** est classé en un seul bloc dans le pays de taxation de sa commande, même s'il ne rembourse qu'une partie des lignes.
- **Le seuil** n'est pas converti en euros pour une boutique hors zone euro (voir l'étape 1).

## Le résultat

Votre boutique taxe les particuliers des autres pays de l'Union selon le régime choisi. L'écran **Guichet unique OSS** vous dit où vous en êtes du seuil et vous donne, pour chaque trimestre, la TVA par pays à déclarer.
