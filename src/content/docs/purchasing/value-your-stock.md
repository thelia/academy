---
title: Valoriser son stock et mesurer sa rotation
description: Lire les trois rapports Stock (valorisation, rotation, stock dormant), saisir le prix d'achat qui les alimente, exporter les chiffres ou les recevoir par e-mail.
sidebar:
  order: 600
thelia: '3.5.0'
verified: 2026-12-22
sources:
  - capture:purchasing/value-your-stock
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:394
  - thelia-templates/default-twig:src/Service/Report/StockReportProvider.php:57
  - thelia-templates/default-twig:src/Service/Report/StockReportProvider.php:97
  - thelia-templates/default-twig:src/Controller/ReportsController.php:173
  - thelia-templates/default-twig:src/Controller/ReportsController.php:190
  - thelia-templates/default-twig:reports/stock.html.twig:48
  - thelia-templates/default-twig:reports/stock.html.twig:58
  - thelia-templates/default-twig:reports/stock.html.twig:67
  - thelia-templates/default-twig:reports/stock.html.twig:104
  - thelia-templates/default-twig:reports/stock.html.twig:140
  - thelia-templates/default-twig:reports/stock.html.twig:164
  - thelia-templates/default-twig:catalog/product/_combination_stock_fields.html.twig:33
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:327
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:330
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/AbstractStockReportExport.php:40
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/AbstractStockReportExport.php:42
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/AbstractStockReportExport.php:54
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/StockValuationExport.php:51
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/StockRotationExport.php:26
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/DormantStockExport.php:32
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/DormantStockExport.php:88
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Cost/ReferenceCostProvider.php:98
  - thelia/thelia:core/lib/Thelia/Domain/Reporting/Mailing/ReportMailer.php:95
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/ExportHandler.php:210
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/SupplierOrder/SupplierOrderReceiver.php:418
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/SupplierOrder/SupplierOrderReceiver.php:502
---

Les trois rapports **Stock** disent ce que votre stock vaut, à quelle vitesse il tourne et ce qui ne se vend plus. Vous décidez où commander moins et quoi écouler.

Par exemple, une boutique qui garde 50 exemplaires d'une référence sans en vendre aucun depuis six mois la retrouve dans **Stock dormant**, avec l'argent qu'elle immobilise.

**Avant de commencer :** pour valoriser au coût d'achat, il faut un coût connu et le droit de voir les prix d'achat et les marges. Voir l'étape 5. Sans coût, le rapport reste utilisable : il valorise au prix de vente.

## Étape 1 : ouvrir les rapports

1. Dans le menu de gauche, cliquez sur **Statistiques**, puis sur **Stock**.

Quatre onglets se partagent l'écran : **Valorisation**, **Rotation**, **Stock dormant** et **Surstock**, ce dernier détaillé dans [Repérer les articles en surstock](/purchasing/spot-overstock/). Chaque ligne est une déclinaison, c'est-à-dire une variante du produit, par exemple une couleur. Les produits virtuels n'y figurent pas, faute de stock. Les listes se lisent par pages de 25 lignes.

## Étape 2 : lire la valorisation

![Onglet Valorisation : valeur totale du stock et valeur de chaque déclinaison](../../../assets/captures/fr/purchasing/value-your-stock/valuation.png)

L'onglet **Valorisation** donne la **Valeur totale du stock**, puis la liste des déclinaisons en stock, la plus grosse valeur en tête. Une déclinaison à zéro n'y est pas.

Les colonnes :

- **Stock** : la quantité disponible.
- **Valeur unitaire** : le coût de la déclinaison, ou à défaut son prix de vente hors taxes. Dessous, **Coût** ou **Prix de vente HT** dit lequel a servi.
- **Valeur** : la quantité multipliée par la valeur unitaire.

Deux boutons choisissent la méthode :

- **Coût, sinon prix de vente** : c'est la méthode de départ.
- **Prix de vente HT** : le coût est ignoré.

Le coût d'une déclinaison est son prix d'achat. À défaut, c'est le prix de son fournisseur principal. Si aucun n'est connu, la boutique n'invente rien : elle prend le prix de vente, et une déclinaison sans coût ni prix n'a pas de valeur affichée, jamais zéro.

Dans la capture, la déclinaison PROD024-3 vaut 45 pièces à 845,53 € de coût, soit 38 048,85 €. Les trois lignes du dessus n'ont pas de coût : elles sont au prix de vente.

Un total qui mélange coûts et prix de vente n'est pas une valeur comptable : l'écran le dit. La valeur utilise aussi le coût d'aujourd'hui, pas celui d'il y a un an.

## Étape 3 : mesurer la rotation

![Onglet Rotation : quantité vendue et rotation estimée de chaque déclinaison](../../../assets/captures/fr/purchasing/value-your-stock/rotation.png)

