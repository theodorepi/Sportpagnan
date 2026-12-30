# Sportpagnan

PWA de suivi sportif : muscu, calisthénie, préparation physique, et les sports choisis au premier lancement (club, course, vélo, etc.). Sans compte, sans serveur, utilisable hors ligne. Les données restent dans le navigateur (`localStorage`, clé `elan.v1`).

- `js/exos.js` : bibliothèque d'exercices, séances modèles, figures. Ne pas renommer un exercice sans garder son identifiant.
- `js/logic.js` : calculs (records, 1RM, enchaînement des séries).
- `js/store.js` : état et sauvegarde. `js/app.js` : écrans. `js/charts.js` : graphiques.

## Charte : carnet de terrain

- Sombre uniquement. Titres et grands chiffres en Newsreader, le reste en Instrument Sans (`fonts/`, licence OFL). Les couleurs sont dans `:root` de `style.css`.
- L'espace sépare les parties, pas des traits. Un fond `--sf` est gardé pour l'essentiel : la séance du jour, la série en cours, les séances à lancer. Pas d'ombre ni de contour. Peu de texte par écran, et des colonnes ou des grilles plutôt que des lignes empilées. `--blue` est réservé aux boutons et à ce qui est fait ou battu.
- `js/sols.js` dessine le sol de chaque sport (`chip(id)`) et donne sa teinte dans les graphiques. Un nouveau sport de `js/sports.js` doit y avoir le sien, un test le vérifie. `barre` dessine la barre et ses disques pendant une séance.

Lancer : `npx http-server`. Tester : `npm test`. Après chaque modification : `npm run build`, qui régénère `sw.js`. Mise en ligne : servir ce dossier tel quel en HTTPS.

## Trois onglets

- **Aujourd'hui** (`vHome`) ne montre que la journée : ressenti en un appui, séance du jour, le reste du jour, la suite. Un seul message à la fois, choisi par `homeBar` du plus au moins urgent. Ne pas y remettre de bilan, d'objectif ou de statistique.
- **Activité** réunit le calendrier (`#planning`), les séances (`#seances`), les programmes (`#programmes`) et tous les exercices (`#exos`), rangés par zone avec leur démonstration 3D. Les figures s'ouvrent depuis les exercices.
- **Progrès** : le temps, la semaine, puis quatre cases (`doors`) vers `#forme`, `#muscles`, `#records` et `#corps`, et `#objectifs` pour les objectifs et les défis.
- Les adresses d'avant (`#planning`, `#seances`, `#profil`…) restent valables : des raccourcis et des liens envoyés les utilisent.
- `js/ordre.js` donne l’ordre des sports, le même partout (`rang` dans `js/app.js`) : activités des huit dernières semaines, au départ les sports choisis puis la muscu. Il ne change que le lundi, et seulement avec deux activités d’écart. Les couleurs des graphiques n’en dépendent pas. Dans le bouton +, les séances types proposées sont celles qui se font seul (`seul` dans `js/propose.js`). Tant qu’aucune muscu n’est notée ni créée (`sansGym`), elle quitte Progrès et Records, et ne complète le + que pour un sport d’équipe.

## Noms anglais et circuits

- `js/en.js` donne le nom anglais de chaque exercice (`identifiant|nom affiché / autres appellations`). Tout nouvel exercice de `js/exos.js` doit y avoir sa ligne, un test le vérifie.
- Une séance avec un champ `circ` (`m`, `rounds`, `on`, `off`, `pause`) se lance comme un circuit chronométré. Le calcul des étapes est dans `circSteps` (`js/logic.js`).
- Une séance classique peut avoir un `fin` (`circ` et `items`) : un circuit lancé après les séries. Dans un bilan, ses exercices portent `c: 1`.
- `r` sur une série est la marge notée (0 à 3, 3 voulant dire 3 ou plus). `suggest` et `suggestNow` en tirent la charge conseillée, `goalState` suit les objectifs.

## Recherche d'un exercice

`js/recherche.js` sert partout où on choisit un exercice (bibliothèque, onglet Séances, ajout, remplacement, objectif, défi). `DIT` donne les autres noms entendus à la salle, `ABR` les abréviations, `SENS` les mots de même sens (saut, jump), `ABSENT` les mouvements que la bibliothèque n'a pas et ce qui s'en rapproche. À égalité : déjà fait ou favori, puis courant (`TOP`, `SUITE`), puis alphabet. `tests/recherches.txt` garde plus de 500 recherches avec le résultat attendu dans les trois premiers : y ajouter toute recherche ratée. Ce fichier a servi au réglage, il ne mesure donc rien : pour mesurer, en écrire de nouvelles sans regarder le code (8 sur 10 du premier coup en décembre 2026). Un nouvel exercice courant doit entrer dans `SUITE`.

