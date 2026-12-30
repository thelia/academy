---
title: Limiter une zone de livraison par code postal
description: Refuser ou n'autoriser que certains codes postaux dans une zone de livraison, par exemple pour ne pas livrer la Corse.
sidebar:
  order: 90
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:payment-delivery/zip-code-rules
  - capture:payment-delivery/create-shipping-zone
  - thelia-templates/default-twig:configuration/index.html.twig:61
  - thelia-templates/default-twig:configuration/area/list.html.twig:19
  - thelia-templates/default-twig:configuration/area/edit.html.twig:110
  - thelia-templates/default-twig:configuration/area/edit.html.twig:117
  - thelia-templates/default-twig:configuration/area/edit.html.twig:119
  - thelia-templates/default-twig:configuration/area/edit.html.twig:150
  - thelia-templates/default-twig:configuration/area/edit.html.twig:162
  - thelia-templates/default-twig:src/Controller/Configuration/AreaController.php:160
  - thelia-templates/default-twig:src/Controller/Configuration/AreaController.php:621
  - thelia-templates/default-twig:src/Controller/Configuration/AreaZipCodeRuleController.php:47
  - thelia-templates/default-twig:src/Controller/Configuration/AreaZipCodeRuleController.php:57
  - thelia-templates/default-twig:src/Controller/Configuration/AreaZipCodeRuleController.php:92
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2735
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2741
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/ZipCode/ZipCodeRuleSet.php:20
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/ZipCode/ZipCodeRuleSet.php:43
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/ZipCode/ZipCodePattern.php:21
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/ZipCode/ZipCodePattern.php:79
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/ZipCode/AreaZipCodeRuleWriter.php:40
  - thelia/thelia:core/lib/Thelia/Model/AreaDeliveryModuleQuery.php:30
  - thelia/thelia:core/lib/Thelia/Model/AreaDeliveryModuleQuery.php:46
  - thelia/thelia:core/lib/Thelia/Model/AreaDeliveryModuleQuery.php:60
  - thelia/thelia:core/lib/Thelia/Core/Template/Loop/Delivery.php:105
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/Service/DeliveryModuleEligibilityChecker.php:96
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/Service/DeliveryModuleEligibilityChecker.php:98
  - thelia/thelia:core/lib/Thelia/Model/AreaZipCodeRuleQuery.php:82
  - thelia/thelia:core/lib/Thelia/Action/Area.php:119
  - thelia-templates/default-twig:configuration/area/edit.html.twig:118
  - thelia-templates/default-twig:src/Controller/Configuration/AreaController.php:530
  - thelia-templates/default-twig:src/Service/Shipping/ZipCodeFormat.php:33
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/ShippingFacade.php:285
  - thelia-templates/flexy:components/Organisms/Delivery/Base.html.twig:158
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:349
---

Une zone de livraison est un groupe de pays. Avec les règles de codes postaux, vous gardez la zone mais vous retirez certains codes, ou vous n'en gardez que quelques-uns. Exemple : livrer la France métropolitaine sans la Corse, ou livrer seulement Paris.

**Avant de commencer :** il vous faut une zone de livraison et un mode de livraison qui lui est rattaché (voir [Créer une zone de livraison](/payment-delivery/create-shipping-zone/) et [Activer un mode de livraison](/payment-delivery/enable-delivery/)). Un code postal est le numéro qui identifie une commune dans une adresse, par exemple 75001.

## Comment les règles fonctionnent

- Sans règle, la zone accepte tous les codes postaux de ses pays.
- Une règle **Inclus** limite la zone aux codes qu'elle désigne. Si vous en créez plusieurs, un code doit correspondre à l'une d'elles.
- Une règle **Exclus** retire les codes qu'elle désigne. Elle l'emporte toujours sur une règle **Inclus**.
- Une règle réservée à un pays ne compte que pour les adresses de ce pays. Les autres pays de la zone ne sont pas touchés.

Les règles s'appliquent à la zone, donc à tous les modes de livraison qui lui sont rattachés. Le code testé est celui de l'adresse de livraison du client. Tant que le client n'a pas d'adresse, aucune règle n'est appliquée.

Il n'existe pas de règle par rayon autour d'une adresse, car seuls les codes postaux sont comparés.

## Étape 1 : ouvrir la zone

1. Dans le menu de gauche, cliquez sur **Configuration**.
2. Dans le groupe **Livraison**, cliquez sur la carte **Zones de livraison**.
3. Sur la ligne de la zone, par exemple **France**, cliquez sur le bouton de modification, à droite, dans la colonne **Actions**.

