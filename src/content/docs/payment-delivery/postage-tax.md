---
title: Choisir la TVA appliquée aux frais de port
description: Dire quelle règle de taxe s'applique au prix de la livraison, pour toute la boutique ou module par module.
sidebar:
  order: 80
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:payment-delivery/postage-tax
  - thelia-templates/default-twig:configuration/index.html.twig:47
  - thelia-templates/default-twig:configuration/index.html.twig:49
  - thelia-templates/default-twig:configuration/tax-rule/list.html.twig:89
  - thelia-templates/default-twig:configuration/tax-rule/list.html.twig:94
  - thelia-templates/default-twig:configuration/tax-rule/list.html.twig:113
  - thelia-templates/default-twig:configuration/tax-rule/list.html.twig:136
  - thelia-templates/default-twig:configuration/tax-rule/list.html.twig:137
  - thelia-templates/default-twig:configuration/tax-rule/list.html.twig:139
  - thelia-templates/default-twig:configuration/tax-rule/list.html.twig:146
  - thelia-templates/default-twig:configuration/tax-rule/list.html.twig:167
  - thelia-templates/default-twig:src/Controller/Configuration/TaxRuleController.php:116
  - thelia-templates/default-twig:src/Controller/Configuration/TaxRuleController.php:332
  - thelia-templates/default-twig:src/Controller/Configuration/TaxRuleController.php:372
  - thelia-templates/default-twig:src/Service/Configuration/DeliveryModulePostageTaxRules.php:39
  - thelia-templates/default-twig:src/Service/Configuration/DeliveryModulePostageTaxRules.php:51
  - thelia-templates/default-twig:src/Service/Configuration/DeliveryModulePostageTaxRules.php:74
  - thelia-templates/default-twig:src/Service/Configuration/DeliveryModulePostageTaxRules.php:76
  - thelia-templates/default-twig:src/Service/Configuration/DeliveryModulePostageTaxRules.php:117
  - thelia/thelia:core/lib/Thelia/Module/OrderPostageBuilderTrait.php:28
  - thelia/thelia:core/lib/Thelia/Module/OrderPostageBuilderTrait.php:52
  - thelia/thelia:core/lib/Thelia/Module/OrderPostageBuilderTrait.php:80
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/Enum/PostageTaxStrategy.php:46
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/Service/PostageTaxBreakdownCalculator.php:202
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/Service/PostageTaxBreakdownCalculator.php:218
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/Service/PostageTaxBreakdownCalculator.php:73
  - thelia/thelia:core/lib/Thelia/Model/OrderPostage.php:88
  - thelia-modules/CustomDelivery:CustomDelivery.php:236
  - thelia-modules/CustomDelivery:Form/ConfigurationForm.php:126
---

Les frais de port sont le prix de la livraison. Comme les produits, ils peuvent porter de la TVA. Ce tutoriel montre comment dire à la boutique quelle règle de taxe leur appliquer.

**Avant de commencer :** il vous faut un accès au back-office avec le droit de modifier les taxes, et savoir ce qu'est une règle de taxe (voir [Régler la TVA](/settings/tax-rules/)). Au moins un mode de livraison doit être activé (voir [Activer un mode de livraison](/payment-delivery/enable-delivery/)).

## Ce qui se passe sans réglage

Tant qu'aucune règle n'est choisie, et avec le choix par défaut de l'étape 3, le port est facturé sans TVA, donc le prix de livraison est le prix affiché. C'est le cas sur la boutique de démonstration, où aucune règle n'est choisie.

Tant que la boutique facture la TVA, un message dans la page des règles de taxes nomme les modules concernés : **Le port de ces modules est facturé sans TVA, faute de règle de taxe**. Ignorez-le si votre port n'est pas taxé.

Chaque mode de livraison est fourni par un module de livraison, par exemple **Livraison Personnalisée**. Pour un mode de livraison, la règle retenue est la première trouvée dans cet ordre :

1. la règle choisie dans la configuration du module de livraison lui-même, quand il en propose une ;
2. la règle choisie pour ce module à l'étape 2 ;
3. la règle choisie pour toute la boutique à l'étape 1.

## Étape 1 : choisir une règle pour toute la boutique

