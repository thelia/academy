---
title: Envoyer un lien de réinitialisation de mot de passe
description: Envoyer à un client qui a oublié son mot de passe un e-mail contenant un lien pour en choisir un nouveau.
sidebar:
  order: 16
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:customers/send-password-link
  - thelia-templates/default-twig:customer/edit.html.twig:31
  - thelia-templates/default-twig:customer/edit.html.twig:104
  - thelia-templates/default-twig:src/Controller/Customer/CustomerPasswordResetController.php:57
  - thelia-templates/default-twig:src/Controller/Customer/CustomerPasswordResetController.php:103
  - thelia-templates/default-twig:src/Service/Customer/CustomerPasswordResetLinkSender.php:50
  - thelia-templates/default-twig:config/packages/rate_limiter.yaml:8
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2511
  - thelia/thelia:core/lib/Thelia/Domain/Customer/Service/PasswordResetService.php:43
  - thelia/thelia:core/lib/Thelia/Domain/Customer/Service/PasswordResetService.php:109
  - thelia/thelia:core/lib/Thelia/Domain/Customer/Service/PasswordResetService.php:187
  - thelia-templates/email:password.html.twig:13
  - thelia-templates/email:password.html.twig:25
  - thelia-templates/email:I18n/fr_FR.php:58
  - thelia-templates/flexy:reset-password.html.twig:16
  - thelia-templates/flexy:reset-password.html.twig:25
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:518
---

Un client a oublié son mot de passe et vous écrit ou vous appelle. Depuis sa fiche, vous lui envoyez un e-mail avec un lien. Il l'ouvre et choisit lui-même un nouveau mot de passe, sans que vous ayez besoin de le connaître.

**Avant de commencer :** le client doit avoir un compte sur la boutique et une adresse e-mail. La boutique doit pouvoir envoyer des e-mails.

## Étape 1 : ouvrir la fiche du client

1. Dans le menu à gauche, cliquez sur **Clients**, puis sur **Clients**.
2. Retrouvez le client dans la liste (voir [Retrouver un client](/customers/find-customer/)).
3. Cliquez sur son nom ou sur sa référence pour ouvrir sa fiche.

## Étape 2 : envoyer le lien

1. En haut de la fiche, à droite du nom du client, cliquez sur **Envoyer un lien de réinitialisation du mot de passe**.

![Bouton d'envoi du lien en haut de la fiche client](../../../assets/captures/fr/customers/send-password-link/button.png)

Un message de confirmation s'affiche : **Un lien de réinitialisation du mot de passe a été envoyé à** suivi de l'adresse du client.

Le bouton n'apparaît pas dans quatre cas :

- le client a commandé sans créer de compte (la fiche porte alors le badge **Commande passée sans création de compte**), puisqu'il n'a pas de mot de passe à réinitialiser ;
- le client n'a pas d'adresse e-mail ;
- le client a été anonymisé, et il n'y a plus personne à qui écrire ;
- votre profil d'administrateur n'a pas le droit de modifier les clients.

## Ce que reçoit le client

Le client reçoit un e-mail intitulé **Réinitialisez votre mot de passe sur** suivi du nom de votre boutique. Il contient un lien à cliquer ou à copier dans la barre d'adresse du navigateur.

Ce lien ne sert qu'une seule fois. Il cesse de fonctionner 60 minutes après l'envoi, sauf si la durée a été changée dans la boutique. L'e-mail indique toujours la durée réelle.

Le lien ouvre une page de votre boutique où le client tape son nouveau mot de passe, deux fois. Ce mot de passe doit compter au moins 12 caractères (nombre par défaut), avec une minuscule, une majuscule, un chiffre et un caractère spécial.

Si le lien est périmé ou déjà utilisé, la page affiche **Ce lien n'est plus utilisable** et un bouton **Demander un nouveau lien**. Vous pouvez aussi lui renvoyer un lien depuis sa fiche.

## Si l'envoi est refusé

Un message d'erreur s'affiche :

- **Un lien de réinitialisation a déjà été envoyé plusieurs fois à ce client dans la dernière heure.** Chaque client peut recevoir 3 liens par heure. Attendez, puis recommencez.
- **Le lien de réinitialisation n'a pas pu être envoyé : vérifiez la configuration des courriels de la boutique.** L'e-mail n'est pas parti. Le réglage de l'envoi des e-mails de la boutique est à contrôler.
- **Le formulaire a expiré. Rechargez la page et réessayez.** La page est restée ouverte trop longtemps. Rechargez-la, puis cliquez de nouveau sur le bouton.

## Choisir soi-même le mot de passe

Plus bas dans la fiche, la carte **Réinitialiser le mot de passe** contient les champs **Mot de passe** et **Confirmer le mot de passe**. En les remplissant puis en cliquant sur **Enregistrer**, c'est vous qui choisissez le mot de passe du client, avec les mêmes exigences. Pour un client qui a oublié le sien, le lien évite d'avoir à le choisir à sa place.

![Champs pour choisir soi-même le mot de passe d'un client](../../../assets/captures/fr/customers/send-password-link/password-fields.png)

## Le résultat

Le client reçoit l'e-mail, ouvre le lien, choisit un nouveau mot de passe et peut se reconnecter à votre boutique.
