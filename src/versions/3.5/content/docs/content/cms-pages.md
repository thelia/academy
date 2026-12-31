---
title: Composer ses pages à la souris
description: Créer une page de votre site, y ajouter des sections de texte et d'images, puis la publier.
thelia: '3.5.0'
verified: 2026-12-30
sidebar:
  order: 60
  badge:
    text: Module
    variant: note
sources:
  - capture:content/cms-pages
  - openstudio-fr/cms-bundle:src/Page/Admin/CmsPageAdminController.php
  - openstudio-fr/cms-bundle:src/Page/Admin/CmsPageType.php
  - openstudio-fr/cms-bundle:src/Page/Admin/PageStatus.php
  - openstudio-fr/cms-bundle:src/Page/Admin/PageOnlineMessage.php
  - openstudio-fr/cms-bundle:src/Generation/Admin/SectionChoices.php
  - openstudio-fr/cms-bundle:src/Content/Theme/ThemeComponentSection.php
  - capture:content/cms-forms
  - openstudio-fr/cms-bundle:src/Generation/Admin/PageScreenTarget.php
  - openstudio-fr/cms-bundle:templates/backOffice/default-twig/content/edit.html.twig
  - openstudio-fr/cms-bundle:templates/backOffice/default-twig/pages/edit.html.twig
  - thelia-modules/TheliaCMS:README.md:324
  - openstudio-fr/cms-bundle:src/Preview/PreviewLink.php
  - openstudio-fr/cms-bundle:templates/backOffice/default-twig/assets/page-address.js
---

Une page est un texte de votre site qui a sa propre adresse, par exemple « Notre histoire » ou « Livraison ». Vous la construisez sans écrire de code, en empilant des sections comme un texte, une image ou des colonnes, puis vous la publiez.

**Avant de commencer :** le module **TheliaCMS** doit être installé et activé, car il n'est pas livré avec une installation standard. Le menu de gauche affiche alors **CMS**, la partie du back-office qui gère les pages du site.

## Comprendre le brouillon et la publication

Une page a deux états de travail. Ce que vous écrivez reste un **brouillon** que vos visiteurs ne voient pas. Le bouton **Publier** met le brouillon en ligne. Vous pouvez ainsi modifier une page déjà en ligne sans que les visiteurs voient le travail en cours.

La publication se fait langue par langue, donc une page peut être **Publiée** en français et **Brouillon** en anglais.

## Étape 1 : créer la page

1. Dans le menu de gauche, cliquez sur **CMS**, puis sur **Pages**.
2. Cliquez sur **Nouvelle page**.

![La liste des pages](../../../assets/captures/fr/content/cms-pages/list.png)

3. Dans **Titre**, saisissez le titre de la page. Exemple : `Notre histoire`.
4. Dans **Adresse de la page**, saisissez la fin de l'adresse de la page sur votre site. Exemple : `notre-histoire`, pour l'adresse `/notre-histoire`. Si vous laissez ce champ vide, l'adresse est déduite du titre à l'enregistrement. Le bouton **Régénérer depuis le titre** remplit le champ à partir du titre.
5. Laissez les autres réglages tels quels pour une première page : **En ligne** sur **Oui**, **Bandeau de titre** sur **Afficher le bandeau de titre** et **Gabarit** sur `default`.
6. Cliquez sur **Enregistrer**.

