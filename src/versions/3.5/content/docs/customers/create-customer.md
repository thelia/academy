---
title: Créer ou modifier un client à la main
description: Ajouter un compte client depuis le back-office, par exemple pour une vente au téléphone ou en magasin, puis corriger ses informations plus tard.
sidebar:
  order: 12
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:customers/create-customer
  - thelia-templates/default-twig:customer/list.html.twig
  - thelia-templates/default-twig:customer/_customer_create_modal.html.twig:11
  - thelia-templates/default-twig:customer/_customer_form_fields.html.twig
  - thelia-templates/default-twig:src/Controller/Customer/CustomerController.php:274
  - thelia-templates/default-twig:src/Controller/Customer/CustomerController.php:448
  - thelia-templates/default-twig:src/Controller/Customer/CustomerController.php:515
  - thelia-templates/default-twig:src/Controller/Customer/CustomerController.php:477
  - thelia-templates/default-twig:src/Form/Customer/CustomerType.php:64
  - thelia-templates/default-twig:src/Form/Customer/CustomerType.php:148
  - thelia-templates/default-twig:src/Form/Customer/CustomerType.php:159
  - thelia-templates/default-twig:src/Form/Customer/CustomerType.php:227
  - thelia-templates/default-twig:src/Form/LegalIdentifierFieldsTrait.php:40
  - thelia/thelia:core/lib/Thelia/Domain/Legal/CompanyIdentifierRules.php:60
  - thelia/thelia:core/lib/Thelia/Domain/Legal/CompanyIdentifierRules.php:94
  - thelia-templates/default-twig:customer/edit.html.twig:107
  - thelia-templates/default-twig:customer/edit.html.twig:138
  - thelia-templates/default-twig:customer/edit.html.twig:269
  - thelia-templates/email:account_created_by_admin.txt.twig
  - thelia/thelia:core/lib/Thelia/Action/Customer.php:99
  - thelia/thelia:core/lib/Thelia/Action/Customer.php:290
  - thelia/thelia:core/lib/Thelia/Domain/Pricing/CustomerPrice/CustomerDiscountRate.php:40
---

Un client crée en général son compte lui-même sur la boutique. Vous pouvez aussi le faire à sa place, par exemple pour un client qui commande par téléphone, une vente en magasin ou un professionnel que vous connaissez déjà. Ce tutoriel montre comment ajouter un client, puis comment corriger ses informations.

**Avant de commencer :** il vous faut un accès au back-office avec le droit de créer des clients, et le nom, l'adresse e-mail et l'adresse postale du client. Le mot de passe n'est pas à prévoir, la boutique en choisit un au hasard.

## Étape 1 : ouvrir la fenêtre d'ajout

1. Dans le menu de gauche, cliquez sur **Clients**, puis sur **Clients**.
2. En haut à droite de la liste, cliquez sur **Ajouter un client**.

![Le bouton Ajouter un client, en haut à droite de la liste](../../../assets/captures/fr/customers/create-customer/button.png)

Une fenêtre **Ajouter un nouveau client** s'ouvre par-dessus la liste. Rien n'est enregistré tant que vous n'avez pas cliqué sur **Ajouter ce client** en bas.

## Étape 2 : remplir l'identité

![Le haut de la fenêtre : titre, prénom, nom, adresse e-mail](../../../assets/captures/fr/customers/create-customer/window-top.png)

Les champs marqués d'une étoile (\*) sont obligatoires.

1. Dans **Titre**, choisissez la civilité, par exemple **Madame**. La liste vient de la page [Gérer les civilités](/customers/customer-titles/).
2. Dans **Prénom**, saisissez par exemple `Camille`.
3. Dans **Nom**, saisissez par exemple `Fontaine`.
4. Dans **Adresse e-mail**, saisissez l'adresse avec laquelle le client se connectera, par exemple `camille.fontaine@example.com`. Le client reçoit aussi ses messages à cette adresse.
5. Dans **Confirmer l'adresse email**, saisissez la même adresse une seconde fois. Ce champ évite une faute de frappe dans l'adresse. Il n'apparaît que si le réglage `customer_confirm_email` de la boutique est activé, voir [Modifier un paramètre de configuration](/settings/system-variables/).

## Étape 3 : remplir la société, si le client est un professionnel

Ces trois champs sont facultatifs, à laisser vides pour un particulier.

1. Dans **Société**, saisissez le nom de l'entreprise, par exemple `Atelier Fontaine`.
2. Dans **Numéro d'immatriculation de l'entreprise**, saisissez le numéro officiel de l'entreprise. En France, c'est le SIRET, 14 chiffres, par exemple `12345678200010`.
3. Dans **Numéro de TVA**, saisissez le code du pays suivi du numéro national, par exemple `FR11123456782`.

Quand le champ **Société** est rempli et que l'adresse est en France, la boutique vérifie les numéros que vous saisissez. Le SIRET doit compter 14 chiffres sans faute de frappe détectable, et le numéro de TVA doit contenir les 9 premiers chiffres du SIRET. Un numéro mal tapé est refusé à l'enregistrement. Les deux champs peuvent rester vides.

