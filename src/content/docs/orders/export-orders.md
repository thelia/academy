---
title: Exporter ses commandes
description: Télécharger vos commandes, leurs lignes d'articles ou vos retours sur une période, dans un fichier à ouvrir dans un tableur.
sidebar:
  order: 75
thelia: '3.5.0'
verified: 2026-12-11
sources:
  - capture:orders/export-orders
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:384
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:389
  - thelia-templates/default-twig:export/list.html.twig:19
  - thelia-templates/default-twig:export/list.html.twig:36
  - thelia-templates/default-twig:export/list.html.twig:45
  - thelia-templates/default-twig:export/edit.html.twig:43
  - thelia-templates/default-twig:export/edit.html.twig:50
  - thelia-templates/default-twig:export/edit.html.twig:72
  - thelia-templates/default-twig:export/edit.html.twig:81
  - thelia-templates/default-twig:export/edit.html.twig:93
  - thelia-templates/default-twig:export/edit.html.twig:136
  - thelia-templates/default-twig:export/job.html.twig:30
  - thelia-templates/default-twig:export/job.html.twig:38
  - thelia-templates/default-twig:export/job.html.twig:45
  - thelia-templates/default-twig:src/Controller/DataTransferListController.php:47
  - thelia-templates/default-twig:src/Controller/DataTransferListController.php:55
  - thelia-templates/default-twig:src/Controller/ExportController.php:67
  - thelia-templates/default-twig:src/Controller/ExportController.php:82
  - thelia-templates/default-twig:src/Service/Admin/DataTransferLaunchInputReader.php:64
  - thelia-templates/default-twig:src/Service/Admin/ExportLaunchAction.php:70
  - thelia-templates/default-twig:src/Service/Admin/ExportLaunchAction.php:77
  - thelia-templates/default-twig:src/Service/Admin/ExportLaunchAction.php:80
  - thelia-templates/default-twig:src/Service/Admin/ExportAccess.php:57
  - thelia-templates/default-twig:src/Repository/DataTransferRepository.php:62
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/DuePaymentsExport.php:64
  - thelia-templates/default-twig:order/detail.html.twig:381
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:734
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:1057
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:1221
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:1238
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:1373
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:1810
  - thelia/thelia:core/lib/Thelia/Config/Resources/export.xml:20
  - thelia/thelia:core/lib/Thelia/Config/Resources/export.xml:110
  - thelia/thelia:core/lib/Thelia/Config/Resources/export.xml:125
  - thelia/thelia:core/lib/Thelia/Config/Resources/export.xml:140
  - thelia/thelia:core/lib/Thelia/Config/Resources/export.xml:155
  - thelia/thelia:core/lib/Thelia/Config/Resources/export.xml:185
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/OrderExport.php:36
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/OrderExport.php:39
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/OrderExport.php:209
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/OrderExport.php:289
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/OrderLineExport.php:34
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/OrderLineExport.php:41
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/OrderReturnExport.php:38
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/OrderReturnExport.php:41
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/OrderReturnExport.php:68
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/OrderReturnExport.php:128
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/ExportPeriod.php:56
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/ExportPeriod.php:87
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/JsonFileAbstractExport.php:122
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/AbstractExport.php:243
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Job/RunExportJobHandler.php:164
  - thelia/thelia:core/lib/Thelia/Core/Serializer/Serializer/CSVSerializer.php:33
  - thelia/thelia:core/lib/Thelia/Core/Serializer/Serializer/CSVSerializer.php:47
  - thelia/thelia:core/lib/Thelia/Core/Serializer/Serializer/JSONSerializer.php:28
  - thelia/thelia:core/lib/Thelia/Core/Serializer/Serializer/XMLSerializer.php:46
  - thelia/thelia:core/lib/Thelia/Core/Serializer/Serializer/YAMLSerializer.php:29
  - thelia/thelia:core/lib/Thelia/Core/Serializer/Serializer/FECSerializer.php:45
  - thelia/thelia:core/lib/Thelia/Config/I18n/fr_FR.php:192
  - thelia/thelia:core/lib/Thelia/Config/I18n/fr_FR.php:535
---