![Le formulaire de création d'une page](../../../assets/captures/fr/content/cms-pages/new.png)

Ces réglages se changent plus tard :

- **Page parente** : pour ranger la page sous une autre. L'adresse de la page parente se place alors devant la sienne ;
- **Bandeau de titre** : le bandeau montre le titre en grand en haut de la page. Avec **Ouvrir sur les sections**, la page commence directement par ses sections, comme une page d'accueil ;
- **En ligne** : sur **Non**, la page est masquée même publiée ;
- **Gabarit** : la mise en page de la page et les champs supplémentaires qu'elle porte.

Enregistrer ne met en ligne que ces réglages. Le contenu, lui, n'est visible qu'une fois publié (étape 5). La page apparaît dans la liste avec la mention **Brouillon** tant qu'elle n'est pas publiée.

## Étape 2 : ouvrir l'écran du contenu

1. Après l'enregistrement, l'écran **Modifier la page** s'ouvre. Cliquez sur **Modifier le contenu**.

![L'écran Modifier la page, avec le bouton Modifier le contenu](../../../assets/captures/fr/content/cms-pages/edit.png)

Pour y revenir plus tard, ouvrez la page depuis **CMS** > **Pages** en cliquant sur son titre, puis sur **Modifier le contenu**.

## Étape 3 : ajouter une section

Une section est un bloc de la page. Sur une page neuve, l'écran du contenu est vide.

![L'écran du contenu d'une page encore vide](../../../assets/captures/fr/content/cms-pages/empty.png)

1. Cliquez sur **Ou ajoutez une section à la main**. Sur une page qui a déjà des sections, cliquez sur **Ajouter une section**, sous la dernière section de l'aperçu.
2. Dans la fenêtre **Ajouter une section**, cliquez sur le type de section voulu. Exemple : **Texte libre**, pour des paragraphes, des intertitres et des listes.

![La fenêtre « Ajouter une section »](../../../assets/captures/fr/content/cms-pages/add.png)

Les sections sont rangées par groupes :

- **Texte et médias** : texte libre, titre, image, colonnes, mises en avant, vidéo, bandeau de titre ;
- **Boutique** : rangée de produits, catégories principales, carte de catégorie, carte produit ;
- **Avis et réassurance** : avis clients, et réassurance, c'est-à-dire de courtes lignes qui rassurent l'acheteur sur la livraison, les retours ou le paiement ;
- **Contenu du site** : par exemple un formulaire, voir [Créer un formulaire de contact](/content/cms-forms/) ;
- **Blocs du site** : les composants créés pour votre site, quand il y en a ;
- **Autres composants** : d'autres éléments de votre thème, quand il y en a. Leurs noms et leurs descriptions peuvent s'afficher en anglais.

La section est ajoutée à la fin de la page avec un texte d'exemple, à remplacer par le vôtre.

## Étape 4 : écrire le contenu de la section

1. Dans la colonne de gauche, cliquez sur l'onglet **Sections**. La liste **Les sections du brouillon** s'affiche.
2. Cliquez sur **Modifier à la main** sous la section.
3. Remplacez le texte d'exemple par le vôtre. Dans l'éditeur, les boutons du haut mettent en gras, en italique, créent une liste ou un lien.
4. Cliquez sur **Enregistrer cette section**.

![La liste des sections du brouillon](../../../assets/captures/fr/content/cms-pages/sections.png)

![La fenêtre d'édition d'une section de texte libre](../../../assets/captures/fr/content/cms-pages/edit-section.png)

À droite de chaque section, deux icônes la dupliquent ou la retirent. Avec plusieurs sections, des flèches ou la poignée de déplacement changent leur ordre dans la page. Le bouton **Aperçu du brouillon** ouvre le brouillon dans un nouvel onglet, sans le mettre en ligne. Ce lien fonctionne 72 heures et peut être partagé.

## Étape 5 : publier la page

1. En haut de l'écran, cliquez sur **Publier**.

L'étiquette à côté du titre passe de **Brouillon** à **Publiée**.

![La barre du haut de l'écran du contenu, avec le badge Publiée](../../../assets/captures/fr/content/cms-pages/published.png)

Après une modification du brouillon, cliquez à nouveau sur **Publier** pour que les visiteurs voient la nouvelle version. Sur l'écran des réglages, le bouton **Enregistrer et publier** enregistre les réglages, puis met en ligne le contenu déjà enregistré.

Pour retirer une page du site, ouvrez ses réglages (**Retour aux réglages**) et cliquez sur **Dépublier**.

## Le résultat

Dans **CMS** > **Pages**, la page affiche **Publiée** dans la colonne **Publication**, et son adresse devient un lien vers la page en ligne.

![La page Notre histoire publiée dans la liste](../../../assets/captures/fr/content/cms-pages/list-published.png)
