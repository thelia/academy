---
title: Créer un formulaire de contact
description: Construire un formulaire (contact, demande de rappel), le placer sur une page et lire les réponses reçues.
thelia: '3.5.0'
verified: 2026-12-22
sidebar:
  order: 80
  badge:
    text: Module
    variant: note
sources:
  - capture:content/cms-forms
  - thelia-modules/TheliaCMS:Form/Admin/CmsFormAdminController.php:46
  - thelia-modules/TheliaCMS:Form/Admin/CmsFormType.php:69
  - thelia-modules/TheliaCMS:Form/Admin/CmsFormFieldType.php:82
  - thelia-modules/TheliaCMS:Form/FieldType.php:25
  - thelia-modules/TheliaCMS:Form/FormCode.php:27
  - thelia-modules/TheliaCMS:Form/RetentionPolicy.php:28
  - thelia-modules/TheliaCMS:Generation/Admin/SectionChoices.php:72
  - thelia-modules/TheliaCMS:templates/backOffice/default-twig/forms/edit.html.twig:42
  - thelia-modules/TheliaCMS:templates/backOffice/default-twig/forms/_submission_statuses.html.twig:8
  - thelia-modules/TheliaCMS:Form/SubmissionRateLimiter.php:35
  - thelia-modules/TheliaCMS:Form/SubmissionStore.php:70
  - thelia-modules/TheliaCMS:Form/SubmissionMailer.php:154
  - thelia-modules/TheliaCMS:Form/SubmissionExport.php:102
  - thelia-modules/TheliaCMS:templates/backOffice/default-twig/forms/submissions.html.twig:31
  - thelia-modules/TheliaCMS:Partial/Definition/FormPartial.php:33
  - thelia-modules/TheliaCMS:README.md:922
---

Un formulaire recueille ce que vos visiteurs vous écrivent : une demande de renseignements, un devis, une demande de rappel. Vous le construisez champ par champ, puis vous le placez sur une page de votre site.

