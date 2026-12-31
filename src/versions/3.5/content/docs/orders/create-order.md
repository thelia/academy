---
title: Créer une commande pour un client
description: Saisir depuis le back-office la commande d'un client au téléphone ou au comptoir, avec ses produits, ses adresses et son paiement.
sidebar:
  order: 25
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:orders/create-order
  - thelia/thelia-skeleton:composer.json:30
  - thelia-modules/AdminOrderCreation:Hook/Back/OrderHook.php:21
  - thelia-modules/AdminOrderCreation:Controller/OrderController.php:80
  - thelia-modules/AdminOrderCreation:Model/Order.php:13
  - thelia/thelia:core/lib/Thelia/Action/Order.php:784
  - thelia-modules/AdminOrderCreation:templates/backOffice/default-twig/AdminOrderCreation/order-create-modal.html.twig:59
  - thelia-modules/AdminOrderCreation:templates/backOffice/default-twig/AdminOrderCreation/product-line.html.twig:6
  - thelia-modules/AdminOrderCreation:templates/backOffice/default-twig/admin-order-creation/hook/orders.js.html.twig:600
  - thelia-modules/AdminOrderCreation:I18n/backOffice/default/fr_FR.php:8
  - thelia-modules/Cheque:Cheque.php:86
---

Un client passe commande au téléphone, au comptoir ou par e-mail. Vous saisissez cette commande pour lui, et elle rejoint les autres commandes de la boutique avec sa référence.

**Avant de commencer :** le client doit avoir un compte avec au moins une adresse, sinon la recherche ne le trouve pas. Pour le créer, voir [Créer ou modifier un client à la main](/customers/create-customer/). Il vous faut aussi le droit de créer des commandes. Cet écran vient du module **AdminOrderCreation**, installé avec la boutique. S'il manque, voir [Gérer les modules](/settings/manage-modules/).

## Étape 1 : ouvrir la fenêtre

1. Dans le menu, cliquez sur **Commandes**, puis sur **Toutes les commandes**.
2. Cliquez sur **Créer une nouvelle commande**.

![Bouton Créer une nouvelle commande](../../../assets/captures/fr/orders/create-order/button.png)

La fenêtre qui s'ouvre se recalcule à chaque choix. Rien n'est enregistré avant le bouton **Créer une commande**, tout en bas.

## Étape 2 : choisir le client et les adresses

![Client et adresses](../../../assets/captures/fr/orders/create-order/customer.png)

1. Dans **Client :**, saisissez le nom, la référence, l'e-mail, la société ou le téléphone du client, puis choisissez-le dans la liste.
2. En haut de la fenêtre, vérifiez la devise et le pays. Le pays sert à calculer la TVA. Il ne suit pas l'adresse de livraison, donc changez-le si le client se fait livrer ailleurs.
3. Sous **Adresse de facturation**, choisissez une adresse du client, ou **Autre** pour en saisir une.
4. Sous **Adresse de livraison**, faites de même.

## Étape 3 : ajouter les produits

![Ligne de produit](../../../assets/captures/fr/orders/create-order/products.png)

1. Dans le bloc **Produits**, cliquez sur le bouton **+**.
2. Dans le champ de recherche, saisissez le titre ou la référence, puis choisissez le produit.
3. Si le produit a des déclinaisons (taille, couleur), choisissez la bonne sous son nom.
4. Saisissez la **Quantité**, un nombre entier.
5. Au besoin, corrigez le **Prix unitaire TTC** que vous accordez.

Le bouton en forme de corbeille retire la ligne.

## Étape 4 : livraison, remise, paiement

![Livraison, remise et total](../../../assets/captures/fr/orders/create-order/totals.png)

1. Dans **Module de livraison :**, vérifiez le mode de livraison.
2. Dans **Module de paiement :**, choisissez le moyen de paiement du client, par exemple **Chèque**. Aucun n'est choisi d'avance, et la commande n'est pas créée tant que vous n'en choisissez pas un.
3. Sous **Frais de livraison**, saisissez le **Prix HT :** ou le **Prix TTC :** et choisissez la **Règle de taxe :**. Les frais de port ne se calculent pas tout seuls.
4. Sous **Réduction globale**, la **Valeur :** est un pourcentage de remise sur toute la commande, frais de port compris, par exemple `10`.
5. Relisez **Total HT :**, **Total taxe :** et **Total TTC :** dans **Informations de la commande**.

## Étape 5 : choisir le statut et créer

1. En haut de la fenêtre, dans **Statut :**, gardez **Non payée** si le client n'a pas encore payé. Choisissez **Payée** s'il a réglé, par exemple en espèces au comptoir.
2. Cliquez sur **Créer une commande**.
3. Cliquez sur **Voir la commande**.

Aucun paiement n'est prélevé depuis cet écran, et la boutique n'envoie pas de confirmation de commande. En choisissant **Payée**, la facture est numérotée, le stock sort, et le module de paiement peut envoyer son e-mail de paiement, comme le fait le chèque. Si le stock d'un produit ne suffit pas, une commande **Payée** n'est pas créée.

Si un message rouge apparaît, il manque le client (**Veuillez choisir un client**), une adresse complète, le module de paiement ou un produit (**Veuillez choisir un produit**).

La commande est enregistrée dans la langue du client, donc ses documents et ses e-mails aussi.

## Le résultat

La commande a sa référence et apparaît dans **Toutes les commandes**. Une commande restée **Non payée** se [modifie](/orders/edit-order-lines/) tant qu'aucune facture n'est émise.