## Étape 4 : remplir l'adresse et le téléphone

C'est l'adresse par défaut du client. La boutique la propose en premier quand il commande.

![La fenêtre remplie avec l'adresse de Camille, le bouton d'envoi entouré](../../../assets/captures/fr/customers/create-customer/window.png)

1. Dans **Adresse**, saisissez le numéro et la rue, par exemple `12 rue de la République`.
2. Les deux **Complément d'adresse** sont facultatifs : bâtiment, étage, boîte postale.
3. Dans **Code postal**, saisissez `69002`.
4. Dans **Ville**, saisissez `Lyon`.
5. Dans **Pays**, choisissez le pays, ici **France métropolitaine**. Le champ propose d'abord le premier pays de la liste (Afghanistan ici), donc pensez à le changer.
6. **État/région** est facultatif, utile pour les pays qui en ont (États-Unis, par exemple).
7. Dans **Téléphone**, saisissez un numéro fixe, par exemple `0478112299`. Dans **Numéro de portable**, saisissez un mobile, par exemple `0612345678`. Les deux sont facultatifs.

## Étape 5 : régler les préférences

![Le bas de la fenêtre : langue, remise, revendeur et groupe de clients](../../../assets/captures/fr/customers/create-customer/window-bottom.png)

Ces réglages sont facultatifs. Si vous n'y touchez pas, le client est créé avec les valeurs par défaut.

- **Langue préférée** : la langue dans laquelle la boutique et ses e-mails s'adressent au client. **Utiliser la valeur par défaut** reprend la langue principale de la boutique.
- **Remise (%)** : un pourcentage de 0 à 100 retiré sur les prix que ce client voit, par exemple `5`. Elle s'applique après la remise de son groupe, sur le prix déjà remisé, voir [Créer des groupes de clients](/customers/customer-groups/).
- **Est un revendeur** : cochez la case pour noter que le client achète pour revendre. Elle ne fait qu'enregistrer l'information. Pour lui donner d'autres prix, utilisez la remise ou un groupe de clients.
- **Groupe de clients** : le groupe auquel appartient le client. **Groupe par défaut** convient à un particulier.

## Étape 6 : enregistrer

1. Cliquez sur **Ajouter ce client**.

La boutique crée le compte avec un mot de passe aléatoire que personne ne connaît, puis ouvre la fiche du nouveau client. Elle envoie aussi au client un e-mail qui l'informe que votre équipe a créé son compte et lui rappelle l'adresse à utiliser pour se connecter. Cet e-mail ne contient pas le mot de passe.

Pour que le client puisse se connecter, envoyez-lui un lien pour choisir son mot de passe, voir [Envoyer un lien de réinitialisation de mot de passe](/customers/send-password-link/). Comme le rappelle la fenêtre d'ajout, le client peut aussi le choisir lui-même avec le lien « mot de passe oublié » de la boutique.

## Le résultat

![La fiche du nouveau client Camille Fontaine, son titre entouré](../../../assets/captures/fr/customers/create-customer/created.png)

La fiche s'ouvre sur **Modifier le client : Camille Fontaine**, suivi de sa référence (ici `CUS000000000013`, que la boutique attribue toute seule). La vue d'ensemble affiche un chiffre d'affaires de 0,00 € et aucune commande, puisque le client est tout neuf. Il est aussi dans la liste des clients, voir [Retrouver un client](/customers/find-customer/). Pour lire le reste de la fiche, voir [Lire la fiche d'un client](/customers/read-customer/).

## Modifier un client

La fiche d'un client est aussi son formulaire de modification.

1. Dans la liste des clients, cliquez sur sa référence, ou sur le crayon de la colonne **Actions**.
2. Corrigez les champs voulus.
3. Tout en bas de la page, cliquez sur **Enregistrer**. **Annuler** revient à la liste sans rien changer.

![Le formulaire de modification, le bouton Enregistrer entouré](../../../assets/captures/fr/customers/create-customer/edit.png)

Par rapport à la fenêtre d'ajout, la fiche ajoute :

- **Réinitialiser le mot de passe** : deux champs à remplir seulement pour donner vous-même un nouveau mot de passe au client. Laissés vides, le mot de passe ne change pas. Le nouveau mot de passe doit compter au moins 12 caractères (nombre par défaut), avec une minuscule, une majuscule, un chiffre et un caractère spécial, et les deux champs doivent être identiques.
- **Étiquettes** : les mots-clés posés sur le client, voir [Classer ses clients avec des étiquettes](/customers/tag-customers/).
- **Inscrit le** : la date de création du compte, qui ne se modifie pas.

Si vous changez l'adresse e-mail ou le mot de passe, la boutique envoie au client un e-mail qui l'informe que son compte a été modifié par votre équipe.

Un client qui s'est inscrit lui-même sans donner d'adresse n'a pas les champs d'adresse sur sa fiche. Un message l'indique, et l'adresse se crée dans la section **Adresses**, voir [Gérer les adresses d'un client](/customers/customer-addresses/).

Le groupe de clients peut être grisé, car un administrateur limité à certains points de vente n'a pas le droit de le changer.
