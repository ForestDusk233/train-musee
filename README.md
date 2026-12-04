# Le Train-Musée

**Français** · [中文](README.zh-CN.md)

Un train-musée de 35 minutes qui part de 2046 et traverse la Manche. Jouer en ligne : <https://forestdusk233.github.io/train-musee/>. Après une première visite, le train se reprend même hors connexion. Le voyage se joue avec des jetons virtuels ; recharger la page ou remonter à bord lance un nouveau voyage.

**Visite express** — Montez à bord et cliquez sur la table. Sur la tablette, **Blackjack** ouvre les jeux, **Enchères** ouvre la vente. Après un achat, levez-vous et regardez à droite ; cliquez sur l’objet dans la vitrine pour lire sa fiche. Le drapeau du mur de gauche change la langue (français ou anglais). À l’arrivée, **Visiter les 12 objets** ouvre toute la collection, même si vous n’avez pas joué.

## Réglages du jury

Avant le départ ou pendant le voyage, tapez **↑ ↑ ↓ ↓ ← → ← → B A**. Une clé apparaît en bas à droite ; cliquez dessus ou appuyez sur Entrée pour ouvrir les réglages. On peut y changer les jetons, fixer le temps restant (de 00:00 à 35:00), choisir une vitesse **×1, ×2, ×5, ×10, ×30 ou ×60**, ou cocher « débloquer toute la collection », puis cliquer sur **Valider**. Annuler ou Échap abandonne la modification.

Tant que le panneau est ouvert, le trajet et la pause des enchères sont suspendus. La vitesse s’applique aux deux : à ×60, les trois minutes de pause ne durent que trois secondes réelles. Changer le temps restant synchronise le tronçon et l’horloge du wagon ; la pause garde son avancement. Régler 00:00 déclenche une arrivée normale. Une fois la collection débloquée, les douze objets et leurs indices sont ouverts sur le mur de droite et la vente s’affiche comme complète. Les réglages du jury ne comptent pas dans les statistiques d’enquête et reviennent aux valeurs par défaut au prochain embarquement.

## Table de jeu et enchères

On monte à bord avec 30 jetons. L’entrée **Blackjack** de la tablette propose à chaque fois trois jeux ; le premier tirage comprend le Blackjack et Petit ou grand. Les cinq autres jeux sont Carte suivante, Poker à une carte, Course hippique, Ticket à gratter et Dés sous le bol. Le tirage ne change qu’après l’achat d’un objet. Les règles et les gains s’affichent avant de miser ; se lever ou changer de page conserve la partie en cours. Sans jetons, revenez à la table pour recevoir 5 jetons de secours. En quittant le train, les parties non réglées rendent la mise payée.

- La vente montre d’abord une silhouette, une année et une phrase de présentation. Le prix d’ouverture vaut le prix de base de l’objet plus deux fois le nombre d’objets déjà acquis : après trois achats, l’objet suivant démarre à son prix de base plus 6.
- Le rival fixe son budget quand l’objet arrive : 2 jetons, plus 3 par objet déjà acquis, plus 0 à 2 jetons au hasard, plus un bonus lié à votre solde. Pour un voyageur, ce bonus vaut `log2(solde + 1)` arrondi à l’entier inférieur ; pour un collectionneur, `2 × log2(solde + 1)`. Revenir voir le même lot garde le budget et l’enchère en cours. Le rival surenchérit d’un jeton à la fois ; vous ne payez qu’en cas d’adjudication.
- Après trois lots vendus ou passés, la vente fait une pause de **3 minutes**. Des enchères répétées sur le même lot ne comptent qu’une fois. Quitter la vente, changer de langue ou avancer l’horaire conserve la pause, pendant laquelle on peut jouer, consulter le carnet ou regarder la vitrine.
- Chaque voyage offre un bon d’échange qui remplace le lot en cours par un autre objet non acquis. Il ne compte pas dans les trois lots. Un objet échangé ou passé reviendra plus tard.
- Après un achat, l’objet prend sa place fixe sur le mur de droite, avec sa fiche complète et son indice d’enquête. À l’arrivée ou après une descente anticipée, la page de statistiques ouvre le même mur avec les 12 objets ; ceux qui n’ont pas été acquis apparaissent en silhouette, avec leur nom et leur présentation.

