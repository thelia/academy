---
title: Joindre un document à un produit
description: Envoyer un fichier (notice PDF, fiche technique) sur une fiche produit, lui donner un titre et choisir s'il est en ligne.
sidebar:
  order: 200
thelia: '3.4'
verified: 2026-12-30
sources:
  - capture:catalog/product-documents
  - thelia-templates/default-twig:catalog/product/edit.html.twig:83
  - thelia-templates/default-twig:catalog/product/edit.html.twig:455
  - thelia-templates/default-twig:catalog/product/edit.html.twig:163
  - thelia-templates/default-twig:catalog/product/edit.html.twig:267
  - thelia-templates/default-twig:catalog/product/edit.html.twig:283
  - thelia-templates/default-twig:src/Form/Product/ProductType.php:68
  - thelia-templates/default-twig:assets/controllers/bo-virtual-toggle_controller.js:28
  - thelia-templates/default-twig:file/_form.html.twig:47
  - thelia-templates/default-twig:file/_form.html.twig:51
  - thelia-templates/default-twig:file/_form.html.twig:52
  - thelia-templates/default-twig:file/_form.html.twig:58
  - thelia-templates/default-twig:file/_list.html.twig:6
  - thelia-templates/default-twig:file/_list.html.twig:22
  - thelia-templates/default-twig:file/_list.html.twig:73
  - thelia-templates/default-twig:file/_card_actions.html.twig:4
  - thelia-templates/default-twig:file/_card_actions.html.twig:15
  - thelia-templates/default-twig:file/document-edit.html.twig:33
  - thelia-templates/default-twig:file/document-edit.html.twig:62
  - thelia-templates/default-twig:file/document-edit.html.twig:69
  - thelia-templates/default-twig:file/document-edit.html.twig:81
  - thelia-templates/default-twig:file/document-edit.html.twig:86
  - thelia-templates/default-twig:file/document-edit.html.twig:91
  - thelia-templates/default-twig:file/document-edit.html.twig:96
  - thelia-templates/default-twig:file/document-edit.html.twig:109
  - thelia-templates/default-twig:src/Form/File/DocumentMetadataType.php:66
  - thelia-templates/default-twig:src/Controller/File/FileController.php:708
  - thelia-templates/default-twig:src/Controller/File/FileController.php:742
  - thelia-templates/default-twig:assets/controllers/bo-file-upload_controller.js:23
  - thelia-templates/default-twig:assets/controllers/bo-file-upload_controller.js:38
  - thelia-templates/default-twig:assets/controllers/bo-file-upload_controller.js:66
  - thelia-templates/default-twig:assets/controllers/bo-file-upload_controller.js:72
  - thelia-templates/default-twig:assets/controllers/bo-file-list_controller.js:216
  - thelia-templates/default-twig:assets/controllers/bo-file-list_controller.js:19
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:1530
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:1622
  - thelia-templates/default-twig:assets/controllers/bo-file-upload_controller.js:33
  - thelia-templates/default-twig:assets/controllers/bo-file-upload_controller.js:74
  - thelia-templates/default-twig:src/Controller/File/FileController.php:618
  - thelia-templates/default-twig:src/Controller/File/FileController.php:786
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:276
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:902
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:958
  - thelia/thelia:core/lib/Thelia/Model/ProductDocument.php:46
  - thelia/thelia:core/lib/Thelia/Core/File/FileConfiguration.php:72
  - thelia/thelia:core/lib/Thelia/Core/File/FileConfiguration.php:94
  - thelia/thelia:core/lib/Thelia/Core/File/Service/FileProcessorService.php:229
  - thelia/thelia:core/lib/Thelia/Core/Template/Loop/Document.php:79
  - thelia/thelia:core/lib/Thelia/Api/Resource/ProductDocument.php:85
  - thelia-templates/flexy:components/Layouts/ProductDetails/Base.php:975
---

Un document est un fichier que vous rangez avec un produit, comme une notice d'utilisation en PDF, une fiche technique ou un guide d'entretien. Il reste attaché au produit dans le back-office, l'espace d'administration de la boutique, et vous le retrouvez dans l'onglet **Documents** de sa fiche.

**Avant de commencer :** il vous faut un produit existant (voir [Créer un produit](/catalog/create-product/)) et le fichier sur votre ordinateur, par exemple `notice-bouilloire-aroma.pdf`.

## Étape 1 : ouvrir l'onglet Documents

1. Dans le menu de gauche, cliquez sur **Catalogue**, puis sur **Produits**.
2. Cliquez sur le nom du produit, par exemple **Bouilloire Aroma**.
3. Cliquez sur l'onglet **Documents**.

