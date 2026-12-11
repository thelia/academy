---
title: Classer ses clients avec des étiquettes
description: Créer des étiquettes comme VIP ou Revendeur, les poser sur les fiches clients et retrouver les clients qui en portent une.
sidebar:
  order: 80
thelia: '3.5.0'
verified: 2026-12-11
sources:
  - capture:customers/tag-customers
  - thelia-templates/default-twig:configuration/index.html.twig:61
  - thelia-templates/default-twig:configuration/tag/list.html.twig:27
  - thelia-templates/default-twig:configuration/tag/list.html.twig:31
  - thelia-templates/default-twig:configuration/tag/edit.html.twig:19
  - thelia-templates/default-twig:configuration/tag/edit.html.twig:58
  - thelia-templates/default-twig:configuration/tag/merge.html.twig:23
  - thelia-templates/default-twig:configuration/tag/_delete_modal.html.twig:5
  - thelia-templates/default-twig:customer/edit.html.twig:186
  - thelia-templates/default-twig:customer/edit.html.twig:234
  - thelia-templates/default-twig:src/Controller/Configuration/TagController.php:344
  - thelia-templates/default-twig:src/Controller/Configuration/TagController.php:395
  - thelia-templates/default-twig:src/Controller/Configuration/TagController.php:410
  - thelia-templates/default-twig:src/Controller/Configuration/TagController.php:449
  - thelia-templates/default-twig:src/Form/Configuration/TagType.php:50
  - thelia-templates/default-twig:src/Form/Configuration/TagType.php:55
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:100
  - thelia/thelia:core/lib/Thelia/Model/Tag.php:41
  - thelia/thelia:core/lib/Thelia/Domain/Tagging/Service/TagService.php:94
---

Une étiquette est un mot-repère que vous collez sur la fiche d'un client, par exemple **VIP** pour vos meilleurs acheteurs ou **Revendeur** pour ceux qui achètent pour revendre. Elle sert à les retrouver ensuite dans la liste des clients.

Les étiquettes sont des repères internes : elles n'apparaissent jamais sur la boutique, dans un e-mail, sur une facture, ni dans l'export de données remis au client.

**Avant de commencer :** votre compte d'administrateur doit avoir le droit de gérer les étiquettes (menu **Configuration**) et celui de modifier les clients.

## Étape 1 : ouvrir la liste des étiquettes

1. Dans le menu à gauche, cliquez sur **Configuration**.
2. Cliquez sur la carte **Étiquettes clients**.

![Carte Étiquettes clients dans la page Configuration](../../../assets/captures/fr/customers/tag-customers/configuration.png)

La page **Étiquettes clients** liste vos étiquettes avec leur numéro (**ID**), leur **Couleur**, leur **Libellé** et le nombre de clients qui les portent. Le bouton **Voir les clients** de chaque ligne ouvre la liste des clients qui portent cette étiquette.

![Liste des étiquettes clients](../../../assets/captures/fr/customers/tag-customers/list.png)

## Étape 2 : créer une étiquette

1. Cliquez sur **Ajouter une étiquette**. Une fenêtre s'ouvre.
2. Dans **Libellé**, tapez le nom de l'étiquette, par exemple `Presse`. Il fait 100 caractères au plus.
3. Pour donner une couleur à l'étiquette, décochez **Aucune couleur**, puis cliquez sur le carré de **Couleur** et choisissez une teinte.
4. Cliquez sur **Créer**.

![Fenêtre de création d'une étiquette, remplie](../../../assets/captures/fr/customers/tag-customers/create.png)

La case **Aucune couleur** est cochée au départ. Laissez-la cochée si la couleur ne vous sert pas.

Deux étiquettes ne peuvent pas porter le même libellé, majuscules et accents ne comptant pas comme une différence : `vip` est refusée si `VIP` existe. La boutique l'indique par un message d'erreur. Les espaces en trop avant, après ou au milieu du libellé sont retirés.

## Étape 3 : poser une étiquette sur un client

1. Dans le menu à gauche, cliquez sur **Clients**.
2. Cliquez sur le client pour ouvrir sa fiche (voir [Retrouver un client](/customers/find-customer/)).
3. Dans la carte **Étiquettes**, cliquez dans le champ **Rechercher ou créer une étiquette…**.
4. Cliquez sur l'étiquette voulue dans la liste qui s'affiche, par exemple **VIP**. Vous pouvez en choisir plusieurs.
5. Sous les cartes de la fiche, cliquez sur **Enregistrer**.

![Carte Étiquettes d'une fiche client, avec l'étiquette VIP posée](../../../assets/captures/fr/customers/tag-customers/customer-sheet.png)

![Liste des étiquettes proposées dans la carte Étiquettes](../../../assets/captures/fr/customers/tag-customers/customer-picker.png)

Pour retirer une étiquette d'un client, cliquez sur la croix à droite de son nom dans le champ, puis sur **Enregistrer**. Pour créer une étiquette sans passer par la page de configuration, tapez son nom dans le champ, cliquez sur l'entrée **Créer « nom »** qui apparaît, puis sur **Enregistrer** : l'étiquette est créée à l'enregistrement du client.

## Étape 4 : retrouver les clients d'une étiquette

1. Dans le menu à gauche, cliquez sur **Configuration**.
2. Cliquez sur la carte **Étiquettes clients**.
3. Cliquez sur **Voir les clients** sur la ligne de l'étiquette.

La liste des clients s'ouvre déjà filtrée : le filtre actif s'affiche sous la zone de recherche, par exemple **Étiquettes: VIP**. Pour d'autres filtres, voir [Retrouver un client](/customers/find-customer/).

![Liste des clients filtrée sur l'étiquette VIP](../../../assets/captures/fr/customers/tag-customers/filter.png)

## Étape 5 : renommer, fusionner ou supprimer une étiquette

1. Dans la liste des étiquettes, cliquez sur le crayon de la ligne.
2. Pour renommer ou changer la couleur, modifiez **Libellé** ou **Couleur**, puis cliquez sur **Enregistrer**. Le nouveau nom s'applique à tous les clients qui portent l'étiquette.

![Page de modification d'une étiquette](../../../assets/captures/fr/customers/tag-customers/edit.png)

Pour regrouper deux étiquettes en une, par exemple parce que vous avez créé `VIP` et `Très bon client` pour la même idée, utilisez le bloc **Fusionner dans une autre étiquette** :

1. Dans **Absorber dans**, choisissez l'étiquette à conserver.
2. Cliquez sur **Continuer**.
3. Lisez la page de confirmation : elle indique combien de clients porteront l'étiquette conservée.
4. Cliquez sur **Fusionner**. L'étiquette de départ disparaît, ses clients portent l'autre.

Pour supprimer une étiquette, cliquez sur la corbeille de sa ligne dans la liste, puis confirmez avec **Supprimer**. L'étiquette est retirée de tous les clients qui la portent, sans pouvoir être rétablie.

Le texte de cette fenêtre s'affiche en anglais (**Delete customer tag**, puis **Deleting a tag takes it off every customer carrying it. The customer count of each tag is shown in the list above. This cannot be undone.**) : la traduction française manque. Les boutons **Annuler** et **Supprimer** sont en français.

![Fenêtre de confirmation de suppression d'une étiquette](../../../assets/captures/fr/customers/tag-customers/delete.png)

## Le résultat

Les étiquettes créées figurent dans la liste **Étiquettes clients**, avec le nombre de clients qui les portent. Sur la fiche d'un client, la carte **Étiquettes** montre celles qu'il porte, et **Voir les clients** affiche tous les clients d'une étiquette.
