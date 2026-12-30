---
title: Afficher les conditions générales au paiement
description: Régler les cases à cocher que le client voit avant de payer, comme l'acceptation des conditions générales de vente.
sidebar:
  order: 116
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:settings/checkout-consents
  - thelia-templates/default-twig:configuration/index.html.twig:75
  - thelia-templates/default-twig:configuration/consent/list.html.twig:35
  - thelia-templates/default-twig:configuration/consent/edit.html.twig:36
  - thelia-templates/default-twig:configuration/consent/edit.html.twig:62
  - thelia-templates/default-twig:src/Controller/Configuration/ConsentController.php:162
  - thelia-templates/default-twig:src/Controller/Configuration/ConsentController.php:178
  - thelia-templates/default-twig:src/Controller/Configuration/ConsentController.php:302
  - thelia-templates/default-twig:src/Controller/Configuration/ConsentController.php:370
  - thelia-templates/default-twig:src/Form/Configuration/ConsentType.php:41
  - thelia-templates/default-twig:src/Form/Configuration/ConsentType.php:57
  - thelia-templates/default-twig:order/detail.html.twig:609
  - thelia/thelia:core/lib/Thelia/Model/Consent.php:37
  - thelia/thelia:setup/thelia.sql:3975
  - thelia/thelia:core/lib/Thelia/Domain/Checkout/Service/ConsentProvider.php:29
  - thelia/thelia:core/lib/Thelia/Domain/Checkout/Service/ConsentProvider.php:51
  - thelia/thelia:core/lib/Thelia/Domain/Checkout/Service/ConsentProvider.php:109
  - thelia/thelia:core/lib/Thelia/Domain/Checkout/Service/ConsentGuard.php:47
  - thelia/thelia:core/lib/Thelia/Core/Content/Slot/NativeContentSlotResolver.php:139
  - thelia/thelia:core/lib/Thelia/Core/Content/Slot/NativeContentSlotResolver.php:169
  - thelia-templates/flexy:components/Organisms/Payment/Base.html.twig:136
  - thelia-templates/flexy:components/Organisms/Payment/Base.html.twig:155
  - thelia-templates/flexy:components/Organisms/Payment/Base.php:386
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:94
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:95
---

Un consentement est une case que le client doit cocher avant de payer, par exemple pour accepter vos conditions générales de vente (CGV). La boutique garde, commande par commande, la trace de ce que le client a accepté.

**Avant de commencer :** il vous faut un compte administrateur. Pour que le client puisse lire le texte complet, créez d'abord une page de contenu qui le contient, comme **Conditions générales de vente**, et mettez-la en ligne.

## Étape 1 : ouvrir la liste

1. Dans le menu à gauche, cliquez sur **Configuration**.
2. Dans le groupe **Tunnel de commande**, cliquez sur **Consentements du tunnel de commande**.

![Carte Consentements du tunnel de commande dans la configuration](../../../assets/captures/fr/settings/checkout-consents/menu.png)

Un premier consentement est installé avec la boutique, celui des conditions générales de vente. Son code est `terms_and_conditions`.

![Liste des consentements du tunnel de commande](../../../assets/captures/fr/settings/checkout-consents/list.png)

Ses colonnes :

- **Titre** : la phrase que le client voit à côté de la case.
- **Code** : un nom court, propre à la boutique, qui identifie le consentement.
- **Obligatoire** : une coche signifie que le client ne peut pas commander sans cocher la case.
- **Actif** : une coche signifie que la case est affichée. Cliquez sur l'icône pour l'activer ou la désactiver, c'est enregistré tout de suite.
- **Position** : l'ordre d'affichage. Faites glisser une ligne par sa poignée pour la déplacer, c'est enregistré au relâchement.

## Étape 2 : modifier un consentement

1. Sur la ligne du consentement, cliquez sur le bouton d'édition (le crayon) dans la colonne **Actions**.

![Fiche du consentement des conditions générales de vente](../../../assets/captures/fr/settings/checkout-consents/edit.png)

2. Dans **Titre**, écrivez la phrase affichée à côté de la case, par exemple `J'ai lu et j'accepte les conditions générales de vente`.
3. Dans **Description**, ajoutez si besoin un texte court qui s'affiche sous la case, par exemple `Vous pouvez aussi retrouver ces conditions dans le pied de page de la boutique.` C'est du texte simple, sans mise en forme.
4. Dans **Contenu associé**, choisissez la page qui contient le texte complet, par exemple **Conditions générales de vente (#2)**. La liste ne propose que les contenus en ligne, mais celui que vous avez déjà choisi y reste même si vous le mettez hors ligne.
5. Réglez les deux interrupteurs :
   - **Ce consentement est obligatoire** : le client doit cocher la case pour commander.
   - **Ce consentement est actif** : la case est affichée.
6. Cliquez sur **Enregistrer**.

Le champ **Code** est grisé, car il ne se modifie plus une fois le consentement créé.

Pour écrire le texte dans une autre langue, ouvrez le sélecteur de langue sous le titre de la page, puis recommencez avec **Titre** et **Description**.

La boutique a besoin du consentement des conditions générales, donc vous ne pouvez pas le supprimer. Vous pouvez en revanche le désactiver ou le rendre facultatif.

## Étape 3 : ajouter un consentement

Ajoutez un consentement pour une autre case à cocher, par exemple la confirmation de majorité d'une boutique de vins.

1. Sur la liste, cliquez sur **Ajouter un nouveau consentement**.
2. Dans **Code**, saisissez un nom court, par exemple `majorite`. Vous ne pourrez plus le changer.
3. Dans **Titre**, saisissez la phrase affichée, par exemple `Je certifie avoir plus de 18 ans`.
4. Remplissez si besoin **Description** et **Contenu associé**, comme à l'étape précédente.
5. Cochez **Ce consentement est obligatoire** si le client doit absolument cocher la case.
6. Laissez **Ce consentement est actif** coché pour que la case s'affiche.
7. Cliquez sur **Créer**.

![Fenêtre Créer un nouveau consentement](../../../assets/captures/fr/settings/checkout-consents/create.png)

Pour retirer une case que vous avez créée, désactivez-la dans la colonne **Actif**, ou cliquez sur le bouton de suppression de la liste et confirmez. Dans les deux cas, les réponses déjà recueillies restent sur les commandes passées.

## Ce que voit le client

À l'étape de paiement, sous le titre **Avant de passer commande**, le client trouve une case par consentement actif, dans l'ordre de la colonne **Position**. Une case obligatoire est marquée comme requise.

Si un contenu est associé et en ligne, un lien **Lire** s'ouvre à côté de la case dans un nouvel onglet. La **Description** s'affiche sous la case. Tant qu'une case obligatoire n'est pas cochée, la boutique refuse la commande.

Cette présentation est celle du thème Flexy. Si votre boutique utilise un autre thème, vérifiez-la en passant une commande de test.

## Le résultat

Les cases que vous avez activées apparaissent au paiement. Pour savoir ce qu'un client a accepté, ouvrez la fiche de sa commande, où le bloc **Consentements** indique le texte et la date de la réponse.
