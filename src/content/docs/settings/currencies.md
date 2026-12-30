---
title: Gérer les devises
description: Comprendre les devises de la boutique, leur taux de change, la devise par défaut et ce que voit le client.
sidebar:
  order: 70
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:settings/currencies
  - thelia-templates/default-twig:configuration/currency/list.html.twig
  - thelia-templates/default-twig:configuration/currency/_form_fields.html.twig
  - thelia-templates/default-twig:src/Controller/Configuration/CurrencyController.php:67
  - thelia-templates/default-twig:src/Controller/Configuration/CurrencyController.php:215
  - thelia-templates/default-twig:src/Controller/Configuration/CurrencyController.php:352
  - thelia/thelia:setup/insert.sql:10090
  - thelia-templates/default-twig:src/Form/Currency/CurrencyType.php:62
  - thelia/thelia:core/lib/Thelia/Action/Currency.php:100
  - thelia/thelia:core/lib/Thelia/Action/Currency.php:112
  - thelia/thelia:core/lib/Thelia/Action/Currency.php:125
  - thelia/thelia:core/lib/Thelia/Action/Currency.php:134
  - thelia/thelia:core/lib/Thelia/Config/Resources/parameters/messenger.php:49
  - thelia/thelia:core/lib/Thelia/Config/Resources/services/providers/currency.php:28
  - thelia/thelia:core/lib/Thelia/Core/Template/Helper/FormatService.php:70
  - thelia/thelia:core/lib/Thelia/Action/Currency.php:87
  - thelia/thelia:core/lib/Thelia/Core/Template/Loop/ProductSaleElements.php:261
  - thelia/thelia:core/lib/Thelia/Core/EventListener/RequestListener.php:232
  - thelia-templates/flexy:components/Organisms/CurrencySelect/Base.php:43
  - thelia/thelia:core/lib/Thelia/Domain/Pricing/DefaultCurrencySwitch.php:1
---

Une devise est la monnaie dans laquelle vos prix s'affichent, par exemple l'euro ou le dollar. Pour afficher aussi vos prix en dollars, rendez **Visible** la devise **Dollar Américain**, et vos clients pourront choisir de voir les prix dans cette monnaie.

**Avant de commencer :** il vous faut un compte administrateur. Vous saisissez vos prix dans une seule devise, la devise par défaut, et la boutique calcule les autres.

## Étape 1 : ouvrir la liste des devises

1. Dans le menu à gauche, cliquez sur **Configuration**.
2. Dans le groupe **Votre boutique**, cliquez sur **Devises**.

![Liste des devises](../../../assets/captures/fr/settings/currencies/list.png)

La page **Gestion des devises** liste toutes les devises connues de la boutique. Chaque ligne indique le **Nom**, le code **ISO 4217** (trois lettres, par exemple EUR ou USD), le **Symbole** et le **Taux de change**.

## Étape 2 : comprendre le taux de change

Le taux de change dit combien vaut une unité de la devise par défaut dans cette devise. Avec l'euro par défaut et un taux de 1,26 pour le dollar, un produit à 10 euros s'affiche 12,60 dollars. La devise par défaut a un taux de 1, que **Mettre à jour les taux** remet à 1.

Vous n'avez pas à ressaisir les prix des produits, car la boutique multiplie par le taux le prix de la devise par défaut. En revanche, si vous avez saisi à la main un prix pour cette devise sur le produit, elle l'utilise tel quel.

Pour voir ou corriger un taux :

1. Sur la ligne de la devise, par exemple **Dollar Américain**, cliquez sur le bouton en forme de crayon.
2. Lisez le champ **Taux de change**, dont l'aide rappelle la règle : prix dans la devise par défaut × taux = prix dans cette devise.

![Fiche d'une devise](../../../assets/captures/fr/settings/currencies/edit.png)

La fiche contient aussi le **Nom**, le **Paramètre régional** (code de langue, par exemple fr_FR), le **Code ISO 4217**, le **Symbole** et le **Format**. Dans **Format**, **%n** est le nombre, **%s** le symbole et **%c** le code : **%n %s** affiche « 12,60 $ », **%s%n** affiche « $12,60 ».

Cliquez sur **Annuler** pour fermer la fiche sans rien changer.

## Étape 3 : mettre les taux à jour

Par défaut, les taux ne se mettent pas à jour tout seuls. Le bouton **Mettre à jour les taux**, en haut de la liste, va chercher les taux du jour pour toutes les devises, sauf la devise par défaut. Les taux viennent du fichier quotidien de la Banque centrale européenne.

1. Cliquez sur **Mettre à jour les taux**.
2. Si un message indique **Aucun taux de change n'a pu être récupéré pour :** suivi d'une liste de devises, par exemple « Lei (MDL) », ces devises n'ont pas de taux publié. Leur taux n'a pas changé, donc corrigez-le à la main.

Attention : cette mise à jour écrase chaque taux qu'elle récupère, y compris ceux que vous avez saisis à la main.

Une mise à jour automatique existe, mais elle est désactivée par défaut. Pour l'activer, adressez-vous à la personne qui gère votre serveur.

## Étape 4 : choisir ce que les clients voient

Dans la liste, deux colonnes décident du rôle de chaque devise.

- **Visible** : la devise est proposée aux clients. Une devise non visible reste dans la liste mais n'est pas proposée.
- **Défaut** : la devise dans laquelle vous saisissez vos prix. Un clic sur le bouton rond d'une autre ligne change la devise par défaut et lance aussitôt une mise à jour de tous les taux. Cette devise est aussi rendue visible.

Quand vous changez de devise par défaut, la boutique convertit au taux en cours les prix des produits qui suivaient le taux de change, et les remises des promotions publiques calculées sur ces prix. Elle continue donc de vendre aux mêmes prix.

Elle ne convertit pas les montants saisis sans devise :

- les codes promo ;
- les frais de port et les emballages cadeaux ;
- les taxes à montant fixe ;
- les plafonds des sociétés ;
- les seuils des modules.

Vérifiez-les après le changement, car ils sont désormais lus dans la nouvelle devise. Un message vous le rappelle.

La devise par défaut ne peut pas être masquée ni supprimée. Pour supprimer une autre devise, utilisez le bouton corbeille de sa ligne.

Dans la boutique, le client voit un sélecteur de devise dans l'en-tête, par exemple « € EUR ». Il n'apparaît que si au moins deux devises sont **Visible**. Quand le client choisit une devise, les prix affichés sont convertis. Un montant fixe saisi dans la devise par défaut, comme celui d'un code promo, d'un emballage cadeau ou d'une taxe, est converti au taux de la devise du panier.

## Le résultat

Vous savez quelles devises la boutique propose, comment se calcule un prix converti et comment rafraîchir les taux. Pour régler le prix d'un produit, voir [Fixer le prix, la TVA et le stock d'un produit](/catalog/set-price-stock/).
