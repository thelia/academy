---
title: Limiter les droits avec un profil d'administration
description: Créer un profil qui n'ouvre que certaines parties du back-office, puis l'attribuer à un collaborateur.
sidebar:
  order: 105
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:settings/admin-profiles
  - thelia-templates/default-twig:configuration/index.html.twig:115
  - thelia-templates/default-twig:configuration/index.html.twig:165
  - thelia-templates/default-twig:configuration/profile/list.html.twig:21
  - thelia-templates/default-twig:configuration/profile/list.html.twig:33
  - thelia-templates/default-twig:configuration/profile/list.html.twig:39
  - thelia-templates/default-twig:configuration/profile/edit.html.twig:25
  - thelia-templates/default-twig:configuration/profile/edit.html.twig:65
  - thelia-templates/default-twig:configuration/profile/edit.html.twig:132
  - thelia-templates/default-twig:configuration/profile/edit.html.twig:93
  - thelia-templates/default-twig:src/Controller/Configuration/ProfileController.php:69
  - thelia-templates/default-twig:src/Controller/Configuration/ProfileController.php:79
  - thelia-templates/default-twig:src/Controller/Configuration/ProfileController.php:99
  - thelia-templates/default-twig:src/Controller/Configuration/ProfileController.php:207
  - thelia-templates/default-twig:src/Controller/Configuration/ProfileController.php:271
  - thelia-templates/default-twig:src/Controller/Configuration/ProfileController.php:316
  - thelia-templates/default-twig:src/Form/Profile/ProfileType.php:37
  - thelia-templates/default-twig:src/Form/Profile/ProfileType.php:40
  - thelia-templates/default-twig:src/Form/Profile/ProfileType.php:42
  - thelia-templates/default-twig:src/Service/Admin/AdminAccessChecker.php:62
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:256
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:184
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:281
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:1978
  - thelia/thelia:core/lib/Thelia/Core/Security/User/UserPermissionsTrait.php:31
  - thelia/thelia:core/lib/Thelia/Core/Security/AccessManager.php:23
  - thelia/thelia:local/config/schema.xml:2250
  - thelia/thelia:core/lib/Thelia/Core/Security/SecurityContext.php:216
  - thelia-modules/Cheque:Controller/ConfigureController.php:35
  - thelia-templates/default-twig:src/Controller/Module/ModuleConfigureController.php:44
  - thelia/thelia:UPGRADE-3.5.md:1
  - thelia-templates/default-twig:src/Controller/Module/ModuleController.php:208
---

Un profil d'administration est un jeu de droits qui dit ce qu'une personne peut voir et modifier dans le back-office, l'espace d'administration de la boutique. Vous en créez un par fonction, par exemple « Gestionnaire de commandes » pour quelqu'un qui suit les commandes sans toucher au catalogue.

Un administrateur sans profil est un superadministrateur, qui a tous les droits. Dès que vous lui attribuez un profil, il n'a plus que les droits de ce profil.

**Avant de commencer :** votre compte doit avoir accès aux profils. Si la carte **Profils d'administration** n'apparaît pas dans **Configuration**, votre compte n'a pas ce droit. Ce tutoriel crée le profil « Gestionnaire de commandes ».

## Étape 1 : ouvrir la liste des profils

1. Dans le menu, cliquez sur **Configuration**.
2. Dans le groupe **Équipe et accès**, cliquez sur **Profils d'administration**.

![Liste des profils](../../../assets/captures/fr/settings/admin-profiles/list.png)

Le tableau **Gestion des profils** donne, pour chaque profil, son **ID**, son **Code**, qui est son identifiant, et son **Titre**. Le titre s'affiche dans la langue de votre back-office, ou dans la langue par défaut de la boutique s'il n'est pas traduit. Tant qu'aucun profil n'existe, le tableau indique **Aucun profil défini pour le moment.**

## Étape 2 : créer le profil

1. Cliquez sur **Ajouter un profil**.
2. Remplissez la fenêtre **Créer un nouveau profil**.

