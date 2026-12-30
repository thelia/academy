---
title: Saisir le code-barres d'une combinaison
description: Renseigner le GTIN (le numéro du code-barres) de chaque combinaison, et comprendre pourquoi un code est refusé.
sidebar:
  order: 170
thelia: '3.4'
verified: 2026-12-30
sources:
  - capture:catalog/product-gtin
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:241
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:247
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:255
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:567
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:854
  - thelia-templates/default-twig:catalog/product/_combination_more_fields.html.twig:10
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:845
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:931
  - thelia-templates/default-twig:src/Service/Product/CombinationIdentifierNotices.php:42
  - thelia-templates/default-twig:src/Service/Product/CombinationIdentifierNotices.php:62
  - thelia-templates/default-twig:translations/messages.fr_FR.php:2578
  - thelia/thelia:core/lib/Thelia/Domain/Catalog/Product/Identifier/Gtin.php:28
  - thelia/thelia:core/lib/Thelia/Domain/Catalog/Product/Identifier/Gtin.php:37
  - thelia/thelia:core/lib/Thelia/Domain/Catalog/Product/Identifier/Gtin.php:58
  - thelia/thelia:core/lib/Thelia/Domain/Catalog/Product/Identifier/Gtin.php:77
  - thelia/thelia:core/lib/Thelia/Domain/Catalog/Product/Identifier/InvalidGtinException.php:46
  - thelia/thelia:core/lib/Thelia/Config/I18n/fr_FR.php:1049
  - thelia/thelia:core/lib/Thelia/Config/I18n/fr_FR.php:1053
  - thelia/thelia:core/lib/Thelia/Model/ProductSaleElements.php:233
---

Le GTIN est le numéro imprimé sous le code-barres d'un produit, par exemple `3760123456784`. Une combinaison est une variante d'un produit, par exemple une couleur. Quand le GTIN est renseigné, vous retrouvez le produit par son code-barres dans la recherche de la liste des produits.

**Avant de commencer :** le produit a ses combinaisons (voir [Créer les combinaisons d'un produit](/catalog/product-combinations/)). Chaque variante a son propre code-barres. Prenez celui imprimé sur son emballage ou fourni par votre fournisseur.

## Étape 1 : ouvrir la ligne de la combinaison

1. Dans le menu de gauche, cliquez sur **Catalogue**, puis sur **Produits**.
2. Cliquez sur le produit à modifier.
3. Cliquez sur l'onglet **Combinaisons**.

Chaque combinaison a sa ligne, avec un champ **GTIN** sous la référence **Réf.**. Un produit sans combinaison n'a pas de tableau. Son champ **GTIN** est dans le bloc **Stock** du formulaire, à enregistrer avec le bouton **Enregistrer**.

## Étape 2 : saisir le code

1. Cliquez dans le champ **GTIN** de la combinaison, par exemple celle de **Couleur: Bleu**.
2. Saisissez le code, par exemple `3760123456784`.
3. Répétez pour chaque combinaison.
4. Cliquez sur **Enregistrer les modifications**, en bas de l'onglet.

![Grille des combinaisons, champ GTIN de la première combinaison entouré](../../../assets/captures/fr/catalog/product-gtin/field.png)

Les espaces et les tirets que vous tapez sont ignorés, comme sur l'emballage : `376 0123 456784` est enregistré `3760123456784`. Un champ laissé vide est accepté.

Dans **Générateur de combinaison**, le champ **GTIN** donne le même code à toutes les combinaisons créées. Laissez-le vide et saisissez les codes ensuite, ligne par ligne.

## Étape 3 : comprendre un refus

Le code est contrôlé à l'enregistrement. Un GTIN compte 8, 12, 13 ou 14 chiffres. Son dernier chiffre est une clé de contrôle calculée à partir des autres, qui sert à repérer une faute de frappe.

Un code refusé donne un message rouge qui dit pourquoi :

- le code contient autre chose que des chiffres : **un GTIN ne contient que des chiffres** ;
- le code n'a pas la bonne longueur : **un GTIN compte 8, 12, 13 ou 14 chiffres, celui-ci en compte** suivi du nombre saisi ;
- la clé de contrôle ne correspond pas : **sa clé de contrôle est fausse, le code a sans doute été mal saisi**.

Par exemple, `3760123456785` est refusé, car sa clé de contrôle devrait être 4. Seule la ligne refusée n'est pas enregistrée : les autres combinaisons du produit le sont. Corrigez le code et enregistrez de nouveau.

Un même code peut être saisi sur deux combinaisons. Il est alors enregistré, mais un avertissement (**Aussi porté par :** suivi des combinaisons concernées) vous invite à vérifier que ce n'est pas une erreur de saisie.

## À ne pas confondre avec la référence fabricant

Le GTIN identifie le produit par son code-barres. La **Référence fabricant** est le numéro que le fabricant donne à son article dans son catalogue. Elle se saisit à part : cliquez sur **Voir les autres champs** sur la ligne de la combinaison, puis remplissez **Référence fabricant**. Pour un produit sans combinaison, ce champ suit le **GTIN** dans le formulaire.

![Autres champs d'une combinaison, Référence fabricant entouré](../../../assets/captures/fr/catalog/product-gtin/more.png)

## Le résultat

Après l'enregistrement, le code reste affiché dans le champ **GTIN** de la combinaison. Vous pouvez ensuite retrouver le produit en tapant ce code dans la recherche de la liste des produits (voir [Retrouver un produit dans la liste](/catalog/find-products/)).
