---
title: Modifier le texte des e-mails envoyés aux clients
description: Changer l'objet et le texte des e-mails automatiques de la boutique, les prévisualiser, puis s'envoyer un essai.
sidebar:
  order: 112
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:settings/email-templates
  - thelia-templates/default-twig:configuration/index.html.twig:106
  - thelia-templates/default-twig:configuration/message/list.html.twig:21
  - thelia-templates/default-twig:configuration/message/list.html.twig:33
  - thelia-templates/default-twig:configuration/message/edit.html.twig:42
  - thelia-templates/default-twig:configuration/message/edit.html.twig:48
  - thelia-templates/default-twig:configuration/message/edit.html.twig:62
  - thelia-templates/default-twig:configuration/message/edit.html.twig:71
  - thelia-templates/default-twig:configuration/message/edit.html.twig:72
  - thelia-templates/default-twig:configuration/message/edit.html.twig:126
  - thelia-templates/default-twig:configuration/message/edit.html.twig:136
  - thelia-templates/default-twig:src/Controller/Configuration/MessageController.php:67
  - thelia-templates/default-twig:src/Controller/Configuration/MessageController.php:122
  - thelia-templates/default-twig:src/Controller/Configuration/MessageController.php:151
  - thelia-templates/default-twig:src/Controller/Configuration/MessageController.php:201
  - thelia-templates/default-twig:src/Form/Configuration/MessageType.php:39
  - thelia-templates/default-twig:src/Form/Configuration/MessageType.php:66
  - thelia-templates/default-twig:src/Form/Configuration/MessageType.php:76
  - thelia-templates/default-twig:src/Service/Configuration/EmailTemplateFileLister.php:34
  - thelia-templates/default-twig:src/Controller/Configuration/MessagePreviewController.php:85
  - thelia-templates/default-twig:src/Controller/Configuration/MessagePreviewController.php:143
  - thelia-templates/default-twig:src/Controller/Configuration/MessagePreviewController.php:182
  - thelia-templates/default-twig:assets/controllers/bo-message-preview_controller.js:28
  - thelia/thelia:core/lib/Thelia/Model/Message.php:31
  - thelia/thelia:core/lib/Thelia/Model/Message.php:182
  - thelia/thelia:core/lib/Thelia/Model/Message.php:214
  - thelia/thelia:core/lib/Thelia/Mailer/MailerFactory.php:173
  - thelia/thelia:core/lib/Thelia/Mailer/MailerFactory.php:497
  - thelia/thelia:core/lib/Thelia/Mailer/LegacyMessagePlaceholders.php:41
  - thelia/thelia:core/lib/Thelia/Action/Order.php:275
  - thelia/thelia:core/lib/Thelia/Action/Order.php:321
  - thelia/thelia:core/lib/Thelia/Domain/Order/EventListener/SendShippingEmailListener.php:46
  - thelia/thelia:setup/thelia.sql:3022
  - thelia/thelia:setup/thelia.sql:5673
  - thelia-modules/Cheque:Listener/SendPaymentConfirmationEmail.php:51
  - thelia-modules/TwigEngine:Template/Security/InlineTemplatePolicy.php:1
---

Votre boutique envoie seule certains e-mails, comme la confirmation de commande, l'avis d'expédition ou le mot de passe oublié. Ce tutoriel montre comment changer leur objet et leur texte, pour qu'ils parlent comme votre boutique.

**Avant de commencer :** il vous faut un compte administrateur. Pour recevoir un essai, l'envoi des e-mails doit fonctionner. Voir [Vérifier l'envoi des e-mails de la boutique](/settings/mailing-test/).

## Étape 1 : choisir le message

Chaque e-mail automatique correspond à un message de la liste, par exemple la confirmation de commande envoyée au client.

1. Dans le menu à gauche, cliquez sur **Configuration**.
2. Dans le groupe **E-mails**, cliquez sur **Modèles d'e-mails**.

