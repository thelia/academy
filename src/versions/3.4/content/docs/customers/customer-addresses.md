---
title: Gérer les adresses d'un client
description: Ajouter, modifier, choisir l'adresse par défaut ou supprimer une adresse depuis la fiche d'un client.
sidebar:
  order: 14
thelia: '3.4'
verified: 2026-12-30
sources:
  - thelia-templates/default-twig:src/Controller/Customer/AddressVatVerificationController.php
  - thelia-modules/SiretManagement:Service/VatNumberVerifier.php
  - capture:customers/customer-addresses
  - thelia-templates/default-twig:customer/edit.html.twig:277
  - thelia-templates/default-twig:customer/edit.html.twig:284
  - thelia-templates/default-twig:customer/edit.html.twig:289
  - thelia-templates/default-twig:customer/edit.html.twig:603
  - thelia-templates/default-twig:customer/edit.html.twig:617
  - thelia-templates/default-twig:customer/_customer_address_create_modal.html.twig:1
  - thelia-templates/default-twig:customer/address/edit.html.twig:19
  - thelia-templates/default-twig:src/Controller/Customer/AddressController.php:111
  - thelia-templates/default-twig:src/Controller/Customer/AddressController.php:137
  - thelia-templates/default-twig:src/Controller/Customer/AddressController.php:176
  - thelia-templates/default-twig:src/Controller/Customer/AddressController.php:305
  - thelia-templates/default-twig:src/Controller/Customer/CustomerController.php:235
  - thelia-templates/default-twig:src/Service/I18n/CountryStateProvider.php:43
  - thelia-templates/default-twig:src/Form/Customer/AddressType.php:50
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:631
  - thelia/thelia:core/lib/Thelia/Action/Address.php:97
  - thelia/thelia:core/lib/Thelia/Model/Address.php:48
  - thelia/thelia:core/lib/Thelia/Model/Address.php:60
---

Un client peut avoir plusieurs adresses enregistrées, par exemple son domicile et son bureau. Vous les retrouvez sur sa fiche, où vous pouvez en ajouter, les corriger ou changer l'adresse principale (l'adresse par défaut).

**Avant de commencer :** il faut que le client existe (voir [Créer ou modifier un client à la main](/customers/create-customer/)). Pour ouvrir sa fiche, voir [Retrouver un client](/customers/find-customer/).

## Étape 1 : repérer les adresses du client

1. Dans le menu à gauche, cliquez sur **Clients**.
2. Cliquez sur le client pour ouvrir sa fiche.
3. Faites défiler la fiche jusqu'à la section **Adresses**. Le chiffre à côté du titre est le nombre d'adresses du client.