![Onglet Documents d'une fiche produit](../../../assets/captures/fr/catalog/product-documents/documents-tab.png)

L'onglet contient deux blocs : **Ajouter des documents** en haut, et la liste **Documents** en dessous. Tant que rien n'est envoyé, la liste affiche **Aucun document pour le moment. Ajoutez-en avec le formulaire ci-dessus.**

## Étape 2 : envoyer le fichier

Envoyer un fichier de votre ordinateur vers la boutique s'appelle téléverser.

1. Dans **Fichier document**, cliquez sur **Choisir un fichier**.
2. Choisissez le fichier sur votre ordinateur, par exemple `notice-bouilloire-aroma.pdf`.
3. Cliquez sur **Téléverser des documents**.

![Formulaire d'envoi d'un document](../../../assets/captures/fr/catalog/product-documents/upload-form.png)

Le champ prend un seul fichier à la fois : pour en joindre trois, recommencez les trois actions. Une coche **✓** s'affiche deux secondes, et la carte du document apparaît à la fin de la liste. Si l'envoi échoue, un cadre rouge prend la place de la coche pendant deux secondes. Il montre la réponse brute du serveur, par exemple `{"error":"…"}` : la raison du refus est le texte entre guillemets.

Par défaut, tous les types de fichier passent, un PDF par exemple, sauf ceux qu'un serveur ou un navigateur pourrait exécuter : `.php`, `.exe`, `.html`, `.js` ou `.xml`, entre autres.

Le nom affiché sous l'icône peut différer du vôtre, car Thelia ajoute un numéro avant l'extension, par exemple `notice-bouilloire-aroma-1.pdf`.

![Liste des documents d'un produit](../../../assets/captures/fr/catalog/product-documents/document-list.png)

## Étape 3 : donner un titre au document

Le titre est le nom que vous lisez dans le back-office. Choisissez-en un qui dise ce que contient le fichier, par exemple `Notice de la bouilloire Aroma`.

1. Dans la carte du document, cliquez sur l'icône ou sur le nom du fichier. La page de modification du document s'ouvre.
2. Dans **Titre**, saisissez le titre.
3. Cliquez sur **Enregistrer et fermer**.

![Page de modification d'un document](../../../assets/captures/fr/catalog/product-documents/document-edit.png)

Cette page propose aussi :

- **Remplacer le document actuel par ce fichier** : choisissez ici un nouveau fichier pour remplacer l'ancien.
- **Ce document est en ligne** : voir l'étape suivante.
- **Résumé**, **Conclusion** et **Description détaillée** : trois textes facultatifs. Remplissez-les si votre thème les affiche à côté du document.
- Le lien du fichier, à gauche : il l'ouvre dans un nouvel onglet, pour vérifier que c'est le bon.

Si la boutique est en plusieurs langues, cliquez sur le drapeau en haut de la page, choisissez la langue, puis saisissez le titre dans cette langue. Recommencez pour chaque langue.

Le champ **Titre** de la carte, dans la liste, sert à corriger un titre en vitesse. Il l'enregistre dans la langue par défaut de la boutique, quelle que soit la langue affichée : pour une autre langue, passez par la page du document.

## Étape 4 : mettre en ligne, masquer ou supprimer

En bas de chaque carte, deux boutons à icône :

![Boutons d'une carte de document](../../../assets/captures/fr/catalog/product-documents/document-card.png)

- l'œil masque le document sans le supprimer (survolez-le pour lire **Masquer**, ou **Afficher** s'il est déjà masqué). Une fois la page rechargée, un document masqué porte le badge **Masqué** ;
- la corbeille supprime le document après une demande de confirmation du navigateur : **Êtes-vous sûr ?**

La case **Ce document est en ligne** de la page du document fait la même chose que l'œil.

Les cartes de documents ne se déplacent pas à la souris, malgré le texte **Ajouté en fin de liste ; glissez-le à sa place.** sous le champ d'envoi. L'ordre est celui des envois.

## Où le client retrouve le document

Le thème est l'habillage de votre boutique, ce que voient vos clients. Le thème fourni avec Thelia, Flexy, n'affiche pas les documents sur la fiche du produit. Un document envoyé ici n'apparaît donc pas tout seul sur votre boutique. Thelia met la liste des documents d'un produit à disposition des thèmes, mais seul un thème qui l'utilise les montre.

Avec la liste que Thelia leur fournit, ces thèmes ne reçoivent par défaut que les documents en ligne. Demandez à la personne qui a réalisé votre thème s'il les affiche.

Un document hors ligne a un second usage : il peut servir de fichier à télécharger pour un produit vendu sans livraison physique. Dans l'onglet **Général**, cochez **Produit virtuel (pas d'expédition physique)**. Le champ **Document virtuel** apparaît et ne propose que les documents hors ligne.

Si le produit a plusieurs combinaisons (par exemple plusieurs tailles), ce champ ne propose pas de liste : choisissez le document de chaque combinaison dans l'onglet **Combinaisons**.

## Le résultat

La carte du document figure dans la liste de l'onglet **Documents**, avec son titre. Elle y reste tant que vous ne la supprimez pas, et vous pouvez la masquer ou la remettre en ligne à tout moment.
