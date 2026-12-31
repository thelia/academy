---
title: Lancer une promotion sur des produits
description: Préparer des soldes ou une promotion en baissant le prix d'une sélection de produits, pour une période donnée, sans toucher aux fiches produit.
sidebar:
  order: 40
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:marketing/create-sale
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:306
  - thelia-templates/default-twig:sale/list.html.twig:22
  - thelia-templates/default-twig:sale/list.html.twig:65
  - thelia-templates/default-twig:sale/list.html.twig:77
  - thelia-templates/default-twig:sale/edit.html.twig:67
  - thelia-templates/default-twig:sale/edit.html.twig:87
  - thelia-templates/default-twig:sale/edit.html.twig:290
  - thelia-templates/default-twig:sale/edit.html.twig:355
  - thelia-templates/default-twig:src/Form/Sale/SaleType.php:59
  - thelia-templates/default-twig:src/Form/Sale/SaleType.php:101
  - thelia-templates/default-twig:assets/controllers/bo-sale-product-picker_controller.js:35
  - thelia-templates/default-twig:assets/controllers/bo-sale-product-attributes_controller.js:49
  - thelia-templates/default-twig:assets/controllers/bo-date-range_controller.js:18
  - thelia/thelia:core/lib/Thelia/Action/Sale.php:96
  - thelia/thelia:core/lib/Thelia/Action/Sale.php:393
  - thelia/thelia:core/lib/Thelia/Action/Sale.php:456
  - thelia/thelia:core/lib/Thelia/Action/Sale.php:479
  - thelia/thelia:core/lib/Thelia/Action/Sale.php:550
  - thelia/thelia:core/lib/Thelia/Action/Sale.php:591
  - thelia/thelia:core/lib/Thelia/Domain/Sale/SaleDiscountCalculator.php:53
  - thelia/thelia:core/lib/Thelia/Config/Resources/parameters/messenger.php:48
  - thelia/thelia:core/lib/Thelia/Scheduler/TheliaSchedule.php:26
  - thelia-templates/flexy:components/Organisms/ProductCard/Base.php:195
  - thelia-templates/flexy:components/Organisms/ProductCard/Base.php:103
  - thelia/thelia:core/lib/Thelia/Api/EventListener/EffectivePriceListener.php:135
  - thelia/thelia:core/lib/Thelia/Action/Sale.php:623
---

Une promotion baisse le prix d'une sélection de produits pendant une période, par exemple 20 % de moins sur toutes les chaises en janvier. Le prix de départ reste intact sur chaque fiche produit : la promotion le remplace tant qu'elle est active, puis le rend quand elle s'arrête. C'est la page à suivre pour préparer vos soldes.

**Avant de commencer :** il vous faut un compte administrateur et savoir quels produits (ou quelles catégories) sont concernés, de combien baisse le prix et pendant combien de temps.

## Étape 1 : ouvrir la liste des promotions

1. Dans le menu à gauche, cliquez sur **Prix et promotions**.
2. Cliquez sur **Promotions**.

La liste montre les promotions déjà créées, avec leur **Titre**, leur **Libellé**, les dates, le **Type de remise**, le nombre de **Produits** concernés et leur **État**. Sur un écran étroit, les colonnes **Libellé**, dates, **Type de remise** et **Produits** sont repliées. Cliquez sur le bouton au début d'une ligne pour les afficher. La colonne **État** reste toujours visible.

![Liste des promotions, bouton Nouvelle promotion encadré](../../../assets/captures/fr/marketing/create-sale/list.png)

3. Cliquez sur **Nouvelle promotion**.

## Étape 2 : nommer la promotion

![Fenêtre Nouvelle promotion remplie](../../../assets/captures/fr/marketing/create-sale/create-modal.png)

1. Dans **Nom ou titre de la promotion**, saisissez le nom qui vous permet de la reconnaître, par exemple `Soldes de janvier`. Ce champ est obligatoire.
2. Dans **Libellé de la promotion**, saisissez le court texte affiché sur les produits remisés, par exemple `-20 %`. Ce champ est facultatif.
3. Cliquez sur **Créer et configurer**.

La promotion existe maintenant, mais elle est désactivée et ne concerne aucun produit, donc rien ne change encore dans la boutique. Le formulaire de réglage s'ouvre.

## Étape 3 : présenter la promotion

Le bloc **Informations générales** reprend le nom et le libellé, et ajoute trois textes facultatifs.

![Bloc Informations générales](../../../assets/captures/fr/marketing/create-sale/general.png)

