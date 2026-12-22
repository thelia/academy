---
title: Modifier les menus du site
description: Ajouter, ordonner et ranger les liens du menu de l'en-tête et du pied de page de votre boutique.
thelia: '3.5.0'
verified: 2026-12-22
sidebar:
  order: 70
  badge:
    text: Module
    variant: note
sources:
  - capture:content/cms-menus
  - thelia-modules/TheliaCMS:Menu/Admin/CmsMenuAdminController.php:52
  - thelia-modules/TheliaCMS:Menu/Admin/CmsMenuType.php:56
  - thelia-modules/TheliaCMS:Menu/Admin/CmsMenuItemType.php:58
  - thelia-modules/TheliaCMS:Menu/MenuTree.php:30
  - thelia-modules/TheliaCMS:Menu/CmsContentSlotResolver.php:41
  - thelia-modules/TheliaCMS:Menu/CmsMenuProvider.php:143
  - thelia-modules/TheliaCMS:Menu/Admin/CmsMenuWriter.php:281
  - thelia-modules/TheliaCMS:templates/backOffice/default-twig/assets/menu-editor.js:86
  - thelia/thelia:core/lib/Thelia/Core/Content/Slot/NativeContentSlotResolver.php:29
  - thelia-modules/TheliaCMS:Install/MenuSeeder.php
  - thelia-modules/TheliaCMS:templates/backOffice/default-twig/menus/edit.html.twig
  - thelia-templates/flexy:components/Layouts/Header/Base.php:43
  - thelia-templates/flexy:components/Layouts/Footer/Base.html.twig:58
---

Un menu est la liste de liens que vos visiteurs voient en haut et en bas de votre boutique, par exemple « Salon », « Contact » ou « Livraison ». Vous les ajoutez, les ordonnez et les rangez les uns sous les autres depuis le menu **CMS** du back-office.

