---
title: Créer une déclinaison (taille, couleur)
description: Définir un choix proposé au client, comme la taille ou la couleur, et la liste de ses valeurs.
sidebar:
  order: 120
thelia: '3.4'
verified: 2026-12-30
sources:
  - capture:catalog/create-attribute
  - thelia-templates/default-twig:configuration/index.html.twig:17
  - thelia-templates/default-twig:configuration/index.html.twig:22
  - thelia-templates/default-twig:configuration/attribute/list.html.twig:21
  - thelia-templates/default-twig:configuration/attribute/list.html.twig:23
  - thelia-templates/default-twig:configuration/attribute/list.html.twig:65
  - thelia-templates/default-twig:configuration/attribute/list.html.twig:69
  - thelia-templates/default-twig:src/Form/Attribute/AttributeType.php:38
  - thelia-templates/default-twig:src/Form/Attribute/AttributeType.php:53
  - thelia-templates/default-twig:src/Controller/Configuration/AttributeController.php:98
  - thelia-templates/default-twig:src/Controller/Configuration/AttributeController.php:235
  - thelia-templates/default-twig:src/Controller/Configuration/AttributeController.php:365
  - thelia-templates/default-twig:configuration/attribute/edit.html.twig:22
  - thelia-templates/default-twig:configuration/attribute/edit.html.twig:24
  - thelia-templates/default-twig:configuration/attribute/edit.html.twig:27
  - thelia-templates/default-twig:configuration/attribute/edit.html.twig:37
  - thelia-templates/default-twig:configuration/attribute/edit.html.twig:81
  - thelia-templates/default-twig:configuration/attribute/edit.html.twig:103
  - thelia-templates/default-twig:configuration/attribute/edit.html.twig:107
  - thelia-templates/default-twig:configuration/attribute/edit.html.twig:114
  - thelia-templates/default-twig:configuration/attribute/edit.html.twig:120
  - thelia-templates/default-twig:configuration/attribute/edit.html.twig:145
  - thelia-templates/default-twig:src/Controller/Configuration/AttributeAvController.php:75
  - thelia-templates/default-twig:src/Controller/Configuration/AttributeAvController.php:143
  - thelia-templates/default-twig:assets/controllers/bo-inline-edit_controller.js:4
  - thelia-templates/default-twig:components/SaveModeToolbar/SaveModeToolbar.html.twig:35
  - thelia-templates/default-twig:src/Service/Product/CombinationsTabContextBuilder.php:342
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:709
  - thelia/thelia:core/lib/Thelia/Action/Attribute.php:36
  - thelia/thelia:core/lib/Thelia/Action/Attribute.php:48
  - thelia/thelia:core/lib/Thelia/Action/Attribute.php:95
  - thelia/thelia:core/lib/Thelia/Core/Event/Attribute/AttributeCreateEvent.php:47
  - thelia/thelia:core/lib/Thelia/Action/Attribute.php:116
---

Une déclinaison est un choix que le client fait avant d'acheter un produit, par exemple la **Taille** ou la **Couleur**. Ce tutoriel crée une déclinaison et ses valeurs (S, M, L), que vous réutiliserez sur tous les produits concernés.

**Avant de commencer :** il vous faut un compte administrateur. Les valeurs sont les choix possibles d'une déclinaison. Pour **Taille**, ce sont par exemple `S`, `M` et `L`.

## Étape 1 : ouvrir la liste des déclinaisons

1. Dans le menu de gauche, cliquez sur **Configuration**.
2. Dans le bloc **Catalogue produits**, cliquez sur la carte **Déclinaisons produit**.

![Page Configuration, carte Déclinaisons produit](../../../assets/captures/fr/catalog/create-attribute/configuration.png)

La page s'intitule **Gestion des déclinaisons**. Son fil d'Ariane, la ligne de liens en haut de la page, la nomme **Attributs** : c'est le même écran.

## Étape 2 : créer la déclinaison

1. Cliquez sur **Ajouter une déclinaison**, en haut à droite.

![Liste des déclinaisons, bouton Ajouter une déclinaison](../../../assets/captures/fr/catalog/create-attribute/list.png)

