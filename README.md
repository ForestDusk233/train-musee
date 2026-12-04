# Le Train-Musée

**Français** · [中文](README.zh-CN.md)

Montez à bord en 2046 pour une traversée de la Manche de 35 minutes. Vous jouez avec des jetons virtuels. Une fois le jeu mis en cache lors de votre première visite, vous pouvez remonter à bord hors connexion. Chaque fois que vous rechargez la page ou remontez dans le train, un nouveau voyage commence. [Jouer en ligne](https://forestdusk233.github.io/train-musee/)

**Visite express** — Cliquez sur la table pour vous asseoir. Sur la tablette, **Blackjack** ouvre les jeux et **Enchères** vous permet d’enchérir ou de passer. Si vous remportez un lot, levez-vous, tournez-vous à droite et cliquez sur l’objet dans la vitrine pour lire sa fiche. Les drapeaux du mur de gauche permettent de choisir le français ou l’anglais. À l’arrivée, cliquez sur **Visiter les 12 objets** dans le bilan du voyage pour découvrir toute la collection, même si vous n’avez pas joué.

## Réglages du jury

Avant le départ ou pendant le voyage, tapez **↑ ↑ ↓ ↓ ← → ← → B A**. Une clé à molette apparaît en bas à droite. Cliquez dessus ou sélectionnez-la au clavier et appuyez sur Entrée. Vous pouvez modifier votre solde de jetons, régler le temps de trajet restant (de 00:00 à 35:00), choisir la vitesse **×1, ×2, ×5, ×10, ×30 ou ×60**, ou cocher **Débloquer toute la collection**. Cliquez sur **Valider** pour appliquer vos choix. **Annuler** ou la touche Échap permet de les abandonner.

Ouvrir le panneau met en pause le trajet et le compte à rebours entre deux ventes. La vitesse choisie s’applique aux deux. À ×60, les trois minutes d’attente aux enchères durent trois secondes réelles. Modifier le temps de trajet met à jour le tronçon parcouru et l’horloge du wagon. Le délai des enchères reprend là où il en était. Pendant le trajet, régler le temps restant sur 00:00 déclenche l’arrivée normale. Débloquer la collection révèle aussitôt les douze objets et leurs indices dans la vitrine de droite. La salle des ventes indique alors que la collection est complète. Les réglages du jury sont exclus des statistiques de l’enquête et reprennent leurs valeurs par défaut au prochain embarquement.

## Table de jeu et enchères

Vous montez à bord avec 30 jetons. L’entrée **Blackjack** de la tablette propose trois jeux à la fois. Le premier tirage comprend toujours *Blackjack* et *Petit ou grand*. Les cinq autres jeux sont *Carte suivante*, *Poker à une carte*, *Course hippique*, *Ticket à gratter* et *Dés sous le bol*. Un nouveau tirage a lieu après chaque achat aux enchères. Vous pouvez consulter les règles et les gains possibles avant de miser. Si vous vous levez ou changez de page, la partie reste en cours. Si vous perdez tous vos jetons, revenez à la table pour en recevoir 5. Si vous quittez le train avant la fin d’une manche, vous récupérez les jetons que vous avez effectivement misés.

- Au début de la vente, vous voyez la silhouette de l’objet, son année et une phrase de présentation. La mise à prix augmente de 2 jetons par objet que vous possédez déjà. Après trois achats, la mise à prix du lot suivant dépasse donc de 6 jetons son prix de base.
- Votre adversaire fixe son budget à la présentation du lot. Il part de 2 jetons, ajoute 3 jetons par objet de votre collection, puis un montant aléatoire de 0 à 2 jetons et un bonus lié à votre solde. Ce bonus vaut `log2(solde + 1)` pour un voyageur et `2 × log2(solde + 1)` pour un collectionneur. Dans les deux cas, on arrondit le résultat à l’entier inférieur. Si vous revenez sur le même lot, le budget et l’enchère en cours sont conservés. Votre adversaire surenchérit d’un jeton à la fois. Vous ne payez que si vous remportez le lot.
- Après trois lots adjugés ou passés, les enchères marquent une pause de **3 minutes**. Plusieurs offres sur un même lot ne comptent qu’une fois. Vous pouvez quitter la vente, changer de langue ou avancer le trajet à l’aide du billet sans réinitialiser ce délai. En attendant, vous pouvez jouer, lire le carnet ou visiter la vitrine.
- Chaque voyage donne droit à un bon d’échange. Il remplace le lot en cours par un autre objet qui manque à votre collection. Cet échange ne compte pas parmi les trois lots. Un objet écarté ou échangé pourra revenir plus tard.
- Après un achat, cliquez sur l’objet à son emplacement sur le mur de droite pour lire sa fiche complète et son indice d’enquête. À l’arrivée ou après une descente anticipée, le bilan du voyage donne accès aux 12 objets dans cette même vitrine. Les objets qui manquent à votre collection apparaissent en silhouette, avec leur nom et leur présentation.

## Objets et sources

Les douze objets reprennent ceux de la notice révisée de la collection. Chaque fiche porte le numéro d’inventaire de l’objet. Les dates indiquées se situent entre 2006 et 2046. Les fiches des réalisations historiques renvoient à leurs sources. Les pièces 003, 004, 006 et 013 proviennent d’archives fictives datées de 2027 à 2040. La pièce 019 est de provenance inconnue. Ces cinq fiches ne citent aucune source. Au recto de chaque fiche figurent les caractéristiques de l’objet et la raison de son acquisition. Le verso donne un indice pour découvrir une anomalie.

| N° | Année | Objet | Référence |
| --- | --- | --- | --- |
| 018 | 2007 | Barrière démontée | Frontière germano-polonaise ouverte lors de l’élargissement de Schengen. [CVCE](https://www.cvce.eu/en/obj/enlargement_of_the_schengen_area_21_december_2007-en-630560e1-7e8c-4773-93df-ffe3b5f8e960.html) |
| 005 | 2008 | Tronçon de carotte de glace | Dans la carotte NorthGRIP, une couche située à 1 492 m de profondeur marque officiellement le début de l’Holocène. [ICS](https://stratigraphy.org/gssps/holocene) |
| 007 | 2008 | Section d’aimant supraconducteur | Dipôle principal du LHC. [CERN](https://lhc-machine-outreach.web.cern.ch/components/magnets.htm) |
| 002 | 2015 | Tube à vide de quatre kilomètres | Première détection d’ondes gravitationnelles par LIGO. [LIGO](https://www.ligo.caltech.edu/news/ligo20160211/) |
| 012 | 2017 | Panneau de la peau blanche | Panneau acoustique de l’Elbphilharmonie. [Elbphilharmonie](https://www.elbphilharmonie.de/en/mediatheque/the-acoustics-at-the-elbphilharmonie/221) |
| 001 | 2017 | Tiroir de disques | Première image d’un trou noir, observée en 2017 et publiée en 2019. [EHT](https://eventhorizontelescope.org/press-release-april-10-2019-astronomers-capture-first-image-black-hole) |
| 008 | 2024 | Rouleau jamais déroulé | Papyrus carbonisé d’Herculanum lu sans être déroulé. [Vesuvius Challenge](https://scrollprize.org/grandprize) |
| 003 | 2027 | Électrode de vingt-trois millimètres | Selon l’archive fictive, cette électrode implantée a été conservée après son premier retrait. |
| 004 | 2031 | Panneau réflecteur hexagonal | Dans cette archive fictive, le panneau provient de l’antenne n° 7, sur la face cachée de la Lune. |
| 013 | 2033 | Voussoir de tunnel | L’archive fictive situe ce voussoir dans l’anneau 1180 du troisième tube sous la Manche. |
| 006 | 2040 | Boîte de Petri | L’archive fictive décrit deux traces de division cellulaire au fond de la boîte. |
| 019 | — | Boîte en bois sans étiquette | Numéro 000, provenance inconnue. |

## Les douze anomalies du carnet

**Cette section révèle les solutions de l’enquête.** Vous trouverez des indices sur les fiches, en observant des objets au comportement étrange et en écoutant les annonces. Le carnet regroupe d’abord les anomalies par lieu (table de jeu, vente et vitrine, wagon). Une nouvelle double page ouvre la partie consacrée aux annonces entendues, classées par thème (voyage, consignes et réparations). Chaque annonce n’y figure qu’une fois. Le bilan compte séparément les utilisations réussies d’une anomalie et les réparations effectuées.

| Anomalie | Où et comment la trouver | Ce qui arrive dans l’histoire du train |
| --- | --- | --- |
| Le bordereau inversé | Cliquez sur les jetons en haut de la table et saisissez un montant négatif sur le bordereau. | Le croupier paie la mise sur sa propre caisse et vous gardez vos jetons. Le bordereau ne sert qu’une fois. |
| La mise tardive | Dans *Petit ou grand*, le lancer dure deux secondes. Pendant la dernière seconde, regardez les points et changez de côté. | Les dés ont déjà laissé leur empreinte sur le tapis. La table accepte pourtant votre nouvelle mise. |
| Le dos translucide | Maintenez la carte cachée du croupier au *Blackjack*, ou le dos de votre propre carte au *Poker à une carte*, pendant 0,2 seconde. Au clavier, sélectionnez la carte et appuyez sur Entrée. | Sous votre main, la valeur de la carte apparaît par transparence. |
| La ligne mobile | Dans *Course hippique*, choisissez un cheval et faites glisser le drapeau d’arrivée sur un couloir. Au clavier, sélectionnez le drapeau, choisissez le couloir avec les flèches haut et bas, puis appuyez sur Entrée. | La ligne d’arrivée suit la règle graduée. Le cheval du couloir choisi gagne. |
| La feuille détachable | Dans *Ticket à gratter*, maintenez Maj en cliquant sur une case. Sur écran tactile, faites un appui long. | La pellicule se détache d’un seul tenant. Vous voyez le résultat des trois cases avant de choisir celle à encaisser. |
| Le bol figé | Dans *Dés sous le bol*, appuyez sur Espace ou cliquez sur le bol avant qu’il se soulève. | Les dés se figent sous le bol. Vous pouvez compter les points avant de miser sur pair ou impair. |
| Le jeton voyageur | Faites glisser un jeton hors de la tablette. La page de la banque propose aussi un bouton utilisable au clavier pour le ramasser. | Vous avez 5 % de chances de récupérer un jeton. Si vous ne le ramassez pas, votre solde reste le même. |
| Les paramètres modifient le solde | Cliquez trois fois sur l’horloge pendant qu’elle tourne à l’envers. Quand le papier tombe, ouvrez les paramètres et modifiez le solde. | Le train accepte un temps les comptes écrits à la main. Trois secondes après la fermeture du panneau, le champ est réparé et vous recevez un jeton. |
| Le bon d’échange | Pendant une vente, utilisez le bon fourni avec votre billet. | Le lot en cours retourne dans la file d’attente. Le comptoir enregistre l’échange et reprend le bon. |
| La minute à rebours | Au début de chaque minute, l’horloge tourne six secondes dans le sens habituel. Cliquez alors sur l’horloge du mur de gauche et choisissez une anomalie ordinaire déjà réparée. | Il vous en coûte 10 jetons la première fois, puis 20 et enfin 30. Vous pouvez réutiliser l’anomalie une fois avant sa prochaine réparation. |
| Le solde de 2046 | Le solde de la table affiche parfois 2046. Cliquez sur les jetons pour le vérifier. | Le solde réel réapparaît et la découverte est consignée dans le carnet. |
| La fiche 000 | Sur le mur de droite, cliquez sur la plaque en laiton SOUVENIRS au-dessus de la vitrine. | Cette fiche se trouve en dehors des douze emplacements. Elle ne porte qu’un numéro. Le lien à la rubrique des sources est un clin d’œil à la [Nuit de l’Info](https://www.nuitdelinfo.com/). |

Après deux ou trois utilisations réussies d’une anomalie ordinaire de la table, le train la répare et vous verse un jeton de compensation. La manche en cours se termine normalement. Le bordereau inversé, la modification du solde dans les paramètres et le bon d’échange ne servent qu’une fois. Les anomalies 2046 et 000 donnent uniquement lieu à une entrée dans le carnet.

**Moments étranges** — Neuf anomalies donnent lieu à une courte scène lors de leur première découverte. Seuls 2046, 000 et le changement de solde dans les paramètres font exception. Le carillon d’embarquement retentit à l’envers. La scène dure de 1 à 3 secondes et vous gardez la main.

Le bordereau s’écrit à rebours. L’ombre d’un dé retombe un temps après lui. Un œil au dos d’une carte suit le pointeur. Des traces de sabots sortent de la tablette sans qu’on voie de cheval. La pellicule d’un ticket s’envole d’un bloc. Le train entier se fige deux secondes. Un jeton roule depuis le siège vide d’en face. Quand un lot est échangé, son ombre reste une seconde de trop et le rival s’emmêle dans ses répliques. L’horloge murale fait un tour complet à l’envers. Si vous réduisez les animations, chaque scène se limite à une image fixe et au son.

## Traversée, hors ligne et accessibilité

- À la 12e minute, le train entre dans le tunnel. L’obscurité gagne les trois vitres de droite à gauche et masque peu à peu le paysage. Les lampes clignotent puis s’éteignent. Le wagon reste dans la pénombre, le carnet et les fiches passent en mode sombre et la tablette reste allumée. À la 24e minute, les lampes se rallument, le paysage réapparaît dans le même sens et l’interface passe en anglais. Dans le tunnel, le signal radio faiblit et les secousses relancent parfois les dés encore en mouvement. À l’arrivée au terminus, l’interface repasse en français. Vous pouvez aussi choisir l’une des deux langues à l’aide des drapeaux du mur de gauche.
- En famille, vous pouvez jouer aux sept mini-jeux, enquêter sur les anomalies ou accéder directement à la vitrine depuis le bilan du voyage. Pour une démonstration, cliquez trois fois sur le billet posé sur la table. Le train se retrouve à dix secondes du terminus.
- Le fichier de jeu contient les images, les polices, les fiches, les dialogues préécrits et les règles. Une fois la version en ligne mise en cache, vous pouvez y rejouer hors connexion. Les liens vers les sources historiques des fiches nécessitent une connexion.
- Votre adversaire choisit de surenchérir, de se retirer ou de bluffer selon son budget et votre façon d’enchérir. En ligne, si le navigateur dispose d’un modèle local, la Prompt API reformule ses répliques. Si le modèle doit être téléchargé, un bouton dans la salle des ventes permet de l’activer. Pendant la génération, si le réseau est faible, si aucun modèle n’est disponible ou si vous jouez hors connexion, les répliques préécrites en français et en anglais prennent immédiatement le relais. Les enchères restent jouables dans tous les cas. [Documentation de la Prompt API de Chrome](https://developer.chrome.com/docs/ai/prompt-api)
- Utilisez Tab pour passer d’un bouton à l’autre, Entrée ou Espace pour l’activer et Échap pour revenir en arrière ou fermer le panneau. La flèche de retour de la tablette possède un libellé pour les lecteurs d’écran. Pour feuilleter le carnet, utilisez les flèches gauche et droite du clavier, la molette ou les flèches aux coins des pages. Le papier du mur de gauche permet de couper le son ou de réduire les animations. Avec les animations réduites, le paysage passe directement à la vue du tunnel ou de sa sortie et le wagon cesse de tressauter. Sur téléphone en mode portrait, un message invite à tourner l’écran.

## Contenu du dépôt et déploiement

Ce dépôt contient la documentation et les fichiers nécessaires à la publication du site. Le code source et les fichiers de travail des ressources sont conservés séparément.

| Fichier ou dossier | Rôle |
| --- | --- |
| `release/index.html` | Le jeu complet, avec ses scripts, images, polices et sons intégrés dans un seul fichier HTML. |
| `release/404.html` | Une machine à sous en pixel art affiche d’abord 4·0·4. Tirez le levier pour jouer. Le jackpot 0·3·5 tombe au plus tard au troisième essai. La page utilise la langue du navigateur. |
| `release/sw.js` | Le cache qui permet de rejouer hors connexion après une première visite en ligne. |
| `.github/workflows/pages.yml` | Publie `release/` sur GitHub Pages à chaque push sur `main` |

Le contenu de `release/` est prévu pour le chemin `/train-musee/`. Quelle que soit l’adresse introuvable, la page 404 permet de revenir au train. [Documentation des workflows GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

## Crédits

- Les quatre paysages de nuages en pixel art viennent des ciels gratuits Craftpix intégrés au prototype. [Licence Craftpix](https://craftpix.net/file-licenses/)
- Les sons de la table de jeu et de la machine à sous de la page 404 viennent de *Raw Signal: Casino & Slots LITE*, de hopefulsham. Leur utilisation dans un jeu est gratuite et l’attribution facultative. [hopefulsham sur itch.io](https://hopefulsham.itch.io/)
- Les symboles, la bannière de gain et la plaque du compteur de la machine à sous viennent de l’échantillon gratuit *Slot Machine Kit 32* de Mulato. Celui-ci autorise l’usage commercial et l’attribution est facultative. [Slot Machine Kit 32 sur itch.io](https://mulato.itch.io/slot-machine-kit-32)
- YukiPixels a créé la police BoldPixels. Le prototype en utilise un sous-ensemble de caractères latins, converti au format WOFF. Le jeu et la page 404 intègrent la même police. [Licence CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- La porte, les deux drapeaux en pixel art, le carnet et les icônes des paramètres reprennent les ressources du prototype fourni. Le papier des fiches provient de la planche `UI assets pack 2 / UI books & more.png`. La vitrine, les silhouettes des enchères et les fiches utilisent les mêmes dessins d’objets. Le jeu génère les faces des cartes, les points des dés, les signaux sonores du wagon et les sons des moments étranges.
