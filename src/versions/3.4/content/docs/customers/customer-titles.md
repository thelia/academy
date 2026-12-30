---
title: Gérer les civilités
description: Ajouter, modifier, traduire ou supprimer les civilités proposées pour vos clients, comme M., Mme ou Docteur.
sidebar:
  order: 90
thelia: '3.4'
verified: 2026-12-11
sources:
  - capture:customers/customer-titles
  - thelia-templates/default-twig:src/Controller/Configuration/CustomerTitleController.php:41
  - thelia-templates/default-twig:src/Controller/Configuration/CustomerTitleController.php:69
  - thelia-templates/default-twig:src/Controller/Configuration/CustomerTitleController.php:162
  - thelia-templates/default-twig:src/Controller/Configuration/CustomerTitleController.php:238
  - thelia-templates/default-twig:src/Form/Configuration/CustomerTitleType.php:39
  - thelia-templates/default-twig:configuration/customer-title/list.html.twig:21
  - thelia-templates/default-twig:configuration/customer-title/edit.html.twig:21
  - thelia-templates/default-twig:configuration/customer-title/_delete_modal.html.twig:5
  - thelia-templates/default-twig:_side_nav.html.twig:329
  - thelia-templates/default-twig:_side_nav.html.twig:341
  - thelia-templates/default-twig:configuration/index.html.twig:79
  - thelia-templates/default-twig:src/Controller/Configuration/TranslationsCustomerTitleController.php:39
  - thelia-templates/default-twig:src/Controller/Configuration/TranslationsCustomerTitleController.php:51
  - thelia-templates/default-twig:src/Controller/Configuration/TranslationsCustomerTitleController.php:95
  - thelia-templates/default-twig:src/Controller/Configuration/TranslationsCustomerTitleController.php:115
  - thelia-templates/default-twig:configuration/translations/customer-title.html.twig:34
  - thelia-templates/default-twig:src/Controller/Customer/CustomerController.php:234
  - thelia-templates/default-twig:src/Form/Customer/CustomerType.php:64
  - thelia-templates/default-twig:src/Form/Customer/AddressType.php:53
  - thelia-templates/default-twig:src/Form/Customer/CustomerType.php:68
  - thelia-templates/default-twig:src/Controller/Customer/CustomerController.php:445
  - thelia-templates/default-twig:src/Controller/Customer/CustomerController.php:744
  - thelia-templates/default-twig:src/Controller/Customer/AddressController.php:221
  - thelia-templates/default-twig:src/Controller/Customer/AddressController.php:281
  - thelia/thelia:core/lib/Thelia/Domain/Customer/Service/CustomerTitleService.php:32
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:943
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2138
  - thelia/thelia:core/lib/Thelia/Action/CustomerTitle.php:32
  - thelia/thelia:core/lib/Thelia/Action/CustomerTitle.php:94
  - thelia/thelia:core/lib/Thelia/Model/CustomerTitle.php:24
  - thelia/thelia:core/lib/Thelia/Action/Customer.php:223
  - thelia/thelia:core/lib/Thelia/Action/Customer.php:436
  - thelia/thelia:core/lib/Thelia/Action/Address.php:77
  - thelia/thelia:core/lib/Thelia/Domain/Customer/Service/CustomerTitleService.php:28
  - thelia/thelia:setup/thelia.sql:541
  - thelia/thelia:setup/thelia.sql:601
  - thelia/thelia:setup/thelia.sql:1966
  - thelia/thelia:setup/thelia.sql:3320
  - thelia/thelia:setup/thelia.sql:5350
---

Une civilité est la formule d'appel d'un client : « M. », « Mme », « Docteur ». Vous la choisissez dans le champ **Titre** quand vous créez un client ou une adresse (voir [Créer ou modifier un client à la main](/customers/create-customer/)). Cette page explique comment changer cette liste.

**Avant de commencer :** il vous faut un compte administrateur qui a accès à la configuration.

## Étape 1 : ouvrir la liste des civilités

Le menu **Configuration** ne mène pas toujours à cette liste. Sur une installation de base, il ouvre une page de cartes qui n'en propose aucune.

1. Dans la barre d'adresse de votre navigateur, tapez l'adresse de votre boutique suivie de `/admin/configuration/customer-titles`, par exemple `https://www.ma-boutique.fr/admin/configuration/customer-titles`.
2. Appuyez sur la touche Entrée.

Si le menu **Configuration** déroule un sous-menu (un module peut en ajouter un), vous pouvez aussi cliquer sur **Civilités** dans ce sous-menu.