**Avant de commencer :** le module TheliaCMS doit être installé et activé (il n'est pas livré avec une installation standard) : le menu de gauche affiche alors **CMS**. Pour que le formulaire soit visible, vous avez besoin d'une page : voir [Composer ses pages à la souris](/content/cms-pages/).

## Étape 1 : créer le formulaire

1. Dans le menu de gauche, cliquez sur **CMS**, puis sur **Formulaires**.
2. Cliquez sur **Nouveau formulaire**.

![La liste des formulaires](../../../assets/captures/fr/content/cms-forms/list.png)

3. Dans **Nom**, saisissez le titre affiché au-dessus du formulaire sur le site. Exemple : `Demande de rappel`.
4. Dans **Code**, saisissez le nom par lequel une page appelle ce formulaire. Exemple : `rappel`. Utilisez des lettres minuscules, des chiffres et des tirets, sans espace ni accent.
5. Dans **Introduction**, écrivez une ou deux phrases affichées avant le premier champ. Exemple : `Laissez vos coordonnées, nous vous rappelons.`
6. Dans **Intitulé du bouton**, écrivez le texte du bouton d'envoi. Exemple : `Être rappelé`. Laissé vide, le bouton affiche « Envoyer ».
7. Dans **Message après envoi**, écrivez ce que le visiteur lit à la place du formulaire une fois celui-ci envoyé. Exemple : `Merci, votre demande est bien arrivée.`
8. Dans **Envoyer les réponses à**, saisissez l'adresse e-mail qui reçoit chaque message. Exemple : `contact@example.org`. Pour plusieurs adresses, séparez-les par des virgules. Laissé vide, les réponses sont seulement conservées dans le back-office.
9. Cliquez sur **Créer ce formulaire**.

![Le formulaire de création, avec le nom et le code saisis](../../../assets/captures/fr/content/cms-forms/new.png)

Les autres réglages (mention légale, accusé de réception, durée de conservation) sont décrits à l'étape 3. Vous pouvez les laisser tels quels.

## Étape 2 : ajouter les champs

Un champ est une question posée au visiteur : son nom, son téléphone, son message. Un formulaire sans champ n'est pas affiché sur le site : l'écran vous le signale par un bandeau jaune.

L'écran du formulaire s'ouvre après la création. Les champs sont listés à gauche ; le panneau **Ajouter un champ** est à droite.

![L'écran du formulaire, avec le panneau d'ajout d'un champ](../../../assets/captures/fr/content/cms-forms/edit.png)

1. Dans **Type de champ**, choisissez la forme de la réponse :
   - **Une ligne de texte** : un nom, une ville ;
   - **Adresse e-mail** et **Numéro de téléphone** ;
   - **Plusieurs lignes de texte** : un message ;
   - **Liste déroulante** et **Un choix parmi plusieurs** : le visiteur choisit parmi des réponses que vous écrivez ;
   - **Case à cocher** : oui ou non ;
   - **Date** et **Pays** ;
   - **Accord pour être recontacté** : une case que le visiteur coche lui-même, jamais cochée d'avance.
2. Dans **Intitulé**, écrivez la question telle que le visiteur la lit. Exemple : `Votre numéro de téléphone`.
3. Dans **Nom**, écrivez un nom court, sans espace ni accent, qui identifie cette réponse dans le formulaire. Le visiteur ne le voit pas, et les e-mails reçus comme le tableau des réponses (CSV) affichent l'intitulé, pas le nom. Exemple : `telephone`. Commencez par une lettre minuscule, puis des lettres minuscules, des chiffres ou des tirets bas (`_`).
4. Cochez **Ce champ doit être rempli** si le visiteur ne peut pas envoyer le formulaire sans répondre. Le champ s'affiche alors avec une étoile dans la liste.
5. Facultatif : **Texte d'exemple** affiche un texte grisé dans le champ (exemple : `06 12 34 56 78`) et **Texte d'aide** affiche une phrase sous le champ. N'utilisez jamais le texte d'exemple à la place de l'intitulé.
6. Pour une liste déroulante ou un choix parmi plusieurs, saisissez une réponse par ligne dans **Réponses proposées**. Pour plusieurs lignes de texte, **Hauteur en lignes** règle la taille du champ.
7. Cliquez sur **Ajouter au formulaire**.

Recommencez pour chaque champ. Sur chaque ligne, les flèches montent ou descendent le champ, **Modifier** le rouvre dans le panneau de droite et la corbeille le retire.

## Étape 3 : régler l'envoi et la conservation des réponses

Sous la liste des champs, le cadre **Réglages du formulaire** regroupe ce qui se passe après l'envoi.

![Les réglages du formulaire](../../../assets/captures/fr/content/cms-forms/settings.png)

- **Ce formulaire accepte les réponses** : décochez pour fermer le formulaire sans le retirer des pages où il est placé. La liste des formulaires indique alors **Fermé** au lieu de **Ouvert**.
- **Mention légale** : le texte qui dit à quoi servent les réponses, combien de temps elles sont conservées et à qui demander à les consulter ou à les supprimer. Il s'affiche juste au-dessus du bouton.
- **Page de politique de confidentialité** : cherchez votre page de politique de confidentialité en tapant quelques lettres de son titre. La mention légale renvoie vers elle.
- **Envoyer un accusé de réception à la personne qui a écrit** : le visiteur reçoit un e-mail de confirmation, dont vous écrivez le titre dans **Objet de l’accusé de réception** et le texte dans **Message de l’accusé de réception**. Le formulaire doit avoir un champ de type adresse e-mail, et une même adresse reçoit trois accusés par jour au plus.
- **Conserver les réponses dans le back-office** : décochez pour n'envoyer les réponses que par e-mail et ne rien garder.
- **Supprimer les réponses après** : un nombre de jours, 365 par défaut. Avec `0`, les réponses sont gardées jusqu'à ce que vous les supprimiez.
- **Signaler un envoi aux outils de mesure** : utile si vous suivez la fréquentation du site avec un outil de mesure d'audience. Laissez la case telle quelle si vous n'en avez pas.

Cliquez sur **Enregistrer** après toute modification.

## Étape 4 : placer le formulaire sur une page

Le formulaire n'apparaît sur le site que lorsqu'une page le contient.

1. Dans le menu de gauche, cliquez sur **CMS**, puis sur **Pages**, et ouvrez la page qui doit porter le formulaire. Exemple : une page `Contactez-nous`.
2. Cliquez sur **Modifier le contenu**.
3. Dans l'aperçu de la page, à droite, cliquez sur le bouton **Ajouter une section** placé après la dernière section. Sur une page encore vide, cliquez sur **Ou ajoutez une section à la main**.
4. Dans le groupe **Contenu du site**, cliquez sur **Formulaire**.

![La fenêtre « Ajouter une section », avec la section Formulaire](../../../assets/captures/fr/content/cms-forms/add.png)

5. Dans la colonne de gauche, cliquez sur l'onglet **Sections**, puis sur **Modifier à la main** sous la section **Formulaire**.
6. Dans **Formulaire**, choisissez le nom de votre formulaire. Exemple : `Demande de rappel`. Vérifiez ce choix : la section arrive avec un formulaire déjà sélectionné, qui n'est pas forcément le vôtre.
7. Cliquez sur **Enregistrer cette section**.

![La section Formulaire, réglée sur « Demande de rappel »](../../../assets/captures/fr/content/cms-forms/section.png)

8. Cliquez sur **Publier** pour mettre la page en ligne.

La page ne garde qu'une référence au formulaire : ajouter ou modifier un champ plus tard s'affiche sur la page sans la republier.

## Étape 5 : lire les réponses

1. Dans **CMS** > **Formulaires**, cliquez sur **Réponses** sur la ligne du formulaire. Depuis l'écran du formulaire, le bouton **Réponses** en haut à droite fait la même chose.
2. Si vous faites un essai, prenez au moins quelques secondes avant d'envoyer. Pour arrêter les robots, un envoi fait moins de trois secondes après l'affichage de la page n'est pas enregistré, même si le message de remerciement s'affiche.
3. Des onglets filtrent les réponses par statut : **En cours**, **Nouvelle**, **Traitée**, **Archivée** ou **Toutes**. **En cours** réunit les réponses nouvelles et traitées, sans les archivées.
4. Pour retrouver un message, saisissez l'adresse e-mail de la personne dans **Chercher par adresse e-mail**.

![La liste des réponses, vide tant que le formulaire n'a rien reçu](../../../assets/captures/fr/content/cms-forms/answers.png)

## Le résultat

Le formulaire apparaît dans **CMS** > **Formulaires** avec le statut **Ouvert** et le nombre de ses champs. Une fois la page publiée, chaque message envoyé arrive à l'adresse indiquée et s'ajoute à la liste des réponses.
