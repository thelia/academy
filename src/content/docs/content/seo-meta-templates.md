---
title: Générer les balises meta par gabarit
description: Écrire une fois un modèle de titre et de description pour tous les produits, catégories, contenus et dossiers, au lieu de les saisir page par page.
sidebar:
  order: 25
  badge:
    text: Module
    variant: note
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:content/seo-meta-templates
  - thelia-templates/default-twig:src/Service/Module/ModuleListPresenter.php:135
  - thelia-templates/default-twig:module/list.html.twig:178
  - thelia-modules/SEOne:templates/backOffice/default-twig/SEOne/module_configuration.html.twig:2
  - thelia-modules/SEOne:templates/backOffice/default-twig/SEOne/module_configuration.html.twig:41
  - thelia-modules/SEOne:templates/backOffice/default-twig/SEOne/module_configuration.html.twig:147
  - thelia-modules/SEOne:templates/backOffice/default-twig/SEOne/module_configuration.html.twig:190
  - thelia-modules/SEOne:Form/MetaTemplateForm.php:94
  - thelia-modules/SEOne:Form/MetaTemplateForm.php:101
  - thelia-modules/SEOne:Controller/ConfigurationController.php:134
  - thelia-modules/SEOne:Controller/ConfigurationController.php:195
  - thelia-modules/SEOne:Hook/ConfigurationHook.php:30
  - thelia-modules/SEOne:Hook/SeoFormHook.php:85
  - thelia-modules/SEOne:templates/backOffice/default-twig/SEOne/seo-additional-fields.html.twig:11
  - thelia-modules/SEOne:Service/MetaTemplate/MetaTemplateField.php:22
  - thelia-modules/SEOne:Service/MetaTemplate/MetaTemplateRenderer.php:20
  - thelia-modules/SEOne:Service/MetaTemplate/MetaTemplateRenderer.php:107
  - thelia-modules/SEOne:Service/MetaTemplate/MetaTemplateRepository.php:150
  - thelia-modules/SEOne:Service/MetaTemplate/MetaTemplateService.php:106
  - thelia-modules/SEOne:Service/MetaTemplate/Resolver/ProductVariableResolver.php:34
  - thelia-modules/SEOne:Service/MetaTemplate/Resolver/ProductVariableResolver.php:57
  - thelia-modules/SEOne:Service/MetaTemplate/Resolver/CategoryVariableResolver.php:37
  - thelia-modules/SEOne:Service/MetaTemplate/Resolver/ContentVariableResolver.php:37
  - thelia-modules/SEOne:Service/MetaTemplate/Resolver/FolderVariableResolver.php:36
  - thelia-modules/SEOne:Service/SeoDefaultModels/ProductSEO.php:86
  - thelia-modules/SEOne:Service/SeoDefaultModels/ProductSEO.php:103
  - thelia-modules/SEOne:I18n/fr_FR.php:38
  - thelia-modules/SEOne:I18n/fr_FR.php:52
  - thelia-templates/default-twig:src/Form/Product/ProductType.php:132
---

Chaque page de la boutique a un titre et une description, appelés balises meta, que les moteurs de recherche, comme Google, lisent. Les écrire page par page est long sur un grand catalogue. Un gabarit est une phrase modèle, par exemple « nom du produit | catégorie | nom de la boutique », que Thelia remplit avec les données de chaque page.

**Avant de commencer :** le module **SEOne** doit être installé et activé, car il n'est pas livré avec une installation standard. Voir [Installer, activer ou désactiver un module](/settings/manage-modules/). Pour régler un produit seul, voir [Optimiser le référencement d'un produit](/content/product-seo/).

Un gabarit ne remplace jamais ce que vous avez saisi à la main. Il ne sert que lorsque le **Titre de la page** ou la **Méta description** de la fiche est vide.

## Étape 1 : ouvrir les réglages de SEOne

1. Dans le menu, cliquez sur **Modules**, puis sur **Modules**.
2. Cliquez sur le nom **SEOne** dans la liste. Si la liste est longue, tapez `SEOne` dans le champ de recherche en haut.

![Liste des modules, SEOne encadré](../../../assets/captures/fr/content/seo-meta-templates/modules.png)

La page de réglages de SEOne s'ouvre. Elle contient plusieurs cartes. La carte à utiliser s'appelle **Gabarits de balises meta**.

![Carte Gabarits de balises meta](../../../assets/captures/fr/content/seo-meta-templates/card.png)

- **Longueur maximale du titre** : 60 caractères par défaut. Thelia coupe, à la fin d'un mot, le titre produit par un gabarit qui dépasse cette longueur.
- **Longueur maximale de la description** : 160 caractères par défaut. Même principe.
- Les quatre sections **Catégories**, **Contenus**, **Dossiers** et **Produits** ont chacune leurs gabarits. Cliquez sur le nom d'une section pour l'ouvrir. Un contenu est une page d'information, comme des conditions de vente ou une page « à propos », et un dossier regroupe des contenus. Voir [Rédiger un contenu](/content/create-content/) et [Créer un dossier](/content/create-folder/).

Les deux longueurs acceptent un nombre de 10 à 500.

## Étape 2 : choisir les variables

Une variable est un mot entouré de signes pourcent, comme `%title%`. Thelia la remplace par la valeur de la page. Ouvrez la section **Produits**. Un tableau donne, pour une fiche d'exemple, la valeur de chaque variable.

