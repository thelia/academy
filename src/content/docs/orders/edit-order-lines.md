---
title: Modifier les produits d'une commande
description: Ajouter, retirer ou changer un article, un prix, une remise ou le port d'une commande déjà passée.
sidebar:
  order: 43
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:orders/edit-order-lines
  - thelia-templates/default-twig:order/detail.html.twig:162
  - thelia-templates/default-twig:order/_edit_panel.html.twig:11
  - thelia-templates/default-twig:src/Service/Order/OrderEditContextBuilder.php:40
  - thelia-templates/default-twig:src/Controller/Order/OrderEditController.php:52
  - thelia-templates/default-twig:src/Repository/SearchRepository.php:61
  - thelia-templates/default-twig:src/Controller/Order/OrderController.php:966
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:3851
  - thelia/thelia:core/lib/Thelia/Domain/Order/Service/EditableOrderStatuses.php:22
  - thelia/thelia:core/lib/Thelia/Domain/Order/Service/OrderEditor.php:330
  - thelia/thelia:core/lib/Thelia/Domain/Order/Service/OrderEditor.php:356
  - thelia/thelia:core/lib/Thelia/Domain/Order/Service/OrderEditor.php:763
  - thelia/thelia:core/lib/Thelia/Domain/Payment/Service/OrderPaymentPartSettlement.php:333
  - thelia/thelia:core/lib/Thelia/Domain/Order/StatusAction/OrderStatusActionRunner.php:104
  - thelia/thelia:core/lib/Thelia/Domain/Invoice/EventListener/AllocateInvoiceRefListener.php:52
  - thelia/thelia:setup/insert.sql:85
  - thelia-modules/Cheque:Cheque.php:86
---

Un client a choisi la mauvaise taille, veut un article de plus, ou vous lui avez promis une remise au téléphone. Vous pouvez corriger sa commande au lieu de l'annuler et d'en refaire une.

**Avant de commencer :** une commande **Non payée** et le droit **Modification des lignes d'une commande**, à cocher dans la colonne **Modifier** du [profil](/settings/admin-profiles/). Le super-administrateur l'a déjà.

## Jusqu'à quand une commande se modifie

Une commande se modifie tant qu'aucune facture n'a été émise et que son statut est **Non payée**, **Payée** ou **Traitement**. Or, dans une boutique neuve, Thelia numérote la facture dès que la commande passe à **Payée**. En pratique, vous modifiez donc des commandes pas encore payées.

Quand la commande ne peut plus être modifiée, une ligne en donne la raison à la place du bouton : **Cette commande ne peut plus être modifiée : une facture a été émise.** ou **Cette commande ne peut plus être modifiée : son statut ne le permet pas.**

## Étape 1 : ouvrir le mode de modification

1. Dans le menu, cliquez sur **Commandes**, puis sur **Toutes les commandes**.
2. Cliquez sur la référence de la commande.
3. Dans l'onglet **Produits commandés**, cliquez sur **Modifier la commande**.

![Bouton Modifier la commande](../../../assets/captures/fr/orders/edit-order-lines/edit-button.png)

Rien n'est enregistré tant que vous n'avez pas cliqué sur **Enregistrer les modifications**.

## Étape 2 : changer les lignes

![Formulaire de modification](../../../assets/captures/fr/orders/edit-order-lines/edit-form.png)

1. Dans **Quantité**, saisissez le nouveau nombre d'articles.
2. Dans **PU (HT)**, saisissez le nouveau prix d'une unité, sans la TVA.
3. Pour enlever un article, cochez **Retirer** sur sa ligne.

Une commande doit garder au moins une ligne. Une ligne déjà expédiée ou retournée, une ligne de pack ou une ligne de service, comme un emballage cadeau, ne se modifient pas. Une ligne dont vous changez le prix porte ensuite la pastille **En promotion** avec l'ancien prix barré, même si vous l'avez augmenté.

## Étape 3 : ajouter un article

1. Sous **Ajouter un produit**, saisissez au moins deux caractères du titre ou de la référence.
2. Chaque déclinaison a sa ligne dans les résultats, avec son stock. Sur la bonne, cliquez sur **Ajouter**.
3. Dans la liste **Produits ajoutés**, ajustez la quantité, qui vaut 1 au départ.
4. Laissez le prix vide pour appliquer celui du catalogue, ou saisissez un prix hors taxes.

![Recherche d'un produit à ajouter](../../../assets/captures/fr/orders/edit-order-lines/add-product.png)

La recherche ne propose ni les produits hors ligne ni les packs.

## Étape 4 : changer la remise ou le port

Ces deux champs sont en haut du formulaire.

1. Dans **Remise (TTC)**, saisissez le montant de la remise, taxes comprises.
2. Dans **Port (HT)**, saisissez les frais de port sans la TVA.

La remise ne peut pas dépasser le total des articles.

## Étape 5 : contrôler et enregistrer

Le tableau du bas compare la commande **Avant** et **Après** votre modification. La dernière ligne, **Montant dû**, est le nouveau total.

![Totaux avant et après](../../../assets/captures/fr/orders/edit-order-lines/totals.png)

1. Comparez les deux colonnes.
2. Cliquez sur **Enregistrer les modifications**, ou sur **Abandonner les modifications** pour tout annuler.

## Ce qui reste dû, et le stock

- Sur une commande non payée, le **Montant dû** est ce que le client doit maintenant payer, moins ce que règle déjà une carte cadeau ou un avoir. Le nouveau total doit rester supérieur à cette part déjà réglée, sinon la modification est refusée.
- Le client ne reçoit pas d'e-mail, sauf si vous avez ajouté une [action](/orders/order-statuses/) qui envoie un message quand une commande est modifiée.
- Le stock suit la modification quand la commande avait déjà retiré ces articles du stock. Avec le paiement par chèque, le stock ne sort qu'au paiement, donc rien ne bouge.
- Si la commande a déjà retiré ses articles du stock et qu'il n'en reste pas assez pour votre ajout, la modification est refusée avec le message **Stock insuffisant pour le produit**, suivi de la référence.

Si vos réglages ne numérotent pas les factures, une commande payée peut aussi être modifiée. Thelia ne prélève et ne rend alors rien tout seul. Quand le total baisse, [remboursez la différence](/orders/refund-order-payment/) depuis la fiche.

## Le résultat

Le message **La commande a été modifiée.** s'affiche, et les lignes et les totaux de la commande sont à jour. Pour corriger une adresse, voir [Corriger l'adresse d'une commande](/orders/edit-order-address/).
