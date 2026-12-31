---
title: Agir pour le compte d'un client
description: Ouvrir la boutique à la place d'un client de son portefeuille pour l'aider ou commander à sa place, régler le paiement possible, et relire le journal de ces actions.
sidebar:
  order: 36
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:customers/act-on-behalf-of-a-customer
  - thelia/thelia:CHANGELOG.md:116
  - thelia/thelia:CHANGELOG.md:117
  - thelia/thelia:CHANGELOG.md:118
  - thelia/thelia:docs/sales-rep-impersonation.md
  - thelia/thelia:core/lib/Thelia/Domain/Sales/Impersonation/ImpersonationService.php:77
  - thelia/thelia:core/lib/Thelia/Domain/Sales/Impersonation/EventListener/ImpersonationGuardListener.php:56
  - thelia/thelia:setup/update/sql/3.5.0.sql:2625
  - thelia-templates/default-twig:customer/edit.html.twig:57
  - thelia-templates/default-twig:customer/edit.html.twig:654
  - thelia-templates/default-twig:configuration/index.html.twig:93
  - thelia-templates/default-twig:configuration/impersonation-log/list.html.twig:19
  - thelia-templates/default-twig:configuration/impersonation-log/list.html.twig:87
  - thelia-templates/default-twig:order/detail.html.twig:588
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:5283
  - thelia-templates/flexy:components/Molecules/ImpersonationBanner/Base.html.twig
  - thelia-templates/flexy:translations/messages.fr_FR.yaml
  - thelia-templates/email:order_placed_by_sales_rep.html.twig
  - thelia-templates/pdf:invoice.html.twig
---

Agir pour le compte d'un client, c'est ouvrir la boutique connecté comme lui, sans connaître son mot de passe. Par exemple, un commercial vérifie pendant un appel ce que son client voit, ou commande à sa place quand la boutique l'autorise.

**Avant de commencer :** il vous faut un administrateur dont le profil donne le droit **Agir au nom d'un client**, et un client de son portefeuille (voir [Créer un commercial](/customers/set-up-sales-representatives/)). La mise à jour n'accorde ce droit à aucun profil, donc cochez-le vous-même dans **Configuration**, **Profils d'administration**, onglet **Ressources**. Un administrateur sans profil l'a déjà et atteint tous les clients.

## Étape 1 : ouvrir la boutique en tant que le client

1. Dans le menu, cliquez sur **Clients**, puis sur **Clients**, et ouvrez la fiche du client.
2. En haut de la fiche, cliquez sur **Voir la boutique en tant que ce client**.

![Le bouton de la fiche client](../../../assets/captures/fr/customers/act-on-behalf-of-a-customer/customer-button.png)

3. Lisez la fenêtre qui s'ouvre, puis cliquez sur **Voir la boutique**.

![La fenêtre de confirmation](../../../assets/captures/fr/customers/act-on-behalf-of-a-customer/confirm.png)

La boutique s'ouvre avec le compte du client, ses prix, son assortiment et un panier vide. Vous restez connecté au back-office dans le même navigateur. Le lien utilisé ne vaut que deux minutes et une seule fois.

Le bouton n'est pas proposé pour un client sans compte, pour un client [anonymisé](/customers/personal-data/), ni pour un client dont le compte attend la confirmation de son adresse e-mail. Vous n'agissez que pour un client à la fois.

## Étape 2 : travailler sous le bandeau

Un bandeau reste affiché en haut de chaque page de la boutique : **Vous utilisez la boutique au nom de** suivi du nom du client. Il n'a pas de bouton de fermeture.

![La boutique ouverte au nom d'un client, avec son bandeau](../../../assets/captures/fr/customers/act-on-behalf-of-a-customer/banner.png)

Vous pouvez parcourir le catalogue et remplir un panier. Ce panier reste dans votre visite, et le client ne le retrouve pas sur son compte.

Ces actions sont refusées pendant ce temps :

- changer son mot de passe, son adresse e-mail ou son identité ;
- télécharger ses données personnelles ;
- modifier sa société ou ses acheteurs, inviter quelqu'un ou accepter une invitation ;
- répondre à une demande de validation ;
- suspendre, reprendre ou résilier un abonnement, ou changer son moyen de paiement ;
- ouvrir un autre compte.

Sur la page de compte, ces formulaires sont remplacés par un message. Les autres modifications passent et sont inscrites au journal de l'administration, à votre nom.

Si vous déconnectez le client depuis la boutique, l'action prend fin, comme avec le bouton du bandeau.

## Étape 3 : régler ce qui peut être payé

Par défaut, aucun paiement n'est possible, et aucune commande ne peut donc être passée. La boutique affiche **Le paiement n'est pas permis pendant que vous agissez au nom d'un client. Le client passe sa commande depuis son propre compte.** Pour changer cela :

1. Cliquez sur **Configuration**, puis, dans le groupe **Technique**, sur **Paramètres de configuration**.
2. Ouvrez le paramètre `impersonation_payment_mode` et saisissez une de ces valeurs. Toute autre valeur vaut `forbidden`.
   - `forbidden` : aucun paiement ;
   - `deferred` : paiements différés seulement ;
   - `allowed` : tous les moyens de paiement du client.

Avec `deferred`, seul le paiement en compte est proposé pour l'instant, car le chèque et le virement ne sont pas encore classés comme paiements différés.

Le paramètre `impersonation_notify_customer` vaut 1 par défaut, et le client reçoit alors un e-mail quand une commande est passée en son nom. Mettez 0 pour ne pas l'envoyer.

## Étape 4 : reprendre son identité

1. Dans le bandeau, cliquez sur **Revenir au back-office**.

Vous arrivez sur la fiche du client dans le back-office, sans nouvelle connexion. L'action prend fin d'elle-même si le client quitte votre portefeuille, si on vous retire le droit, ou si vous vous déconnectez du back-office.

## Étape 5 : retrouver ce qui a été fait

Une commande passée pendant l'action garde le nom de l'administrateur, sous **Passée par :** sur la fiche de la commande et **Passée par** sur la facture. Le client reçoit l'e-mail qui l'en informe.

Chaque action est aussi inscrite au journal :

1. Cliquez sur **Configuration**, puis, dans le groupe **Clients**, sur **Journal des endossements**.
2. Filtrez par **Commercial**, par client ou par date de début, puis lisez les colonnes **Début**, **Fin**, **Motif de fin**, **Adresse IP** et **Commandes**.
3. Cliquez sur **Exporter** pour récupérer la liste.

![Le journal des endossements](../../../assets/captures/fr/customers/act-on-behalf-of-a-customer/log.png)

Pour lire le journal, le profil doit avoir le droit **Journal des actions au nom des clients**. Un commercial n'y lit que ses propres lignes.

## Le résultat

Le client retrouve son compte, avec les commandes que vous avez passées et les modifications que vous y avez faites, toutes inscrites au journal. Vous êtes resté connecté au back-office tout du long.
