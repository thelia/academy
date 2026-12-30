---
title: Associer un contenu à une catégorie
description: Relier une page de texte (conseils d'entretien, guide) à une catégorie de produits depuis la fiche de la catégorie.
sidebar:
  order: 50
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:content/link-content-to-category
  - thelia-templates/default-twig:catalog/category/edit.html.twig:65
  - thelia-templates/default-twig:catalog/category/edit.html.twig:212
  - thelia-templates/default-twig:catalog/category/edit.html.twig:215
  - thelia-templates/default-twig:catalog/category/edit.html.twig:218
  - thelia-templates/default-twig:catalog/category/edit.html.twig:262
  - thelia-templates/default-twig:content/edit.html.twig:218
  - thelia-templates/default-twig:src/Controller/Catalog/CategoryRelationsController.php:51
  - thelia-templates/default-twig:src/Controller/Catalog/CategoryRelationsController.php:77
  - thelia-templates/default-twig:src/Controller/Catalog/CategoryRelationsController.php:131
  - thelia-templates/default-twig:assets/controllers/bo-relation-picker_controller.js:9
  - thelia/thelia:core/lib/Thelia/Action/Category.php:155
  - thelia/thelia:core/lib/Thelia/Action/Category.php:171
  - thelia/thelia:core/lib/Thelia/Core/Template/Loop/AssociatedContent.php:58
  - thelia/thelia:core/lib/Thelia/Core/Template/Loop/AssociatedContent.php:73
  - thelia/thelia:core/lib/Thelia/Core/Template/Loop/AssociatedContent.php:84
  - thelia-templates/flexy:category.html.twig
---

Associer un contenu à une catégorie relie une page de texte à un rayon de la boutique. Par exemple, le conseil **Entretien du bois** peut être relié à la catégorie **Salle à manger**.

Le lien est ensuite à la disposition du thème de la boutique, c'est-à-dire de l'habillage qui affiche vos pages aux clients. Le thème Flexy livré avec Thelia ne montre pas ces pages sur la catégorie, mais un thème sur mesure peut le faire, comme expliqué à la fin de cette page.

**Avant de commencer :** il vous faut une catégorie (voir [Créer une catégorie](/catalog/create-category/)) et un contenu déjà créé (voir [Rédiger un contenu (CGV, à propos)](/content/create-content/)).

## Étape 1 : ouvrir la catégorie

1. Dans le menu de gauche, cliquez sur **Catalogue**, puis sur **Catégories**.
2. Dans la liste, cliquez sur le bouton de modification (le crayon) de la catégorie, par exemple **Salle à manger**.

La liste des catégories est décrite dans [Créer une catégorie](/catalog/create-category/).

## Étape 2 : ouvrir l'onglet des contenus associés

Cliquez sur l'onglet **Contenu associé**. Le chiffre à côté du nom est le nombre de contenus déjà reliés à la catégorie.

![Onglets de la fiche d'une catégorie, avec Contenu associé](../../../assets/captures/fr/content/link-content-to-category/tabs.png)

L'onglet affiche le champ **Contenu** et, dessous, le tableau des contenus déjà associés, avec leur numéro (**ID**) et leur **Titre du contenu**.

![Onglet Contenu associé d'une catégorie](../../../assets/captures/fr/content/link-content-to-category/tab.png)

## Étape 3 : chercher et ajouter le contenu

1. Cliquez dans le champ **Rechercher par titre…**.
2. Saisissez quelques lettres du titre du contenu, par exemple `entretien`.
3. Dans la liste qui s'ouvre, cliquez sur le contenu voulu, par exemple **Entretien du cuir**.
4. Cliquez sur le bouton **+** à droite du champ.

![Suggestions de contenus pendant la saisie](../../../assets/captures/fr/content/link-content-to-category/search.png)

La recherche porte sur le titre, dans toutes les langues, et propose 20 contenus au plus. Un contenu déjà associé à la catégorie n'est pas proposé. Sur la capture, **Entretien du bois** est déjà dans le tableau, donc seul **Entretien du cuir** apparaît.

Si la liste affiche **Aucun contenu correspondant.**, aucun titre ne contient ces lettres. Essayez alors un autre mot.

Le choix dans la liste ne suffit pas. Le contenu n'est ajouté qu'au clic sur **+**, qui reste grisé tant qu'aucun contenu n'est choisi.

![Contenu choisi, bouton + à cliquer](../../../assets/captures/fr/content/link-content-to-category/picked.png)

## Étape 4 : vérifier le tableau

Après le clic sur **+**, la page se recharge sur le même onglet et le contenu s'ajoute au tableau.

![Contenus associés à la catégorie Salle à manger](../../../assets/captures/fr/content/link-content-to-category/result.png)

Pour retirer un lien, cliquez sur la corbeille de la ligne, puis sur **Confirmer**. Seul le lien disparaît, et le contenu reste dans son dossier.

L'onglet **Associations** de la fiche d'un contenu ne sert pas à cela, car il range le contenu dans d'autres dossiers.

## Le résultat

Le contenu apparaît dans le tableau de l'onglet **Contenu associé** de la catégorie, et le chiffre de l'onglet augmente d'une unité.

Le lien est enregistré dans la base de la boutique, mais c'est le thème de la boutique qui décide de l'afficher. Le thème Flexy livré avec Thelia ne montre pas ces contenus sur la page d'une catégorie. Sur la boutique de démonstration, la page de la catégorie **Chaises** ne cite aucun des contenus qui lui sont associés. Un thème sur mesure peut les lister.