## Reprise après une coupure

- `js/reprise.js` : après 4 semaines sans un exercice, la séance propose de repartir plus bas (10 % de moins, puis 15 % dès 8 semaines, 20 % dès 16, 30 % après un an), au lieu de monter. Un appui accepte ou garde l'ancienne charge, et ce choix vaut pour les autres exercices laissés de côté. La séance suivante propose de revenir à la charge d'avant, par étapes après une longue coupure. Entre 3 et 4 semaines, la charge reste la même et l'appli ne propose pas de monter. En dessous, rien ne change : des vacances ne sont pas une coupure.
- Sources : pas de baisse mesurable de la force après 14 jours (Hortobágyi et coll., 1993, PMID 8371654) ; elle tient jusqu'à 3 semaines puis baisse plus vite, 14,5 % de moins pour des arrêts de 7 semaines en moyenne chez des joueurs de haut niveau (McMaster et coll., 2013, doi 10.1007/s40279-013-0031-3) ; la baisse grandit avec la durée et touche davantage les séries longues et les plus de 65 ans (Bosquet et coll., 2013, doi 10.1111/sms.12047) ; ce qui est perdu en 10 semaines revient vite (Halonen et coll., 2024, doi 10.1111/sms.14739).
- Choix de l'appli, non prouvés : le début à 4 semaines, les paliers, la baisse doublée sur les répétitions et les secondes. Si les mêmes muscles ont travaillé avec d'autres exercices depuis moins de 14 jours, rien avant 8 semaines, puis 10 % au plus. Avec une gêne signalée sur la zone : un palier de plus, et pas de remontée proposée. Pas de message pour la mobilité, les sauts, les chronos et les circuits.

## Sports et sorties

- `js/sports.js` liste les sports. `k` vaut `club` (matchs, saison), `dist` (distance) ou `temps`. Un événement sans `sp` est du volley : c'est le format d'avant le choix des sports, ne pas le changer.
- `js/sorties.js` lit GPX, TCX, FIT, le CSV de Garmin et l'archive ZIP de Strava, entièrement sur l'appareil.
- `js/cardio.js` résume la fréquence cardiaque (moyenne, maximum, courbe, zones) et `js/voix.js` lit les étapes avec la synthèse vocale du téléphone.
- `js/annonces.js` lit les mêmes phrases avec des morceaux enregistrés (`voix/`), écran verrouillé ou sans synthèse vocale. Après un ajout d’exercice ou de texte : `node tools/voix/mots.mjs mots.txt`, puis `tools/voix/enregistrer.py` (mode d’emploi en tête). Voix : Piper `fr_FR-siwis-medium`, données SIWIS (Université d’Édimbourg), CC-BY 4.0.
- `js/plans.js` contient la logique des programmes créés par la personne : semaine type, progression, semaines modifiées, passage au planning.
- `js/programmes.js` contient trois programmes de test (5 km débutant, force, muscle) avec leurs sources. Phase de test : résultats non garantis, non relus par un coach.
- `js/traces.js` réduit le parcours et les altitudes à moins d'un kilo-octet par sortie (`tr`, `el`), les dessine, et cache les abords du départ et de l'arrivée sur les images partagées.
- Le menu « Partager » d'Android envoie un POST à `./partage`, traité par `sw.js`, qui met le contenu de côté dans le cache `partage-sportpagnan`.

## Séance à deux

- `js/a-deux.js` (règles) et `js/a-deux-ui.js` (écrans) : deux personnes, un téléphone, chacun son tour sur une séance de muscu. Dans `S.live`, `sets` contient les séries de la personne à l’écran, `p` celles de l’autre, et `w` dit à qui sont `sets` : l’écran normal, le mode géant et la voix n’ont presque rien à savoir. Un code qui lit les séries de l’historique pendant une séance passe par `logs()`, pas par `S.logs`.
- Les séries du partenaire ne vont que dans `S.duos`, jamais dans `S.logs` : aucun calcul ne doit lire `S.duos`. `finish` appelle `moi` (remet les miennes) puis `garde` (range les siennes).
- Pas de chrono de repos quand la main passe : le temps depuis sa dernière série s’affiche sous le prénom. Le vrai repos revient quand une personne finit seule. L’enchaînement automatique est coupé à deux, et les circuits se font sans tour.
- Ses séries partent dans un lien `#ajout-…` de type `l`, contrôlé par `recu`. Avant de réunir deux fenêtres, `join` remet mes séries dans `sets` des deux côtés (`plat`), puis chacune à sa place (`place`). L’identifiant est celui de ma séance : ouvert sur mon téléphone, le lien ne peut pas les mettre dans mon journal.

