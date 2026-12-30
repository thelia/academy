---
title: Autoriser la commande sans compte
description: Choisir qui peut commander sans créer de compte, et savoir comment l'invité suit sa commande.
sidebar:
  order: 115
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:settings/guest-checkout
  - thelia/thelia:setup/insert.sql:94
  - thelia/thelia:core/lib/Thelia/Domain/Checkout/Service/CheckoutPaymentService.php:172
  - thelia/thelia:core/lib/Thelia/Domain/Checkout/Service/GuestCheckoutPolicy.php:30
  - thelia/thelia:core/lib/Thelia/Domain/Order/Service/GuestOrderAccessService.php:46
  - thelia-templates/flexy:src/Controller/GuestCheckoutController.php:194
  - thelia-templates/flexy:guest-order.html.twig:71
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:425
  - thelia-templates/email:order_confirmation.html.twig:171
  - thelia-templates/default-twig:catalog/product/edit.html.twig:180
---

Certains clients renoncent quand on leur impose un mot de passe. Avec la commande sans compte, ils saisissent leurs coordonnées, paient, puis suivent leur commande grâce à un lien reçu par e-mail.

**Avant de commencer :** l'adresse de la boutique, avec son code postal et son pays, est saisie dans [Informations de la boutique](/getting-started/store-info/), sinon le formulaire refuse d'enregistrer.

## Étape 1 : choisir le mode

1. Dans le menu à gauche, cliquez sur **Configuration**.
2. Dans le groupe **Votre boutique**, cliquez sur **Informations de la boutique**.
3. Allez au bloc **Tunnel de commande**.
4. Dans **Commande sans compte**, choisissez une valeur.
5. Cliquez sur **Enregistrer**.

![La liste Commande sans compte du bloc Tunnel de commande](../../../assets/captures/fr/settings/guest-checkout/setting.png)

La liste propose trois valeurs. Par défaut, la boutique exige un compte.

- La valeur qui commence par **Désactivé** impose le compte.
- La valeur **tout panier peut être commandé sans compte** ouvre la commande sans compte à tous.
- La valeur **sauf pour les produits nécessitant un compte** l'ouvre aussi, mais pas si le panier contient un de ces produits.

Avec la troisième valeur, cochez sur la fiche du produit concerné la case **Nécessite un compte (pas de commande invité)**.

Un [abonnement](/orders/follow-subscriptions/) demande toujours un compte, quel que soit le mode choisi.

## Ce que voit l'invité

Après le panier, le client arrive sur la page **Comment souhaitez-vous commander ?**. Elle propose de se connecter, de créer un compte ou de commander sans compte.

![La page d'identification avec le bloc Je commande sans compte](../../../assets/captures/fr/settings/guest-checkout/identify.png)

Sous **Je commande sans compte**, il saisit ses nom, e-mail et adresse de livraison, accepte la politique de confidentialité, puis clique sur **Continuer sans compte**. Si son adresse e-mail a déjà un compte, la boutique lui demande de se connecter.

Il choisit ensuite sa livraison et son paiement comme tout autre client.

## Le suivi et la facture

La page de confirmation annonce qu'un lien de suivi a été envoyé par e-mail. L'e-mail de confirmation de commande contient ce lien.

![La page de confirmation avec le bouton Suivre ma commande](../../../assets/captures/fr/settings/guest-checkout/confirmation.png)

Le lien ouvre une page avec l'avancement de la commande, les produits, les montants et les adresses. Le bouton **Télécharger la facture** y apparaît une fois la commande payée, en préparation ou expédiée.

![La page de suivi d'une commande sans compte](../../../assets/captures/fr/settings/guest-checkout/tracking.png)

Le lien reste valable 30 jours. Depuis la confirmation ou la page de suivi, le client peut aussi créer son compte. Une fois ce compte ouvert, le lien lui demande de se connecter.

## Le résultat

Vos clients commandent sans mot de passe, et ils gardent un accès à leur commande et à leur facture. Dans la liste des clients, le filtre **Commande sans compte** montre ceux qui n'ont pas de compte (voir [Retrouver un client](/customers/find-customer/)).