Un export range vos commandes dans un fichier. Vous l'ouvrez dans un tableur (Excel, LibreOffice Calc) pour faire vos totaux, contrôler un mois ou le transmettre à votre comptable.

**Avant de commencer :** votre profil doit avoir le droit d'export, sinon l'entrée **Exporter** du menu n'apparaît pas. Pour les écritures comptables (journal des ventes, TVA), voir [Exporter les ventes pour la comptabilité](/orders/export-accounting/).

## Étape 1 : ouvrir la liste des exports

1. Dans le menu de gauche, cliquez sur **Outils**.
2. Cliquez sur **Exporter**.

![Menu Outils, entrée Exporter encadrée](../../../assets/captures/fr/orders/export-orders/menu.png)

La page **Exports disponibles** s'ouvre. Elle range les exports par carte : clients, produits, contenu, commandes, modules, rapports.

## Étape 2 : choisir l'export

Les exports de commandes sont dans la carte **Commandes**. Trois d'entre eux servent à suivre vos ventes :

- **Commandes complètes** : une ligne par commande, avec le client, les montants, la livraison, le paiement et les adresses.
- **Lignes de commande** : une ligne par article commandé, avec sa référence, sa quantité et son prix.
- **Retours** : une ligne par produit que le client a renvoyé.

![Carte Commandes, trois exports encadrés](../../../assets/captures/fr/orders/export-orders/list.png)

1. Repérez la ligne de l'export voulu.
2. Cliquez sur le bouton de téléchargement, à droite de la ligne.

Les noms des cartes, des exports et leurs descriptions s'affichent dans la langue par défaut de la boutique. Sur la capture, elle est en anglais : la carte s'appelle **Orders** et les exports **Full orders**, **Order lines**, **Returns**. Le numéro devant le nom dépend de votre installation.

Les autres lignes de la carte :

- **Journal des ventes** et **Récapitulatif des taxes** : pour la comptabilité, voir [Exporter les ventes pour la comptabilité](/orders/export-accounting/).
- **Échéancier** : les commandes restant à régler. Cette ligne n'est montrée qu'aux administrateurs qui peuvent voir les comptes clients.

## Étape 3 : choisir la période, le format et la langue

![Formulaire d'export, dates, format et langue](../../../assets/captures/fr/orders/export-orders/form.png)

1. Dans **Date de début**, choisissez l'année, puis le mois du premier mois à exporter. Exemple : 2026 et 01.
2. Dans **Date de fin**, choisissez l'année, puis le mois du dernier mois. Ce mois est compris en entier. Exemple : 2026 et 12.
3. Dans **Format de fichier**, choisissez **CSV (.csv)**. Un tableur sait l'ouvrir.
4. Dans **Langue**, gardez la langue proposée, ou choisissez celle des textes que vous voulez lire dans le fichier (statut, mode de livraison, pays).
5. Laissez **Compresser la sortie** désactivé pour recevoir le fichier tel quel. Activé, le formulaire propose un **Format d'archive** et le fichier arrive dans une archive.
6. Cliquez sur **Exporter**.

Les deux dates sont préremplies avec le mois en cours : sans changement, vous n'exportez que ce mois. Les années proposées vont de l'année en cours à cinq ans en arrière.

La période porte sur la date de la commande. Pour **Retours**, elle porte sur la date de la demande de retour.

Les autres formats, JSON, XML et YAML, servent à échanger avec d'autres logiciels : un tableur ne les lit pas bien.

## Étape 4 : récupérer le fichier

Sur une boutique réglée comme à l'installation, le fichier se télécharge dès que vous cliquez sur **Exporter**. Il se nomme `order.csv` pour les commandes complètes, `order_line.csv` pour les lignes de commande, `order_return.csv` pour les retours.

Si votre boutique traite les exports en tâche de fond, une page **Exporter :** suivie du nom de l'export s'ouvre à la place. Elle se recharge toute seule. Quand l'export est fini, un bouton **Télécharger** suivi du nom du fichier apparaît. Cette page est décrite à l'étape 7 de [Exporter les ventes pour la comptabilité](/orders/export-accounting/).

Si aucune commande ne correspond à la période, aucun fichier n'est créé. Le formulaire se rouvre avec le message **No data found for your export.** (ce message n'est pas traduit). Élargissez les dates et recommencez.