La page de la zone s'ouvre. Descendez jusqu'au bloc **Codes postaux**, sous la liste des pays.

![Le bloc Codes postaux d'une zone, avec une règle d'exclusion](../../../assets/captures/fr/payment-delivery/zip-code-rules/card.png)

La capture montre la zone **France** de la démonstration avec une règle : le code `20*` est **Exclus**, pour **France métropolitaine**.

## Étape 2 : écrire la règle

Sous la liste des règles, trois champs et un bouton.

1. Dans **Codes postaux**, saisissez le code ou le motif. Trois écritures sont possibles :
   - un code exact : `75001`
   - un motif où `*` remplace n'importe quels caractères : `20*` désigne tous les codes qui commencent par 20
   - une plage de codes numériques, bornes comprises : `75001...75020`
2. Dans **Règle**, choisissez **Exclus** pour retirer ces codes, ou **Inclus** pour ne garder qu'eux.
3. Dans **Pays**, laissez **Tous les pays de la zone**, ou choisissez un pays de la zone. Dans la zone **France**, vous pouvez par exemple viser seulement **France métropolitaine** et pas Andorre ni Monaco.

![Formulaire rempli : plage 75001...75020, règle Inclus](../../../assets/captures/fr/payment-delivery/zip-code-rules/form-filled.png)

Les espaces, les tirets et la différence majuscule/minuscule ne comptent pas : `sw1a 1aa` et `SW1A1AA` sont le même code.

Une plage va d'un nombre à un nombre plus grand ou égal, de même longueur : `01000...01999` convient, `1000...01999` est refusé.

Un motif tient en 50 caractères au plus et doit contenir autre chose que `*`.

Un pays ne peut être choisi que s'il fait partie de la zone. Si la règle est refusée, un message d'erreur s'affiche et le formulaire garde ce que vous aviez saisi.

## Étape 3 : enregistrer la règle

1. Cliquez sur **Ajouter la règle**.

La page se recharge sur le bloc **Codes postaux** avec le message **La règle de code postal a été ajoutée.** La règle apparaît dans la liste, avec son badge **Inclus** ou **Exclus**.

Pour la retirer, cliquez sur le bouton corbeille en bout de ligne, puis confirmez dans la fenêtre qui s'ouvre. Sans règle, la zone reprend tous les codes postaux de ses pays.

Si vous retirez un pays de la zone, les règles écrites pour ce pays sont supprimées avec lui. Elles ne reviennent pas si vous ajoutez de nouveau le pays.

## Deux exemples

- **Ne pas livrer la Corse** : une règle `20*`, **Exclus**, pays **France métropolitaine**. Les codes qui commencent par 20 sont refusés, les autres passent.
- **Livrer seulement Paris** : une règle `75001...75020`, **Inclus**, **Tous les pays de la zone**. Seuls ces vingt codes sont acceptés.

Combinez les deux sens : une règle **Inclus** `75*` et une règle **Exclus** `75020` acceptent tous les codes de Paris sauf le 75020.

## Ce que voit le client

Au moment de choisir sa livraison, le client ne se voit proposer un mode de livraison que si l'une des zones de ce mode qui couvrent son pays accepte le code postal de son adresse.

Cela ne vaut pas pour un panier qui ne contient que des produits virtuels, par exemple des fichiers à télécharger. Les codes postaux n'y sont alors pas vérifiés.

Un mode de livraison rattaché à deux zones qui couvrent le même pays est proposé dès qu'une des deux accepte le code.

Quand aucun mode de livraison n'est possible à cause du code postal, la boutique affiche : **Aucun transporteur ne livre le code postal** suivi du code, puis **Vérifiez-le, ou choisissez une autre adresse de livraison.**

## Un avertissement possible

Un encadré jaune peut s'afficher dans le bloc **Codes postaux**, sous le texte d'aide. Il nomme les pays visés par vos règles dont les codes postaux ne sont pas entièrement vérifiés : pays sans format de code postal, pays où le code postal n'est pas obligatoire, ou format qui laisse passer du texte libre (la lettre `C` dans le format veut dire « n'importe quels caractères »).

Dans ce cas, un code mal saisi par le client peut échapper à une règle **Exclus**. Le format du code postal se règle dans la fiche de chaque pays (voir [Gérer les pays livrés](/settings/countries/)).

## Le résultat

Le bloc **Codes postaux** de la zone liste vos règles. Au moment de commander, seuls les clients dont le code postal respecte ces règles voient le mode de livraison de la zone.
