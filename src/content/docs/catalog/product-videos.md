---
title: Ajouter une vidéo à un produit
description: Ajouter une vidéo YouTube, Vimeo, Dailymotion ou un fichier vidéo à une fiche produit, l'ordonner avec les photos et choisir les plateformes acceptées.
sidebar:
  order: 210
thelia: '3.5.0'
verified: 2026-12-11
sources:
  - capture:catalog/product-videos
  - thelia-templates/default-twig:catalog/product/edit.html.twig:451
  - thelia-templates/default-twig:file/_form.html.twig:29
  - thelia-templates/default-twig:file/_form.html.twig:68
  - thelia-templates/default-twig:file/_form.html.twig:84
  - thelia-templates/default-twig:file/_form.html.twig:88
  - thelia-templates/default-twig:file/_video_add_fields.html.twig:31
  - thelia-templates/default-twig:file/_video_add_fields.html.twig:38
  - thelia-templates/default-twig:file/_video_add_fields.html.twig:40
  - thelia-templates/default-twig:file/_video_add_fields.html.twig:59
  - thelia-templates/default-twig:file/_video_add_fields.html.twig:64
  - thelia-templates/default-twig:file/_video_card.html.twig:20
  - thelia-templates/default-twig:file/_video_card.html.twig:23
  - thelia-templates/default-twig:file/_video_card.html.twig:46
  - thelia-templates/default-twig:file/_video_card.html.twig:51
  - thelia-templates/default-twig:file/_card_actions.html.twig:4
  - thelia-templates/default-twig:file/_card_actions.html.twig:15
  - thelia-templates/default-twig:file/video-edit.html.twig:51
  - thelia-templates/default-twig:file/video-edit.html.twig:62
  - thelia-templates/default-twig:file/video-edit.html.twig:91
  - thelia-templates/default-twig:file/video-edit.html.twig:95
  - thelia-templates/default-twig:file/video-edit.html.twig:111
  - thelia-templates/default-twig:src/Form/File/VideoMetadataType.php:38
  - thelia-templates/default-twig:src/Form/File/VideoType.php:51
  - thelia-templates/default-twig:src/Form/File/VideoType.php:74
  - thelia-templates/default-twig:src/Form/File/VideoType.php:97
  - thelia-templates/default-twig:src/Form/File/VideoType.php:106
  - thelia-templates/default-twig:src/Form/File/VideoType.php:122
  - thelia-templates/default-twig:src/Controller/File/FileController.php:138
  - thelia-templates/default-twig:src/Controller/File/FileController.php:594
  - thelia-templates/default-twig:src/Controller/File/FileController.php:602
  - thelia-templates/default-twig:assets/controllers/bo-file-list_controller.js:102
  - thelia-templates/default-twig:assets/controllers/bo-video-form_controller.js:52
  - thelia-templates/default-twig:src/Form/Configuration/ConfigStoreType.php:278
  - thelia-templates/default-twig:src/Form/Configuration/ConfigStoreType.php:284
  - thelia-templates/default-twig:configuration/store/index.html.twig:205
  - thelia-templates/default-twig:configuration/index.html.twig:26
  - thelia-templates/default-twig:assets/controllers/bo-file-list_controller.js:216
  - thelia-templates/default-twig:file/_video_card.html.twig:7
  - thelia-templates/default-twig:form/bo_form_theme.html.twig:58
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:295
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:296
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:563
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:588
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2268
  - thelia/thelia:core/lib/Thelia/Core/File/FileConfiguration.php:60
  - thelia/thelia:core/lib/Thelia/Core/File/FileConfiguration.php:63
  - thelia/thelia:core/lib/Thelia/Domain/Media/Video/VideoProviderResolver.php:37
  - thelia/thelia:core/lib/Thelia/Domain/Media/Video/VideoProviderResolver.php:102
  - thelia-templates/flexy:components/Layouts/ProductDetails/Base.php:978
  - thelia-templates/flexy:components/Layouts/ProductDetails/Base.php:998
  - thelia-templates/flexy:components/Layouts/ProductDetails/Base.php:1081
  - thelia-templates/flexy:components/Layouts/ProductDetails/Base.php:1092
  - thelia-templates/flexy:components/Organisms/VideoPlayer/Base.html.twig:29
  - thelia-templates/flexy:components/Organisms/VideoPlayer/Base.html.twig:39
---

Une vidéo montre votre produit en situation : un vélo pliant qu'on plie en deux minutes, par exemple. Elle s'ajoute à la fiche du produit, à côté des photos.

**Avant de commencer :** il vous faut un produit existant (voir [Créer un produit](/catalog/create-product/)) et soit l'adresse d'une vidéo déjà publiée sur YouTube, Vimeo ou Dailymotion, soit un fichier vidéo sur votre ordinateur. Pour les photos, voir [Ajouter des images à un produit](/catalog/add-product-images/).

## Étape 1 : ouvrir le bloc vidéo

Les vidéos d'un produit se gèrent dans l'onglet **Images**, avec les photos.

1. Dans le menu de gauche, cliquez sur **Catalogue**, puis sur **Produits**.
2. Cliquez sur le nom du produit, par exemple **Vélo pliant Urbain**.
3. Cliquez sur l'onglet **Images**.

Le bloc **Ajouter un média** est coupé en deux : **Une image** à gauche, **Une vidéo** à droite. Le formulaire encadré ci-dessous est celui de la vidéo.

![Bloc Ajouter un média, partie Une vidéo](../../../assets/captures/fr/catalog/product-videos/media-form.png)

## Étape 2 : indiquer la vidéo

Une vidéo vient de deux sources possibles. Remplissez l'une ou l'autre, jamais les deux.