## Étape 5 : lire le fichier

La première ligne du fichier donne le nom de chaque colonne. Ces noms sont en anglais, même si vous avez choisi le français, sauf pour **Retours**.

Dans un fichier CSV, les colonnes sont séparées par des virgules. Si votre tableur affiche tout dans une seule colonne, utilisez sa fonction d'import de texte et indiquez la virgule comme séparateur.

Le fichier contient les noms, adresses et téléphones de vos clients : gardez-le dans un endroit privé.

### Commandes complètes

Une ligne par commande, les plus récentes d'abord. Toutes les commandes de la période y sont, payées ou non, annulées comprises : filtrez la colonne `status` dans le tableur pour ne garder que celles que vous voulez.

- `ref`, `date`, `customer_ref`, `status`, `currency` : la référence de la commande (par exemple `ORD000000000009`), sa date et son heure, la référence du client, son statut (**Payée**, **Non payée**...) et la devise.
- `total_excluding_taxes` : le total des articles hors taxes.
- `total_taxes` : le montant des taxes (la TVA) sur les articles, port non compris.
- `total_taxed_price` : le total des articles toutes taxes comprises, port et remise non compris.
- `discount` : la remise accordée sur la commande. `coupons` donne les codes promo utilisés.
- `shipping_cost` : les frais de port. `shipping_tax` et `shipping_tax_rule_title` : la taxe sur le port.
- `total_including_taxes` : ce que le client doit payer, soit les articles toutes taxes comprises plus le port, moins la remise.
- `delivery_module`, `payment_module` : le mode de livraison et le mode de paiement choisis. `delivery_ref` : la référence de livraison, c'est-à-dire le numéro de suivi quand vous l'avez saisi sur la commande.
- `invoice_ref` : le numéro de facture, vide tant que la commande n'en a pas.
- `tax` : le libellé des taxes appliquées.
- Les colonnes qui commencent par `delivery_` et `invoice_` donnent l'adresse de livraison et l'adresse de facturation : civilité, société, prénom, nom, adresse, code postal, ville, pays, téléphone.

Chaque commande est écrite dans sa propre devise, indiquée dans `currency`. Ne faites pas la somme de commandes en devises différentes.

### Lignes de commande

Une ligne par article commandé. Les codes de l'article sont ceux du jour de la commande : un code corrigé depuis dans le catalogue ne change pas ce fichier.

- `order_ref`, `date`, `invoice_ref` : la commande, sa date et son numéro de facture.
- `line_type` : le type de ligne. `product` désigne un produit.
- `product_ref`, `combination_ref`, `title` : la référence du produit, la référence de la combinaison achetée (la variante, par exemple le T-shirt en taille M) et le nom de l'article.
- `gtin` : le code-barres de l'article. `mpn` : la référence donnée par le fabricant.
- `quantity`, `unit` : la quantité, et son unité pour un produit vendu à la mesure (kg, par exemple).
- `unit_price_excluding_taxes`, `currency` : le prix d'une unité hors taxes et la devise.

### Retours

Une ligne par produit retourné, les demandes les plus récentes d'abord. Les noms de colonnes suivent la langue choisie : en français, **Date**, **Commande**, **Produit**, **Déclinaison**, **Ref**, **Motif**, **Type**, **Échange souhaité**, **Validation** et **Commentaire**.

- **Motif** : le motif choisi par le client, ou ses propres mots s'il n'en a choisi aucun.
- **Type** : la solution demandée, `refund` (remboursement), `credit` (avoir) ou `exchange` (échange). **Échange souhaité** n'est rempli que pour un échange.
- **Validation** : `1` quand le retour est soldé, `0` sinon.

## Le résultat

Vous avez un fichier de vos commandes, de leurs articles ou de vos retours sur la période choisie, prêt à ouvrir dans un tableur. Pour le recevoir à date fixe par e-mail, voir [Programmer l'envoi de rapports par e-mail](/orders/schedule-email-reports/).