## Objets et sources

Les douze objets correspondent au document « Notice des objets (12 pièces, révisée) » ; le numéro d’inventaire est celui de la fiche. Toutes les dates tombent entre 2006 et 2046. Les réalisations réelles ont un lien vers leur source ; 003, 004, 006 et 013 sont des archives imaginées entre 2027 et 2040, et 019 est d’origine inconnue : ces cinq-là n’ont pas de source. Le recto de chaque fiche donne les caractéristiques et la raison de l’acquisition ; le verso, un indice qui mène à une anomalie.

| N° | Année | Objet | Référence |
| --- | --- | --- | --- |
| 018 | 2007 | Barrière démontée | Frontière germano-polonaise ouverte lors de l’élargissement de Schengen. [CVCE](https://www.cvce.eu/en/obj/enlargement_of_the_schengen_area_21_december_2007-en-630560e1-7e8c-4773-93df-ffe3b5f8e960.html) |
| 005 | 2008 | Tronçon de carotte de glace | La carotte NorthGRIP, à 1 492 m, devient le repère officiel de l’Holocène. [ICS](https://stratigraphy.org/gssps/holocene) |
| 007 | 2008 | Section d’aimant supraconducteur | Dipôle principal du LHC. [CERN](https://lhc-machine-outreach.web.cern.ch/components/magnets.htm) |
| 002 | 2015 | Tube à vide de quatre kilomètres | Première détection d’ondes gravitationnelles par LIGO. [LIGO](https://www.ligo.caltech.edu/news/ligo20160211/) |
| 012 | 2017 | Panneau de la peau blanche | Panneau acoustique de l’Elbphilharmonie. [Elbphilharmonie](https://www.elbphilharmonie.de/en/mediatheque/the-acoustics-at-the-elbphilharmonie/221) |
| 001 | 2017 | Tiroir de disques | Première image d’un trou noir, observée en 2017 et publiée en 2019. [EHT](https://eventhorizontelescope.org/press-release-april-10-2019-astronomers-capture-first-image-black-hole) |
| 008 | 2024 | Rouleau jamais déroulé | Papyrus carbonisé d’Herculanum lu sans être déroulé. [Vesuvius Challenge](https://scrollprize.org/grandprize) |
| 003 | 2027 | Électrode de vingt-trois millimètres | Archive imaginée : électrode implantée, conservée après la première explantation. |
| 004 | 2031 | Panneau réflecteur hexagonal | Archive imaginée : panneau de l’antenne n° 7 de la face cachée de la Lune. |
| 013 | 2033 | Voussoir de tunnel | Archive imaginée : anneau 1180 du troisième tube sous la Manche. |
| 006 | 2040 | Boîte de Petri | Archive imaginée : deux traces de division au fond. |
| 019 | — | Boîte en bois sans étiquette | Numéro 000, provenance inconnue. |

## Les douze anomalies du carnet

Attention, solutions ci-dessous. Le train glisse ses indices dans les fiches, dans l’état étrange de certains objets et dans les annonces. Le carnet classe les anomalies par lieu — table de jeu, vente et vitrine, wagon — puis, sur une autre double page, range les annonces entendues par voyage, indices et réparations ; une même annonce n’apparaît qu’une fois. Les statistiques comptent séparément les anomalies exploitées et les réparations.

| Anomalie | Où et comment la trouver | Ce qui arrive dans l’histoire du train |
| --- | --- | --- |
| Le bordereau inversé | En haut de la table, cliquez sur les jetons et inscrivez un montant négatif à la banque | La mise est prélevée sur la caisse du croupier ; le voyageur garde la sienne. Le bordereau ne sert qu’une fois. |
| La mise tardive | Petit ou grand : dans la dernière seconde avant l’arrêt des dés (le lancer dure 2 s), changez de côté après avoir vu les points | Les dés laissent d’abord leur empreinte sur le tapis ; la mise changée après coup est quand même acceptée. |
| Le dos translucide | Au Blackjack, la carte cachée du croupier, ou au Poker à une carte, le dos de votre carte : maintenez 0,2 s ; au clavier, mettez le focus puis Entrée | La carte cachée laisse voir sa valeur sous la main. |
| La ligne mobile | Course hippique : après avoir choisi un cheval, faites glisser le drapeau d’arrivée sur un couloir ; au clavier, flèches haut/bas sur le drapeau puis Entrée | La ligne d’arrivée suit la règle ; le cheval du couloir choisi gagne. |
| La feuille détachable | Ticket à gratter : Maj + clic, ou appui long sur une case en tactile | Toute la pellicule se détache ; on voit les trois cases avant d’en choisir une. |
| Le bol figé | Dés sous le bol : appuyez sur Espace ou cliquez sur le bol avant qu’il se lève | Les dés s’arrêtent en l’air ; on compte les points avant de miser pair ou impair. |
| Le jeton voyageur | Faites glisser un jeton hors de la tablette ; la page banque propose aussi un bouton accessible au clavier | 5 % de chances de récupérer un jeton ; sinon le solde ne change pas. |
| Les paramètres modifient le solde | Pendant que l’horloge recule, cliquez dessus trois fois ; quand le papier tombe, ouvrez les réglages et changez le solde | Le train accepte un moment les comptes écrits à la main. Trois secondes après la fermeture, le champ est réparé et un jeton est offert. |
| Le bon d’échange | Utilisez à la vente le bon d’échange fourni avec le billet | Le lot en cours retourne dans la file, le comptoir note l’échange et reprend le bon. |
| La minute à rebours | Chaque minute pleine, l’horloge avance normalement pendant six secondes : cliquez alors sur l’horloge du mur de gauche et choisissez une anomalie ordinaire déjà réparée | 10 jetons la première fois, puis 20 et 30. L’anomalie resservira une fois, puis sera de nouveau réparée. |
| Le solde de 2046 | Le solde de la table affiche parfois 2046 ; cliquez sur les jetons pour vérifier | Le porte-monnaie revient au vrai solde ; la découverte entre dans le carnet. |
| La fiche 000 | Sur le mur de droite, cliquez sur la plaque de laiton SOUVENIRS au-dessus de la vitrine | La fiche n’a qu’un numéro et reste vide ; sa ligne de source est un clin d’œil vers [nuitdelinfo.com](https://www.nuitdelinfo.com/). Elle se trouve hors des douze emplacements. |

Les anomalies ordinaires de la table sont réparées après deux ou trois utilisations réussies, avec un jeton de compensation ; la partie en cours se règle normalement. Le bordereau inversé, la modification des paramètres et le bon d’échange ne servent qu’une fois. 2046 et 000 ne font qu’enregistrer la découverte.

**Moments étranges** — Sauf 2046, 000 et la modification des paramètres, les neuf autres anomalies déclenchent à leur première découverte une scène étrange de 1 à 3 secondes, qui ne bloque rien, annoncée par le carillon d’embarquement joué à l’envers : le bordereau négatif s’écrit à rebours, l’ombre du dé retombe avec un temps de retard, un œil suit la souris dans le dos d’une carte, des empreintes de sabots invisibles sortent de la tablette, la pellicule du ticket s’envole d’un bloc, tout le train se fige deux secondes, un jeton roule depuis le siège vide d’en face, l’ombre du lot échangé reste une seconde de plus et la réplique du rival se mélange, l’horloge fait un tour complet à l’envers. Avec les animations réduites, il ne reste qu’une image fixe et le son.

## Traversée, hors ligne et accessibilité

- À la 12e minute, le train entre dans le tunnel : l’entrée passe de droite à gauche devant les trois vitres et masque peu à peu le paysage. Les lumières du wagon clignotent puis s’éteignent : c’est le mode sombre. Le wagon reste dans la pénombre, le carnet et les fiches passent en couleurs sombres, la tablette reste allumée. À la 24e minute, à la sortie, la lumière revient, le paysage réapparaît dans le même sens et l’interface passe en anglais. Dans le tunnel, il y a des annonces au signal faible et des secousses, qui relancent parfois des dés encore en train de rouler. L’arrivée normale repasse en français. Les deux drapeaux du mur de gauche choisissent la langue à la main.
- En famille, on peut jouer aux sept petits jeux, chercher les anomalies du carnet, ou visiter directement depuis la page de statistiques. Pour une démonstration, trois clics sur le billet posé sur la table avancent jusqu’à dix secondes de l’arrivée.
- Images, polices, fiches, dialogues préécrits et règles sont tous contenus dans le fichier. Après une première visite en ligne mise en cache, le jeu se relance hors connexion. Seuls les liens vers les sources des fiches demandent le réseau.
- Le rival décide de suivre, d’abandonner ou de bluffer selon son budget et vos habitudes de surenchère. En ligne, si le navigateur dispose d’un modèle local, ses répliques sont reformulées avec la Prompt API ; s’il faut télécharger le modèle, la vente propose un bouton pour l’activer. Pendant la génération, avec un réseau faible, sans modèle ou hors ligne, les répliques préécrites en français et en anglais prennent le relais : la vente est complète dans tous les cas. [Chrome Prompt API](https://developer.chrome.com/docs/ai/prompt-api)
- Tab passe d’un bouton à l’autre, Entrée ou Espace active, Échap revient ou ferme. La flèche de retour de la tablette a un nom pour les lecteurs d’écran. Le carnet se feuillette avec les flèches gauche/droite, la molette ou les flèches en coin de page. Le papier du mur de gauche coupe le son ou réduit les animations ; dans ce mode, la vue passe directement au tunnel ou à la sortie et le wagon ne secoue plus. Sur mobile en portrait, un message invite à tourner l’écran.

## Contenu du dépôt et déploiement

Ce dépôt ne publie que le README et les fichiers nécessaires au site ; le code source et les ressources n’y figurent pas.

| Fichier ou dossier | Rôle |
| --- | --- |
| `release/index.html` | Le jeu : un seul fichier HTML qui embarque scripts, images, polices et sons |
| `release/404.html` | Page 404 : une machine à sous en pixel art qui affiche d’abord 4·0·4 ; tirez le levier pour la lancer, le jackpot 0·3·5 tombe au plus tard après deux échecs ; la langue suit celle du navigateur |
| `release/sw.js` | Cache hors ligne : après une première visite, on joue sans connexion |
| `.github/workflows/pages.yml` | Publie `release/` sur GitHub Pages à chaque push sur `main` |

`release/` est construit pour le sous-chemin `/train-musee/` : depuis n’importe quelle adresse invalide, la page 404 ramène au train. [Workflows GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

## Crédits

- Les quatre paysages de nuages en pixel art viennent des ciels gratuits Craftpix intégrés au prototype. [Licence Craftpix](https://craftpix.net/file-licenses/)
- Les sons de la table et de la machine à sous viennent de Raw Signal: Casino & Slots LITE de hopefulsham, libres pour les jeux, sans attribution obligatoire. [itch.io](https://hopefulsham.itch.io/)
- Les symboles, la bannière de gain et la plaque du compteur de la machine à sous viennent de l’échantillon gratuit Slot Machine Kit 32 de Mulato, utilisable commercialement, sans attribution obligatoire. [itch.io](https://mulato.itch.io/slot-machine-kit-32)
- La police BoldPixels est de YukiPixels. Le prototype l’a réduite aux caractères latins et convertie en WOFF ; le jeu et la page 404 embarquent la même police. [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- La porte, les deux drapeaux en pixel art, le carnet et les icônes de réglage reprennent les ressources du prototype fourni. Le papier des fiches vient de `UI assets pack 2 / UI books & more.png`, fourni. La vitrine, les silhouettes de la vente et les fiches partagent les mêmes dessins d’objets. Les cartes, les points des dés, les signaux sonores du wagon et les sons des moments étranges sont générés par le programme.
