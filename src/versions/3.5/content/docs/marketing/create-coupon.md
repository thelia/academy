---
title: Créer un code promo
description: Créer un code que vos clients saisissent dans leur panier pour obtenir une remise, avec sa durée de validité et son nombre d'utilisations.
sidebar:
  order: 10
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:marketing/create-coupon
  - thelia-templates/default-twig:coupon/edit.html.twig:48
  - thelia-templates/default-twig:coupon/list.html.twig:25
  - thelia-templates/default-twig:coupon/type-fragments/remove-x-percent.html.twig:2
  - thelia-templates/default-twig:coupon/type-fragments/remove-x-amount.html.twig:2
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:310
  - thelia-templates/default-twig:src/Controller/CouponController.php:411
  - thelia-templates/default-twig:src/Controller/CouponController.php:483
  - thelia-templates/default-twig:src/Controller/CouponController.php:694
  - thelia-templates/default-twig:src/Service/Coupon/CouponEditContextBuilder.php:56
  - thelia-templates/default-twig:src/Service/Coupon/CouponTriggerModeInput.php:77
  - thelia/thelia:local/config/schema.xml:2368
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/CouponFactory.php:60
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/CouponFactory.php:79
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/Type/RemoveXPercent.php:52
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/BaseFacade.php:166
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/Service/CouponFreeShippingEvaluator.php:37
  - thelia/thelia:core/lib/Thelia/Model/Coupon.php:136
  - thelia/thelia:core/lib/Thelia/Model/Coupon.php:288
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/Service/CouponManager.php:595
  - thelia/thelia:core/lib/Thelia/Model/Cart.php:340
  - thelia/thelia:setup/insert.sql:3
  - thelia-templates/default-twig:src/Controller/CouponController.php:667
  - thelia-templates/default-twig:src/Service/Coupon/CouponEditContextBuilder.php:371
  - thelia/thelia:core/lib/Thelia/Config/I18n/fr_FR.php:268
  - thelia/thelia:CHANGELOG.md:174
  - thelia/thelia:docs/sale-unit.md:146
---

Un code promo est un mot, par exemple `PRINTEMPS15`, que votre client saisit dans son panier pour obtenir une remise. Vous créez ici le code, la remise qu'il donne, sa durée de validité et le nombre de fois qu'il peut servir.

**Avant de commencer :** il vous faut un compte administrateur et une idée de la remise, soit un pourcentage (15 % du panier), soit un montant fixe (5 € de moins).

## Étape 1 : ouvrir la liste des codes promo

1. Dans le menu à gauche, cliquez sur **Prix et promotions**.
2. Cliquez sur **Codes promo**.

La liste montre les codes déjà créés, avec leur code, leur titre et leur état. Sur un écran étroit, d'autres colonnes, comme les dates ou les utilisations restantes, sont repliées. Cliquez sur le bouton au début d'une ligne pour les afficher. Sur un écran d'ordinateur, le tableau peut être plus large que la page. Faites-le alors défiler vers la droite pour voir les dernières colonnes, comme la priorité.

![Liste des codes promo](../../../assets/captures/fr/marketing/create-coupon/list.png)

3. Cliquez sur **Créer un nouveau code promo**.

## Étape 2 : choisir comment la promotion se déclenche

En haut du formulaire, **Comment cette promotion se déclenche-t-elle ?** propose deux choix :

![Les deux modes de déclenchement](../../../assets/captures/fr/marketing/create-coupon/mode.png)

- **Avec un code** : le client saisit le code dans son panier. C'est le cas de ce tutoriel.
- **Automatique** : la remise s'applique seule quand le panier remplit les conditions, sans code. Les conditions se règlent après l'enregistrement, comme l'explique [Limiter un code promo par des conditions](/marketing/coupon-conditions/).

1. Laissez **Avec un code** coché.

## Étape 3 : donner un code, un type et un titre

![Formulaire rempli pour un code à 15 %](../../../assets/captures/fr/marketing/create-coupon/type.png)

1. Dans **Code promo**, saisissez le code que vos clients taperont, par exemple `PRINTEMPS15`. Deux codes promo ne peuvent pas porter le même nom.
2. Dans **Type de code promo**, choisissez comment la remise se calcule. Choisissez **Remise sur total panier - pourcentage** pour retirer un pourcentage du panier entier, ou **Remise sur total panier - montant fixe** pour retirer un montant.
3. Sous **Paramètres du code promo**, un champ apparaît selon le type choisi. Pour le pourcentage, saisissez `15` dans **Pourcentage de remise**. Pour le montant fixe, le champ s'appelle **Montant de réduction**, et vous y saisissez par exemple `5`. Ce montant se saisit dans la devise par défaut de la boutique. Pour un panier dans une autre devise, il est converti au taux de cette devise.
4. Dans **Titre**, saisissez le nom qui s'affichera, par exemple `Printemps : 15 % sur la commande`.
5. Facultatif : remplissez **Description courte** et **Description longue**.