**Cas 1 : la vidéo est déjà sur une plateforme.** Une plateforme est un site qui héberge des vidéos : YouTube, Vimeo ou Dailymotion.

1. Ouvrez la vidéo sur la plateforme et copiez l'adresse dans la barre de votre navigateur.
2. Dans **Adresse de la vidéo**, collez-la, par exemple `https://www.youtube.com/watch?v=Xk3pQ8mWz1A`.

Thelia ne garde que l'identifiant de la vidéo, la partie qui la distingue des autres (ici `Xk3pQ8mWz1A`). La vidéo est lue depuis la plateforme.

**Cas 2 : vous avez le fichier.** Dans **Ou un fichier vidéo**, cliquez sur **Choisir un fichier** et choisissez un fichier MP4, WebM ou Ogg (trois formats de fichier vidéo que les navigateurs savent lire). La boutique l'héberge elle-même. Elle le diffuse tel quel, sans en changer le format : préparez-le avant l'envoi.

Les deux champs sont marqués **(facultatif)**, mais il en faut un. Sinon, le formulaire répond :

- aucun des deux : **Indiquez l'adresse d'une vidéo, ou déposez un fichier vidéo.**
- les deux à la fois : **Indiquez une adresse ou un fichier, pas les deux.**
- une adresse d'un autre site, ou mal copiée : **Cette adresse n'est pas reconnue. Plateformes acceptées : …**, suivi de la liste des plateformes que votre boutique accepte (voir l'étape 5).

## Étape 3 : titre, texte alternatif et mise en ligne

1. Dans **Titre**, saisissez le nom de la vidéo, par exemple `Plier le vélo Urbain en 2 minutes`.
2. Dans **Texte alternatif**, décrivez ce que montre la vidéo, par exemple `Démonstration du pliage du vélo Urbain, étape par étape`. Ce texte est lu à voix haute par le logiciel d'une personne malvoyante (un lecteur d'écran). Laissé vide, le titre est utilisé.
3. Laissez cochée **Cette vidéo est en ligne** pour que les clients la voient. Décochez-la pour l'ajouter sans la montrer pour l'instant.
4. Cliquez sur **Ajouter une vidéo**.

![Formulaire vidéo rempli](../../../assets/captures/fr/catalog/product-videos/filled-form.png)

Le message **La vidéo a été ajoutée.** s'affiche et les champs se vident. Si la vidéo n'a pas pu être enregistrée, vous lisez **Cette vidéo n'a pas pu être ajoutée.**

## Étape 4 : ranger la vidéo parmi les photos

La liste **Images et vidéos du produit** montre une carte par photo et par vidéo. Le badge en haut à gauche donne le rang (**#1**, **#2**…). Sur une vidéo, le badge en haut à droite donne la plateforme, ici **YouTube**.

![Liste Images et vidéos du produit](../../../assets/captures/fr/catalog/product-videos/video-list.png)

1. Faites glisser une carte avec la souris jusqu'à sa nouvelle place.
2. Relâchez : le nouvel ordre est enregistré tout de suite, sans bouton.

Les photos et les vidéos partagent le même ordre : une vidéo glissée entre deux photos reste entre elles.

Une carte de vidéo ressemble à celle d'une photo :

![Carte d'une vidéo](../../../assets/captures/fr/catalog/product-videos/video-card.png)

- **Titre** et **Texte alternatif** se corrigent dans la carte, puis **Enregistrer** ;
- l'œil masque la vidéo sans la supprimer (survolez-le pour lire **Masquer**, ou **Afficher**). Une fois la page rechargée, une vidéo masquée porte le badge **Masqué** ;
- la corbeille la supprime après la demande **Êtes-vous sûr ?**

Pour changer plus que le titre, cliquez sur l'image ou l'icône en haut de la carte. La page de la vidéo permet de :

- **Remplacer par une autre adresse** ou **Remplacer par un fichier** (la place dans la liste et les textes sont conservés) ;
- choisir la **Vignette**, l'image affichée avant que le client lance la vidéo ; par défaut, **Première image du produit** ;
- remplir **Résumé**, **Conclusion** et **Description détaillée**, facultatifs.

![Page de modification d'une vidéo](../../../assets/captures/fr/catalog/product-videos/video-edit.png)

## Étape 5 : choisir les plateformes acceptées

Votre boutique accepte par défaut YouTube, Vimeo et Dailymotion. Pour en retirer une :

1. Dans le menu de gauche, cliquez sur **Configuration**.
2. Dans le groupe **Votre boutique**, cliquez sur **Informations de la boutique** (voir [Renseigner les informations de sa boutique](/getting-started/store-info/)).
3. Dans le bloc **Vidéos produit**, décochez la plateforme dont vous ne voulez plus.
4. Cliquez sur **Enregistrer**.

![Bloc Vidéos produit](../../../assets/captures/fr/catalog/product-videos/video-platforms.png)

Les trois cases sont dans l'ordre YouTube, Vimeo, Dailymotion, mais leur nom ne s'affiche pas à côté d'elles dans cette version. Une adresse d'une plateforme décochée est refusée. Une vidéo déjà ajoutée depuis cette plateforme n'apparaît plus sur la boutique.

## Ce que voit le client

Sur la fiche du produit, la galerie montre les photos et les vidéos côte à côte, dans l'ordre choisi à l'étape 4. Seules les photos et vidéos en ligne y figurent.

Une vidéo s'affiche d'abord comme une image avec un bouton de lecture : rien n'est chargé depuis la plateforme tant que le client ne clique pas. Si vous n'avez pas choisi de vignette, la boutique prend la première image du produit.

## Le résultat

La vidéo figure dans la liste **Images et vidéos du produit** de l'onglet **Images**, avec le badge de sa plateforme. Pour la voir comme un client, cliquez sur **Prévisualisation** en haut de la fiche produit.
