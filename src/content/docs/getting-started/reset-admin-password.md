---
title: Retrouver l'accès après un mot de passe oublié
description: Recevoir par e-mail un lien pour choisir un nouveau mot de passe du back-office.
sidebar:
  order: 74
thelia: '3.5.0'
verified: 2026-12-11
sources:
  - capture:getting-started/reset-admin-password
  - thelia-templates/default-twig:login.html.twig:70
  - thelia-templates/default-twig:src/Controller/PasswordResetController.php:63
  - thelia-templates/default-twig:src/Controller/PasswordResetController.php:103
  - thelia-templates/default-twig:src/Controller/PasswordResetController.php:161
  - thelia-templates/default-twig:src/Controller/PasswordResetController.php:176
  - thelia-templates/default-twig:src/Controller/PasswordResetController.php:200
  - thelia-templates/default-twig:src/Controller/PasswordResetController.php:242
  - thelia-templates/default-twig:auth/lost-password.html.twig
  - thelia-templates/default-twig:auth/create-password.html.twig
  - thelia-templates/default-twig:auth/create-password-success.html.twig
  - thelia-templates/default-twig:src/Form/Auth/CreatePasswordType.php:57
  - thelia-templates/default-twig:src/Security/AuthThrottle.php:19
  - thelia/thelia:setup/insert.sql:63
  - thelia/thelia:setup/insert.sql:65
  - thelia-templates/default-twig:src/Form/Administrator/AdministratorType.php:63
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php
  - thelia/thelia:core/lib/Thelia/Action/Administrator.php:75
  - thelia-templates/default-twig:src/Controller/Configuration/AdministratorController.php:169
  - thelia-templates/default-twig:src/Controller/Configuration/AdministratorController.php:552
  - thelia/thelia:core/lib/Thelia/Action/Administrator.php:148
  - thelia/thelia:core/lib/Thelia/Action/Administrator.php:157
  - thelia/thelia:core/lib/Thelia/Model/ConfigQuery.php:575
  - thelia/thelia:core/lib/Thelia/Config/Resources/packages/framework.php:301
  - thelia/thelia:setup/insert.sql:74
  - thelia/thelia:setup/insert.sql:75
  - thelia-templates/default-twig:configuration/index.html.twig:134
  - thelia-templates/email:admin_password.html.twig:24
  - thelia-templates/email:admin_password.html.twig:23
---

Vous ne vous souvenez plus du mot de passe qui ouvre le back-office ? Thelia envoie un lien par e-mail à l'adresse de votre compte, et ce lien vous laisse choisir un nouveau mot de passe.

**Avant de commencer :** il vous faut l'identifiant ou l'adresse e-mail de votre compte administrateur, et l'accès à la boîte de réception de cette adresse.

## Étape 1 : demander le lien

1. Ouvrez la page de connexion du back-office : l'adresse de votre boutique suivie de `/admin`, par exemple `https://www.ma-boutique.fr/admin`.
2. Sous le champ **Mot de passe**, cliquez sur **Mot de passe oublié ?**.

![Lien Mot de passe oublié ? sur la page de connexion](../../../assets/captures/fr/getting-started/reset-admin-password/login.png)

Si le lien **Mot de passe oublié ?** n'est pas là, la récupération est désactivée sur votre boutique : voir « Si le lien n'existe pas » plus bas.

3. Dans **Nom d'utilisateur ou votre adresse électronique**, saisissez votre identifiant ou l'adresse e-mail de votre compte, par exemple `marie.durand@ma-boutique.fr`.
4. Cliquez sur **Envoyer l'e-mail de récupération**.

![Formulaire Mot de passe perdu](../../../assets/captures/fr/getting-started/reset-admin-password/request.png)

Le message **Un lien de réinitialisation de votre mot de passe a été envoyé à votre adresse e-mail.** confirme l'envoi.

