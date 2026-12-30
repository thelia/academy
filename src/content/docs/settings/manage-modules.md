---
title: Installer, activer ou désactiver un module
description: Lire la liste des modules, en activer ou en désactiver un, ouvrir sa configuration et installer un module depuis une archive.
sidebar:
  order: 130
thelia: '3.4'
verified: 2026-12-30
sources:
  - capture:settings/manage-modules
  - thelia-templates/default-twig:src/Controller/Module/ModuleController.php:73
  - thelia-templates/default-twig:src/Controller/Module/ModuleController.php:86
  - thelia-templates/default-twig:src/Controller/Module/ModuleController.php:184
  - thelia-templates/default-twig:src/Controller/Module/ModuleController.php:244
  - thelia-templates/default-twig:src/Controller/Module/ModuleController.php:251
  - thelia-templates/default-twig:src/Controller/Module/ModuleController.php:279
  - thelia-templates/default-twig:src/Controller/Module/ModuleController.php:193
  - thelia-templates/default-twig:src/Controller/Module/ModuleConfigureController.php:36
  - thelia-templates/default-twig:src/Service/Module/ModuleListPresenter.php:75
  - thelia-templates/default-twig:src/Service/Module/ModuleListPresenter.php:85
  - thelia-templates/default-twig:src/Service/Module/ModuleListPresenter.php:135
  - thelia-templates/default-twig:src/Service/Module/ModuleListPresenter.php:163
  - thelia-templates/default-twig:src/Service/Module/ModuleCapabilityChecker.php:38
  - thelia-templates/default-twig:module/list.html.twig:27
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:1351
  - thelia-templates/default-twig:module/list.html.twig:45
  - thelia-templates/default-twig:module/list.html.twig:113
  - thelia-templates/default-twig:module/list.html.twig:195
  - thelia-templates/default-twig:module/list.html.twig:224
  - thelia-templates/default-twig:assets/controllers/bo-post-link_controller.js:28
  - thelia-templates/default-twig:assets/controllers/bo-modules-list_controller.js:60
  - thelia/thelia:core/lib/Thelia/Action/Module.php:72
  - thelia/thelia:core/lib/Thelia/Action/Module.php:116
  - thelia/thelia:core/lib/Thelia/Action/Module.php:120
  - thelia/thelia:core/lib/Thelia/Action/Module.php:180
  - thelia/thelia:core/lib/Thelia/Action/Module.php:519
  - thelia/thelia:core/lib/Thelia/Domain/Module/Payment/PaymentModuleService.php:52
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/ShippingFacade.php:417
  - thelia/thelia:core/lib/Thelia/Module/ModuleManagement.php:129
  - thelia/thelia:core/lib/Thelia/Module/Validator/ModuleValidator.php:186
  - thelia-templates/default-twig:src/Service/Module/ModuleSynchronizer.php:43
  - thelia-modules/Cheque:I18n/fr_FR.php:16
---

Un module est une extension qui ajoute une fonction à votre boutique, par exemple un moyen de paiement ou un transporteur. Cette page vous montre comment lire la liste des modules, en activer ou en désactiver un, et installer un nouveau module.

**Avant de commencer :** il vous faut un compte administrateur. Pour savoir comment entrer dans le back-office, voir [Découvrir le back-office](/getting-started/back-office-tour/).

## Étape 1 : lire la liste des modules

1. Dans le menu, cliquez sur **Modules**.
2. Dans le sous-menu, cliquez sur **Modules**.

![Liste des modules et résumé du nombre de modules](../../../assets/captures/fr/settings/manage-modules/list.png)

Sous le titre **Gestion des modules**, une ligne compte les modules installés, actifs et inactifs. Sur la capture, elle affiche « 15 modules · 14 actifs · 1 inactif ».

Chaque ligne de la liste montre :

- une pastille verte (module actif) ou grise (module inactif) ;
- le nom du module, son titre quand il diffère du nom, et son numéro de version ;
- un interrupteur pour l'activer ou le désactiver ;
- à droite, des boutons d'action : l'engrenage (configurer), le crayon (modifier les informations du module) et les trois points (autres actions).

## Étape 2 : filtrer la liste

La liste ne montre au départ que les modules actifs. Pour voir les autres, utilisez la barre au-dessus de la liste.

![Recherche, filtres par type et par état](../../../assets/captures/fr/settings/manage-modules/filters.png)

