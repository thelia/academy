---
title: Optimiser le référencement d'une catégorie
description: Choisir l'adresse, le titre et la description que les moteurs de recherche lisent sur la page d'un rayon de la boutique.
sidebar:
  order: 20
thelia: '3.5.0'
verified: 2026-12-11
sources:
  - capture:content/category-seo
  - thelia-templates/default-twig:catalog/category/edit.html.twig:76
  - thelia-templates/default-twig:catalog/category/edit.html.twig:308
  - thelia-templates/default-twig:src/Form/Catalog/CategorySeoType.php:45
  - thelia-templates/default-twig:src/Controller/Catalog/CategoryController.php:187
  - thelia-templates/default-twig:src/Controller/Catalog/CategoryController.php:464
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:1886
  - thelia/thelia:core/lib/Thelia/Model/Tools/UrlRewritingTrait.php:174
  - thelia/thelia:core/lib/Thelia/Model/Tools/UrlRewritingTrait.php:236
  - thelia-modules/SEOne:Service/SeoDefaultModels/CategorySEO.php:129
  - thelia-modules/SEOne:Service/SeoDefaultModels/CategorySEO.php:147
  - thelia-modules/SEOne:Hook/SeoFormHook.php:41
  - thelia-modules/SEOne:templates/theme-hook/head-top.html.twig:10
  - thelia-templates/flexy:base.html.twig:37
  - thelia-modules/SEOne:Service/MetaTemplate/MetaTemplateService.php:106
---

Une catégorie est un rayon de la boutique qui regroupe des produits, par exemple **Chaises** ou **Tabourets**. Comme pour un produit, elle a une adresse web, un titre et une description que les moteurs de recherche, comme Google, lisent pour comprendre la page. Ces réglages se font dans l'onglet **SEO** de la catégorie.

**Avant de commencer :** il vous faut une catégorie existante. Les réglages d'un produit sont décrits dans [Optimiser le référencement d'un produit](/content/product-seo/) : les champs sont les mêmes.

## Étape 1 : ouvrir la catégorie

1. Dans le menu, cliquez sur **Catalogue**, puis sur **Catégories**.
2. Si la catégorie est rangée dans une autre catégorie, cliquez sur le nom de cette dernière pour afficher son contenu. Ici, **Chaises** est rangée dans **Salle à manger**.
3. Sur la ligne de la catégorie, dans la colonne **Actions**, cliquez sur le bouton en forme de crayon.

![Liste des catégories de Salle à manger, bouton de modification de Chaises encadré](../../../assets/captures/fr/content/category-seo/list.png)

## Étape 2 : ouvrir l'onglet SEO

1. Au-dessus de la fiche, cliquez sur l'onglet **SEO**.

![Onglet SEO de la catégorie Chaises](../../../assets/captures/fr/content/category-seo/tab.png)

Le sélecteur de langue **FR**, à droite des onglets, indique la langue des champs. Ce que vous saisissez ne vaut que pour cette langue.

## Étape 3 : remplir les champs

1. Dans **URL réécrite**, la fin de l'adresse de la page est déjà remplie (`chaises.html`). Modifiez-la si besoin, par exemple `chaises-salle-a-manger.html`.
2. Dans **Titre de la page**, saisissez le titre, par exemple `Chaises pour salle à manger | Ma boutique`.
3. Dans **Méta description**, saisissez un résumé en une ou deux phrases, par exemple `Découvrez toutes nos chaises et choisissez celle qui va avec votre table.`

![Champs SEO remplis pour la catégorie Chaises](../../../assets/captures/fr/content/category-seo/fields.png)

Ce que fait chaque champ :

- **URL réécrite** : l'adresse lisible de la page, sans le nom de domaine (le début de l'adresse, par exemple `www.ma-boutique.fr`). Si vous la changez, l'ancienne adresse redirige vers la nouvelle : les liens déjà publiés restent valables. Une adresse déjà prise par une autre page de la boutique est refusée.
- **Titre de la page** : le titre lu par les moteurs de recherche, affiché aussi dans l'onglet du navigateur. Laissé vide, Thelia utilise le titre du gabarit s'il y en a un, sinon le nom de la catégorie.
- **Méta description** : le résumé de la page lu par les moteurs de recherche. Laissée vide, Thelia utilise la description du gabarit s'il y en a un, sinon la description générale de la boutique, la même pour toutes les pages sans résumé.
- **Méta mots-clés** : ce champ s'enregistre, mais la boutique ne l'écrit pas dans la page. Vous pouvez le laisser vide.

## Étape 4 : enregistrer

1. Cliquez sur **Enregistrer le SEO**, sous le champ **Méta mots-clés**.

Thelia revient sur l'onglet **SEO**. Ce bouton enregistre les quatre champs pour la langue affichée.

Sous ce bouton, le bloc **SEOne** (fourni par le module SEOne, absent d'une installation standard) propose les mêmes réglages avancés que sur un produit (cases **Ne pas indexer (noindex)** et **Ne pas suivre les liens (nofollow)**, **Balise H1**, **Surcharge de l'URL canonique**…). Il a son propre bouton **Enregistrer**. Les cases **noindex** et **nofollow** sont expliquées dans [Optimiser le référencement d'un produit](/content/product-seo/).

## Le résultat

Ouvrez la catégorie dans votre boutique : le titre saisi s'affiche dans l'onglet du navigateur, et l'adresse de la page est celle de **URL réécrite**.

Pour remplir ces champs automatiquement sur toutes les catégories, voir [Générer les balises meta par gabarit](/content/seo-meta-templates/).