## Séances des autres sports

`js/ateliers.js` contient les étapes proposées pour chaque sport (stations, coups, éducatifs) et les valeurs suggérées. `js/seances.js` contient les types de séances par sport (`TYPES`), l'éditeur d'étapes s'appuie sur `S.seqs`, et la séance guidée en cours est dans `S.run`.

`vTpl` (muscu) et `vSeq` (autres sports) sont à la fois la fiche et l’éditeur d’une séance : tout s’enregistre au fur et à mesure et « Commencer » reste en bas. Ne pas remettre d’écran de modification à part. `edit-…` et `modif-…` restent acceptées pour les anciennes adresses. Le bouton + (`addSheet`) est une seule feuille : commencer une séance, ou noter ce qui est fait. Prévoir se fait dans le calendrier.

`js/geant.js` est le mode géant (`#live-geant`, `#guide-geant`) : `vue` dit quoi montrer selon l’état de la séance, et le bouton appelle les actions de l’écran normal. Tout nouvel état d’une séance doit y avoir son affichage ; `null` rend la main à l’écran normal. Valider demande un appui tenu, et le bouton ignore les appuis pendant une seconde quand il change de rôle.

## Photos, partage et bilans

- `js/photos.js` range les photos dans IndexedDB (base `sportpagnan`). Une séance ou un événement ne garde que leurs identifiants dans `ph`. La sauvegarde les ajoute dans un champ `photos`, retiré à la restauration. Celles qui ne servent plus sont effacées au démarrage suivant.
- `js/partage.js` fabrique les liens de séance (`#ajout-…`, contenu dans l'adresse après le `#`) et les images. `unpack` valide tout ce qui vient d'un lien : ne rien ajouter au format sans l'y contrôler. Un programme (`packPlan`) est compressé, son code commence par `z1` et passe par `open` avant `unpack`.
- `ef` sur un exercice de séance ou de journal décrit le type d'effort et le tempo (voir `EFFORTS` dans `js/logic.js`). `varOf` met l'isométrique et l'excentrique à part de l'historique habituel.
- `js/fin.js` dessine l'écran de fin (`#fin-l-…` pour la muscu et les circuits, `#fin-e-…` pour les séances guidées). La séance est déjà enregistrée quand il s'affiche : ne rien y rendre obligatoire. L'animation ne joue qu'une fois et respecte `prefers-reduced-motion`.
- `js/garder.js` propose sur l’écran de fin de garder dans la séance type ce qui a changé en route : exercice remplacé ou en plus, nombre de séries, superset créé ou séparé (`sep`). `org` sur un exercice en cours est son rang dans la séance type, `gn` dit qu’une gêne l’a changé, et `S.garde` ne garde que la dernière proposition. Rien n’est proposé pour une séance de programme, une version raccourcie de « Propose-moi », une séance écourtée, ou dont seul l’ordre a bougé. La ligne est entre les records, limités à deux dans ce cas, et le ressenti.
- `js/bilans.js` calcule les bilans, les objectifs réguliers (`S.obj`), les records par sport, les semaines d'affilée et le signal de fatigue.
- `js/records.js` calcule l’histoire de chaque record (une marche par jour où il a été battu), choisit ceux montrés en grand (`phares` : travaillés en ce moment et battus il y a peu, une discipline à la fois) et la prochaine marche (`marche`). Aucun accès à l’écran. `js/records-ui.js` dessine `#records` et `#records-<id>` : `x.` exercice, `l.` son lest, `s.sport.` record d’un sport, `t.` test. La prochaine marche disparaît quand une gêne touche l’exercice ou le sport, et n’existe pas pour une durée ou une semaine. L’escalier partagé est le champ `pas` du style Dessin (`escalier` dans `js/images.js`) : le chiffre en très grand, les marches aussi hautes que le texte le permet. Un nouveau sol presque noir s'ajoute à `SOMBRE`, qui l'éclaircit pour que les marches se voient.
- `js/forme.js` calcule la forme et la fatigue (`shape`), la répartition facile et intense (`balance`), les temps estimés en course (`races`) et le conseil du jour (`ready`), avec leurs sources dans `SOURCES`. Aucun accès à l'écran : à réutiliser tel quel. Tout renvoie `null` quand les données manquent. `js/forme-ui.js` dessine la page `#forme`. Les réponses du jour sont dans `S.mat` : `g` est la réponse en un mot de l'accueil, les trois questions détaillées passent devant.
- `js/retro.js` choisit les images de la rétrospective d'une année et leurs chiffres, `js/retro-images.js` les dessine, `js/retro-ui.js` les affiche (`#retro-2026`). Une image n'existe que si les données le justifient. Jamais de santé, de noms d'activités ni de lieux ; parcours et photos seulement sur demande (`S.set.rtr`, `S.set.rph`). La carte est sur l'accueil du 20 décembre au 31 janvier, et toute l'année dans le bilan annuel.
- `js/fond.js` émet, écran verrouillé, un signal inaudible (25 Hz, -67 dB, juste au-dessus du seuil de silence de Chrome) pour rester actif pendant un chrono ; silence complet écran allumé en mode `mix` (`S.set.bg` : `mix`, `solo`, `off`), et `js/tic.js` donne le rythme depuis un worker. Non garanti : dépend du téléphone.
- `js/copies.js` garde des copies de l'état dans IndexedDB (`sportpagnan-copies`). `sw.js` n'accepte une version que si l'empreinte de chaque fichier est bonne, puis attend le message `maj`, envoyé par `majApply` hors séance et après une copie.
- `js/drive.js` (échanges avec Google) et `js/drive-ui.js` (écrans) sauvegardent dans le dossier caché de l'appli sur Google Drive, accès `drive.appdata` seul. Tout dort tant que `ID_CLIENT` est vide. Pour activer : y mettre l'identifiant OAuth « Web application » (redirection autorisée : l'adresse exacte de l'appli, barre finale comprise), retirer les marques `<!--DRIVE` et `DRIVE-->` de `aide.html` et `legal.html`, corriger dans `legal.html` et sur l'écran d'accueil les phrases qui disent que tout reste sur le téléphone. Un test vérifie que les deux vont ensemble. Chaque appareil écrit ses propres fichiers. L'autorisation dure une heure et se renouvelle par redirection : Google impose un serveur pour faire mieux. Non essayé avec le vrai Google, ni sur iPhone.
- `js/montre.js` écrit une séance au format FIT « workout ». Vérifié avec le SDK officiel de Garmin, pas sur une montre.
- `js/veille.js` repère une séance chargée en jambes la veille ou le jour d’une rencontre (match, combat, course) et propose le meilleur jour libre à trois jours près. Muscu : `heavyLegs`. Autres sports : seulement les types listés dans `DUR` (côtes, sprints, sauts). Ses lignes se montrent en planifiant, au calendrier, à l’accueil et sous la séance du jour, jamais sans conflit. À l’accueil, une alerte pour aujourd’hui ou demain passe avant les séances à confirmer, et remplace tout autre message quand elle est déjà sous la séance du jour. `vm` sur une séance prévue est la date de la rencontre pour laquelle la personne a choisi de la laisser là, avec « Laisser » ou en planifiant malgré l’avertissement : l’accueil n’en parle plus, le calendrier le garde en gris. La fiche de la rencontre montre aussi la séance qui la gêne, utile quand le match est ajouté ou importé après.
- `js/agenda.js` ajoute une séance à l'agenda à la main : lien Google Agenda prérempli (sans rappel, le lien ne le permet pas de façon fiable) et fichier .ics avec rappel. `h` sur une entrée de `S.plan` est son heure, `ag` la date et l'heure du dernier ajout à la main.
- `js/agenda-sync.js` tient à jour un agenda « Sportpagnan » dans Google Agenda, accès `calendar.app.created` seul, sens unique, 60 jours à l'avance. Il partage `CLIENT` et la connexion de `js/drive.js`, et dort avec. Pour activer, en plus de la marche à suivre de Drive : activer l'API Google Calendar dans le projet Google et ajouter cet accès à l'écran d'autorisation. Non essayé avec le vrai Google.
- `js/compets.js` décrit les compétitions : duel (adversaire, score) ou épreuve (nom, classement, résultat). `g` dans `js/sports.js` donne le nom de la rencontre, obligatoire pour tout sport.
- `js/course.js` calcule tout ce qui touche à une épreuve de distance : temps visé (`e.but`, `{ t, km }`, ou un temps lu dans l’ancien texte `e.aim`), allure, estimation du jour, passages, écart après la course, prochaine épreuve. L’estimation est une fourchette (`de`, `a`), et seulement un minimum quand la sortie de départ n’était pas à fond. Le résultat d’une course se note sans temps prérempli : le temps visé ne doit jamais passer pour le vrai. Aucun accès à l’écran. Pas d’allure en trail, VTT, ski, randonnée ni triathlon, et pas d’estimation hors running. `js/course-ui.js` contient la fiche, le formulaire et ce que montre l’accueil. Les étapes nommées « Allure course » ou « Allure objectif » reprennent l’allure de la prochaine course du même sport.
- `js/prepa.js` calcule « Me préparer » : le plan d’une course à pied (5 km, 10 km, semi, marathon) à partir des quatre dernières semaines vraiment courues, ou le refus et ce qui est possible à la place. `js/prepa-ui.js` contient l’aperçu et la page du plan. Le plan est un programme de `js/plans.js` avec `co` (`{ e, d, km, j }` : course, date, distance, jours choisis). Une course ne se décale pas : « Refaire la semaine » y est remplacé par « Recalculer jusqu’à la course ». Règles tenues par `tests/prepa.test.js` sur plus de 60 000 combinaisons : aucune sortie de plus de 10 % au-dessus de la plus longue du mois (doi 10.1136/bjsports-2024-109380), hausse de 8 % par semaine avec une semaine légère sur quatre (choix de l’appli : l’étude doi 10.1177/0363546507307505 n’a pas trouvé d’effet de la règle des 10 %), allègement de 1 à 3 semaines (doi 10.1371/journal.pone.0282838 et 10.3389/fspor.2021.735220), environ 80 % facile (doi 10.1123/ijspp.2012-0350), marathon seulement si 40 km par semaine et une sortie de 25 km sont atteignables (doi 10.1111/sms.13725). Avant un marathon, jamais deux sorties de 25 km deux semaines de suite. Les deux premières semaines, moins de vitesse. À trois semaines d’un 10 km ou d’un semi, un plan seulement si la sortie longue est déjà là. Les phrases « D’où ça vient » ont été comparées aux résumés des études : les relire avant d’y toucher. En test, non relu par un coach. Ne jamais y promettre un temps ni l’absence de blessure.
- `js/defis.js` contient les défis entre amis (`S.defis`). Un seul type de lien (`#defi-…`) sert d'invitation et de résultat ; à l'ouverture, le résultat le plus récent de chacun est gardé, le sien n'est jamais remplacé par un lien. Tout nouveau champ doit être contrôlé dans `fromLink`. Un défi est calculé avec les activités, ou noté à la main (`byHand`) : `done` (le premier qui le fait), `days` (jours cochés dans `dj`, gardés hors du lien) et `free` (nombre ou temps). `to` vide veut dire sans fin.
- `js/express.js` : « C’est fait » enregistre tout de suite une séance prévue (`ok`), sans formulaire, puis la même ligne propose le ressenti et « Annuler ». Avant l’heure prévue, le formulaire s’ouvre (`tropTot`). « Pas encore faite », dans la fiche, rattrape une erreur vue plus tard. Les rencontres et les sorties avec distance gardent leur formulaire (`rapide`). Il gère aussi les séances oubliées depuis deux semaines (« À confirmer » : sur l’accueil, un oubli de plus de deux jours passe après les autres messages) et l’ordre de la page Saison (`couper`). Retirer un cours passe toujours par `evSans`, pour que la saison ne le remette pas.
- `js/tete.js` dessine le haut d’une page ouverte par un lien (sol du sport, petite ligne, titre).
- `js/recu.js` (règles, textes d’envoi) et `js/recu-ui.js` (écrans) gèrent ce qu’un ami envoie. Accepter un lien vaut premier lancement : ses sports s’ajoutent, sans questionnaire. `S.rc` garde vingt liens acceptés avec leur empreinte : le même lien rouvert ne crée pas de double, et ce qui n’a pas été lancé reste une semaine sur l’accueil. Un défi peut contenir sa séance (`w`, contrôlé par `parse`) : un seul lien à envoyer.
- L’installation est proposée une seule fois (`S.set.ins`), après une séance finie ou un défi relevé.
- L’aperçu d’un lien dans WhatsApp vient des balises `og:` de `index.html` et de `img/apercu.png`, avec l’adresse complète du site : à changer si l’appli déménage.
- `js/tete.js` dessine le haut d’une page ouverte par un lien (sol du sport, petite ligne, titre).
- `js/rdv.js` (règles, contrôles) et `js/rdv-ui.js` (écrans) : s’entraîner ensemble, par un lien `#rdv-…` qui porte une invitation ou une réponse. Tout est dans le champ facultatif `rv` de la séance prévue. Répondre par un lien est facultatif : les prénoms écrits par celui qui invite (`rv.a`) suffisent, et une réponse les remplace. Une réponse vaut pour un jour et une heure : si la séance bouge, l’ami est « à prévenir » jusqu’à l’envoi du nouvel horaire. Le lieu est écrit à la main, n’est jamais prérempli et ne sort que dans l’invitation (et dans une sauvegarde) : ni agenda, ni image, ni message, ni réponse.
- `an: 1` sur une séance veut dire que son nom est encore automatique.
- `aide.html` et `legal.html` sont des pages fixes, avec `doc.css` et les captures de `img/`. Les relire à chaque changement d'écran.

## Gêne ou blessure

- `js/gene.js` dit quelles zones chaque exercice sollicite (`RAW`), choisit les remplaçants (`options`, `plan`) et les applique (`apply`). Tout nouvel exercice de `js/exos.js` doit y avoir sa place, un test le vérifie. `js/gene-ui.js` contient les écrans.
- La question est posée dans `begin` (`js/app.js`), donc à chaque lancement d'une séance de muscu. La séance d'origine n'est jamais modifiée, et la personne peut toujours garder un exercice.
- Pour proposer une séance ou un exercice ailleurs dans l'appli : `hits(exo, S.gene)` non vide veut dire « à éviter ». `spHits(sport, S.gene)` fait de même pour un sport.
- `S.gene` est une donnée de santé : elle ne va que dans les sauvegardes, jamais dans un lien, une image ou un fichier de montre. Repères non relus par un professionnel : ne pas les présenter comme un soin.

## Un imprévu : la pause

- `js/pause.js` (calculs) et `js/pause-ui.js` (écrans). Une pause est dans `S.paus` avec tout ce qu'elle a changé (`pl` et `ev` retirés, `mv` déplacés, `pf` départ des programmes), pour pouvoir tout remettre des semaines plus tard. Ne jamais changer ses dates à la main : passer par `declare`, qui lève la pause et la repose. Deux pauses qui se touchent n'en font qu'une.
- Programmes (`slide`). Modèle tout prêt : les séances se suivent, rien n'est perdu et la fin recule d'autant. Programme de la personne : sa semaine type ne se défait pas, il recule d'un nombre entier de semaines, au plus près de la durée (0 en dessous de 4 jours, 1 de 4 à 10, 2 de 11 à 17), et ce qui tombe encore dans la pause est sauté. S'il n'a aucune séance dans la pause, il ne bouge pas. Pas encore commencé, il attend la reprise. Tout ce qui réécrit les séances d'un programme appelle `PO.forget` avant et `PO.refit` après. Un entraînement de club est retiré et affiché « Absent » sur la ligne de la pause. Un match reste. Rien ne se place avant aujourd'hui, même quand on retire une pause commencée depuis plusieurs jours. Une séance retirée ne revient pas si le même sport a été noté ce jour-là.
- Le lien « Un imprévu ? » est sous la semaine du calendrier et dans la fiche d'une séance prévue. Sur l'accueil, seulement après la réponse « Fatigué » ou deux séances manquées en quatre jours (`beside`).
- Séries de semaines : une semaine sans activité est sautée si la pause en prend au moins quatre jours, sans être comptée. Objectifs : la série tient si le rythme a été suivi sur les jours restants. La page Forme et les bilans ne changent pas : l'arrêt s'y voit.
- `S.season.off` reste pour les coupures du club, connues d'avance et par sport. Aucune raison n'est demandée pour une pause, et elle ne va dans aucun lien ni aucune image.

## Propose-moi une séance

- `js/propose.js` choisit une séance avec des règles fixes, sans accès à l'écran : temps et matériel du jour, gênes, muscles travaillés hier ou prévus demain, fatigue (`shape`, `ready`, `fatigue`), puis ce qui est délaissé. Chaque proposition porte ses raisons dans `why`. `js/propose-ui.js` contient l'écran, et le dernier choix est gardé dans `S.set.prop`.
- Les séances de la personne ne sont jamais modifiées : une version raccourcie ou allégée n'existe que pour ce lancement. Sans séance adaptée, `composer` en construit une à partir de la bibliothèque.
- Un sport qui se joue à plusieurs n'est proposé que pour ce qui se fait seul (`SEUL`), et `JAMAIS` écarte les tests, les simulations et ce qui demande un partenaire. Y penser pour tout nouveau type de séance.

## Premiers écrans et première semaine

- `js/premiere.js` compose la première semaine avec des règles fixes, sans accès à l'écran ; `js/premiere-ui.js` contient le choix des sports, la semaine et l'accueil vide. `FACILE` donne la séance d'un débutant pour chaque sport qui se fait seul. Un sport sans séance ici a ses propres horaires : l'appli demande les jours et n'en invente pas. Y penser pour tout nouveau sport.
- Les séances placées sont ordinaires et portent `ps`, le premier jour de leur semaine. `S.set.sem` (`f` premier jour, `g` matériel, `no` si la suite est refusée) suffit à proposer la suite quand la semaine est finie. Tout est facultatif. Sans réponse, la question disparaît au bout de sept jours ; refusée, elle ne revient pas. Changer un réglage après des retouches les garde (`garder`). Une gêne n'enlève aucun exercice de la séance gardée : la feuille le dit, et l'appli propose de les remplacer au lancement.
- Ce qui vient des sources : renforcer toutes les grandes zones au moins deux jours par semaine et bouger au moins 150 minutes, « un peu vaut mieux que rien » ([OMS](https://www.who.int/initiatives/behealthy/physical-activity)) ; répartir sur 4 à 5 jours ou plus ([NHS, adultes de 19 à 64 ans](https://www.nhs.uk/live-well/exercise/physical-activity-guidelines-for-adults-aged-19-to-64/)) ; 8 à 12 répétitions, 2 séries puis 3 ([NHS, force et souplesse](https://www.nhs.uk/live-well/exercise/how-to-improve-strength-flexibility/)) ; marche et course alternées, avec un jour de repos entre deux sorties ([NHS, Couch to 5K](https://www.nhs.uk/better-health/get-active/get-running-with-couch-to-5k/couch-to-5k-running-plan/), qui prévoit trois sorties par semaine). Choix de l'appli, sans preuve directe : les exercices, l'ordre des jours, les autres sports, les 20 % ou cinq minutes de plus. Une semaine de 2 ou 3 jours reste sous ces repères : c'est un point de départ. Non relu par un coach.

## Échauffement sur mesure

- `js/echauffement.js` choisit sept gestes, environ 5 minutes, pour la séance qui commence : zones demandées par les exercices (`loadOf`, `musclesOf`) ou par le sport (`SPORTS`), sans les zones gênées ni le matériel absent, en variant d'une fois à l'autre (`S.set.ech.v`). Ordre : d'abord un geste debout qui fait bouger tout le corps, le sol une seule fois, les appuis rapides et les rebonds en dernier. `CLAIR` donne un nom français aux gestes dont le nom du catalogue ne dit rien. `js/echauffement-ui.js` affiche la ligne au début de la séance et les gestes.
- C'est la séance guidée qui joue les gestes : `S.run` porte `ech: 1` et la vraie séance attend dans `S.run.suite`, puis reprend sa place toute seule. Rien n'est noté : ni séance, ni séries, ni muscles. Si la séance de sport prévoit déjà un temps d'échauffement, les gestes sont pris dessus.
- En muscu, une seule ligne à la fois : quand l'appli propose aussi des séries légères, « M’échauffer » ouvre le choix entre les deux.
- Laissée de côté trois fois de suite (`S.set.ech.n`), la ligne devient un simple lien gris ; en muscu elle passe dans les actions de l'exercice et les séries légères reprennent leur place. S'en servir la remet comme avant.
- Ce que disent les études : s'échauffer améliore 79 % des mesures de performance dans 32 études (doi 10.1519/JSC.0b013e3181c643a0) ; un muscle plus chaud produit sa force plus vite, sans que sa force maximale change (doi 10.1016/j.jshs.2025.101024) ; tenir un étirement 60 secondes ou plus par muscle juste avant baisse la performance de 4,6 % en moyenne, contre 1,1 % en dessous, et les étirements en mouvement l'améliorent un peu (doi 10.1139/apnm-2015-0235). Pour la force, un étirement court dans un échauffement complet a un effet minime (doi 10.3389/fphys.2019.01468).
- Ce qui est un choix de l'appli : aucun étirement tenu, les gestes, leur ordre, 20 à 50 secondes chacun, environ 5 minutes en tout et le barème des zones. Rien de cela n'a été testé tel quel ni relu par un professionnel. Pour les blessures, aucune étude n'a été trouvée sur l'échauffement du haut du corps (doi 10.1136/bjsports-2014-094228) : ne rien promettre à l'écran. Il ne remplace pas les séries légères à la barre, que l'appli propose toujours.

## Démonstrations 3D

- `js/gestes3d.js` affiche la démonstration d'un exercice (page de l'exercice, et bouton « Voir le geste en 3D » pendant une séance). La liste des exercices animés est dans `js/gestes3d-liste.js`. Le moteur (`demo3d/`, environ 1,7 Mo) n'est chargé qu'à la demande et a son propre cache hors ligne.
- Les sources sont dans `tools/gestes3d/` : `moteur.js` (corps, articulations, couleurs dans `AMBIANCES`), `scene.js` et `commun.js` (lumière et matériel), `exos.js`, `gestes.js` et `lots/` (les gestes). `GUIDE.md` explique comment écrire un geste et le contrôler. Après une modification : `tools/gestes3d/assemble.sh` (il refait aussi `js/gestes3d-liste.js`), puis `npm run build`.
- `demo3d/corps.js` vient du corps MakeHuman (CC0), préparé par `build.py` puis `export.py`.

## Muscles travaillés

- `js/muscles.js` donne les muscles d'un exercice (`musclesOf`) ou d'un sport (`sportMuscles`), les séries reçues sur une période (`charge`), le bilan de la semaine et les muscles négligés (`bilan`), et les exercices qui ciblent un muscle en évitant d'autres (`exosPour`). Aucun accès à l'écran : à réutiliser ailleurs.
- `js/muscles-liste.js` est généré par `node tools/muscles.mjs` à partir des champs `fort` et `aide` des démonstrations 3D. À relancer quand ils changent, un test le vérifie.
- Une série compte 1 pour un muscle principal, 0,5 pour un muscle qui aide (doi 10.1007/s40279-025-02344-w). Paliers de 5 et 10 séries par semaine : doi 10.1080/02640414.2016.1210197. Le barème des sports est estimé à la main. Tout nouveau sport de `js/sports.js` doit y avoir sa ligne.
- `js/corps3d.js` colore le personnage de `demo3d/` (écran `#muscles`). Il dépend de `st.pr.champs` et `st.pr.heat`, dans l'ordre de `MUS` (`tools/gestes3d/moteur.js`).

## Gestes de sport

`js/gestes.js` contient les gestes techniques des sports avec leur consigne, affichés dans Activité puis Exercices. Le nom est celui de `js/ateliers.js`, à l'identique, et la clé est `sport:nom-du-geste`, par exemple `boxe:jab`. `Nom=identifiant` renvoie à un exercice de `js/exos.js`.

Pour brancher une démonstration 3D, ajoute la clé et l'identifiant de l'animation dans `js/gestes-demo.js`. Le bouton 3D apparaît partout où le geste est listé. `tests/gestes.test.js` vérifie les noms, les consignes et les démonstrations.

## Réglages

`js/reglages.js` contient la page Profil et réglages : une première page courte (`#reglages` ou `#profil`), et une page par intention (`#reglages-toi`, `-seance`, `-materiel`, `-donnees`, `-aide`). Un nouveau réglage va dans la page de son intention, jamais sur la première. S’il sert à un moment précis, le proposer aussi à ce moment : barre et disques s’ouvrent en touchant la barre dessinée pendant une séance. `etatSave` dit où en est la sauvegarde.

## Signaler un problème

`js/signaler.js` contient la feuille « Un truc cloche ? » et rattrape les erreurs. Il est importé en premier dans `js/app.js`. Une erreur est notée sans rien afficher (`note`), sauf si un écran entier ne peut pas être dessiné (`tente`) ou si elle suit un appui (`rate`) : le geste n’a peut-être rien enregistré, il faut le dire. Le message part par le menu de partage, jamais tout seul. Il ne contient que l’écran, la version, l’appareil et la dernière erreur, avec le nom de code du bouton touché : n’y ajouter aucune donnée de la personne, et passer toute erreur par `propre`, qui ne rend que des mots écrits dans le fichier : le navigateur cite parfois des données dans ses messages. Aucun destinataire dans le code.

Pour lire un message reçu : `app.js:1892:43` donne le fichier, la ligne et la colonne, et la version dit de quel code il s’agit. `git log -S<version> --format=%h -- sw.js` donne le commit, puis `git show <commit>:js/app.js | sed -n 1892p | cut -c43-` l’endroit exact. Le bouton est son `data-a` ou son `data-c`.

## Mode démo

Réglages, « Aide et version », « Mode démo » : l’appli se remplit d’un an de sport inventé, calé sur la date du jour, pour voir chaque écran avec assez de données. `js/demo.js` fabrique tout (rien n’est embarqué, les photos sont dessinées).

Les vraies données ne sont jamais touchées. `js/mode.js` est le seul fichier qui a le droit d’appeler `localStorage` : il lit le mode une fois au chargement, et en démo il range tout dans `sessionStorage` sous `sportpagnan.demo.*`. Entrer ou sortir recharge la page. Fermer l’appli suffit à revenir aux vraies données. En démo, les photos restent en mémoire, Drive, l’agenda et la copie du jour sont coupés, et la copie faite avant une mise à jour porte sur les vraies données. Un fichier partagé ou un lien reçu fait sortir de la démo. `tests/demo.test.js` vérifie ces règles d’accès et la validité des données tout au long de l’année.
