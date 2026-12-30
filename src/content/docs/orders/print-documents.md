---
title: Imprimer la facture et le bon de livraison
description: Afficher, imprimer ou télécharger en PDF la facture d'une commande et son bon de livraison.
sidebar:
  order: 50
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:orders/print-documents
  - thelia-templates/default-twig:order/detail.html.twig:64
  - thelia-templates/default-twig:order/detail.html.twig:72
  - thelia-templates/default-twig:order/detail.html.twig:85
  - thelia-templates/default-twig:src/Controller/Order/OrderController.php:168
  - thelia-templates/default-twig:src/Controller/Order/OrderController.php:459
  - thelia-templates/default-twig:src/Controller/Order/OrderController.php:465
  - thelia-templates/default-twig:src/Service/Pdf/OrderPdfRenderer.php:134
  - thelia-templates/default-twig:assets/controllers/bo-print-iframe_controller.js:9
  - thelia-templates/default-twig:src/Service/Order/OrderListRowPresenter.php:336
  - thelia-templates/default-twig:src/Service/Order/OrderListRowPresenter.php:422
  - thelia-templates/default-twig:src/Service/Order/OrderListRowPresenter.php:454
  - thelia-templates/default-twig:translations/messages.fr_FR.php:2655
  - thelia-templates/default-twig:translations/messages.fr_FR.php:2656
  - thelia-templates/default-twig:translations/messages.fr_FR.php:1759
  - thelia-templates/default-twig:translations/messages.fr_FR.php:1039
  - thelia-templates/default-twig:translations/messages.fr_FR.php:1042
  - thelia-templates/default-twig:translations/messages.fr_FR.php:1668
  - thelia-templates/default-twig:translations/messages.fr_FR.php:2162
  - thelia/thelia:core/lib/Thelia/Model/Order.php:149
  - thelia/thelia:core/lib/Thelia/Model/OrderStatus.php:76
  - thelia/thelia:core/lib/Thelia/Model/OrderStatus.php:36
  - thelia/thelia:core/lib/Thelia/Domain/Invoice/InvoiceRefAllocator.php:39
  - thelia/thelia:core/lib/Thelia/Domain/Invoice/InvoiceRefAllocator.php:75
  - thelia/thelia:core/lib/Thelia/Domain/Invoice/EventListener/AllocateInvoiceRefListener.php:53
  - thelia/thelia:setup/insert.sql:85
  - thelia/thelia:setup/update/sql/3.0.0-alpha1.sql:287
  - thelia-templates/pdf:invoice.html.twig:148
  - thelia-templates/pdf:invoice.html.twig:199
  - thelia-templates/pdf:invoice.html.twig:154
  - thelia-templates/pdf:delivery.html.twig:143
  - thelia-templates/pdf:delivery.html.twig:146
  - thelia-templates/pdf:delivery.html.twig:161
  - thelia-templates/pdf:translations/pdf.fr_FR.php:28
  - thelia/thelia:setup/update/sql/3.0.0-alpha1.sql:282
  - thelia/thelia:core/lib/Thelia/Domain/Order/Service/PickingSlipPdfService.php
  - thelia-templates/default-twig:order/list.html.twig
  - thelia-templates/pdf:preparation.html.twig
---

La facture est le document que vous remettez au client pour une commande payée. Le bon de livraison l'accompagne dans le colis. Ce tutoriel montre où les afficher, les imprimer et les enregistrer en PDF.

**Avant de commencer :** il vous faut une commande, voir [Suivre ses commandes](/orders/list-orders/). Pour la facture, la commande doit être payée.

## Étape 1 : ouvrir la commande

1. Dans le menu à gauche, cliquez sur **Commandes**, puis sur **Toutes les commandes**.
2. Cliquez sur la référence de la commande, par exemple **ORD000000000004**.

Les boutons se trouvent en haut de la page, sous le statut de la commande.

![Commande avec les boutons de documents](../../../assets/captures/fr/orders/print-documents/order.png)

## Étape 2 : afficher, imprimer ou télécharger la facture

Le groupe **Facture** contient trois boutons.

![Boutons de la facture](../../../assets/captures/fr/orders/print-documents/invoice.png)

