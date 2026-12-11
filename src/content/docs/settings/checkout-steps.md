---
title: Régler les étapes du tunnel de commande
description: Choisir si la commande se passe sur un seul écran ou étape par étape, et voir quelles étapes la boutique demande.
sidebar:
  order: 114
thelia: '3.5.0'
verified: 2026-12-11
sources:
  - capture:settings/checkout-steps
  - thelia-templates/default-twig:configuration/index.html.twig:49
  - thelia-templates/default-twig:configuration/checkout-step/list.html.twig:23
  - thelia-templates/default-twig:configuration/checkout-step/list.html.twig:49
  - thelia-templates/default-twig:configuration/checkout-step/list.html.twig:59
  - thelia-templates/default-twig:src/Controller/Configuration/CheckoutStepController.php:56
  - thelia-templates/default-twig:src/Controller/Configuration/CheckoutStepController.php:120
  - thelia-templates/default-twig:src/Controller/Configuration/CheckoutStepController.php:134
  - thelia-templates/default-twig:src/Controller/Configuration/CheckoutStepController.php:150
  - thelia-templates/default-twig:src/Controller/Configuration/CheckoutStepController.php:278
  - thelia-templates/default-twig:src/Form/Configuration/CheckoutDisplayModeType.php:44
  - thelia-templates/default-twig:components/DataTable/cells/toggle.html.twig:10
  - thelia-templates/default-twig:assets/controllers/bo-sortable_controller.js:192
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:204
  - thelia/thelia:core/lib/Thelia/Domain/Checkout/Enum/CheckoutDisplayMode.php:25
  - thelia/thelia:core/lib/Thelia/Domain/Checkout/Enum/CheckoutDisplayMode.php:28
  - thelia/thelia:core/lib/Thelia/Domain/Checkout/Service/CheckoutStepConfigurationService.php:39
  - thelia/thelia:core/lib/Thelia/Domain/Checkout/Service/CheckoutStepConfigurationService.php:63
  - thelia/thelia:core/lib/Thelia/Domain/Checkout/Service/CheckoutStepConfigurationService.php:263
  - thelia/thelia:core/lib/Thelia/Domain/Checkout/Service/CheckoutTunnelShape.php:60
  - thelia/thelia:core/lib/Thelia/Domain/Checkout/Service/CheckoutProgressionService.php:173
  - thelia/thelia:core/lib/Thelia/Domain/Checkout/Service/CheckoutValidationService.php:31
  - thelia/thelia:core/lib/Thelia/Domain/Checkout/Service/Step/DeliveryStepProvider.php:44
  - thelia/thelia:core/lib/Thelia/Domain/Checkout/Service/Step/DeliveryStepProvider.php:49
  - thelia/thelia:core/lib/Thelia/Domain/Company/Checkout/CompanySpendingStepProvider.php:65
  - thelia/thelia:core/lib/Thelia/Domain/Credit/Checkout/OnAccountCreditStepProvider.php:69
  - thelia/thelia:core/lib/Thelia/Model/Cart.php:452
  - thelia-templates/flexy:src/Service/CheckoutStepRouteResolver.php:72
  - thelia-templates/flexy:checkout-onepage.html.twig:9
---

Le tunnel de commande est la suite d'écrans que vos clients parcourent pour acheter, du panier à la confirmation. Ce tutoriel montre comment choisir son affichage et lire la liste de ses étapes.

**Avant de commencer :** il vous faut un compte administrateur. Les réglages se testent en passant une commande depuis la boutique, avec un panier de test.

## Étape 1 : ouvrir la page

1. Dans le menu à gauche, cliquez sur **Configuration**.
2. Dans le groupe **Tunnel de commande**, cliquez sur **Étapes du tunnel de commande**.

![Carte Étapes du tunnel de commande dans la configuration](../../../assets/captures/fr/settings/checkout-steps/menu.png)

La page **Gestion des étapes du tunnel de commande** s'ouvre.

![Page Gestion des étapes du tunnel de commande](../../../assets/captures/fr/settings/checkout-steps/page.png)

## Étape 2 : choisir l'affichage

Le bloc **Affichage du tunnel de commande** règle la présentation des étapes. Il ne change pas les étapes demandées au client.

1. Dans la liste **Affichage du tunnel de commande**, choisissez l'une des deux options :
   - celle qui commence par **En étapes** (« un écran par étape ») : le client passe d'un écran à l'autre, du panier à la confirmation. C'est le réglage de départ.
   - celle qui commence par **Une page** (« toutes les étapes les unes sous les autres ») : le client voit toutes les étapes sur le même écran, l'une sous l'autre. Seule la confirmation, qui s'affiche une fois la commande passée, garde son propre écran.
2. Cliquez sur **Enregistrer**.

![Liste Affichage du tunnel de commande et bouton Enregistrer](../../../assets/captures/fr/settings/checkout-steps/layout.png)

Ce réglage s'applique à la boutique entière. Le thème Flexy sait afficher les deux présentations. Si votre boutique utilise un autre thème, passez une commande de test après le changement.

## Étape 3 : lire la liste des étapes

Le tableau liste les étapes dans l'ordre où le client les parcourt. Ses colonnes :

- **Position** : le rang de l'étape.
- **Étape** : son nom, par exemple **Votre panier** ou **Livraison**.
- **Code** : son nom technique, que vous n'avez pas à modifier.
- **Obligatoire** : une coche signifie que la boutique ne peut pas vendre sans cette étape. Vous ne pouvez pas la désactiver.
- **Actif** : une coche signifie que l'étape est affichée au client.

Trois étapes sont toujours présentes : **Votre panier** en premier, **Paiement** en avant-dernier, **Confirmation** en dernier. Elles ne peuvent être ni déplacées hors de cette place, ni désactivées.

Deux lignes portent un nom technique à la place d'un nom lisible : `company.spending_limit` et `credit.on_account`. Ce sont des contrôles : le premier vérifie qu'un client rattaché à une entreprise a le droit de commander pour elle, le second qu'un client qui paie sur compte reste dans la limite qui lui est accordée. Ils ne s'appliquent qu'aux clients concernés et restent sans effet pour les autres : laissez-les tels quels.

## Étape 4 : changer l'ordre d'une étape

1. Posez la souris sur la poignée à gauche de la ligne.
2. Faites glisser la ligne à sa nouvelle place, puis relâchez.

La page se recharge et la nouvelle position est enregistrée sans autre clic. Un déplacement qui sortirait **Votre panier**, **Paiement** ou **Confirmation** de leur place est refusé, et un message d'erreur s'affiche.

## Étape 5 : désactiver une étape

1. Dans la colonne **Actif** de la ligne, cliquez sur la coche.

Le changement est enregistré tout de suite, sans confirmation. Pour réactiver, cliquez de nouveau sur l'icône de la colonne **Actif**.

Seule la ligne **Livraison** peut être désactivée sur une boutique de base : toutes les autres sont obligatoires. Désactiver une étape supprime son écran, pas sa vérification. À la validation de la commande, la boutique contrôle toujours ce que l'étape contrôlait, par exemple qu'une livraison valide est choisie. Passez une commande de test complète avant de laisser un client acheter avec une étape désactivée.

Une étape peut aussi être ignorée sans que vous ayez rien fait. **Livraison** n'apparaît pas pour un panier qui ne contient que des produits virtuels, c'est-à-dire téléchargeables et sans poids.

## Le résultat

Vos clients parcourent les étapes dans l'ordre de la liste, sur un écran par étape ou sur une seule page selon votre choix. Une commande de test depuis la boutique permet de le vérifier.