![Confirmation d'envoi du lien](../../../assets/captures/fr/getting-started/reset-admin-password/sent.png)

Le lien est envoyé à l'adresse e-mail enregistrée dans votre compte, même si vous avez saisi votre identifiant. Si cette adresse n'est plus la bonne, vous ne recevrez rien : passez par un autre administrateur (voir plus bas).

Messages d'erreur possibles :

- **Identifiant ou adresse e-mail invalide.** : aucun compte ne correspond à ce que vous avez saisi. Vérifiez l'orthographe.
- **Aucune adresse e-mail n'est définie pour cet administrateur.** : le compte n'a pas d'adresse, Thelia ne peut rien envoyer. Passez par un autre administrateur.
- **Trop de tentatives, veuillez réessayer plus tard.** : Thelia accepte 5 demandes par heure pour un même compte, et limite aussi les essais répétés depuis une même connexion internet (10 essais en 10 minutes par défaut). Attendez avant de recommencer.

## Étape 2 : ouvrir l'e-mail

1. Ouvrez la boîte de réception de l'adresse de votre compte. L'e-mail est envoyé au nom de votre boutique, depuis l'adresse e-mail de la boutique.
2. Si vous ne le voyez pas, regardez dans les courriers indésirables.
3. Dans le message, cliquez sur le lien qui permet de créer un nouveau mot de passe. Le message répète aussi cette adresse en toutes lettres, pour la copier dans la barre d'adresse du navigateur si le clic ne marche pas.

Si vous n'êtes pas à l'origine de la demande, ignorez le message : le mot de passe actuel reste en place tant que le lien n'est pas utilisé.

## Étape 3 : choisir le nouveau mot de passe

La page **Créer le mot de passe** s'ouvre.

1. Dans **Nouveau mot de passe**, saisissez le mot de passe voulu.
2. Dans **Confirmer le nouveau mot de passe**, saisissez-le à nouveau, à l'identique.
3. Cliquez sur **Enregistrer le nouveau mot de passe**.

Deux règles à respecter, sinon un message d'erreur s'affiche et rien n'est enregistré :

- les deux saisies doivent être identiques ;
- le mot de passe doit avoir une longueur minimale. Elle est de 4 caractères par défaut : choisissez-en bien davantage.

## Le lien ne marche plus

Si vous voyez **Le jeton fourni est invalide ou a expiré.**, le lien n'est plus utilisable. Le jeton est le code unique placé à la fin du lien.

![Message de lien invalide](../../../assets/captures/fr/getting-started/reset-admin-password/expired.png)

Un lien ne sert qu'une fois, et seul le dernier lien demandé fonctionne : si vous avez demandé un second e-mail, utilisez celui-là. Cliquez sur **Demander un nouveau lien** pour en recevoir un autre.

## Si le lien n'existe pas ou si l'e-mail n'arrive pas

- **Pas de lien « Mot de passe oublié ? »** : la fonction est coupée par le réglage `enable_lost_admin_password_recovery`, listé dans **Configuration**, **Paramètres de configuration**. Thelia l'active à l'installation (valeur 1). S'il a été mis à 0, les pages de récupération affichent **La fonctionnalité de récupération du mot de passe administrateur est désactivée.** Demandez à un autre administrateur ou à la personne qui gère votre boutique de le remettre à 1.
- **Aucun e-mail reçu** : vérifiez d'abord que les e-mails de la boutique partent, avec [Vérifier l'envoi des e-mails de la boutique](/settings/mailing-test/).
- **Un autre administrateur a accès au back-office** : s'il a le droit de gérer les administrateurs, il peut modifier votre compte et saisir un nouveau mot de passe dans le champ **Nouveau mot de passe (laisser vide pour conserver l'actuel)** (voir [Ajouter un administrateur](/settings/admin-users/)). Si votre compte est superadministrateur (il n'a pas de profil, comme le compte créé à l'installation), seul un autre superadministrateur peut le faire.

## Le résultat

La page **Mot de passe mis à jour** s'affiche, avec le message **Votre mot de passe a été mis à jour avec succès.** Cliquez sur **Connexion** et entrez votre identifiant avec le nouveau mot de passe. L'ancien mot de passe ne fonctionne plus.