![Fenêtre de création d'un profil](../../../assets/captures/fr/settings/admin-profiles/create-form.png)

Exemple :

- **Code du profil** : `gestionnaire-commandes`. C'est l'identifiant du profil. Il ne se modifie plus après la création.
- **Titre** : `Gestionnaire de commandes`. C'est le nom que vous verrez dans les listes.
- **Résumé**, **Description** et **Conclusion** : facultatifs. Vous pouvez y noter à quoi sert le profil, par exemple `Suit les commandes et les expédie.`

Le **Code du profil** et le **Titre** sont obligatoires.

3. Cliquez sur **Créer ce profil**.

Vous revenez sur la liste. Un profil neuf n'a aucun droit. Vous cocherez ceux qu'il lui faut à l'étape suivante.

## Étape 3 : cocher les droits sur les ressources

Une ressource est une partie du back-office, par exemple les commandes ou les produits.

1. Sur la ligne du profil, cliquez sur le crayon **Modifier ce profil**.
2. Cliquez sur l'onglet **Ressources**.

![Onglets de la fiche d'un profil](../../../assets/captures/fr/settings/admin-profiles/general.png)

L'onglet **Général** reprend le titre et les textes du profil. L'onglet **Ressources** est un tableau, avec une ligne par partie du back-office et une colonne pour chacun des quatre droits.

![Tableau des droits sur les ressources](../../../assets/captures/fr/settings/admin-profiles/resources.png)

La liste complète est longue, et la capture n'en montre que quatre lignes. Les noms des colonnes sont en anglais :

- **Voir** : consulter. Sans ce droit, la partie n'apparaît pas dans le menu de la personne.
- **Créer** : ajouter un élément.
- **Modifier** : modifier un élément existant.
- **Supprimer** : supprimer un élément.

Les lignes portent des noms techniques. Voici ceux dont vous avez besoin pour cet exemple :

- `admin.customer` : les clients (entrée **Clients** du menu).
- `admin.order` : les commandes (entrée **Commandes** du menu).
- `admin.product` et `admin.category` : les produits et les catégories (entrée **Catalogue** du menu).

Pour le Gestionnaire de commandes :

3. Sur la ligne `admin.customer`, cochez **Voir**.
4. Sur la ligne `admin.order`, cochez **Voir** et **Modifier**.
5. Cliquez sur **Enregistrer les accès aux ressources**.

Avec **Modifier** sur `admin.order`, la personne change le statut d'une commande, ses références et ses adresses, mais pas ses montants. Pour qu'elle puisse aussi modifier les articles, la remise ou les frais de port, cochez **Modifier** sur `admin.order.edit`.

Le bouton fléché à droite d'une ligne inverse les cases de cette ligne (**Inverser la ligne**). Celui de l'en-tête inverse toute la grille (**Inverser tous les droits**).

Chaque onglet a son propre bouton d'enregistrement, donc cliquer sur **Enregistrer** dans **Général** n'enregistre pas les droits cochés dans **Ressources**.

## Étape 4 : cocher les droits sur les modules

Un module ajoute une fonction à la boutique, comme un moyen de paiement ou de livraison.

1. Cliquez sur l'onglet **Modules**.
2. Cochez les droits voulus sur la ligne du module concerné.
3. Cliquez sur **Enregistrer les accès aux modules**.

![Tableau des droits sur les modules](../../../assets/captures/fr/settings/admin-profiles/modules.png)

La liste contient tous les modules installés, même ceux qui sont désactivés. Les colonnes sont les mêmes qu'à l'étape 3.

Ces droits servent d'abord à ouvrir et à enregistrer la page de réglage d'un module. Pour afficher celle du module de paiement par chèque, **Voir** sur la ligne `Cheque` suffit. Pour enregistrer ses réglages, il faut **Modifier** sur cette ligne, et aussi **Modifier** sur la ressource `admin.module` de l'onglet **Ressources**.

Il en va de même dans la liste des modules. Pour activer, désactiver ou supprimer un module, le droit sur `admin.module` ne suffit pas, la personne doit aussi avoir le droit sur la ligne de ce module.

## Étape 5 : attribuer le profil à un collaborateur

Le profil n'a d'effet que lorsqu'un compte l'utilise.

1. Dans **Configuration**, groupe **Équipe et accès**, cliquez sur **Administrateurs**.
2. Créez le compte ou modifiez-le, puis choisissez votre profil dans le champ **Profil**.

La marche à suivre complète est dans [Ajouter un administrateur](/settings/admin-users/).

## Vérifier les profils après la mise à jour en 3.5

La version 3.5 ajoute des droits. Aucun profil ne reçoit les suivants, donc seul un superadministrateur peut s'en servir tant que vous ne les avez pas cochés :

- `admin.company` : les sociétés clientes ;
- `admin.quote` : les devis ;
- `admin.customer.credit` : les conditions commerciales et les comptes clients à crédit ;
- `admin.order.payment-refund` : les remboursements ;
- `admin.customer.impersonation` et `admin.customer.impersonation.log` : agir au nom d'un client, et le journal de ces actions ;
- `admin.newsletter` : la newsletter ;
- `admin.configuration.state` : les États et provinces.

Trois autres droits reprennent ceux que le profil a déjà sur les produits :

- `admin.supplier` : les fournisseurs ;
- `admin.supplier-order` : les commandes fournisseurs ;
- `admin.purchase-price` : les prix d'achat et les marges.

Un profil qui gère le catalogue voit donc les prix d'achat après la mise à jour. Décochez `admin.purchase-price` sur les profils qui ne doivent pas les voir.

Enfin, `admin.search.log` ouvre les rapports sur les recherches des clients. Les profils qui pouvaient voir les produits le reçoivent, en lecture seule.

## Ce que voit la personne

- Le menu de gauche ne propose que les parties où elle a le droit **Voir**. Avec l'exemple, elle voit **Clients** et **Commandes**, pas **Catalogue**.
- La page **Configuration** ne montre que les cartes auxquelles elle a droit.
- Si elle ouvre une page ou tente un geste sans le droit correspondant, Thelia affiche **Vous n'êtes pas autorisé à effectuer cette action.** La tentative est notée dans le journal. Voir [Consulter le journal d'administration](/settings/admin-logs/).

## Supprimer un profil

Dans la liste, cliquez sur la corbeille **Supprimer ce profil**, puis confirmez. Thelia ne supprime pas un profil encore attribué à un administrateur, donc changez d'abord le profil de ces comptes.

## Le résultat

Le profil « Gestionnaire de commandes » apparaît dans la liste. Dans son onglet **Ressources**, les cases cochées sont celles que vous avez choisies, et un compte qui porte ce profil n'a que ces droits.
