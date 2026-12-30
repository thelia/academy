---
title: Créer un produit
description: Ajouter un produit au catalogue avec sa référence, son titre, sa catégorie et son prix de base.
sidebar:
  order: 20
thelia: '3.4'
verified: 2026-12-30
sources:
  - capture:catalog/create-product
  - thelia-templates/default-twig:catalog/product/list.html.twig:22
  - thelia-templates/default-twig:catalog/product/_create_modal.html.twig:15
  - thelia-templates/default-twig:catalog/product/_create_modal.html.twig:58
  - thelia-templates/default-twig:catalog/product/edit.html.twig:58
  - thelia-templates/default-twig:form/bo_form_theme.html.twig:38
  - thelia-templates/default-twig:src/Form/Product/ProductType.php:46
  - thelia-templates/default-twig:src/Form/Product/ProductType.php:50
  - thelia-templates/default-twig:src/Form/Product/ProductType.php:54
  - thelia-templates/default-twig:src/Form/Product/ProductType.php:72
  - thelia-templates/default-twig:src/Form/Product/ProductType.php:77
  - thelia-templates/default-twig:src/Form/Product/ProductType.php:81
  - thelia-templates/default-twig:src/Form/Product/ProductType.php:86
  - thelia-templates/default-twig:src/Form/Product/ProductType.php:91
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:146
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:422
  - thelia-templates/default-twig:catalog/category/list.html.twig:134
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:875
  - thelia/thelia:setup/insert.sql:2141
  - thelia-templates/default-twig:catalog/product/edit.html.twig:229
  - thelia-templates/default-twig:catalog/product/edit.html.twig:383
  - thelia-templates/default-twig:catalog/product/_related_tab.html.twig
  - thelia-templates/default-twig:catalog/product/_create_modal.html.twig:29
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:190
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:979
  - thelia-templates/default-twig:catalog/product/edit.html.twig:136
---

Un produit est un article que vous vendez, avec sa référence, son titre, son prix et sa catégorie. Ce tutoriel crée la fiche d'un produit avec un premier prix. Les photos, et le détail du prix et du stock, se règlent ensuite dans leurs propres pages.

**Avant de commencer :** il vous faut au moins une [catégorie](/catalog/create-category/) et une règle de taxe. La boutique contient une règle de taxe par défaut, voir [Régler la TVA](/settings/tax-rules/).

## Étape 1 : ouvrir le formulaire

1. Dans le menu de gauche, cliquez sur **Catalogue**, puis sur **Produits**.
2. Cliquez sur **Ajouter un nouveau produit**, en haut à droite.

![Liste des produits, bouton Ajouter un nouveau produit](../../../assets/captures/fr/catalog/create-product/list.png)

Vous pouvez aussi cliquer sur le titre d'une catégorie dans **Catalogue**, **Catégories**, puis sur **Ajouter un nouveau produit**. La catégorie est alors déjà choisie.

## Étape 2 : remplir la fenêtre

La fenêtre **Créer un nouveau produit** s'ouvre. Un libellé suivi d'une étoile est obligatoire. Un libellé suivi de **(facultatif)** peut rester vide.

![Fenêtre Créer un nouveau produit](../../../assets/captures/fr/catalog/create-product/modal.png)

Champs obligatoires :

1. Dans **Référence produit**, saisissez un code que vous choisissez pour retrouver le produit, par exemple `TSHIRT-BIO-01`.
2. Dans **Titre du produit**, saisissez le nom affiché aux clients, par exemple `T-shirt coton bio`.
3. Dans **Catégorie par défaut**, choisissez le rayon du produit, par exemple `Vêtements`. La liste présélectionne la catégorie d'où vous avez ouvert la fenêtre, ou, depuis la liste des produits, la première catégorie créée. Changez-la si ce n'est pas la bonne.
4. Dans **Prix de base HT**, saisissez le prix hors taxes, par exemple `25`. « HT » veut dire hors taxes, c'est le prix avant la TVA.
5. Dans **Devise**, gardez la devise proposée.
6. Dans **Règle de taxe**, choisissez la TVA du produit. Les règles sont listées dans l'ordre de leur création. La première est celle créée à l'installation, qui reste la règle par défaut tant que vous ne l'avez pas changée.

Champs facultatifs :

- **Ce produit est en ligne** : cochée au départ. Le produit est visible par les clients dès sa création. Décochez la case si la fiche n'est pas prête (voir [Mettre un produit en ligne ou hors ligne](/catalog/publish-product/)).
- **Produit virtuel (pas d'expédition physique)** : à cocher pour un article sans livraison, par exemple un fichier à télécharger.
- **Poids (kg)** : par exemple `0,2`.
- **Stock** : le nombre d'unités disponibles, par exemple `50`.

Sur la boutique de démonstration, cette fenêtre peut afficher des noms de catégorie dans une autre langue que l'interface, par exemple **Living Room** pour **Salon**. Les catégories suivent la langue de modification (voir l'étape 4), les règles de taxe celle de l'interface. Ce sont les mêmes éléments.

Si un champ obligatoire reste vide, le produit n'est pas créé. Le prix TTC, la TVA et le stock se règlent plus finement dans [Fixer le prix, la TVA et le stock](/catalog/set-price-stock/).

## Étape 3 : créer le produit

1. Cliquez sur **Créer**.

Pour fermer la fenêtre sans rien créer, cliquez sur **Annuler**.

## Étape 4 : compléter la fiche

La fiche du nouveau produit s'ouvre sur l'onglet **Général**. Elle est montrée ici avec le produit de démo **Horatio**.

Le bouton avec un drapeau, à droite des onglets, indique la langue dans laquelle vous modifiez la fiche, qui n'est pas toujours celle de l'interface. Pour écrire le titre et les textes dans une autre langue, cliquez sur ce bouton, puis choisissez la langue sous **Modifier en**.

![Fiche d'un produit, onglet Général](../../../assets/captures/fr/catalog/create-product/result.png)

Dans cet onglet, vous renseignez le **Résumé**, en une ou deux phrases, et la **Description détaillée**, qui est le texte complet. Cliquez sur **Enregistrer**, en haut ou en bas de la page, pour garder vos changements.

Les autres onglets servent à compléter la fiche :

![Onglets d'une fiche produit](../../../assets/captures/fr/catalog/create-product/tabs.png)

- **Déclinaisons & caractéristiques** : les déclinaisons (couleur, taille) et les caractéristiques (matière) du produit. L'onglet demande d'abord de choisir un gabarit de produit, la liste des déclinaisons et caractéristiques qu'il propose.
- **Combinaisons** : les variantes vendues, chacune avec sa référence, son prix et son stock, par exemple un T-shirt en taille M et en bleu.
- **Associés** : des contenus du site et des produits à proposer avec celui-ci (accessoires, produits complémentaires).
- **Images** : voir [Ajouter des images à un produit](/catalog/add-product-images/).
- **Documents** : une notice ou une fiche technique à joindre.
- **SEO** : le texte et l'adresse de la page pour les moteurs de recherche.

## Le résultat

Le produit apparaît dans **Catalogue**, **Produits**, avec sa référence, son titre et son prix. Une pastille verte dans la colonne **En ligne** signale qu'il est visible des clients.