Le texte gris sous **Type de code promo** explique le calcul du type choisi. Pour les remises « sur total panier », la remise se calcule sur le prix des produits taxes comprises, sans le port. Si la remise dépasse le total des produits, le client paie seulement le port.

Les autres types de la liste limitent la remise à des produits, des catégories ou des déclinaisons précises (une taille, une couleur), ou offrent des produits. Les types sur les déclinaisons s'appellent dans la liste « Remise sur valeur de déclinaison ». Le type **X achetés, Y offerts** a son propre tutoriel : [Offrir des produits (X achetés, Y offerts)](/marketing/buy-x-get-y/).

## Étape 4 : régler les produits concernés et le cumul

Dans la colonne de gauche :

1. Laissez **Activé** coché : un code décoché est refusé au panier.
2. **S'applique aux produits en promotion** : décochée, la case fait ignorer à la remise les produits déjà soldés ou en promotion dans le panier. Cochée, la remise les compte aussi.
3. **Cumul avec les autres promotions**, **Priorité** et **Promotions incompatibles** règlent ce qui se passe quand le client a plusieurs promotions. Gardez les valeurs par défaut pour un premier code. Le détail est dans [Choisir l'ordre et le cumul des promotions](/marketing/promotion-priority/).

## Étape 5 : fixer les dates et les limites d'utilisation

![Dates, nombre d'utilisations et port offert](../../../assets/captures/fr/marketing/create-coupon/limits.png)

1. **Date de début** est préremplie avec le moment de la création. Avant cette date, le code est refusé. Videz le champ pour n'avoir aucune date de début.
2. **Date de fin de validité** est obligatoire et préremplie à deux mois. Passé ce moment, le code est refusé.
3. Pour écrire une date, reprenez la forme de celle qui est préremplie. Sur la boutique de démonstration, réglée en anglais, c'est mois, jour, année, puis l'heure sur 24 heures. Le 11 décembre 2026 à 15 h 26 s'écrit `12-11-2026 15:26:33`.
4. Une date que la boutique ne sait pas lire est refusée, par exemple `31-12-2026` sur la boutique de démonstration. Le message cite le format attendu et donne un exemple.
5. Une date écrite jour avant mois est lue sans message quand le jour ne dépasse pas 12. Après l'enregistrement, vérifiez les dates dans la liste des codes promo.
6. Pour limiter les utilisations, décochez **Nombre d'utilisations illimité**.
7. Dans **Nombre maximum d'utilisations**, saisissez le plafond, par exemple `100`.
8. Choisissez comment il se compte :
   - **Par client** : chaque client peut utiliser le code 100 fois.
   - **Global** : le code peut servir 100 fois au total, tous clients confondus.

Un code limité n'est accepté que pour un client connecté à son compte, car le compte sert à compter les utilisations.

## Étape 6 : offrir le port (facultatif)

1. Cochez **Offre le port**. Deux listes apparaissent.
2. **Livraison gratuite vers les pays** : sélectionnez les pays concernés. Sans sélection, le port est offert pour tous les pays.
3. **Livraison gratuite pour les méthodes** : sélectionnez les modes de livraison concernés, par exemple **Tous les modes de livraison**. Sans sélection, le port est offert quel que soit le mode.

Ce réglage s'ajoute au type de remise : un code peut retirer 15 % du panier et offrir le port.

## Étape 7 : enregistrer

1. Cliquez sur **Enregistrer** pour rester sur la page, ou sur **Enregistrer et fermer** pour revenir à la liste.
2. Les champs marqués d'une étoile (**Code promo**, **Type de code promo**, **Titre**, **Date de fin de validité**) sont obligatoires et le formulaire ne part pas tant qu'ils sont vides.

Après **Enregistrer**, la page s'ouvre en modification et affiche en dessous le bloc **Conditions d'utilisation**. Sans condition, le code vaut pour tous les paniers.

## Coupons et points de vente

Si votre boutique a plusieurs points de vente, un code promo créé ici est national et vaut sur tous. Le choix d'un point de vente dans ce formulaire n'existe pas encore. Voir [Gérer plusieurs points de vente](/catalog/sale-units/).

## Le résultat

Le code apparaît dans la liste des codes promo, avec son type et sa priorité.

![Le nouveau code dans la liste](../../../assets/captures/fr/marketing/create-coupon/result.png)

Pour le limiter à certains paniers ou clients, ajoutez des conditions : [Limiter un code promo par des conditions](/marketing/coupon-conditions/).
