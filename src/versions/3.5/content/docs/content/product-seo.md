---
title: Optimiser le référencement d'un produit
description: Choisir l'adresse, le titre et la description que les moteurs de recherche lisent sur la page d'un produit.
sidebar:
  order: 10
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:content/product-seo
  - thelia-templates/default-twig:catalog/product/edit.html.twig:92
  - thelia-templates/default-twig:catalog/product/edit.html.twig:471
  - thelia-templates/default-twig:src/Form/Product/ProductSeoType.php:45
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:337
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:357
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:504
  - thelia/thelia:core/lib/Thelia/Action/BaseAction.php:84
  - thelia/thelia:core/lib/Thelia/Model/Tools/UrlRewritingTrait.php:175
  - thelia/thelia:core/lib/Thelia/Model/Tools/UrlRewritingTrait.php:196
  - thelia/thelia:core/lib/Thelia/Model/Tools/UrlRewritingTrait.php:237
  - thelia-modules/SEOne:Service/SeoDefaultModels/ProductSEO.php:86
  - thelia-modules/SEOne:Service/SeoDefaultModels/ProductSEO.php:103
  - thelia-modules/SEOne:templates/theme-hook/head-top.html.twig:10
  - thelia-modules/SEOne:templates/backOffice/default-twig/SEOne/seo-additional-fields.html.twig:11
  - thelia-modules/SEOne:templates/backOffice/default-twig/SEOne/seo-additional-fields.html.twig:22
  - thelia-templates/flexy:base.html.twig:37
  - thelia-modules/SEOne:Service/MetaTemplate/MetaTemplateService.php:106
  - thelia-templates/flexy:src/Controller/SitemapController.php:15
  - thelia-templates/flexy:src/Service/SitemapGenerator.php
---

Chaque produit a une adresse web, un titre et une description que les moteurs de recherche, comme Google, lisent pour comprendre la page. Vous les réglez dans l'onglet **SEO** de la fiche produit. SEO veut dire référencement, c'est-à-dire l'ensemble des réglages qui aident vos produits à être trouvés dans les moteurs de recherche.

**Avant de commencer :** il vous faut un produit existant. Pour en créer un, voir [Créer un produit](/catalog/create-product/).

## Étape 1 : ouvrir l'onglet SEO

1. Dans le menu, cliquez sur **Catalogue**, puis sur **Produits**.
2. Ouvrez le produit à modifier, par exemple **Banc en pin massif**.
3. Au-dessus de la fiche, cliquez sur l'onglet **SEO**.

![Onglet SEO de la fiche produit](../../../assets/captures/fr/content/product-seo/tab.png)

Le sélecteur de langue **FR**, à droite des onglets, indique la langue des champs. Ce que vous saisissez ne vaut que pour cette langue : changez de langue pour renseigner la version anglaise, par exemple.

## Étape 2 : remplir les champs

1. Dans **URL réécrite**, la fin de l'adresse de la page est déjà remplie. Modifiez-la si besoin, par exemple `banc-en-pin-massif.html`.
2. Dans **Titre de la page**, saisissez le titre, par exemple `Banc en pin massif pour entrée et terrasse | Ma boutique`.
3. Dans **Méta description**, saisissez un résumé de deux phrases, par exemple `Banc en pin massif pour l'entrée, la terrasse ou la cuisine. Consultez les dimensions et les options de livraison.`

![Champs SEO remplis pour le banc en pin massif](../../../assets/captures/fr/content/product-seo/fields.png)

Ce que fait chaque champ :

- **URL réécrite** : l'adresse lisible de la page, sans le nom de domaine `www.ma-boutique.fr` qui la précède. Pour le banc, la page s'ouvre sur `…/banc-en-pin-massif.html`. Si vous changez cette adresse, l'ancienne redirige vers la nouvelle, donc les liens déjà publiés restent valables. Pour les voir ou en ajouter, voir [Rediriger une ancienne adresse](/content/url-redirects/).
- **Titre de la page** : le titre écrit dans la page pour les moteurs de recherche. Le navigateur l'affiche aussi dans l'onglet. Laissé vide, Thelia utilise le titre du gabarit s'il y en a un, sinon le nom du produit.
- **Méta description** : le résumé de la page lu par les moteurs de recherche. Laissée vide, Thelia utilise la description du gabarit s'il y en a un, sinon la description générale de la boutique, la même pour tous les produits.
- **Méta mots-clés** : ce champ s'enregistre, mais la boutique ne l'écrit pas dans la page. Vous pouvez le laisser vide.

Une adresse déjà utilisée par une autre page de la boutique est refusée. Choisissez-en alors une autre.

## Étape 3 : enregistrer

1. Cliquez sur **Enregistrer le SEO**, sous le champ **Méta mots-clés**.

Thelia vous ramène sur l'onglet **SEO**. Ce bouton enregistre les quatre champs ci-dessus pour la langue affichée.

## Le bloc SEOne sous le formulaire

Sous le bouton, le bloc **SEOne** apparaît si le module SEOne est installé et actif. Ce module n'est pas livré avec une installation standard. C'est un second formulaire, avec son propre bouton **Enregistrer**, donc enregistrer l'un n'enregistre pas l'autre.

![Bloc SEOne de l'onglet SEO](../../../assets/captures/fr/content/product-seo/seone.png)

- **Ne pas indexer (noindex)** : demande aux moteurs de recherche de ne pas montrer la page dans leurs résultats.
- **Ne pas suivre les liens (nofollow)** : demande aux moteurs de recherche de ne pas suivre les liens de la page vers d'autres pages.
- L'aide sous ces cases prévient : vérifiez avant de cocher que la page n'attire pas de visiteurs, sinon vous risquez de perdre du référencement. Laissez les cases décochées tant que vous n'avez pas de raison précise.
- Si des gabarits sont définis, un encadré en haut du bloc indique le titre et la description que le gabarit produirait si le champ était vide. Pour les définir une fois pour tous les produits, voir [Générer les balises meta par gabarit](/content/seo-meta-templates/).

Les autres champs du bloc, comme l'URL canonique, la balise H1, les données structurées ou les liens maillés, servent à des réglages avancés que ce tutoriel ne couvre pas.

## Le résultat

Ouvrez la page du produit dans votre boutique : le titre saisi s'affiche dans l'onglet du navigateur, et l'adresse de la page est celle de **URL réécrite**.

La boutique publie aussi un plan du site à l'adresse `/sitemap.xml`, où les moteurs de recherche trouvent les adresses de vos produits et de vos catégories principales. Vous n'avez rien à faire pour le tenir à jour.

Pour faire la même chose sur un rayon, voir [Optimiser le référencement d'une catégorie](/content/category-seo/).
