---
title: Ouvrir sa boutique
description: La liste à suivre avant la première vente, des informations de la boutique à la commande d'essai et à la mise en ligne.
sidebar:
  order: 2
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:getting-started/open-your-shop
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:362
  - thelia/thelia:setup/insert.sql:34
  - thelia/thelia:setup/insert.sql:1098
  - thelia/thelia:core/lib/Thelia/Domain/Invoice/EventListener/AllocateInvoiceRefListener.php:52
  - thelia/thelia:bin/install:333
  - thelia/thelia-skeleton:composer.json
  - thelia/thelia:core/lib/Thelia/Scheduler/TheliaSchedule.php
---

Une boutique neuve s'installe sans produit et sans texte. Voici, dans l'ordre, ce qu'il faut régler avant de recevoir une vraie commande, et le tutoriel qui explique chaque point.

**Avant de commencer :** il vous faut un compte d'administration. Pour repérer les menus, voir [Découvrir le back-office](/getting-started/back-office-tour/).

## Étape 1 : présenter la boutique

1. Saisissez le nom, l'adresse, les e-mails et le logo, avec [Renseigner les informations de sa boutique](/getting-started/store-info/).
2. Vérifiez que le paramètre `url_site` contient bien l'adresse complète de la boutique, avec [Modifier un paramètre de configuration](/settings/system-variables/). L'installation ne la remplit pas toujours, et les liens des e-mails envoyés par les tâches automatiques en ont besoin.
3. Réglez la TVA, avec [Régler la TVA](/settings/tax-rules/) et, si vous vendez dans d'autres pays de l'Union européenne, [Choisir son régime de TVA](/settings/vat-regime-oss/).
4. Rédigez les conditions générales de vente et les mentions légales, avec [Rédiger un contenu](/content/create-content/).
5. Faites accepter les conditions au paiement, avec [Afficher les conditions générales au paiement](/settings/checkout-consents/).

![Dossiers qui rangent les contenus de la boutique](../../../assets/captures/fr/getting-started/open-your-shop/contents.png)

La capture montre les dossiers de la boutique de démonstration. Dans une boutique neuve la liste est vide, donc [créez d'abord un dossier](/content/create-folder/) pour y ranger vos textes.

## Étape 2 : mettre un premier produit en vente

1. [Créez une catégorie](/catalog/create-category/), pour ranger le produit.
2. [Créez le produit](/catalog/create-product/) avec son prix et sa quantité en stock.
3. Vérifiez qu'il est [en ligne](/catalog/publish-product/).

## Étape 3 : livrer

1. Vérifiez que les pays où vous livrez sont dans une zone de livraison. L'installation en crée plusieurs, dont **France**, et vous pouvez [créer les vôtres](/payment-delivery/create-shipping-zone/).
2. [Activez un mode de livraison et associez-lui la zone](/payment-delivery/enable-delivery/).
3. [Fixez vos tarifs de livraison](/payment-delivery/custom-delivery-rates/).

Sans mode de livraison associé au pays du client, celui-ci ne peut pas commander un produit à expédier.

## Étape 4 : être payé

1. [Activez un moyen de paiement](/payment-delivery/enable-payment/).
2. Réglez-le, par exemple le [paiement par chèque](/payment-delivery/cheque-payment/).

## Étape 5 : les e-mails et les tâches automatiques

1. Une installation neuve n'envoie aucun e-mail tant que l'envoi n'est pas configuré. Demandez-le à votre hébergeur, puis [vérifiez que la boutique envoie ses e-mails](/settings/mailing-test/).
2. Relisez le [texte des e-mails envoyés aux clients](/settings/email-templates/).
3. Demandez à votre hébergeur d'activer les [tâches automatiques](/settings/scheduled-tasks/).

## Étape 6 : passer une commande d'essai

1. Sur la boutique, ajoutez votre produit au panier et allez jusqu'au paiement, comme le ferait un client.
2. Dans le back-office, retrouvez la commande avec [Suivre ses commandes](/orders/list-orders/).
3. Ouvrez-la et contrôlez les produits, les frais de port et la TVA, avec [Lire le détail d'une commande](/orders/read-order/).
4. Vérifiez que l'e-mail attendu est arrivé.
5. Passez la commande au statut **Annulée**.

Faites cet essai avec un paiement différé, comme le chèque, et ne passez pas la commande à **Payée**, car elle prendrait un numéro de facture.

## Étape 7 : mettre en ligne

1. Demandez à votre hébergeur de mettre la boutique en ligne sur votre nom de domaine, en `https` et en mode production.
2. [Activez la double authentification](/getting-started/two-factor/) de chaque compte d'administration.

## Le résultat

La boutique est ouverte, avec un produit que l'on peut acheter, livrer et payer.