**Avant de commencer :** le module TheliaCMS doit être installé et activé (il n'est pas livré avec une installation standard) : le menu de gauche affiche alors **CMS**. Si vous voulez qu'une entrée mène à une page que vous avez créée, la page doit exister : voir [Composer ses pages à la souris](/content/cms-pages/).

## Comprendre les deux menus fournis

Dans le menu de gauche, cliquez sur **CMS**, puis sur **Menus**. Deux menus existent déjà.

![La liste des menus](../../../assets/captures/fr/content/cms-menus/list.png)

Chaque menu a un **Code**. Le code est le nom sous lequel le thème de la boutique appelle le menu. Le thème est l'habillage de votre boutique : sa mise en page, ses couleurs, son en-tête et son pied de page.

- Le menu de code `main` alimente l'en-tête de la boutique. Ses entrées s'ajoutent à la suite des catégories principales du catalogue.
- Le menu de code `footer` alimente les liens du pied de page.
- Tant qu'un menu n'a aucune entrée (colonne **Entrées**), la boutique affiche à sa place les liens qu'elle affichait avant : des dossiers et des contenus de la boutique. Dès la première entrée enregistrée, le menu prend leur place.

Vous pouvez créer d'autres menus. La boutique fournie n'en affiche que deux, `main` et `footer` ; un menu au code différent n'apparaît que si votre thème l'appelle par son code.

## Étape 1 : créer un menu

Passez cette étape pour modifier `main` ou `footer`.

1. Dans la liste des menus, cliquez sur **Nouveau menu**.
2. Dans **Nom**, saisissez un nom pour vous repérer. Exemple : `Menu des conseils`. Ce nom n'est affiché que dans le back-office.
3. Dans **Code**, saisissez le nom que le thème utilisera. Exemple : `conseils`. Utilisez des lettres minuscules, des chiffres et des tirets, sans espace ni accent.
4. Laissez **Visible sur le site** coché. Décoché, rien du menu n'est affiché, mais ses entrées sont gardées.
5. Cliquez sur **Créer ce menu**.

![Le formulaire de création d'un menu](../../../assets/captures/fr/content/cms-menus/new.png)

Une fois le menu en service, ne changez plus son code : le thème ne le retrouverait plus. Son nom, lui, se change sans risque.

## Étape 2 : ajouter une entrée

Une entrée est un lien du menu. L'écran d'un menu liste les entrées à gauche et le formulaire **Ajouter une entrée** à droite.

![L'écran d'un menu avec trois entrées](../../../assets/captures/fr/content/cms-menus/edit.png)

1. Dans la liste des menus, cliquez sur le nom du menu à modifier.
2. Dans **Cette entrée pointe vers**, choisissez ce que le lien ouvre :
   - **Page du site** : une page créée dans CMS > Pages ;
   - **Contenu** ou **Dossier** : un contenu ou un dossier de la boutique ;
   - **Catégorie** ou **Produit** : une catégorie ou un produit du catalogue ;
   - **Adresse web** : une adresse que vous saisissez ;
   - **Intitulé seul** : un titre sans lien, qui sert d'en-tête à des entrées rangées dessous.
3. Pour une page, un contenu, un dossier, une catégorie ou un produit, cliquez dans le champ de recherche et tapez quelques lettres du titre. Exemple : `Salon`. Cliquez sur le résultat.
4. Pour une adresse web, saisissez une adresse complète (`https://exemple.org`), le chemin d'une page de votre boutique (`/contact`) ou une ancre (`#tarifs`), c'est-à-dire un endroit précis de la page affichée.
5. Dans **Intitulé**, saisissez le texte du lien. Laissez vide pour afficher le titre de la page, de la catégorie ou du produit. Pour un intitulé seul, le texte est obligatoire, puisqu'il n'y a rien d'autre à afficher.
6. Cochez **Ouvrir dans un nouvel onglet** si le lien doit s'ouvrir à côté de votre boutique.
7. Cliquez sur **Ajouter au menu**.

![Le formulaire d'ajout d'une entrée, pour une adresse web](../../../assets/captures/fr/content/cms-menus/entry.png)

La liste de gauche affiche le texte du lien, son type et l'adresse qu'il ouvre.

## Étape 3 : ranger et ordonner les entrées

1. Sur la ligne d'une entrée, cliquez sur la flèche vers le haut ou vers le bas pour la remonter ou la descendre.
2. Ou glissez la poignée à gauche de la ligne pour la déplacer ; déposez-la sur le tiers droit d'une autre ligne pour la ranger dessous, ailleurs pour la placer à côté.
3. Pour ranger une entrée sous une autre avec le formulaire, cliquez sur **Modifier** sur sa ligne et choisissez l'entrée dans **Rangée sous**. Exemple : l'entrée « Nous écrire » rangée sous l'intitulé seul « Informations pratiques ».
4. Cliquez sur **Enregistrer l’entrée**.

Un menu descend sur trois niveaux au plus. L'entrée rangée sous une autre s'affiche avec une flèche `↳` devant son texte.

Le pied de page de la boutique fournie n'affiche que les entrées du premier niveau de `footer` : n'y rangez pas d'entrée sous une autre.

## Étape 4 : masquer ou retirer une entrée

1. Pour garder une entrée sans l'afficher, cliquez sur **Modifier** sur sa ligne, décochez **Visible sur le site** et cliquez sur **Enregistrer l’entrée**. Les entrées rangées dessous sont masquées avec elle. Cochez la case à nouveau pour la réafficher.
2. Pour la supprimer, cliquez sur l'icône de corbeille de sa ligne et confirmez. Les entrées rangées dessous sont supprimées avec elle.

Un bandeau jaune **Certaines entrées sont masquées sur votre site** apparaît quand une entrée mène à quelque chose que les visiteurs ne peuvent pas atteindre, par exemple une page hors ligne ou non publiée dans cette langue. L'entrée est alors laissée de côté et marquée sur la ligne.

## Étape 5 : donner un menu à chaque langue

Par défaut, toutes les langues suivent le même menu : un changement s'applique à toutes. Si votre boutique est en plusieurs langues et que chacune doit avoir ses liens :

1. Ouvrez le menu et choisissez la langue dans le sélecteur de l'encadré **Entrées**.
2. Cliquez sur **Donner à cette langue son propre menu**.

Le menu propre de la langue démarre comme une copie du menu partagé. Le badge passe de **Menu partagé** à **Menu propre**, et ce que vous modifiez ensuite ne concerne que cette langue. Le bouton **Revenir au menu partagé** annule ce choix : après confirmation, le menu de cette langue est supprimé.

## Le résultat

Dans la liste des menus, la colonne **Entrées** compte les entrées du menu. Sur la boutique, les entrées de `main` s'affichent dans l'en-tête, après les catégories, et celles de `footer` dans le pied de page.