- **Rechercher un module…** : tapez une partie du nom, du titre ou de la version.
- **Trier** : **Nom (A→Z)**, **Plus récents** ou **État**.
- **Tous**, **Livraison**, **Paiement**, **Classique** : le type du module. Un module de paiement permet de régler une commande, un module de livraison propose un mode de livraison, un module classique ajoute une autre fonction. Le nombre à côté de chaque bouton compte les modules qui correspondent aux autres filtres.
- **Tous**, **Actif**, **Inactif** (à droite) : l'état du module. Cliquez sur **Inactif** pour voir ceux qui sont éteints.

![Module inactif affiché avec le filtre Inactif](../../../assets/captures/fr/settings/manage-modules/inactive.png)

## Étape 3 : activer ou désactiver un module

1. Repérez le module dans la liste, par exemple **Cheque** (paiement par chèque).
2. Cliquez sur son interrupteur.

![Interrupteur d'un module actif](../../../assets/captures/fr/settings/manage-modules/toggle.png)

Le clic agit tout de suite, sans fenêtre de confirmation. La page se recharge avec le filtre **Actif**, donc un module que vous venez de désactiver n'y apparaît plus. L'interrupteur est vert pour un module actif et gris pour un module inactif, comme **FreeOrder** sur la capture de l'étape précédente.

Dans la boutique, un module de paiement ou de livraison désactivé disparaît des choix proposés au client à la commande. Thelia vide aussi à chaque changement son cache, c'est-à-dire les données qu'il garde de côté pour afficher les pages plus vite.

Un compte limité par un profil a besoin du droit sur le module lui-même, en plus du droit sur les modules. Voir [Limiter les droits avec un profil d'administration](/settings/admin-profiles/).

Un module obligatoire a un interrupteur bloqué et ne peut pas être désactivé.

Thelia refuse aussi de désactiver un module dont un autre module actif dépend, donc désactivez d'abord cet autre module. Il refuse d'activer un module qui demande une version de Thelia plus récente ou un module qui manque. Dans tous ces cas, le module garde son état.

Pour aller plus loin avec un moyen de paiement, voir [Activer un moyen de paiement](/payment-delivery/enable-payment/). Pour un mode de livraison, voir [Activer un mode de livraison et lui associer des zones](/payment-delivery/enable-delivery/).

## Étape 4 : ouvrir la configuration d'un module

Certains modules ont des réglages, par exemple l'ordre à inscrire sur les chèques.

1. Dans la liste, cliquez sur le nom du module, ici **Cheque**, ou sur l'engrenage à droite de la ligne.

![Nom du module à cliquer pour ouvrir sa configuration](../../../assets/captures/fr/settings/manage-modules/configure-button.png)

La page **Configurer : Cheque - Cheque** s'ouvre.

![Page de configuration du module Cheque](../../../assets/captures/fr/settings/manage-modules/configure-page.png)

2. Dans **Ordre du chèque**, tapez le nom à inscrire sur les chèques, par exemple « Ma Boutique SARL ».
3. Cliquez sur **Enregistrer**.

L'engrenage n'apparaît que pour un module actif qui a une page de réglages. Pour les autres, le nom ouvre le formulaire d'informations du module, avec son titre et ses descriptions.

## Étape 5 : installer un nouveau module

1. En haut à droite de la page, cliquez sur **Installer un module**.
2. Dans la fenêtre **Installer un nouveau module depuis un fichier .zip**, cliquez sur **Choisir un fichier**.
3. Choisissez l'archive du module sur votre ordinateur.
4. Cliquez sur **Installer**.

![Fenêtre d'installation d'un module](../../../assets/captures/fr/settings/manage-modules/install-open.png)

Vérifiez le module avant de l'installer, car il s'exécute sur votre boutique.

La fenêtre n'accepte qu'un fichier `.zip`, et l'archive doit contenir un seul dossier à sa racine, celui du module, par exemple `Cheque`. Si elle en contient plusieurs, ou si le module demande une version de Thelia plus récente, l'installation échoue et un message d'erreur s'affiche.

Si le bouton **Installer un module** n'apparaît pas, l'installation par archive est désactivée sur votre site.

Un nouveau module arrive inactif. Cliquez sur **Inactif** pour le voir, puis activez-le avec son interrupteur. Si le module était déjà installé, la nouvelle version garde son état, actif ou inactif.

Certains modules ne s'installent pas depuis cette page, mais par la personne qui gère techniquement votre site. Cliquez alors sur **Vérifier**, à côté de **Installer un module**, pour mettre la liste à jour.

## Le résultat

Vous savez lire la liste des modules, les activer ou les désactiver et ouvrir leurs réglages. Un module actif apparaît avec une pastille verte et son interrupteur allumé.