1. Cliquez sur **Facture** pour ouvrir le PDF dans un nouvel onglet. L'info-bulle indique **Voir la facture PDF**.
2. Cliquez sur l'icône imprimante pour ouvrir la fenêtre d'impression de votre navigateur (**Imprimer la facture**).
3. Cliquez sur l'icône de téléchargement pour enregistrer le PDF sur votre ordinateur (**Télécharger la facture en PDF**). Le fichier se nomme `invoice-` suivi de la référence de la commande, par exemple `invoice-ORD000000000004.pdf`.

La facture porte la date de facturation, le numéro de facture, le numéro de client, et les adresses de livraison et de facturation.

## Étape 3 : afficher, imprimer ou télécharger le bon de livraison

Le groupe **Bon de livraison** fonctionne de la même façon.

![Boutons du bon de livraison](../../../assets/captures/fr/orders/print-documents/delivery.png)

1. Cliquez sur **Bon de livraison** pour ouvrir le PDF dans un nouvel onglet.
2. Cliquez sur l'icône imprimante pour l'imprimer.
3. Cliquez sur l'icône de téléchargement pour l'enregistrer. Le fichier se nomme `delivery-` suivi de la référence, par exemple `delivery-ORD000000000004.pdf`.

Le bon de livraison porte le numéro de commande, le numéro de client et les deux adresses, ainsi que la date de facturation si la commande a déjà été payée. Il est toujours disponible, que la commande soit payée ou non.

Les info-bulles de ces trois boutons sont **Voir le bon de livraison en PDF**, **Imprimer le bon de livraison** et **Télécharger le bon de livraison en PDF**.

## Étape 4 : imprimer le bon de préparation

Le bon de préparation sert à la personne qui prépare le colis. Pour chaque commande, il liste ce qu'il reste à expédier, avec la référence et la quantité de chaque produit, et le message pour le destinataire s'il y en a un. L'emplacement de rangement n'y figure que si un module de la boutique le fournit.

Pour une seule commande :

1. Sur la fiche de la commande, repérez le groupe **Bon de préparation**.
2. Cliquez sur **Bon de préparation** pour ouvrir le PDF, ou sur les icônes pour l'imprimer ou le télécharger.

Pour plusieurs commandes d'un coup, depuis la liste des commandes :

1. Cochez les commandes voulues.
2. Cliquez sur **Bon de préparation de la sélection**.

Vous pouvez aussi filtrer la liste, par exemple sur les commandes payées, puis cliquer sur le bouton **Bon de préparation des … commandes correspondant aux filtres**, au-dessus de la liste. Il prend toutes les commandes trouvées, pas seulement la page affichée.

Dans le PDF, chaque commande commence sur une nouvelle page. La page d'une commande déjà entièrement expédiée indique qu'il n'y a rien à préparer. Un PDF contient 50 commandes au plus. Au-delà, affinez le filtre ou cochez moins de commandes.

## Étape 5 : comprendre quand la facture est disponible

Le bouton **Facture** n'apparaît pas sur toutes les commandes. Il est affiché dans deux cas :

- la commande est **Payée**, en **Traitement**, **Envoyée** ou **Partiellement expédiée** ;
- ou elle a déjà une date de facture, par exemple parce qu'elle a été payée avant d'être remboursée.

Sur une commande **Non payée**, il n'y a que le bon de livraison.

![Commande non payée, sans bouton Facture](../../../assets/captures/fr/orders/print-documents/unpaid.png)

La date de facture est posée au moment où la commande passe pour la première fois à un statut payé. Une commande payée a donc toujours sa facture.

Le numéro de facture est attribué à ce moment-là, dans l'ordre : `2026-000001`, `2026-000002`, et ainsi de suite. Chaque année commence une nouvelle série à `000001`. Cette numérotation est active sur une boutique neuve, mais inactive sur une boutique migrée depuis Thelia 2.

Quand une commande payée n'a pas de numéro de facture enregistré, le PDF en fabrique un à partir du numéro de commande. C'est le cas des commandes de démonstration, donc la facture de ORD000000000004 porte le numéro `FA000000000004`.

Pour retrouver les documents sans ouvrir la commande, la liste des commandes propose les mêmes PDF dans le menu du bouton **Autres actions**, à la fin de la ligne : **Télécharger la facture PDF**, **Télécharger le bon de livraison PDF** et **Bon de préparation**. La facture n'y figure que pour une commande qui a une facture, selon la même règle que sur la fiche de la commande.

## Le résultat

Le PDF s'ouvre dans un onglet, part à l'impression, ou arrive dans le dossier de téléchargements de votre navigateur. Il porte les informations de la commande.
