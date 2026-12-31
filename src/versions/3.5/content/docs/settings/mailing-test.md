---
title: Vérifier l'envoi des e-mails de la boutique
description: Envoyer un e-mail de test depuis le back-office pour savoir si les e-mails de la boutique partent.
sidebar:
  order: 110
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:settings/mailing-test
  - thelia-templates/default-twig:src/Controller/Configuration/MailingSystemController.php:71
  - thelia-templates/default-twig:src/Controller/Configuration/MailingSystemController.php:105
  - thelia-templates/default-twig:src/Controller/Configuration/MailingSystemController.php:125
  - thelia-templates/default-twig:src/Controller/Configuration/MailingSystemController.php:137
  - thelia-templates/default-twig:src/Controller/Configuration/MailingSystemController.php:153
  - thelia-templates/default-twig:configuration/mailing-system/index.html.twig
  - thelia-templates/default-twig:assets/controllers/bo-mailing-system-test_controller.js:24
  - thelia-templates/default-twig:assets/controllers/bo-mailing-system-test_controller.js:57
  - thelia-templates/default-twig:configuration/mailing-system/index.html.twig:23
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2345
  - thelia-templates/default-twig:configuration/index.html.twig:107
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php
  - thelia/thelia:core/lib/Thelia/Model/ConfigQuery.php:418
  - thelia/thelia:core/lib/Thelia/Config/Resources/services.php:111
  - thelia/thelia:.env:33
  - thelia/thelia:core/lib/Thelia/Mailer/MailerFactory.php:120
  - thelia/thelia:core/lib/Thelia/Mailer/MailerFactory.php:133
  - thelia/thelia:core/lib/Thelia/Config/Resources/packages/framework.php:192
  - thelia-templates/default-twig:src/Form/Configuration/ConfigStoreType.php:182
---

Votre boutique envoie des e-mails à vos clients, par exemple pour confirmer une commande. Ce tutoriel vous montre comment envoyer un e-mail de test à votre propre adresse, pour savoir si l'envoi fonctionne avant qu'un client ne l'attende.

**Avant de commencer :** il vous faut un compte administrateur. L'adresse e-mail de votre boutique doit être renseignée dans les informations de la boutique, car elle sert d'expéditeur au message de test.

## Étape 1 : ouvrir la page

1. Dans le menu à gauche, cliquez sur **Configuration**.
2. Dans le groupe **E-mails**, cliquez sur **Envoi des e-mails**.

![Page Configuration des envois de mails](../../../assets/captures/fr/settings/mailing-test/page.png)

En haut de la page, le bloc **Configuration du système de mailing** contient les réglages d'envoi, comme l'hôte, le port, l'identifiant et le mot de passe. Vous n'avez rien à y modifier pour faire le test.

Si le message **Votre système d'envoi d'e-mails est configuré dans le fichier .env et ne peut pas être modifié ici.** s'affiche, le formulaire est grisé, car ces réglages relèvent de la personne qui héberge votre site.

Sans ce message, le formulaire est modifiable, mais la page affiche toujours l'avertissement **Attention, nous déconseillons d'utiliser cette interface.** Laissez donc le formulaire tel quel et demandez à la personne qui héberge votre site de régler l'envoi.

## Étape 2 : envoyer l'e-mail de test

1. Faites défiler la page jusqu'au bloc **Tester la configuration**.
2. Le champ **Votre email** contient déjà l'adresse e-mail de votre boutique. Remplacez-la par l'adresse où vous voulez recevoir le test, par exemple `vous@ma-boutique.fr`.
3. Cliquez sur **Envoyer**.

![Bloc Tester la configuration avec une adresse saisie](../../../assets/captures/fr/settings/mailing-test/test-form.png)

Le message part tout de suite, sans étape de confirmation. Chaque administrateur peut envoyer dix tests en dix minutes. Au-delà, la page répond **Trop de mails de test en peu de temps : attendez quelques minutes avant le suivant.**

## Étape 3 : lire la réponse

Le résultat s'affiche à droite du bouton, sans quitter la page.

- Envoi réussi, en vert : **Votre configuration semble correcte. Vérifiez votre boîte de réception : vous@ma-boutique.fr**. Le message reçu porte l'objet **E-mail de test depuis : Nom de votre boutique**.
- Envoi coupé, en rouge : **Aucun e-mail n'est parti : l'envoi est coupé (MAILER_DSN=null://null dans l'environnement de la boutique).** C'est la valeur d'une boutique qui vient d'être installée. Demandez à la personne qui héberge votre site de régler un serveur d'envoi.
- Adresse de la boutique absente, en rouge : **Vous devez d'abord configurer l'adresse e-mail de votre boutique !** Renseignez-la dans les informations de la boutique, puis recommencez.
- Champ vide : la page affiche **Veuillez saisir une adresse e-mail**.
- Adresse mal formée, en rouge : un message en anglais reprend l'adresse saisie, par exemple `Email "vous@" does not comply with addr-spec of RFC 2822.` Corrigez l'adresse, puis recommencez.
- Envoi refusé, en rouge : la page affiche la réponse du serveur de messagerie, ou **Le mail de test n'a pas pu être envoyé. Le détail est dans le journal du serveur.** Transmettez ce texte à la personne qui héberge votre site.

Le message vert veut seulement dire que l'envoi n'a pas été refusé, donc ouvrez aussi la boîte de réception de l'adresse saisie. Si le message n'y est pas, regardez dans les indésirables. S'il n'arrive toujours pas, signalez-le à la personne qui héberge votre site.

## Quand un e-mail de la boutique ne part pas

Si le test réussit mais qu'un client ne reçoit pas son e-mail, vérifiez dans cet ordre :

1. Demandez au client de regarder dans ses indésirables.
2. Si votre boutique a une file d'attente, ouvrez [Tâches en arrière-plan](/settings/background-jobs/). Un e-mail qui a échoué y apparaît avec le motif. Si le nombre **En attente** ne baisse pas, le programme qui envoie les e-mails ne tourne sans doute pas. Signalez-le à la personne qui héberge votre site.
3. Ouvrez le message dans [Modèles d'e-mails](/settings/email-templates/) et prévisualisez-le. S'il affiche une erreur ou n'a pas de texte, il ne part pas.
4. Pour un avis d'expédition, vérifiez dans **Informations de la boutique** que **Envoyer un e-mail au client quand sa commande est expédiée** est coché.

## Le résultat

Un message vert et un e-mail reçu confirment que votre boutique peut envoyer des e-mails. Sinon, vous avez un texte précis à transmettre à la personne qui héberge votre site.