![Carte Modèles d'e-mails dans la configuration](../../../assets/captures/fr/settings/email-templates/menu.png)

La page **Messages e-mail** liste les messages. La colonne **Objet** dit à quoi sert chacun et à qui il part. La colonne **Nom** donne son code, que la boutique utilise pour le retrouver. La colonne **Type** affiche **Utilisateur** ou **Système**, et les messages que vous ajoutez sont toujours de type **Utilisateur**.

![Liste des messages e-mail](../../../assets/captures/fr/settings/email-templates/list.png)

3. Sur la ligne du message voulu, cliquez sur le bouton d'édition (le crayon) dans la colonne **Actions**.

Quelques messages utiles :

- `order_confirmation` : confirmation de commande envoyée au client, au moment où il valide sa commande, avant le paiement.
- `order_shipped` : avis d'expédition envoyé au client quand sa commande passe au statut **Envoyée**.
- `lost_password` : lien de réinitialisation du mot de passe envoyé au client.
- `order_confirmation_cheque` : confirmation du paiement par chèque, envoyée quand la commande est payée.

## Étape 2 : choisir la langue

Un client reçoit l'e-mail dans sa propre langue, donc chaque langue a son propre objet et son propre texte.

1. Sur la fiche du message, ouvrez le sélecteur de langue, à droite des onglets.
2. Choisissez la langue à modifier, par exemple **FR**.

Faites les étapes suivantes pour chaque langue que vos clients utilisent.

## Étape 3 : changer l'objet

L'objet est la ligne qui s'affiche dans la boîte de réception du client avant l'ouverture du message.

![Fiche d'un message e-mail](../../../assets/captures/fr/settings/email-templates/edit.png)

1. Dans **Objet de l'e-mail**, modifiez le texte, par exemple `Merci pour votre commande {{ order_ref }}`.
2. Ne modifiez pas **Code du message**, car la boutique retrouve le message par ce code. Le champ **Titre** sert seulement à vous repérer, car c'est lui qui s'affiche dans la colonne **Objet** de la liste. Le client ne le voit pas.

Dans l'objet et dans le texte, les éléments entre doubles accolades sont remplacés par la boutique au moment de l'envoi :

- `{{ order_ref }}` devient la référence de la commande, par exemple `ORD000000000005`.
- `{{ config("store_name") }}` devient le nom de votre boutique.

Recopiez-les tels quels, avec les accolades et les espaces. Les variables disponibles dépendent du message, donc reprenez celles qu'il contient déjà dans son objet.

## Étape 4 : changer le texte du message

Un message existe en deux versions. La version **HTML** a une mise en forme, des couleurs et un logo. La version **texte**, toute simple, sert aux messageries qui n'affichent pas la mise en forme.

Pour chaque version, le texte vient de deux endroits possibles :

- un fichier du thème d'e-mail de la boutique, choisi dans la liste **Fichier gabarit HTML** (ou **Fichier de gabarit texte**). Quand un fichier est choisi, le texte saisi plus bas est ignoré ;
- le texte saisi dans la zone sous la liste, quand la liste est sur **Utiliser le message HTML défini ci-dessous** (ou **Utiliser le message texte défini ci-dessous**).

Certains messages, comme la confirmation de paiement par chèque, portent leur texte dans la zone de saisie, où vous le modifiez directement. La plupart des autres affichent une zone vide, car leur texte vient d'un fichier que cet écran ne montre pas. La liste donne alors le nom de ce fichier, par exemple `order_confirmation.html`, et l'enregistrement le conserve.

![Message dont la zone de texte est vide](../../../assets/captures/fr/settings/email-templates/edit-file.png)

Pour changer quelques phrases d'un message tiré d'un fichier sans toucher à sa mise en forme, passez par **Configuration**, **Traductions**, et choisissez **Templates E-mail** dans **Éléments à traduire** (voir [Traduire les textes de votre thème](/settings/translate-theme/)).

Pour le remplacer par votre propre texte :

1. Dans la liste **Fichier gabarit HTML**, choisissez **Utiliser le message HTML défini ci-dessous**. Faites de même dans **Fichier de gabarit texte** avec **Utiliser le message texte défini ci-dessous**.
2. Dans la zone sous **Version HTML du message**, écrivez le texte complet, par exemple :

   ```html
   <p>Bonjour,</p>
   <p>Merci pour votre commande {{ order_ref }} sur {{ config("store_name") }}.</p>
   <p>Nous la préparons et vous écrirons dès son expédition.</p>
   ```

   Chaque `<p>` et `</p>` encadre un paragraphe. Ces repères se recopient tels quels.
3. Dans la zone sous **Version texte du message**, écrivez le même message sans repères :

   ```
   Bonjour,
   Merci pour votre commande {{ order_ref }} sur {{ config("store_name") }}.
   Nous la préparons et vous écrirons dès son expédition.
   ```

4. Cliquez sur **Enregistrer**.

Attention à trois points avant d'enregistrer :

- Le choix du fichier est commun à toutes les langues, mais le texte saisi est propre à chacune. Saisissez-le donc dans chaque langue de la boutique, sinon les clients d'une langue restée vide reçoivent celui de la langue par défaut.
- Si aucun fichier n'est choisi et que vous n'avez saisi de texte dans aucune langue, l'e-mail n'est pas envoyé.
- Twig est le langage des gabarits, et le texte saisi ici n'en accepte qu'une partie. Vous pouvez utiliser les variables de l'envoi, des conditions, des boucles, la mise en forme des dates et des nombres et les traductions, mais pas inclure un autre fichier. Un message qui contient une instruction refusée ne part pas, et la prévisualisation affiche une erreur.

## Étape 5 : prévisualiser et s'envoyer un essai

La prévisualisation montre le message enregistré. Enregistrez donc vos changements avant.

1. Ouvrez l'onglet **Prévisualisation**.
2. Dans le tableau **Variables à injecter**, saisissez le nom d'une variable dans la colonne **Nom**, par exemple `order_ref`, et sa valeur dans la colonne **Valeur**, par exemple `ORD000000000005`. Cliquez sur **Ajouter une variable** pour en ajouter une autre.
3. Cliquez sur **Prévisualisation HTML** pour voir la version mise en forme, ou sur **Prévisualisation du texte** pour la version simple.

![Onglet Prévisualisation avec une variable renseignée](../../../assets/captures/fr/settings/email-templates/preview-tab.png)

Une fenêtre affiche le message tel que le client le verra. Si elle affiche une erreur qui évoque une variable manquante, ajoutez cette variable dans le tableau. Un compte limité par un profil peut aussi y lire **Ce message affiche des données que vous n'avez pas le droit de lire.**

Pour recevoir un vrai e-mail d'essai, remplacez l'adresse de la boutique, dans le champ à gauche du bouton **Envoyer**, par la vôtre, puis cliquez sur **Envoyer**. Le résultat s'affiche sous les boutons. Si aucun serveur d'envoi n'est réglé, l'envoi est refusé (voir [Vérifier l'envoi des e-mails de la boutique](/settings/mailing-test/)).

## Le résultat

Les prochains e-mails de ce type partent avec votre objet et votre texte, dans chaque langue que vous avez remplie.