![Section Produits : variables, gabarits remplis et compteurs](../../../assets/captures/fr/content/seo-meta-templates/product.png)

Pour les produits :

- `%title%` : le nom du produit.
- `%description%` : la **Description détaillée**, sans mise en forme.
- `%chapo%` : le **Résumé** du produit, sans mise en forme.
- `%ref%` : la référence du produit.
- `%brand%` : la marque.
- `%category_title%` : la catégorie par défaut du produit.
- `%taxed_price%` et `%untaxed_price%` : le prix avec taxes et le prix hors taxes de la combinaison par défaut, dans la devise du visiteur. Ils restent vides si le prix n'est pas affiché au visiteur. Voir [Créer les combinaisons d'un produit](/catalog/product-combinations/).
- `%store_name%` : le nom de votre boutique.

Les autres sections ont leurs propres variables :

- **Catégories** : `%title%`, `%description%`, `%chapo%`, `%number_products%` (nombre de produits en ligne de la catégorie) et `%category_parent_title%` (nom de la catégorie parente, vide pour une catégorie de premier niveau).
- **Contenus** : `%title%`, `%description%`, `%chapo%` et `%folder_parent_title%` (nom du dossier du contenu).
- **Dossiers** : `%title%`, `%description%`, `%chapo%` et `%folder_parent_title%` (nom du dossier parent, vide pour un dossier de premier niveau).

`%store_name%` est disponible dans les quatre sections.

## Étape 3 : écrire les gabarits

1. Dans la section **Produits**, cliquez dans le champ **Titre**.
2. Tapez le gabarit, par exemple `%title% | %category_title% | %store_name%`. Pour insérer une variable sans la taper, cliquez sur son bouton sous le champ, et elle s'y ajoute.
3. Cliquez dans le champ **Description**.
4. Tapez le gabarit, par exemple `%title% (réf. %ref%) à %taxed_price%. %chapo%`.

Sous chaque champ, un compteur indique la longueur du gabarit lui-même, par exemple `41 / 60`. Le texte final dépend des données de chaque page.

Trois règles s'appliquent :

- Une variable inconnue est refusée à l'enregistrement, avec la liste des variables permises.
- Une variable vide disparaît, ainsi que le séparateur (`|`, `-`, virgule) qui la suivait ou la précédait. Ainsi, un produit sans catégorie ne donne pas « Banc | | Thelia ».
- Un texte plus long que la longueur maximale est coupé à la fin d'un mot.

## Étape 4 : vérifier avec l'aperçu

L'aperçu applique vos gabarits à la fiche de votre choix, sans rien enregistrer. Il utilise ce qui est tapé dans les champs, même si vous n'avez pas encore enregistré.

1. Sous les champs, dans **Fiche (choisissez-la ou saisissez son identifiant)**, tapez le numéro d'un produit, par exemple `31`, ou choisissez-le dans la liste proposée (les 50 premiers produits).
2. Cliquez sur **Afficher l'aperçu**.

![Aperçu du titre et de la description du banc en pin massif](../../../assets/captures/fr/content/seo-meta-templates/preview.png)

Le résultat montre le titre et la description obtenus, avec leur longueur. Ici le **Résumé** du banc est vide, donc la description s'arrête après le prix, sans espace ni ponctuation en trop. Une variable inconnue est signalée sous le résultat et retirée du texte.

## Étape 5 : enregistrer

1. En bas de la carte **Gabarits de balises meta**, cliquez sur **Enregistrer**.

Les gabarits sont enregistrés pour la langue affichée, indiquée par le sélecteur **FR** en haut à droite de la carte. Pour la boutique en anglais, changez de langue dans ce sélecteur, puis écrivez les gabarits anglais et enregistrez de nouveau. Les deux longueurs maximales valent pour toutes les langues.

## Étape 6 : régler le nom et la description de la boutique (facultatif)

La carte **Configuration boutique**, plus haut sur la même page, sert de dernier recours. Elle a son propre bouton **Enregistrer**, donc enregistrer l'une des cartes n'enregistre pas l'autre.

![Carte Configuration boutique](../../../assets/captures/fr/content/seo-meta-templates/store.png)

- **Nom de la boutique** : la valeur de `%store_name%` dans les gabarits. Vide, Thelia prend le nom saisi dans la page **Informations de la boutique** de **Configuration**.
- **Description de la boutique** : la description utilisée par une page qui n'a ni description saisie, ni gabarit.

## Ce qu'affiche une page

Pour le titre comme pour la description, Thelia choisit dans cet ordre :

1. Ce que vous avez saisi dans la fiche (**Titre de la page**, **Méta description**).
2. Le gabarit de la section, s'il existe et donne un résultat non vide.
3. Pour le titre, le nom de la fiche, puis le nom de la boutique. Pour la description, la **Description de la boutique** ou, à défaut, la description générale de la boutique.

Dans l'onglet **SEO** d'une fiche, un encadré en haut du bloc SEOne indique ce que le gabarit produirait si le champ était vide.

## Le résultat

Une fois les gabarits enregistrés, un produit dont les champs **Titre de la page** et **Méta description** sont vides prend le titre et la description du gabarit. L'aperçu du banc en pin massif donne « Banc en pin massif | Salle à manger | Thelia » et « Banc en pin massif (réf. BANC-PIN-01) à 178,80 €. ».