1. Dans le menu de gauche, cliquez sur **Configuration**.
2. Dans le groupe **Taxes et comptabilité**, cliquez sur **Règles de taxes**.
3. Faites défiler la page jusqu'au titre **Règle de taxe pour les modules de livraison**.
4. Dans la liste **Sélectionnez une règle de taxe**, choisissez une règle, par exemple **Règle de taxes par défaut**.
5. Cliquez sur **Enregistrer**.

![Choix de la règle de taxe pour tous les modules de livraison](../../../assets/captures/fr/payment-delivery/postage-tax/shop-default.png)

Sous la liste, le texte d'aide précise : **Appliquée au port de tous les modules de livraison qui n'ont pas leur propre règle.**

Pour retirer cette règle, choisissez de nouveau **Sélectionnez une règle de taxe**, puis cliquez sur **Enregistrer**.

## Étape 2 : choisir une règle pour un seul module de livraison

Faites cette étape seulement si un mode de livraison doit avoir une TVA différente des autres. Par exemple, un retrait en magasin sans TVA sur le port, alors que la livraison à domicile en a.

1. Plus bas, dans le bloc **Règle de taxe du port par module de livraison**, repérez la ligne du module.
2. Dans la colonne **Règle de taxe**, choisissez la règle voulue.
3. Cliquez sur **Enregistrer**.

![Règle de taxe du port module par module](../../../assets/captures/fr/payment-delivery/postage-tax/per-module.png)

Le tableau liste les modules de livraison activés. S'il n'y en a aucun, il affiche **Aucun module de livraison n'est activé.**

**Valeur par défaut de la boutique** veut dire que le module suit la règle de l'étape 1. C'est le choix des deux modules de la démonstration.

Si une ligne porte le message **Ce module possède sa propre règle de taxe pour le port, qui a la priorité.**, votre choix dans ce tableau n'est pas pris en compte pour ce module. Si le lien **Configurer** apparaît à la fin du message, cliquez dessus pour ouvrir les réglages du module.

Le module **Livraison Personnalisée** a aussi sa propre liste de règles de taxe, dans sa page de configuration. Si une règle y est choisie, elle passe avant ce tableau et l'étape 1, et la ligne du module porte le message ci-dessus. Avec **Pas de taxe**, son port reste sans TVA quoi que vous choisissiez ici, et le tableau ne le signale pas.

## Étape 3 : choisir comment la taxe se répartit sur un panier mixte

Un panier est mixte quand il contient des produits qui n'ont pas le même taux de TVA, par exemple un produit à 20 % et un autre à 5,5 %. Le bloc **Ventilation de la taxe sur le port** dit quel taux s'applique au port dans ce cas.

1. Faites défiler jusqu'au titre **Ventilation de la taxe sur le port**.
2. Cochez l'une des trois options.
3. Cliquez sur **Enregistrer**.

![Les trois façons de répartir la taxe du port](../../../assets/captures/fr/payment-delivery/postage-tax/breakdown.png)

- **Une seule règle pour tout le port** : la règle choisie aux étapes 1 et 2 s'applique à tout le port. C'est l'option cochée par défaut.
- **Répartie sur les marchandises** : le port est réparti entre les règles de taxe des produits du panier, en proportion de leur montant hors taxes.
- **Taux le plus élevé du panier** : tout le port suit le taux le plus élevé présent dans le panier.

Avec ces deux dernières options, le port est taxé selon les produits du panier, même si aucune règle n'est choisie aux étapes 1 et 2.

Exemple : un panier contient 80 € hors taxes de produits à 20 % et 20 € hors taxes de produits à 5,5 %, et le port est de 10 € hors taxes.

- Avec **Répartie sur les marchandises**, 8 € de port sont taxés à 20 % et 2 € à 5,5 %.
- Avec **Taux le plus élevé du panier**, les 10 € sont taxés à 20 %.

Les deux dernières options changent la TVA que la boutique déclare sur les paniers mixtes. Un message orange rappelle qu'elles valent pour les commandes passées à partir de maintenant, et rien n'est recalculé sur les commandes existantes. Demandez conseil à votre comptable avant de les activer.

## Le résultat

Après chaque **Enregistrer**, la page se recharge avec votre choix sélectionné. Il s'applique au port des commandes passées ensuite.