2. Dans la fenêtre **Créer une nouvelle déclinaison**, saisissez dans **Titre** le nom du choix, par exemple `Taille`. Ce champ est obligatoire.
3. La case **Ajouter à tous les gabarits de produit** n'a pas d'effet pour le moment : qu'elle soit cochée ou non, la nouvelle déclinaison est ajoutée à tous les gabarits qui existent déjà. Pour la garder dans certains gabarits seulement, retirez-la ensuite des autres (voir l'étape 5). Un gabarit est la liste des déclinaisons et des caractéristiques qu'un type de produit utilise, voir [Créer un gabarit de produit](/catalog/product-template/).
4. Cliquez sur **Créer**.

![Fenêtre Créer une nouvelle déclinaison, titre Taille saisi](../../../assets/captures/fr/catalog/create-attribute/modal.png)

La page de la déclinaison s'ouvre. Son bloc **Valeurs** est vide : il reste à lui ajouter ses valeurs.

## Étape 3 : ajouter les valeurs

La page de la déclinaison est coupée en deux. Le bloc **Général** à gauche contient son titre. Le bloc **Valeurs** à droite liste ses choix. La capture montre la déclinaison **Couleur** de la boutique de démonstration.

1. Dans le bloc **Valeurs**, cliquez sur **Ajouter**.

![Page d'une déclinaison, bloc Valeurs et bouton Ajouter](../../../assets/captures/fr/catalog/create-attribute/edit.png)

2. Dans la fenêtre **Ajouter une valeur de déclinaison**, saisissez dans **Titre** un choix, par exemple `S`. Ce champ est obligatoire.
3. Cliquez sur **Ajouter**.

![Fenêtre Ajouter une valeur de déclinaison](../../../assets/captures/fr/catalog/create-attribute/value-modal.png)

La page se recharge et la valeur apparaît dans le tableau. Recommencez pour `M`, `L` et les suivantes.

Dans le tableau des valeurs :

- pour corriger une valeur, cliquez dans son champ, changez le texte, puis appuyez sur Entrée ou cliquez ailleurs. La modification est enregistrée tout de suite. Une valeur ne peut pas être laissée vide ;
- pour changer l'ordre, glissez la ligne par la poignée à gauche de la ligne (une info-bulle indique « Glisser pour réordonner ») ;
- pour retirer une valeur, cliquez sur la corbeille de sa ligne, puis confirmez la question **Supprimer cette valeur ?**.

## Étape 4 : renommer la déclinaison

Le titre, le **Résumé**, la **Description détaillée** et la **Conclusion** se modifient dans le bloc **Général**. Les trois derniers sont facultatifs.

1. Changez le texte voulu.
2. Cliquez sur **Enregistrer** pour rester sur la page, ou sur **Enregistrer et fermer** pour revenir à la liste. **Fermer** quitte la page sans enregistrer.

Le sélecteur de langue sous le titre de la page (par exemple **FR**) choisit la langue dans laquelle vous écrivez le titre et les valeurs.

## Étape 5 : rattacher la déclinaison à un gabarit

Une déclinaison n'apparaît dans la fiche d'un produit que si le gabarit de ce produit la contient. Pour choisir les gabarits un par un, suivez [Créer un gabarit de produit](/catalog/product-template/). Pour tous les gabarits à la fois, utilisez en haut de la page de la déclinaison :

- **Ajouter à tous les gabarits** ;
- **Retirer de tous les gabarits**.

Ces deux actions sont aussi dans le menu à trois points de chaque ligne de la liste.

Sur un produit dont le gabarit contient la déclinaison, l'onglet **Combinaisons** propose **Ajouter une combinaison** : une liste de choix par déclinaison, avec une entrée **- Non utilisé -** pour ne pas s'en servir. Le prix et le stock de chaque combinaison se règlent dans [Fixer le prix, la TVA et le stock](/catalog/set-price-stock/).

## Le résultat

La déclinaison figure dans la liste **Gestion des déclinaisons**. Sa page montre ses valeurs dans le bloc **Valeurs**.