1. Cliquez sur l'onglet **Rotation**.
2. Choisissez la période avec les boutons (**Aujourd'hui**, **7 jours**, **30 jours**, **90 jours**, **Ce mois-ci**, **Cette année**) ou avec les dates **De** et **à**, puis **Appliquer**.

La rotation est la quantité vendue divisée par le stock moyen de la période. Elle dit combien de fois le stock s'est renouvelé : 0,35 veut dire un peu plus d'un tiers du stock écoulé.

Le stock moyen est une **estimation** : le stock d'aujourd'hui plus la moitié des ventes de la période. La boutique ne garde pas le niveau de stock jour par jour.

Seules les commandes **payées, en traitement ou expédiées** comptent. Une déclinaison sans vente reste listée avec une rotation de 0, sauf si son stock est vide aussi.

La liste part des plus lentes. Cliquez sur **Rotation (estimation)** pour inverser l'ordre.

## Étape 4 : repérer le stock dormant

![Onglet Stock dormant : déclinaisons sans vente depuis 180 jours](../../../assets/captures/fr/purchasing/value-your-stock/dormant.png)

1. Cliquez sur l'onglet **Stock dormant**.
2. Dans **Jours sans vente**, saisissez le nombre de jours, de 1 à 3 650, puis cliquez sur **Appliquer**.

L'onglet liste les déclinaisons sans aucune vente depuis ce nombre de jours, le plus gros stock en tête. Le rapport s'ouvre sur 180 jours. Une déclinaison à stock vide est listée aussi. Une durée hors limites est refusée : l'écran le dit et applique 180 jours.

Dans la capture, PROD006-4 compte 50 pièces à 357,28 € de coût, soit 17 864,00 € immobilisés.

Les mêmes boutons **Coût, sinon prix de vente** et **Prix de vente HT** valorisent le stock qui reste. Les ventes se comptent comme pour la rotation : commandes payées, en traitement ou expédiées.

## Étape 5 : saisir le prix d'achat d'une déclinaison

1. Ouvrez le produit, puis l'onglet **Combinaisons**.
2. Sur la ligne de la déclinaison, cliquez sur **Voir les autres champs**.
3. Dans **Coût propre HT**, saisissez ce que vous coûte une unité, hors taxes, dans la devise de la boutique.
4. Enregistrez.

![Champ Coût propre HT d'une déclinaison](../../../assets/captures/fr/purchasing/value-your-stock/purchase-price.png)

Laissé vide, ce champ veut dire que le coût est le prix du fournisseur principal. Il ne s'affiche que si vous avez le droit de voir les prix d'achat, et ne se modifie qu'avec le droit de les écrire. Le prix d'achat n'apparaît jamais sur la boutique.

Il est aussi recalculé à la réception d'une commande fournisseur. Dans le bloc **Réception**, la case **Recalculer le coût moyen** est cochée au départ : le prix d'achat devient la moyenne de votre stock et de ce qui arrive. Décochez-la pour le garder tel quel. La case n'est proposée qu'avec le droit sur les prix d'achat. Voir [Commander à un fournisseur et réceptionner la marchandise](/purchasing/order-from-supplier/).

## Étape 6 : exporter ou programmer l'envoi

1. Cliquez sur **Exporter**, en haut à droite de l'onglet.

Vous recevez un fichier CSV avec les lignes de l'onglet affiché : pour la rotation, la période choisie ; pour le stock dormant, le nombre de jours saisi. Les fichiers de valorisation et de stock dormant donnent deux valeurs : au coût sinon au prix de vente, et au prix de vente.

Pour recevoir un rapport chaque semaine, créez un rapport programmé : dans **Statistiques**, **Rapports programmés**, **Nouveau rapport**, puis choisissez **Valorisation du stock**, **Rotation du stock** ou **Stock dormant** dans **Export**. Voir [Programmer l'envoi de rapports par e-mail](/orders/schedule-email-reports/).

Un rapport programmé de stock dormant n'a pas de réglage de durée : il prend toujours 180 jours.

## Ce que le droit sur les prix d'achat change

Sans le droit de voir les prix d'achat et les marges :

- l'écran valorise le stock au prix de vente HT, sans bouton de méthode ;
- le fichier exporté n'a plus les colonnes de coût et de valeur au coût ;
- le fichier de valorisation est trié par valeur au prix de vente, pour que l'ordre ne trahisse pas les coûts.

Un rapport reçu par e-mail n'a jamais ces colonnes, quel que soit le droit de son auteur.

## Le résultat

Vous voyez ce que votre stock vaut, ce qui tourne vite ou lentement et ce qui dort. Les chiffres sont des repères de gestion, pas une valeur comptable.
