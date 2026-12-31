---
title: Créer ses fournisseurs et les rattacher à ses produits
description: Noter chez qui vous achetez, avec ses coordonnées, son délai et ses fermetures, puis dire pour chaque combinaison d'un produit sa référence et son prix d'achat chez ce fournisseur.
sidebar:
  order: 100
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:purchasing/create-suppliers
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:312
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:320
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:324
  - thelia-templates/default-twig:purchasing/supplier/list.html.twig:21
  - thelia-templates/default-twig:purchasing/supplier/list.html.twig:100
  - thelia-templates/default-twig:purchasing/supplier/view.html.twig:40
  - thelia-templates/default-twig:purchasing/supplier/view.html.twig:47
  - thelia-templates/default-twig:purchasing/supplier/view.html.twig:52
  - thelia-templates/default-twig:purchasing/supplier/view.html.twig:57
  - thelia-templates/default-twig:purchasing/supplier/view.html.twig:72
  - thelia-templates/default-twig:purchasing/supplier/view.html.twig:115
  - thelia-templates/default-twig:purchasing/supplier/view.html.twig:137
  - thelia-templates/default-twig:purchasing/supplier/view.html.twig:171
  - thelia-templates/default-twig:purchasing/supplier/view.html.twig:208
  - thelia-templates/default-twig:catalog/product/_suppliers_tab.html.twig:10
  - thelia-templates/default-twig:catalog/product/_suppliers_tab.html.twig:16
  - thelia-templates/default-twig:catalog/product/_suppliers_tab.html.twig:31
  - thelia-templates/default-twig:catalog/product/_suppliers_tab.html.twig:82
  - thelia-templates/default-twig:catalog/product/_suppliers_tab.html.twig:88
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Supplier/LeadTime.php:29
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Supplier/SupplierCalendar.php:20
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Supplier/SupplierService.php:105
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Supplier/OrderingSupplierResolver.php:23
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Supplier/SupplierLinkService.php:35
  - thelia/thelia:core/lib/Thelia/Core/Security/Resource/AdminResources.php:132
  - thelia/thelia:core/lib/Thelia/Api/Resource/Supplier.php:46
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Import/Type/SupplierLinksImport.php:81
  - thelia/thelia:core/lib/Thelia/Config/Resources/export.xml:68
  - thelia-templates/default-twig:export/list.html.twig:43
---

Un fournisseur est l'entreprise chez qui vous achetez vos produits. Vous le notez une fois. Ensuite, pour chaque combinaison d'un produit, vous dites chez qui elle s'achète, à quel prix et en combien de jours.

Une combinaison est une variante du produit, par exemple une couleur. Dans cette page, vous créez Maison Dupont, l'atelier qui fabrique le canapé Nigel, et vous lui rattachez les six couleurs du canapé.

**Avant de commencer :** les produits existent (voir [Créer un produit](/catalog/create-product/)). Si le menu **Achats** manque, votre profil n'a pas le droit sur les fournisseurs. Voir [Créer un profil d'administration](/settings/admin-profiles/).

## Étape 1 : ouvrir la liste des fournisseurs

1. Dans le menu de gauche, cliquez sur **Achats**.
2. Cliquez sur **Fournisseurs**.

![Menu Achats avec Fournisseurs, Commandes fournisseur et À commander](../../../assets/captures/fr/purchasing/create-suppliers/menu.png)

Tant que vous n'avez aucun fournisseur, le menu **Achats** ne propose que **Fournisseurs**. **Commandes fournisseur** et **À commander** apparaissent dès que vous en créez un.

## Étape 2 : créer le fournisseur

1. Cliquez sur **Ajouter un fournisseur**.
2. Dans **Nom**, saisissez le nom, par exemple Maison Dupont. C'est le seul champ obligatoire.
3. Dans **Devise de ses prix**, gardez la devise de la boutique, ou choisissez celle dans laquelle ce fournisseur vous facture.
4. Cliquez sur **Créer**.

![Fenêtre Créer un fournisseur, avec le nom saisi](../../../assets/captures/fr/purchasing/create-suppliers/create.png)

La fiche du fournisseur s'ouvre. Vous pouvez vous arrêter là, car le nom suffit.

## Étape 3 : remplir sa fiche

Les blocs **Coordonnées** et **Conditions d'achat** sont repliés tant qu'ils sont vides. Cliquez sur leur titre pour les ouvrir.

1. Dans **Coordonnées**, saisissez l'**E-mail de commande**, l'adresse à laquelle partent les bons de commande. Complétez le téléphone et l'adresse si vous le souhaitez.
2. Dans **Conditions d'achat**, saisissez le **Délai (jours)**, par exemple 10. Ce sont les jours entre l'envoi d'une commande et sa livraison.
3. Renseignez au besoin le **Minimum de commande (HT)**, le **Franco à partir de (HT)** et les **Conditions de paiement**, par exemple 30 jours fin de mois. Le franco est le montant à partir duquel le fournisseur ne facture pas le port.
4. Dans **Note**, écrivez ce que vous voulez garder en tête. Cette note n'est jamais envoyée au fournisseur.
5. Cliquez sur **Enregistrer**.

