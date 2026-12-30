---
title: Ajouter une note à une commande
description: Écrire une note sur une commande, pour vous ou pour le client, et la corriger ensuite.
sidebar:
  order: 46
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:orders/add-order-note
  - thelia-templates/default-twig:order/_history_card.html.twig:23
  - thelia-templates/default-twig:order/_history_card.html.twig:67
  - thelia-templates/default-twig:order/_history_note_edit_modal.html.twig:19
  - thelia-templates/default-twig:src/Controller/Order/OrderHistoryController.php:74
  - thelia-templates/default-twig:src/Controller/Order/OrderHistoryController.php:108
  - thelia-templates/default-twig:src/Controller/Order/OrderHistoryController.php:201
  - thelia-templates/default-twig:order/_history_card.html.twig:30
  - thelia-templates/default-twig:src/Service/Order/OrderHistoryNotePolicy.php:33
  - thelia-templates/default-twig:src/Service/Order/OrderHistoryNotePolicy.php:40
  - thelia-templates/default-twig:src/Service/Order/OrderHistoryNotePolicy.php:52
  - thelia-templates/default-twig:src/Service/Order/OrderHistoryContextBuilder.php:42
  - thelia-templates/default-twig:src/Service/Order/OrderHistoryContextBuilder.php:73
  - thelia-templates/default-twig:src/Service/Order/OrderHistoryContextBuilder.php:82
  - thelia-templates/default-twig:src/Service/Order/OrderHistoryContextBuilder.php:84
  - thelia-templates/default-twig:src/Controller/Order/OrderHistoryController.php:167
  - thelia-templates/default-twig:order/_history_card.html.twig:78
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2558
  - thelia/thelia:core/lib/Thelia/Domain/Order/Twig/OrderCustomerNoteExtension.php:28
  - thelia-templates/flexy:account-order.html.twig:71
  - thelia-templates/flexy:components/Organisms/OrderNotes/Block.html.twig:3
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:542
  - thelia-templates/pdf:invoice.html.twig:316
  - thelia-templates/pdf:delivery.html.twig:325
  - thelia-templates/pdf:translations/pdf.fr_FR.php:32
---

Une note est un message écrit à la main sur une commande. Elle sert à garder une trace, comme « le client a appelé, il veut être livré jeudi ». Vous pouvez aussi l'écrire pour le client, qui la lira dans son compte.

**Avant de commencer :** ouvrez la commande concernée (voir [Lire le détail d'une commande](/orders/read-order/)). Il faut que votre profil puisse modifier les commandes, sinon le formulaire de note n'apparaît pas.

## Étape 1 : écrire la note

Les notes se trouvent dans le bloc **Historique**, en bas de la fiche. Ce bloc liste aussi, ligne par ligne, ce qui est arrivé à la commande, comme un changement de statut, une correction d'adresse ou une expédition. Le nombre en haut à droite du bloc compte toutes les lignes.

![Formulaire d'ajout d'une note](../../../assets/captures/fr/orders/add-order-note/form.png)

1. Descendez jusqu'au bloc **Historique**.
2. Cliquez dans le champ **Ajouter une note**.
3. Tapez votre message, par exemple : `Le client a appelé : il sera absent mardi, livraison à reporter à jeudi.`

Une note contient 2 000 caractères au plus. Le champ ne peut pas rester vide et une note faite seulement d'espaces est refusée avec le message **Une note ne peut pas être vide.**

## Étape 2 : choisir qui peut la lire

Par défaut, la note est interne, donc seuls les administrateurs de la boutique la voient.

Pour que le client la lise, cochez **Visible par le client**. Écrivez alors comme à un client, par exemple : `Votre commande part jeudi matin.`

![Case Visible par le client cochée](../../../assets/captures/fr/orders/add-order-note/visible.png)

Une note visible par le client apparaît à deux endroits :

- dans son compte, sur la page de la commande, sous le titre **Messages de la boutique** ;
- sur la facture et sur le bon de livraison PDF, sous le titre **Notes :**.

Les autres lignes de l'historique (statuts, adresses, e-mails) ne sont pas montrées au client. Une note ne lui envoie pas d'e-mail, donc il ne la voit qu'en ouvrant sa commande.

## Étape 3 : enregistrer

1. Cliquez sur **Ajouter la note**.

La page se recharge, le message **La note a été ajoutée.** s'affiche et la note apparaît en haut de la liste, car les lignes les plus récentes viennent en premier. Chaque ligne montre la date et l'identifiant de l'administrateur qui l'a écrite. Une note visible par le client porte l'étiquette **Visible par le client**.

![Historique avec une note interne et une note visible par le client](../../../assets/captures/fr/orders/add-order-note/timeline.png)

L'historique affiche 10 lignes par page. S'il y en a davantage, des liens de pagination apparaissent sous le bloc.

## Corriger une note

Sous chacune de vos notes, un lien **Modifier la note** ouvre une fenêtre. Changez-y le texte ou la case **Visible par le client**, puis cliquez sur **Enregistrer**.

![Fenêtre de modification d'une note](../../../assets/captures/fr/orders/add-order-note/edit.png)

La modification remplace le texte, sans créer de seconde ligne. Des règles la limitent :

- seul l'administrateur qui a écrit la note peut la modifier ;
- sur une commande **Annulée** ou **Remboursée**, le lien **Modifier la note** disparaît, car les notes déjà écrites ne peuvent plus être modifiées. Si la commande a été annulée ou remboursée après l'ouverture de la page, l'enregistrement est refusé avec le message **Cette commande est soldée : ses notes ne sont plus modifiables.** Vous pouvez encore y ajouter une note.

Il n'existe pas de bouton pour supprimer une note.

## Le résultat

La note figure dans l'historique de la commande, avec sa date et son auteur. Si vous l'avez rendue visible, le client la lit dans son compte.