1. Dans **Résumé**, saisissez une phrase qui décrit l'offre, par exemple `Jusqu'à 20 % de remise sur une sélection de produits, du 6 janvier au 2 février.`
2. **Description** et **Conclusion** servent à des textes plus longs. Laissez-les vides si vous n'en avez pas besoin.

Chaque langue de la boutique a ses propres textes. Pour traduire la promotion, changez la langue avec le sélecteur au-dessus du formulaire, saisissez les textes, puis enregistrez.

## Étape 4 : choisir les produits

Le bloc **Produits concernés par cette promotion** fonctionne par catégorie. Vous choisissez des catégories, Thelia en liste les produits, puis vous retirez ceux que vous voulez exclure.

![Bloc Produits concernés, produits de la catégorie Chaises chargés](../../../assets/captures/fr/marketing/create-sale/products.png)

1. Dans **Catégories de produits**, cliquez sur une catégorie, par exemple **Chaises**. Pour en choisir plusieurs, maintenez Ctrl (Cmd sur Mac) en cliquant.
2. Cliquez sur **Charger les produits**. Les produits de ces catégories s'ajoutent à la liste, tous cochés. Le compteur indique combien sont retenus, par exemple **14 produit(s) sélectionné(s)**.
3. Décochez les produits qui ne doivent pas être en promotion.
4. Pour retrouver un produit dans une longue liste, saisissez sa référence ou son titre dans **Filtrer les produits chargés**. Le filtre masque des lignes sans modifier la sélection. **Tout sélectionner** et **Tout désélectionner** agissent sur les lignes affichées.

Charger une deuxième catégorie ajoute ses produits sans défaire vos cases cochées ou décochées.

### Limiter la promotion à certaines déclinaisons

Une valeur de déclinaison est un choix proposé pour un produit, par exemple la couleur Rouge ou Bleu. Par défaut, la promotion touche toutes les déclinaisons du produit. Pour en retenir seulement quelques-unes :

1. Sur la ligne du produit, cliquez sur le bouton à glissières, à droite.
2. Dans la fenêtre **Valeurs de déclinaison**, cochez les valeurs concernées. Laissez tout décoché pour garder toutes les déclinaisons.
3. Cliquez sur **Enregistrer la sélection**.

![Fenêtre Valeurs de déclinaison d'un produit](../../../assets/captures/fr/marketing/create-sale/attributes.png)

Ce choix ne part qu'avec le formulaire. Il compte quand vous cliquez ensuite sur **Enregistrer** en haut de la page (étape 7).

## Étape 5 : régler la remise

![Bloc Remise : pourcentage, 20 dans chaque devise](../../../assets/captures/fr/marketing/create-sale/discount.png)

1. Dans **Type de remise**, choisissez **Pourcentage** (20 enlève 20 % du prix) ou **Montant fixe** (20 enlève 20 euros).
2. Sous **Valeur de la remise par devise**, saisissez la remise pour chaque devise de la boutique, une ligne par devise, ici **EUR**, **USD** et **GBP**. Pour un pourcentage, saisissez le même nombre partout, par exemple `20`. Pour un montant fixe, saisissez chaque montant dans sa devise.

La remise se calcule sur le prix taxes comprises. Un produit à 50 € avec 20 % de remise passe à 40 €. Avec un montant fixe, le prix ne descend jamais sous zéro.

Deux promotions publiques actives sur le même produit ne se cumulent pas, car chaque remise part du prix normal de la fiche. La dernière activée ou enregistrée l'emporte.

## Étape 6 : fixer la période

![Bloc Paramètres : dates de début et de fin](../../../assets/captures/fr/marketing/create-sale/settings.png)

1. Dans **Date de début**, saisissez le premier moment de la promotion, sous la forme `2027-01-06 00:00:00` (année, mois, jour, puis heure).
2. Dans **Date de fin**, saisissez le dernier moment, par exemple `2027-02-02 23:59:59`.
3. Si la fin est avant le début, le champ **Date de fin** passe en rouge et le formulaire refuse de s'enregistrer.

Les deux dates sont facultatives. Une promotion sans date reste active tant que vous ne la désactivez pas vous-même.

**Afficher les prix initiaux des produits sur le front-office** est coché par défaut. Le front-office est la boutique que voient vos clients. Avec le thème Flexy, la boutique montre l'ancien prix barré à côté du nouveau, avec un badge de remise. Décochez la case pour ne pas montrer l'ancien prix.

## Étape 7 : enregistrer et activer

1. Pour mettre la promotion en ligne tout de suite, cochez **Activer cette promotion** dans le bloc **Paramètres**.
2. Cliquez sur **Enregistrer** en haut à droite.

Une promotion activée à la main applique ses nouveaux prix dès l'enregistrement, même si la date de début est dans le futur.

Pour qu'elle suive ses dates, remplissez la date de début et la date de fin, puis laissez **Activer cette promotion** décoché. Un contrôle compare alors les dates à l'heure du jour. Il active les promotions dont la période est en cours et désactive celles dont la fin est passée, mais il n'active jamais une promotion à laquelle il manque une des deux dates.

Deux façons de lancer ce contrôle :

- Le bouton **Vérifier l'activation**, au-dessus de la liste, le lance tout de suite.
- Une [tâche planifiée](/settings/scheduled-tasks/) de la boutique le lance chaque minute, mais seulement si le programme qui exécute les tâches planifiées de votre boutique est démarré. Demandez à la personne qui gère votre hébergement s'il l'est.

Attention : ce contrôle réactive aussi une promotion que vous avez désactivée à la main si la date du jour est dans sa période. Pour couper une promotion en cours, mettez sa date de fin à un moment passé.

## Gérer la promotion ensuite

- Cliquez sur **Actif** ou **Inactif** dans la colonne **État** pour passer la promotion de l'un à l'autre. Les prix des produits suivent immédiatement.
- **Réinitialiser le statut**, au-dessus de la liste, désactive toutes les promotions d'un coup et rend leur prix normal à tous les produits concernés. Il retire aussi les prix promotionnels que vous avez saisis à la main sur des fiches produit.
- Dans la colonne **Actions**, le menu à trois points propose **Convertir en règle de prix catalogue** (voir [Appliquer une règle de prix sur une partie du catalogue](/marketing/catalog-price-rules/)).

Pour réserver la promotion à certains clients ou afficher un compte à rebours, voir [Réserver une promotion à certains clients](/marketing/private-sale/). Pour offrir une remise par code, voir [Créer un code promo](/marketing/create-coupon/).

## Le résultat

La promotion apparaît dans la liste, avec son libellé, ses dates, son type de remise, le nombre de produits et son état.

![La promotion Soldes de janvier dans la liste](../../../assets/captures/fr/marketing/create-sale/result.png)

Une fois active, les produits concernés affichent le nouveau prix dans la boutique.