![Section Adresses d'une fiche client](../../../assets/captures/fr/customers/customer-addresses/addresses.png)

Le tableau a trois colonnes : **Libellé** (le nom que vous donnez à l'adresse, comme « Bureau »), **Nom** (la personne à qui l'adresse est destinée) et **Adresse**. Un badge **Défaut** marque l'adresse par défaut, c'est-à-dire l'adresse principale du client. Il n'y en a qu'une par client.

À droite de chaque ligne, trois boutons : le crayon pour modifier, l'étoile pour définir l'adresse par défaut, la corbeille pour supprimer. L'adresse par défaut n'a pas d'étoile, elle l'est déjà.

## Étape 2 : ajouter une adresse

1. Sous le tableau, cliquez sur **Ajouter une nouvelle adresse**. Une fenêtre s'ouvre.
2. Dans **Libellé de l'adresse**, tapez un nom court, par exemple `Bureau`.
3. Dans **Titre**, choisissez la civilité, par exemple `Monsieur`.
4. Dans **Prénom** et **Nom**, tapez le nom de la personne qui recevra les colis, par exemple `Camille` et `Martin`.
5. Dans **Adresse**, tapez le numéro et la rue, par exemple `12 rue des Lilas`.
6. Dans **Code postal**, tapez `69003`. Dans **Ville**, tapez `Lyon`.
7. Dans **Pays**, choisissez le pays dans la liste, par exemple `France metropolitan`. Les noms de pays y sont dans la langue par défaut de la boutique, en anglais sur la boutique de démonstration.
8. Cliquez sur **Ajouter une adresse**.

![Fenêtre d'ajout d'une adresse, remplie](../../../assets/captures/fr/customers/customer-addresses/create.png)

Les champs suivis d'une étoile (*) sont obligatoires : **Libellé de l'adresse**, **Titre**, **Prénom**, **Nom**, **Adresse**, **Code postal**, **Ville** et **Pays**. Les autres sont facultatifs :

- **Société** : pour une adresse professionnelle. Dès que vous la remplissez, la fenêtre indique que le **Numéro d'immatriculation de l'entreprise** (en France, le SIRET, 14 chiffres) et le **Numéro de TVA** (le code du pays suivi du numéro national) deviennent obligatoires. La boutique enregistre pourtant l'adresse quand ils restent vides.
- **Complément d'adresse** et **Complément d'adresse (suite)** : bâtiment, étage, digicode.
- **État/région**, **Téléphone** et **Numéro de portable**.

Si le client n'avait aucune adresse, la première que vous ajoutez devient son adresse par défaut. Sinon, elle s'ajoute au tableau sans changer l'adresse par défaut. Dans les deux cas, vous revenez sur la fiche du client.

## Étape 3 : modifier une adresse

1. Dans la section **Adresses**, cliquez sur le crayon de la ligne à corriger. La page **Modifier l'adresse** s'ouvre.
2. Changez les champs voulus. Ce sont les mêmes que dans la fenêtre d'ajout, mais les noms de pays y sont toujours en anglais.
3. Cliquez sur **Enregistrer**. Pour renoncer, cliquez sur **Annuler**.

![Page de modification d'une adresse](../../../assets/captures/fr/customers/customer-addresses/edit.png)

Vous revenez ensuite sur la fiche du client.

### Vérifier le numéro de TVA

La boutique contrôle seulement l'écriture du numéro. Pour savoir s'il existe, il faut un module de vérification, comme SiretManagement, qui interroge le service européen VIES. Quand ce module est activé, la page **Modifier l'adresse** d'une adresse qui porte un numéro de TVA affiche le bouton **Revérifier le numéro de TVA**.

Cliquez dessus. La boutique répond que le numéro est confirmé, qu'il est refusé, ou que le service n'a pas pu répondre. Dans ce dernier cas, rien ne change.

La page indique la date de la dernière vérification, valable 90 jours par défaut.

Une vérification réussie ne retire la TVA d'une commande que si le réglage **Exonération de TVA intracommunautaire** des [informations de la boutique](/getting-started/store-info/) l'autorise, pour une facturation dans un autre État de l'Union européenne. Avec ce réglage, la vérification se fait aussi toute seule quand l'adresse est enregistrée ou choisie comme adresse de facturation.

## Étape 4 : choisir l'adresse par défaut

Dans les versions 3.4 publiées, le bouton de confirmation des étapes 4 et 5 ne change rien, car la fenêtre n'envoie pas l'adresse choisie. En attendant la version 3.5, le client peut changer son adresse par défaut ou supprimer une adresse lui-même, depuis son compte sur la boutique. Les écrans se présentent ainsi :

1. Dans la section **Adresses**, cliquez sur l'étoile de l'adresse à mettre en avant.
2. Dans la fenêtre qui s'ouvre, cliquez sur **Définir par défaut**. Son titre et sa question s'affichent en anglais (**Set as default address**, **Set this address as the default address for this customer?**) : la traduction française manque.

![Fenêtre de confirmation du changement d'adresse par défaut](../../../assets/captures/fr/customers/customer-addresses/set-default.png)

## Étape 5 : supprimer une adresse

1. Dans la section **Adresses**, cliquez sur la corbeille de l'adresse à retirer.
2. Dans la fenêtre qui s'ouvre, cliquez sur **Supprimer**. Elle demande **Supprimer cette adresse ?** ; son titre, **Delete address**, est resté en anglais.

![Fenêtre de confirmation de suppression d'une adresse](../../../assets/captures/fr/customers/customer-addresses/delete.png)

L'adresse par défaut ne se supprime pas, même si la corbeille s'affiche sur sa ligne. Il faut d'abord choisir une autre adresse par défaut.

## Le résultat

Le tableau de la section **Adresses** montre les adresses à jour du client.
