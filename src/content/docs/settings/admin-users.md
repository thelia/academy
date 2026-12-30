---
title: Ajouter un administrateur
description: Donner à un collaborateur son propre accès au back-office, avec un compte à son nom.
sidebar:
  order: 100
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:settings/admin-users
  - thelia-templates/default-twig:configuration/index.html.twig:114
  - thelia-templates/default-twig:configuration/administrator/list.html.twig:32
  - thelia-templates/default-twig:configuration/administrator/list.html.twig:34
  - thelia-templates/default-twig:configuration/administrator/list.html.twig:47
  - thelia-templates/default-twig:src/Form/Administrator/AdministratorType.php:43
  - thelia-templates/default-twig:src/Form/Administrator/AdministratorType.php:61
  - thelia-templates/default-twig:src/Form/Administrator/AdministratorType.php:68
  - thelia-templates/default-twig:src/Controller/Configuration/AdministratorController.php:75
  - thelia-templates/default-twig:src/Controller/Configuration/AdministratorController.php:99
  - thelia-templates/default-twig:src/Controller/Configuration/AdministratorController.php:117
  - thelia-templates/default-twig:src/Controller/Configuration/AdministratorController.php:411
  - thelia-templates/default-twig:src/Controller/Configuration/AdministratorController.php:545
  - thelia-templates/default-twig:src/Service/Admin/AdminFormAction.php:103
  - thelia/thelia:core/lib/Thelia/Core/Security/User/UserPermissionsTrait.php:31
  - thelia/thelia:core/lib/Thelia/Core/Security/UserProvider/AdminUserProvider.php:38
  - thelia/thelia:local/config/schema.xml:1393
  - thelia/thelia:local/config/schema.xml:1396
  - thelia/thelia:core/lib/Thelia/Domain/Admin/TwoFactor/AdminTwoFactorManager.php:54
  - thelia/thelia:core/lib/Thelia/Domain/Admin/TwoFactor/AdminTwoFactorManager.php:64
  - thelia/thelia:core/lib/Thelia/Core/Security/EventListener/AdminTwoFactorEnrolmentListener.php:83
---

Donnez son propre compte administrateur à chaque personne qui travaille dans la boutique. Vous saurez ainsi qui a fait quoi, et vous pourrez retirer un accès sans changer le mot de passe des autres. Ce tutoriel crée le compte de Camille Martin, une collaboratrice.

**Avant de commencer :** vous avez un compte administrateur autorisé à gérer les administrateurs. Ayez sous la main l'adresse e-mail de la personne.

## Étape 1 : ouvrir la liste des administrateurs

1. Dans le menu, cliquez sur **Configuration**.
2. Dans le groupe **Équipe et accès**, cliquez sur **Administrateurs**.

![Liste des administrateurs](../../../assets/captures/fr/settings/admin-users/list.png)

Pour chaque compte, le tableau montre l'identifiant dans la colonne **Connexion**, puis **Nom**, **E-mail**, **Profil** et **Vérification en deux étapes**. Cette dernière colonne indique si la personne a activé la double authentification.

## Étape 2 : remplir le formulaire

1. Cliquez sur **Ajouter un administrateur**.
2. Remplissez le formulaire **Créer un nouvel administrateur**.

![Formulaire de création d'un administrateur](../../../assets/captures/fr/settings/admin-users/create-form.png)

Exemple :

- **Connexion** : `camille`. C'est l'identifiant qu'elle saisira pour se connecter (son e-mail fonctionne aussi).
- **E-mail** : `camille@ma-boutique.fr`.
- **Prénom** : `Camille`.
- **Nom** : `Martin`.
- **Mot de passe** : un mot de passe de départ. Thelia n'exige que 4 caractères au départ, mais choisissez-en davantage. Le paramètre `minimum_admin_password_length` relève ce minimum (voir [Modifier un paramètre de configuration](/settings/system-variables/)).
- **Profil** : voir l'étape 3.

Les champs marqués d'une étoile sont obligatoires, et **Profil** est facultatif. La **Connexion** et l'**E-mail** ne doivent pas déjà servir à un autre administrateur. Sinon, Thelia refuse la création.

## Étape 3 : choisir le profil

Le **Profil** décide à quelles parties du back-office la personne a accès.

- Laissé sur **Superadministrateur**, le compte a tous les droits.
- Un autre profil de la liste limite le compte aux droits de ce profil.

Seul un superadministrateur peut donner le profil **Superadministrateur**.

Dans la démo, aucun profil n'existe encore, donc la liste ne propose que **Superadministrateur**. Dans votre boutique, ne laissez pas ce choix à quelqu'un qui n'a pas besoin de tous les droits. Créez d'abord un profil adapté, par exemple limité aux commandes (voir [Limiter les droits avec un profil d'administration](/settings/admin-profiles/)).

## Étape 4 : enregistrer et prévenir la personne

1. Cliquez sur **Créer cet administrateur**.
2. Transmettez à Camille son identifiant et son mot de passe de départ par un canal sûr, pas dans un message ouvert à tous.

Elle se connecte comme décrit dans [Découvrir le back-office](/getting-started/back-office-tour/).

Si votre boutique impose la double authentification, Camille arrive sur l'écran de mise en place dès sa première visite du back-office, et y revient tant qu'elle ne l'a pas activée. Guidez-la avec [Activer la double authentification de son compte](/getting-started/two-factor/).

## Le résultat

Camille apparaît dans le tableau, avec son profil. La colonne **Vérification en deux étapes** affiche **Désactivée**, puis **Activée** quand elle a mis en place la double authentification. Pour supprimer ou modifier un compte plus tard, utilisez les boutons de sa ligne dans la colonne **Actions**.

Le menu **Autres actions** de la ligne (les trois points) propose aussi **Portefeuille**. Il fait d'une personne un commercial, qui ne voit que ses propres clients, avec leurs commandes et leurs devis. Ne le réglez pas pour un compte ordinaire.