![Liste des civilités](../../../assets/captures/fr/customers/customer-titles/list.png)

Le tableau contient une ligne par civilité :

- **ID** : le numéro interne de la civilité.
- **Court** : la forme abrégée, par exemple « Mme ».
- **Long** : la forme complète, par exemple « Madame ».
- **Défaut** : le badge **Défaut** marque la civilité utilisée quand aucune n'est choisie (étape 4).
- **Position** : l'ordre dans lequel les civilités sont proposées dans les formulaires. Thelia donne à une nouvelle civilité la position suivante, après les existantes. Cet écran ne permet pas de la changer.
- **Actions** : le crayon modifie, la corbeille supprime.

Les titres des colonnes **ID**, **Court**, **Long** et **Position** se cliquent pour trier le tableau.

## Étape 2 : ajouter une civilité

1. Cliquez sur **Ajouter une civilité**.
2. Dans **Forme abrégée**, saisissez le texte court, par exemple `Dr`. Il fait 10 caractères au maximum.
3. Dans **Formulaire long**, saisissez le texte complet, par exemple `Docteur`. Il fait 45 caractères au maximum.
4. Si cette civilité doit devenir la civilité par défaut, cochez **Définir comme civilité par défaut**.
5. Cliquez sur **Créer**.

![Fenêtre Nouvelle civilité remplie](../../../assets/captures/fr/customers/customer-titles/create.png)

Les deux champs sont obligatoires. La civilité est enregistrée dans la langue du back-office que vous utilisez, celle affichée en haut à droite (par exemple **Français**). Pour les autres langues, suivez l'étape 3.

## Étape 3 : modifier ou traduire une civilité

Chaque civilité a un texte par langue. Pour corriger un texte ou ajouter une langue :

1. Dans la ligne de la civilité, cliquez sur le crayon.
2. Sous le titre, cliquez sur le sélecteur de langue (par exemple **FR**) et choisissez la langue à modifier.
3. Modifiez **Forme abrégée** et **Formulaire long**.
4. Cliquez sur **Enregistrer**.

![Modification de la civilité Madame](../../../assets/captures/fr/customers/customer-titles/edit.png)

La page reste ouverte après l'enregistrement. Cliquez sur **Annuler** pour revenir à la liste.

### Traduire toutes les civilités d'une langue d'un coup

Pour renseigner une langue pour toutes les civilités, utilisez la page **Traduction des civilités**. Dans **Configuration**, section **Système**, cliquez sur la carte **Traductions des civilités**.

1. Choisissez la langue avec le sélecteur en haut à droite.
2. Remplissez les colonnes **Court** et **Long** de chaque ligne. Aucune ligne ne peut rester vide.
3. Cliquez sur **Enregistrer**, ou sur **Enregistrer et fermer** pour revenir à la page **Configuration**.

![Traduction des civilités](../../../assets/captures/fr/customers/customer-titles/translations.png)

Les mêmes limites s'appliquent : 10 caractères au maximum en **Court**, 45 en **Long**. Si un texte est trop long, la page vous le signale et rien n'est enregistré.

## Étape 4 : choisir la civilité par défaut

Une seule civilité est la civilité par défaut. Thelia l'utilise quand un client ou une adresse est enregistré sans civilité choisie.

Quand vous créez un client ou une adresse dans le back-office, le champ **Titre** propose d'abord la première civilité de la colonne **Position**, même si ce n'est pas la civilité par défaut. Quand vous modifiez un client ou une adresse, il affiche la civilité déjà enregistrée.

1. Ouvrez la civilité souhaitée avec le crayon.
2. Cochez **Définir comme civilité par défaut**.
3. Cliquez sur **Enregistrer**.

L'ancienne civilité par défaut perd son badge, car la liste n'en montre qu'un.

## Étape 5 : supprimer une civilité

1. Dans la ligne de la civilité, cliquez sur la corbeille.
2. Dans la fenêtre **Supprimer la civilité**, cliquez sur **Supprimer**.

![Confirmation de suppression](../../../assets/captures/fr/customers/customer-titles/delete.png)

Thelia refuse de supprimer une civilité déjà choisie pour un client, une adresse ou une commande. Dans ce cas, modifiez son texte plutôt que de la supprimer.

## Le résultat

La liste **Civilités** montre vos civilités, avec le badge **Défaut** sur l'une d'elles. Le champ **Titre** des formulaires de client et d'adresse les propose sous leur forme longue, dans l'ordre de la colonne **Position**.