![Fiche du fournisseur : coordonnées, conditions d'achat et note](../../../assets/captures/fr/purchasing/create-suppliers/details.png)

Si vous changez **Devise de ses prix** après avoir saisi des prix, les montants ne sont pas convertis. Un prix de 100 reste 100, mais dans l'autre devise.

Le champ **Commandes créées à la vente** sert à l'option « Vendre et commander au fournisseur », expliquée dans [Savoir quoi commander](/purchasing/know-what-to-order/).

À droite de la fiche, le bloc **Contacts** garde les personnes à qui vous écrivez. Saisissez le nom, le rôle, l'e-mail et le téléphone, puis cliquez sur **Ajouter**.

## Étape 4 : noter ses fermetures

Un fournisseur ferme pour les congés ou l'inventaire. Pendant une fermeture, son délai ne court pas. Avec un délai de 10 jours et une fermeture du 1er au 21 août, une commande envoyée le 31 juillet est attendue le 31 août.

1. Dans le bloc **Fermetures**, choisissez le **Premier jour** et le **Dernier jour**.
2. Ajoutez un **Libellé** si vous voulez, par exemple Congés d'été.
3. Cliquez sur **Ajouter la fermeture**.

![Bloc Fermetures de la fiche fournisseur](../../../assets/captures/fr/purchasing/create-suppliers/closures.png)

La prochaine fermeture s'affiche en haut de la fiche et sur les écrans où vous commandez. Deux fermetures qui se chevauchent ne comptent pas deux fois les mêmes jours, et une fermeture passée porte le repère **Passée**.

## Étape 5 : rattacher le fournisseur aux combinaisons

1. Ouvrez le produit, par exemple Nigel, puis cliquez sur l'onglet **Fournisseurs**.
2. Sous la première couleur, dans la liste **Rattacher un fournisseur**, choisissez Maison Dupont.
3. Saisissez la **Référence fournisseur** (le code du produit chez lui), par exemple DUP-NIG-01.
4. Saisissez le **Prix d'achat HT**, par exemple 380.
5. Si le fournisseur vend par lots, saisissez le **Conditionnement** (par 2, par 6) et le **Minimum** de pièces par commande.
6. Cliquez sur le bouton **Rattacher** de la ligne.
7. Sur la ligne créée, cliquez sur le bouton **Recopier cette ligne sur toutes les combinaisons du produit**.

![Onglet Fournisseurs d'un produit, avec la ligne de Maison Dupont recopiée sur chaque couleur](../../../assets/captures/fr/purchasing/create-suppliers/product-tab.png)

Les six couleurs portent maintenant la même ligne. Corrigez celles qui diffèrent, puis cliquez sur le bouton d'enregistrement de la ligne.

Le **Délai propre (jours)** d'une ligne l'emporte sur celui du fournisseur. Sans l'un ni l'autre, l'onglet indique **Délai inconnu**. L'écran **À commander** compte alors le délai par défaut de la boutique, 7 jours au départ, et le marque **(estimé)**.

Cochez **Ne plus commander** pour ne plus commander cette combinaison à ce fournisseur. La boutique propose alors le fournisseur suivant, ou aucun.

Pour créer un fournisseur sans quitter le produit, cliquez sur **Nouveau fournisseur** en haut de l'onglet.

## Plusieurs fournisseurs pour une combinaison

Une combinaison peut avoir plusieurs fournisseurs. Le premier rattaché est **Principal**, et c'est chez lui que la boutique propose de commander. Pour changer, cliquez sur **Rendre principal** sur la ligne d'un autre fournisseur. Si vous retirez le fournisseur principal, le suivant le devient.

## Mettre à jour un tarif par fichier

Quand un fournisseur change ses prix, vous pouvez les corriger en une fois.

1. Dans **Outils**, **Exporter**, sur la ligne **Références et prix fournisseurs**, cliquez sur **Exporter**, puis lancez l'export.
2. Changez les prix dans le fichier.
3. Sous le titre de l'export, cliquez sur **Réimporter ce fichier :** et envoyez le fichier.

Il faut le droit de voir les prix d'achat pour exporter ce fichier. Le lien n'apparaît que si vous avez aussi le droit d'importer.

## Désactiver un fournisseur

Un fournisseur qui a déjà des commandes ne se supprime pas, car ses commandes gardent leur fournisseur.

1. Ouvrez sa fiche.
2. Cliquez sur **Désactiver**.

Un fournisseur désactivé garde ses rattachements, mais n'est plus proposé nulle part. Ses combinaisons se commandent alors chez le fournisseur rattaché suivant. **Activer** le remet en service.

## Le résultat

Vos fournisseurs sont dans **Achats**, **Fournisseurs**, et chaque combinaison sait chez qui elle s'achète, sous quelle référence, à quel prix et en combien de jours. Ces informations restent dans l'administration et vos clients ne les voient pas.
