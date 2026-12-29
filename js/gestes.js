// Gestes techniques de chaque sport, avec leur consigne. Le nom est celui de js/ateliers.js, à l'identique (un test le vérifie).
// « Nom=identifiant » renvoie à un exercice de js/exos.js. Les formats de jeu et d'allure n'y sont pas.
import { LIB } from './ateliers.js';
import { slug } from './exos.js';
import { DEMO } from './gestes-demo.js';
const POINGS = `Jab|Bras avant tendu droit devant, l’épaule monte protéger le menton, retour direct en garde
Cross|Pousse sur le pied arrière et tourne la hanche, le bras arrière part droit et revient au menton
Crochet|Coude à hauteur du poing, pivote sur le pied avant : la rotation du corps fait le coup
Uppercut|Fléchis un peu les jambes, puis remonte le poing près du corps, paume vers toi
Enchaînements poings|Chaque coup prépare le suivant : garde l’appui au sol et ramène toujours la main au visage
Esquives et contres|Bouge la tête de peu, garde les yeux sur l’autre et réponds dans le même temps`;
const PIEDS = `Low kick|Pivote sur le pied d’appui, frappe la cuisse avec le tibia, hanche engagée
Middle|Pivote sur la pointe du pied d’appui, monte la hanche et frappe les côtes avec le tibia
High kick|Même départ que le middle : pivot complet, puis genou haut avant de déplier la jambe`;
const TEEP = 'Teep|Monte le genou, puis pousse avec la plante du pied vers le ventre, buste à peine en arrière';
const SOL = `Passage de garde|Contrôle les hanches et les jambes d’abord, garde ton poids bas, avance sans te redresser
Garde et balayages|Casse sa posture, bloque un bras et la jambe du même côté, puis renverse de ce côté
Montée et contrôle|Genoux serrés sous ses aisselles, hanches lourdes, mains prêtes à poser au sol
Dos et étranglements|Un bras par-dessus l’épaule, un sous l’aisselle, crochets des pieds à l’intérieur, poitrine collée
Clés de bras|Pince les genoux, pouce de l’autre vers le haut, monte les hanches lentement. Relâche dès qu’il tape
Sorties de position|Coudes au corps, pont pour faire de la place, puis fuite de hanches pour replacer les genoux`;
const T = {
  volley: `Service flottant|Lancer bas et stable, frappe sèche au centre du ballon, main ferme, sans accompagner
Service smashé|Lancer haut devant toi, course d’élan, frappe au point le plus haut en fermant le poignet
Réception en manchette|Avant-bras joints et tendus, jambes fléchies, oriente la plateforme et pousse avec les jambes
Réception à dix doigts|Mains au-dessus du front, coudes ouverts, doigts souples, déplie jambes et bras ensemble
Passe avant|Place-toi sous le ballon, touche au-dessus du front, déplie tout le corps vers la cible
Passe arrière|Même position que la passe avant, puis pousse les hanches et monte les bras vers l’arrière
Passe en suspension|Saute à la verticale, passe au sommet du saut avec les bras et les poignets
Manchettes à deux|Fléchis avant l’arrivée du ballon, bras tendus, renvoie haut en montant sur les jambes
Attaque poste 4|Élan de l’extérieur, deux derniers appuis rapides, bras armé haut, frappe devant l’épaule
Attaque poste 2|Course courte, garde le ballon devant toi et ouvre l’épaule pour choisir ligne ou diagonale
Attaque au centre|Pars tôt et vite, saute en même temps que la passe ou juste avant, armé court
Attaque aux 3 mètres|Impulsion derrière la ligne, saut vers l’avant, frappe haute et longue
Feintes et placements|Même élan que pour attaquer, puis toucher doux du bout des doigts vers l’espace libre
Bloc seul|Mains hautes, saut juste après l’attaquant, bras tendus qui passent au-dessus du filet, doigts écartés
Bloc à deux|L’extérieur fixe la place, le central vient se coller, quatre mains sans trou
Défense de ballons frappés|Très bas, poids vers l’avant, bras devant toi, amortis et envoie le ballon haut
Plongeons et roulades|Descends près du sol avant de t’allonger, joue le ballon, puis glisse sur la poitrine ou roule sur l’épaule
Couverture d’attaque|Approche-toi de ton attaquant, bas sur les jambes, regard sur les mains du bloc`,
  beach: `Service flottant|Lancer bas, frappe sèche au centre du ballon, main ferme. Cherche le vent de face
Service smashé|Lancer haut et devant, élan dans le sable, frappe haute en fermant le poignet
Service court|Frappe douce, ballon juste au-dessus du filet, vers les 3 premiers mètres
Réception|Avant-bras tendus, jambes actives, envoie haut et vers le milieu pour laisser du temps
Attaque puissante|Élan patient, impulsion à la verticale car le sable retient, frappe devant l’épaule
Shot ligne|Même élan que pour frapper, puis ballon doux par-dessus le bloc, le long de la ligne
Shot diagonale|Arme comme pour frapper, puis pose le ballon loin en diagonale par-dessus le bloc
Cut shot|Main qui passe sur le côté du ballon, trajectoire courte et très croisée le long du filet
Bloc|Reste près du filet, saute après l’attaquant, mains hautes et ouvertes de l’autre côté
Bloc puis retrait|Montre le bloc, puis recule de deux appuis avant l’attaque et stabilise-toi
Passe en manchette|Hanches sous le ballon, bras tendus, pousse avec les jambes, sans rotation
Passe haute|Contact doux au-dessus du front, les deux mains en même temps, ballon sans rotation
Plongeons|Pousse sur les jambes, joue le ballon main ou poing, puis laisse glisser la poitrine dans le sable`,
  foot: `Passes à deux|Pied d’appui à côté du ballon vers la cible, frappe de l’intérieur du pied, cheville ferme
Contrôles orientés|Regarde avant de recevoir, amortis et pousse le ballon vers l’espace dans le même geste
Une-deux et appuis-remises|Passe, accélère tout de suite dans le dos du défenseur, remise en une touche
Jonglage|Cheville verrouillée, pointe un peu relevée, touches courtes à hauteur du genou
Conduite de balle|Petites touches de l’extérieur du pied, ballon proche, tête levée
Dribble en un contre un|Approche à vitesse moyenne, feinte du buste, puis change de direction et accélère
Transversales|Élan de biais, frappe sous le ballon avec le cou-de-pied, buste légèrement en arrière
Frappes à l’entrée de la surface|Pied d’appui à hauteur du ballon, buste au-dessus, frappe du cou-de-pied, cheville tendue
Frappes en une touche|Ajuste tes appuis avant l’arrivée du ballon et accompagne-le plutôt que de forcer
Têtes|Yeux ouverts, buste armé en arrière, frappe avec le front en contractant le cou
Penaltys|Choisis ton côté avant l’élan, garde le même rythme, frappe ferme au ras du poteau
Coups francs|Élan de biais, intérieur du pied sur le côté bas du ballon pour lui donner de l’effet
Centres et reprises|Lève la tête avant de centrer. À la reprise, attaque le ballon, genou au-dessus
Corners|Frappe tendue de l’intérieur ou de l’extérieur du pied, au-dessus du premier défenseur
Arrêts au sol|Pas de côté vers le ballon, descends la jambe et la hanche, mains devant, ballon ramené au corps
Plongeons|Pousse sur la jambe du côté du ballon, bras vers l’avant, réception sur le côté, jamais sur le ventre
Sorties aériennes|Appel sur une jambe, genou monté pour te protéger, ballon pris au plus haut
Relances|À la main, bras tendu et accompagné. Au pied, regarde d’abord le côté libre`,
  basket: `Tirs à mi-distance|Pieds vers le cercle, coude sous le ballon, monte d’un seul mouvement et casse le poignet
Tirs à trois points|Prends l’énergie dans les jambes, même geste qu’à mi-distance, main qui finit dans le panier
Lancers francs|Même routine à chaque tir : respire, fléchis, tire dans la montée des jambes
Double-pas main droite|Pied droit, pied gauche, genou droit qui monte, ballon posé en haut du carré
Double-pas main gauche|Pied gauche, pied droit, genou gauche qui monte, ballon posé en haut du carré
Tirs après dribble|Dernier dribble fort, appuis rapides et équilibrés, ballon remonté près du corps
Tirs en sortie d’écran|Sors au ras de l’écran, mains prêtes, appuis dans le rythme de la passe
Floaters|Départ d’un pied, ballon poussé haut du bout des doigts, sans casser fort le poignet
Jeu dos au panier|Bas sur les jambes, sens le défenseur, puis pivote vers le côté libre
Dribbles sur place|Du bout des doigts, ballon sous la taille, tête levée, genoux fléchis
Dribbles en mouvement|Pousse le ballon devant toi, sur le côté, et protège-le avec l’autre bras
Changements de main|Dribble bas et rapide devant toi, l’épaule passe en même temps que le ballon
Passes à deux|Pas vers la cible, bras tendus, pouces vers le bas à la fin du geste
Glissements défensifs|Hanches basses, pousse sur la jambe opposée, ne croise pas les pieds, mains actives
Rebond et écran retard|Trouve ton joueur, mets-lui ton dos, puis saute vers le ballon les bras hauts
Closeouts|Sprinte, puis petits appuis à l’approche, une main haute, hanches basses
Pick and roll|Écran fixe et large. Le porteur passe épaule contre épaule, le poseur pivote et coupe vers le cercle`,
  hand: `Tirs de loin|Trois pas, coude plus haut que l’épaule, tourne le tronc puis fouette avec le bras
Tirs à l’aile|Impulsion vers l’intérieur pour ouvrir l’angle, bras haut, tire le plus tard possible
Tirs du pivot|Prends le ballon à deux mains, tourne autour de ton défenseur, saute vers la zone
Sept mètres|Pied avant fixe au sol, feinte si besoin, tir sec avec le poignet
Tirs en suspension|Trois pas, saut sur le pied opposé au bras, arme haut et tire au sommet
Chabala et lobs|Même armé qu’un tir, puis casse le poignet au dernier moment pour déposer le ballon
Passes en mouvement|Reçois en course, bras armé haut, passe devant ton partenaire
Croisés|Fixe ton défenseur, passe dans le dos de sa course et change de couloir
Duels|Attaque l’épaule du défenseur, appuis rapides, protège le ballon loin de lui
Arrêts sur tirs de loin|Petits pas sur la ligne, bras hauts, avance vers le ballon main et jambe ensemble
Arrêts sur tirs à l’aile|Colle-toi au poteau, corps droit, bras fermé côté poteau, jambe prête côté long
Relances longues|Regarde dès l’arrêt, bras tendu et haut, passe devant la course de l’ailier`,
  rugby: `Passes à gauche et à droite|Mains vers la cible, pousse avec la hanche, doigts qui suivent le ballon, passe en arrière
Deux contre un|Fixe le défenseur en courant droit sur lui, passe juste avant le contact
Offloads|Gagne l’avancée, libère les bras au-dessus du contact, passe courte et sûre
Prises de balle hautes|Yeux sur le ballon, saute un genou devant, bras hauts, ramène au torse
Plaquages au bouclier|Approche à petits pas, tête sur le côté, épaule dans le bouclier, serre les bras et pousse
Plaquages en situation|Baisse les hanches et vise sous la poitrine, tête du côté des fesses, serre et pousse des jambes
Rucks et déblayages|Arrive bas, dos plat, tête relevée, épaule sous l’adversaire, pousse au-delà du ballon
Mauls|Liez-vous serré, hanches basses, ballon vers l’arrière, poussez ensemble en petits pas
Mêlée au joug|Dos plat, tête relevée, hanches sous les épaules, pousse en gainant. Toujours avec un encadrant
Lancers en touche|Ballon derrière la tête, pieds stables, fais tourner le ballon et finis bras tendus vers la cible
Touche, sauts et lifts|Le sauteur reste droit et gainé, les lifteurs poussent bras tendus et l’accompagnent jusqu’au sol
Grattages|Pieds au sol au-dessus du plaqué, dos plat, mains sur le ballon, sans t’appuyer sur le sol
Pénalités|Même course d’élan à chaque fois, pied d’appui à côté du ballon, jambe qui finit vers les poteaux
Drops|Lâche le ballon droit, frappe juste au rebond, cou-de-pied tendu
Chandelles|Ballon tenu droit, frappe dessous du cou-de-pied, jambe qui monte haut
Dégagements|Ballon posé en biais sur le pied, frappe tendue, accompagne vers la touche`,
  hockey: `Conduite de balle ou palet|Crosse au sol, mains éloignées du corps, touches légères, tête levée
Passes à deux|Balaie la balle ou le palet sans taper, crosse qui finit vers la cible. Amortis à la réception
Feintes et dribbles|Montre un côté avec les épaules et la crosse, puis tire vite de l’autre
Tirs du poignet|Pars de l’arrière, transfère ton poids vers l’avant, enroule les poignets vers la cible
Tirs frappés|Mains fermes, poids sur l’avant, tape à hauteur du pied avant et finis vers la cible
Tirs en revers|Garde la balle ou le palet près de toi, épaule tournée, soulève en transférant ton poids
Déviations|Crosse ferme au sol, change seulement l’angle de la lame
Accélérations|Pieds en V, genoux très fléchis, premiers appuis courts et explosifs
Freinages et virages|Fléchis, tourne les hanches, appuie sur les carres. En virage, penche vers l’intérieur
Patinage arrière|Assis sur les jambes, dos droit, dessine des C avec les patins, sans te pencher en avant
Arrêts sur tirs de loin|Sors un peu du but pour fermer l’angle, reste face au tir, contrôle le rebond
Déplacements dans le but|Pousse d’un appui franc, arrête-toi net, reste compact et face au jeu`,
  tennis: `Coup droit croisé|Tourne les épaules, frappe devant toi, de bas en haut, et finis au-dessus de l’épaule opposée
Coup droit long de ligne|Attends un peu plus la balle, appuis solides, épaules qui restent plus fermées
Revers croisé|Tourne tôt les épaules, frappe devant la hanche avant, tamis vers la diagonale
Revers long de ligne|Épaule fermée plus longtemps, frappe un peu plus tard, pousse vers l’avant
Revers slicé|Départ haut, tamis un peu ouvert, descends vers l’avant sans couper trop fort
Volées|Prise marteau, geste court, contact devant toi en avançant, sans armer derrière
Smashs|Tourne-toi de profil, main libre qui montre la balle, recule en pas croisés, frappe haute devant toi
Amorties|Prépare comme un coup normal, puis glisse sous la balle avec une main souple
Lobs|Tamis ouvert, jambes fléchies, accompagne vers le haut, vise le fond du court
Coup droit décalé|Contourne la balle à petits pas vers ton revers, garde de l’espace, frappe en appuis ouverts
Montées au filet|Frappe en avançant, puis marque un petit saut d’allègement quand l’autre joue
Première balle|Lancer devant toi, coude haut, pousse sur les jambes, frappe bras tendu au plus haut
Deuxième balle|Même lancer, brosse la balle vers le haut pour lui donner de l’effet, garde ta vitesse de bras
Service slicé|Lancer un peu à droite si tu es droitier, tamis qui passe sur le côté de la balle
Service kické|Lancer au-dessus de la tête, brosse de bas en haut, jambes très actives
Retours|Petit saut d’allègement quand l’autre frappe, préparation courte, contact devant toi`,
  padel: `Coup droit|Prépare court et bas, frappe devant toi, accompagne sans chercher la force
Revers|Épaules tournées tôt, raquette près du corps, contact devant la hanche avant
Sortie de vitre arrière|Recule avec la balle, laisse-la passer devant toi, puis joue en avançant
Sortie de vitre latérale|Lis l’angle, tourne avec la balle et garde de la distance avec la vitre
Double vitre|Pivote en suivant la balle, ne te colle pas à la vitre, joue bas et haut par-dessus le filet
Lobs|Raquette basse, jambes fléchies, pousse vers le haut et vise le fond, près de la vitre
Contre-vitre|Dos au filet, envoie la balle contre ta vitre, de bas en haut, geste souple
Chiquita|Balle douce et basse dans les pieds de l’adversaire au filet, puis avance
Volée de coup droit|Raquette haute devant toi, geste court, pas vers l’avant, balle profonde
Volée de revers|Épaule tournée, main libre qui tient la raquette au départ, blocage court vers l’avant
Bandeja|De profil, coude haut, frappe à hauteur de tête avec un effet coupé. Cherche la profondeur, pas la force
Víbora|Même départ que la bandeja, plus rapide, avec un effet sur le côté de la balle
Smash par 3|Balle au-dessus de la tête, brosse vers le haut et sur le côté pour la faire sortir par la vitre latérale
Smash à plat|De profil, frappe tendue au plus haut, devant toi
Service à la vitre|Rebond, frappe sous la taille, balle basse qui meurt sur la vitre latérale
Service au centre|Même geste, vise la ligne centrale, puis monte au filet
Retours|Place-toi derrière, prépare court, renvoie bas au centre ou en lob`,
  badminton: `Dégagés|De profil, coude haut, frappe au plus haut devant toi, avant-bras qui tourne, volant vers le fond
Amortis|Même préparation que le dégagé, ralentis au dernier moment, volant juste derrière le filet
Contre-amortis|Fente vers le filet, raquette haute, toucher doux, tamis presque à plat
Smashs|Volant devant toi, saut ou appui arrière, avant-bras qui tourne vite, trajectoire vers le bas
Drives|Raquette devant toi, geste court et sec, volant à plat au ras du filet
Kills au filet|Raquette déjà haute, geste minuscule du poignet, sans toucher le filet
Lobs défensifs|Fente avant, passe sous le volant, fouette vers le haut et le fond
Défense de smash|Bas sur les jambes, raquette devant la taille, prise souple, renvoie court ou long
Service court|Pousse avec le pouce en revers, volant au ras du filet, sans armer
Service long|Coup droit, balancé de bas en haut, volant très haut vers la ligne du fond
Service flick|Même départ que le service court, puis coup de poignet rapide par-dessus l’adversaire
Retours de service|Raquette haute, poids vers l’avant, attaque le volant tôt
Chassés et fentes|Pas chassés bas, dernière fente talon d’abord, genou au-dessus du pied, pousse pour revenir`,
  ping: `Coup droit|Buste légèrement tourné, frappe devant toi au sommet du rebond, finis vers le front
Revers|Raquette devant le ventre, avant-bras qui s’ouvre vers l’avant, coude stable
Topspin coup droit|Pars bas, tourne la hanche, frotte la balle de bas en haut en accélérant l’avant-bras
Topspin revers|Poignet fermé près du ventre, ouvre avant-bras et poignet en frottant vers le haut
Topspin sur balle coupée|Descends plus bas, frotte plus vertical, fais monter la balle avec les jambes
Poussettes|Raquette ouverte, glisse sous la balle vers l’avant, geste court
Blocs|Raquette fermée devant toi, main souple, laisse la vitesse de l’autre travailler
Flips|Avance le pied sous la table, raquette au-dessus de la balle, petit coup de poignet
Smashs|Balle haute : arme court, frappe vers l’avant et le bas avec le corps
Contre-top|Prends la balle juste après le rebond, raquette très fermée, frotte vers l’avant
Défense coupée|Recule, départ haut, descends en coupant sous la balle, jambes fléchies
Service court coupé|Lancer de 16 cm au moins, frotte sous la balle, deux rebonds possibles chez l’autre
Service latéral|Frotte le côté de la balle, poignet relâché, premier rebond près du filet
Service long rapide|Premier rebond près de ta ligne, geste sec, balle tendue vers le fond
Remises|Lis l’effet sur la raquette de l’autre, geste court, pose courte ou longue
Falkenberg|Revers, pivot en coup droit, puis coup droit dans le coin : reste bas et pousse vite
Pivot coup droit|Recule le pied droit si tu es droitier, tourne autour de la balle, joue en coup droit côté revers
Déplacement latéral|Petits pas chassés, tête stable, arrive avant de frapper`,
  martial: `Frappe de poing|Poing serré, poignet droit, pousse du sol et tourne la hanche, l’autre main garde le visage
Coup de pied|Monte le genou, déplie, puis ramène la jambe avant de la reposer
Blocage|Avant-bras devant toi, coude près du corps, dévie plutôt que d’encaisser
Projection|Déséquilibre d’abord l’autre, place tes hanches plus bas que les siennes, puis tourne
Déplacements|Pieds écartés comme les épaules, genoux souples, glisse sans croiser les pieds
Chutes|Menton rentré, arrondis le dos, frappe le sol avec l’avant-bras, ne pose pas la main derrière toi
Travail avec arme|Commence lentement, poignet souple, garde la distance et préviens ton partenaire
${SOL}`,
  boxe: `Shadow|Imagine un adversaire : bouge, frappe, esquive, sans jamais verrouiller les coudes
Round au sac|Reste à distance de bras, frappe et sors, garde haute entre les séries
Pattes d’ours|Frappe avec précision, reviens vite en garde, écoute les annonces
Poire de vitesse|Coudes hauts, petits cercles du poing, garde un rythme régulier
Double attache|Frappe au centre, attends le retour, esquive et recommence
Corde|Petits sauts sur la pointe des pieds, poignets qui tournent, épaules relâchées
${POINGS}
Coups au corps|Fléchis les jambes pour descendre, garde le dos droit et l’autre main au visage
Jab doublé|Deux jabs sans armer : le premier cache le second, avance d’un petit pas
Déplacements et garde|Le pied le plus proche de la direction part en premier, garde toujours ton écart de pieds
Pas de côté et angles|Sors sur le côté du bras avant, pivote pour te retrouver face à son flanc
Rotations sous la corde|Descends avec les jambes, dessine un U avec la tête, dos droit, mains hautes
Parades|Petite tape de la paume, juste assez pour dévier, puis réponds
${PIEDS}
Coup de pied direct|Monte le genou, pousse avec la plante du pied, ramène la jambe avant de poser
Fouetté|Genou armé vers la cible, déplie la jambe comme un fouet, touche avec le pied
Chassé|Genou ramené au corps, pousse droit avec le talon, hanche tournée
Revers|Jambe tendue qui passe de l’extérieur vers l’intérieur, touche avec le talon ou la semelle
Genou|Saisis ou garde la distance, pousse la hanche vers l’avant, genou pointé
Enchaînements pieds-poings|Finis les poings avec ton poids du bon côté pour que la jambe parte seule
Lancers de médecine-ball|Pousse depuis les jambes et tourne la hanche, lance comme un cross
Pompes=pompes
Abdos=crunch-au-sol
Gainage=gainage-planche`,
  muay: `Shadow|Garde haute, marche en rythme, enchaîne poings, jambes et genoux sans forcer
Round au sac|Frappe quand le sac revient, bloque-le avec un teep, reviens en garde
Paos|Frappe fort et net, ramène vite la jambe, garde l’autre main au visage
Clinch|Mains derrière la tête, coudes serrés, front contre son épaule, hanches proches
${POINGS}
${PIEDS}
${TEEP}
Low kick intérieur|Jambe avant ou arrière, frappe l’intérieur de la cuisse, sors sur le côté
Check, blocage du tibia|Monte le genou, tibia tourné vers l’extérieur, pied vers le haut, reste droit
Saisie de jambe et balayage|Attrape la jambe sous le bras, avance, puis fauche l’appui
Enchaînements pieds-poings|Termine sur la jambe opposée au dernier poing, puis reviens en garde
Blocages et ripostes|Bloque, repose l’appui et réponds tout de suite
Genou direct|Monte sur la pointe du pied, pousse la hanche en avant, buste un peu en arrière
Genou circulaire|En corps à corps, ouvre la hanche et frappe les côtes avec l’intérieur du genou
Genou sauté|Impulsion sur une jambe, genou qui monte dans l’axe, garde haute à la réception
Coude horizontal|Main relâchée près du torse, tourne l’épaule et la hanche, coude à hauteur du menton
Coude remontant|Coude qui monte devant toi comme pour te recoiffer, menton rentré
Coude retourné|Pivote par l’arrière en regardant par-dessus l’épaule, frappe avec la pointe du coude
Entrée en clinch|Entre derrière tes mains, une main sur la nuque, puis l’autre, coudes fermés
Genoux en clinch|Tire la tête vers le bas, recule une jambe pour prendre de l’élan, genou dans l’axe
Sorties et projections|Encadre son visage ou sa hanche, tourne, puis pousse pour casser l’équilibre
Pompes=pompes
Gainage=gainage-planche`,
  mma: `Shadow|Mélange frappes, niveaux et entrées en jambes, toujours en garde
Round au sac|Frappe et change de niveau, sors sur le côté
Paos|Frappe franche, retour en garde, pense à la défense d’amenée
${POINGS}
${PIEDS}
${TEEP}
Coude|Courte distance, main relâchée, tourne la hanche, garde l’autre main au visage
Genou|Contrôle la nuque ou le bras, pousse la hanche vers l’avant
Double jambe|Change de niveau, genou avant entre ses pieds, tête sur le côté, attrape derrière les genoux et avance
Simple jambe|Attrape une jambe contre ta poitrine, tête à l’intérieur, dos droit, puis tourne
Sprawl|Jette les hanches en arrière et vers le sol, jambes loin, poids sur son dos
Clinch et dirty boxing|Une main sur la nuque, l’autre qui frappe court, front collé
Amenées au sol|Fais réagir avec les poings, change de niveau, traverse avec les jambes
Contrôle contre la cage|Tête sous le menton, hanches basses, un genou entre ses jambes
Sortie de cage|Passe un bras sous l’aisselle, tourne les hanches, échange la place
Relevés|Une main au sol derrière toi, l’autre protège, ramène la jambe sous le corps et recule
${SOL}
Frappes au sol|Stabilise ta position d’abord, buste droit, frappes courtes, une main qui contrôle`,
  jjb: `Garde fermée|Chevilles croisées dans son dos, genoux serrés, casse sa posture en tirant vers toi
Demi-garde|Sur le côté, genou bouclier devant toi, bras sous l’aisselle
Garde ouverte|Deux points de contact au moins, un pied sur la hanche, saisies fermes
De la Riva|Crochet du pied autour de sa jambe avant, main sur la cheville, autre pied sur la hanche
Garde papillon|Assis, dos arrondi, crochets sous les cuisses, tête contre lui
Balayages|Déséquilibre-le d’abord, bloque sa main et son pied du même côté, puis renverse
Remise en garde|Fais un cadre avec les avant-bras, fuite de hanches, ramène le genou
Fuites de hanches|Sur le côté, pousse sur le pied et recule les fesses, coudes et genoux qui se rapprochent
Ponts|Talons près des fesses, monte les hanches et tourne par-dessus une épaule
Relevés techniques|Appui sur une main et le pied opposé, passe l’autre jambe derrière toi, regarde devant
Passage en pression|Épaule sous le menton, hanches basses, avance lentement jambe après jambe
Toreando|Contrôle ses genoux ou son pantalon, pousse les jambes d’un côté et contourne de l’autre
Knee cut|Genou qui tranche sa cuisse vers le sol, bras sous l’aisselle, tête basse
Contrôle latéral|Poitrine sur poitrine, un bras sous la tête, hanches basses, genoux qui serrent
Genou sur le ventre|Tibia sur le ventre, autre pied loin, dos droit, prêt à suivre
Contrôle nord-sud|Tête sur son ventre, coudes serrés autour des épaules, hanches lourdes
Attaque de la tortue|Poids sur le dos, cherche un crochet et une saisie au col
Montée|Genoux hauts, pieds collés aux hanches, buste mobile pour garder l’équilibre
Prise de dos|Ceinture de sécurité avec les bras, crochets des pieds, tête contre la sienne
Sorties|Protège ton cou, fais un cadre, pont puis fuite de hanches
Clé de bras|Genoux serrés, pouce vers le haut, talons lourds, monte les hanches lentement
Triangle|Un bras dedans, un dehors, coupe l’angle, serre les genoux et tire la tête
Kimura|Poignet saisi, bras en 4, coude collé, tourne vers son dos avec tout le corps
Américaine|Dos de sa main au sol, coude ramené vers les côtes, lève le coude doucement
Étranglement arrière|Coude sous le menton, main sur ton biceps, poitrine qui pousse, serre sans à-coup
Guillotine|Avant-bras sous le menton, hanches en avant, épaules qui remontent
Étranglement croisé|Première main profonde dans le col, seconde en dessous, coudes vers le bas
Clé de pied|Pied calé sous l’aisselle, genoux serrés, extension lente des hanches
Clé de talon|Réservée aux pratiquants avancés. Contrôle d’abord le genou, geste très lent, relâche au moindre signe
Omoplata|Jambe par-dessus l’épaule, assieds-toi, puis avance les hanches doucement
Bras-tête|Sa propre épaule contre son cou, tête collée, marche vers le côté
Amenées au sol|Saisie d’abord, change de niveau, avance jusqu’à sa position au sol`,
  judo: `Entrées sur place|Tire avec les bras avant de tourner, pieds légers, dos droit, sans projeter
Entrées en déplacement|Profite de son pas pour entrer, garde les saisies hautes
Seoi-nage|Deux mains gardent la prise, coude sous l’aisselle, hanches plus basses, puis tire vers l’avant
Ippon-seoi-nage|Pince son bras dans le creux de ton coude, tourne dos à lui, déplie les jambes
O-goshi|Bras autour de la taille, hanches en travers et plus basses, tire et tourne
De-ashi-barai|Balaie son pied avec la plante du tien au moment où il se pose
O-soto-gari|Pas à côté de lui, poitrine contre poitrine, fauche sa jambe arrière en baissant ton buste
Uchi-mata|Tire vers le haut, monte ta jambe entre ses cuisses et tourne la tête
Harai-goshi|Hanche collée, jambe tendue qui balaie sa cuisse, tire autour de toi
O-uchi-gari|Entre au centre, fauche l’intérieur de sa jambe en cercle et avance le buste
Ko-uchi-gari|Accroche l’intérieur du talon quand il avance, pousse vers ce côté
Tai-otoshi|Pas large devant lui, jambe en barrage sans contact de hanche, tire vers l’avant
Tomoe-nage|Assieds-toi sous lui, pied sur le bas du ventre, tire et pousse par-dessus. Garde les saisies
Immobilisations|Poids sur la poitrine, jambes écartées, tête basse, bouge avec lui
Retournements|Bloque un bras et une hanche, puis pousse avec tout le corps
Étranglements|Mains profondes dans le col, tire avec le dos plutôt qu’avec les bras. Relâche dès qu’il tape
Clés de bras|Au coude seulement, genoux serrés, extension lente
Liaison debout-sol|Garde une saisie pendant la chute et avance tout de suite sur lui
Travail de garde, kumi-kata|Impose ta manche en premier, puis le revers, coudes souples`,
  karate: `Oi-zuki|Avance en zenkutsu, poing du même côté que la jambe avant, l’autre ramené à la hanche
Gyaku-zuki|Poing opposé à la jambe avant, talon arrière au sol, hanche qui tourne
Kizami-zuki|Poing avant direct, pousse sur la jambe arrière, épaule qui s’allonge
Uraken|Coude qui guide, avant-bras comme un fouet, touche avec le dos du poing
Gedan-barai|Du haut de l’épaule vers le bas, avant-bras au-dessus du genou avant
Age-uke|Avant-bras qui monte et tourne, un poing au-dessus du front
Soto-uke|De l’extérieur vers l’intérieur, coude à un poing du corps, avant-bras qui tourne
Uchi-uke|De l’intérieur vers l’extérieur, coude fixe, poing à hauteur d’épaule
Shuto-uke|Main ouverte qui part de l’oreille opposée, coude bas, en position kokutsu
Positions, zenkutsu et kokutsu|Zenkutsu : genou avant plié, poids devant. Kokutsu : poids sur la jambe arrière, dos droit
Mae-geri|Genou haut, déplie vers l’avant, touche avec le bol du pied, ramène avant de poser
Mawashi-geri|Genou monté sur le côté, pivote sur l’appui, déplie en arc de cercle
Yoko-geri|Genou armé, pousse sur le côté avec le tranchant du pied, hanche tournée
Ushiro-geri|Pivote, regarde par-dessus l’épaule, pousse le talon droit derrière toi
Ura-mawashi-geri|Passe à côté de la cible, puis ramène en crochet avec le talon
Mawashi au bouclier|Pivot complet, tibia ou pied à travers la cible, retour en garde
Déplacements et distance|Petits rebonds souples, entre et sors sans croiser les pieds
Attaque et contre|Attends l’engagement de l’autre, puis pars dans son temps`,
  lutte: `Simple jambe|Pénètre genou au sol, tête à l’intérieur, serre la jambe contre toi et relève-toi
Double jambe|Change de niveau, tête sur le côté, mains derrière les genoux, pousse sur la jambe arrière
Arraché de bras|Tire son bras en travers, passe dans le dos, contrôle la hanche
Bras roulé|Bloque son bras sous le tien, hanche dedans, tourne en gardant le contact
Sprawl|Hanches en arrière et lourdes, jambes loin, poids sur ses épaules
Passage dans le dos|Garde le bras, pas court autour de lui, poitrine contre son dos
Prise de garde|Pieds larges, dos droit, coudes près du corps, tête haute
Ceinture arrière|Mains serrées sous le nombril, hanches proches, pousse des jambes. À apprendre avec un entraîneur
Tour de hanche|Bras autour du dos, hanche en travers, tire et tourne la tête
Retournement ceinture|Bras serrés à la taille, hanche dessous, roule en gardant la prise
Croisé de chevilles|Croise ses chevilles, serre, tourne sur l’épaule
Défense au sol|Bras écartés, hanches au sol, tête haute, bouge dans le sens opposé
Pont|Appui sur la tête et les pieds, monte progressivement. Échauffe bien la nuque avant
Tombé|Poitrine sur poitrine, bloque un bras et la tête, jambes écartées`,
  escrime: `Marches et retraites|Un pied après l’autre, même écart, genoux fléchis, buste droit
Fentes|Bras d’abord, puis jambe avant, genou au-dessus du pied, jambe arrière tendue
Flèches|Bras tendu, déséquilibre vers l’avant, jambe arrière qui croise, sors sur le côté
Bonds avant et arrière|Petits et rasants, les deux pieds arrivent presque ensemble
Marche, fente, retour en garde|Accélère entre la marche et la fente, pousse sur le talon avant pour revenir
Attaque simple|Allonge le bras vers la cible avant de partir en fente
Parade riposte|Petit mouvement de la main pour dévier, puis réponds tout de suite
Feinte et dégagement|Montre une ligne bras tendu, passe sous la lame des doigts
Contre-attaque|Tends le bras dans sa préparation, puis romps
Battement, tir droit|Coup sec sur le milieu de la lame, puis bras tendu
Contre-riposte|Pare sa riposte sans reculer trop loin, réponds court
Contretemps|Provoque sa contre-attaque, pare-la, puis touche
Prise de fer|Garde le contact avec ta partie forte sur sa partie faible, avance la main
Remise|Reste en fente et replace la pointe s’il ne riposte pas
Touches au mannequin|Bras allongé, main plus haute que la pointe, relâche l’épaule`,
  squash: `Parallèles coup droit|Raquette haute, frappe devant le pied avant, balle qui longe le mur
Parallèles revers|Tourne l’épaule, genou fléchi, balle au ras du mur jusqu’au fond
Croisés|Frappe un peu plus tôt, vise assez large pour passer l’adversaire
Boasts|Balle vers le mur latéral d’abord, puis le mur avant, geste souple
Volées|Raquette haute, préparation courte, prends la balle avant le rebond
Amorties|Même préparation qu’un coup long, tamis ouvert, balle qui meurt près du mur
Contre-amorties|Grande fente, raquette sous la balle, toucher doux le long du mur
Lobs|Passe sous la balle, ouvre le tamis, haut sur le mur avant et vers le fond
Six coins sans balle|Reviens au T entre chaque coin, dernier pas long, dos droit
Service lobé|Haut sur le mur avant, balle qui redescend près du mur latéral
Service tendu|Frappe à plat, balle basse et rapide vers le fond
Retours|Raquette haute, regarde le serveur, cherche la parallèle longue`,
  pickle: `Dinks croisés|Geste court depuis l’épaule, raquette devant toi, balle qui retombe dans la cuisine
Dinks en face|Genoux fléchis, poignet stable, balle basse au-dessus du filet
Troisième coup en drop|Accompagne vers le haut, balle douce qui descend dans la cuisine, puis avance
Troisième coup en drive|Frappe tendue et basse, vise le corps ou les pieds
Volées|Raquette devant la poitrine, geste compact, derrière la ligne de la cuisine
Resets|Prise souple, raquette ouverte, absorbe la vitesse pour ramener la balle courte
Échanges rapides au filet|Raquette haute, coudes devant, gestes très courts
Smashs|Recule de profil, frappe haute devant toi, ne recule pas en courant face au filet
Lobs|Même départ que le dink, puis pousse haut et long
Service profond|De bas en haut, contact sous la taille, vise le fond du carré
Retour profond|Transfère ton poids vers l’avant, balle longue, puis monte au filet`,
  running: `Montées de genoux|Avant du pied, genoux à hauteur de hanche, buste droit, bras actifs
Talons-fesses|Buste droit, talon qui remonte sous la fesse, cadence rapide, bras actifs
Foulées bondissantes=foulees-bondissantes
Lignes droites|Accélère progressivement sur 80 à 100 m, relâché, sans sprinter
Côte courte|Buste légèrement penché depuis les chevilles, genoux hauts, bras énergiques
Descente en trot|Petits pas rapides, genoux souples, ne freine pas avec le talon
Escaliers|Pose l’avant du pied, pousse jusqu’au bout, regard devant
Mollets=mollets-debout
Fentes=fentes-marchees
Gainage=gainage-planche`,
  trail: `Montée en courant|Petits pas, avant du pied, buste un peu penché, souffle régulier
Montée en marchant|Mains sur les cuisses ou bras actifs, grandes poussées, dos long
Montée avec bâtons|Plante à côté du pied, pousse vers l’arrière, bâtons légers dans la main
Escaliers|Pose tout l’avant du pied, regarde deux marches plus haut
Descente technique|Regard loin devant, petits pas rapides, bras écartés pour l’équilibre
Descente rapide|Centre de gravité au-dessus des pieds, laisse aller, cadence élevée
Descente souple|Genoux fléchis, pose légère, relâche les épaules
Fentes=fentes-marchees
Mollets=mollets-debout
Step-ups=montee-sur-box-halteres
Chaise=chaise-au-mur
Gainage=gainage-planche`,
  velo: `Montée assise|Mains en haut du guidon, bassin stable, pousse régulier, cadence confortable
Montée en danseuse|Un rapport plus dur, vélo qui balance sous toi, hanches au-dessus du pédalier
Force, gros braquet|50 à 60 tours par minute, assis, buste immobile. Arrête si les genoux tirent
Vélocité|Petit braquet, plus de 100 tours par minute, sans rebondir sur la selle
Descente|Mains en bas, poids en arrière, freine avant le virage, regarde la sortie
Pédalage sur une jambe|Fais un cercle complet, tire vers le haut autant que tu pousses`,
  ht: `Cadence très élevée|Petit braquet, buste calme, augmente jusqu’à la limite du rebond
Pédalage sur une jambe|Autre pied posé à côté, cherche un cercle sans à-coup
Gros braquet, cadence basse|50 à 60 tours par minute, gainé, pousse régulier`,
  vtt: `Montée raide|Avance sur la selle, buste baissé, cadence souple pour garder l’adhérence
Virages|Freine avant, pied extérieur en bas, penche le vélo plus que toi, regarde la sortie
Marches et drops|Debout, pédales à plat, recule les hanches et allonge les bras au passage
Racines et pierriers|Debout, bras et jambes souples, croise les racines bien droit, sans freiner dessus
Équilibre et trial|Pédales à plat, roue légèrement tournée, regard fixe devant toi
Bunny hop|Comprime, tire le guidon en arrière, puis pousse-le vers l’avant en remontant les pieds
Sauts et tables|Comprime avant la lèvre, laisse monter le vélo, pose les deux roues dans la réception
Pumptrack|Pousse dans les creux, allège sur les bosses, sans pédaler
Freinage|Un doigt sur chaque frein, poids bas et en arrière, dose l’avant`,
  natation: `Dos|Oreilles dans l’eau, hanches hautes, bras tendu qui entre par le petit doigt
Brasse|Tire, respire, pousse des jambes, puis glisse bras tendus avant de recommencer
Papillon|Deux battements par cycle, un à l’entrée des mains, un à la sortie, menton près de l’eau
Rattrapé|Une main attend devant jusqu’à ce que l’autre la rejoigne, allonge chaque bras
Bras droit, bras gauche|Un seul bras nage, l’autre reste devant, tourne bien le corps
Poings fermés|Appuie avec tout l’avant-bras, coude haut sous l’eau
Six battements par bras|Reste sur le côté pendant six battements, puis change de bras
Respiration tous les 5 temps|Souffle longtemps dans l’eau, tourne la tête avec les épaules
Godille|Avant-bras devant toi, petits mouvements des paumes vers l’extérieur puis l’intérieur
Coulées|Mains superposées, bras derrière les oreilles, corps gainé comme une flèche
Ondulations|Le mouvement part de la poitrine et passe par les hanches jusqu’aux pieds
Battements avec planche|Jambes presque tendues, chevilles souples, petits battements depuis la hanche
Battements avec palmes|Ample et lent, depuis la hanche, genoux peu pliés
Pull-buoy|Flotteur entre les cuisses, ventre gainé, concentre-toi sur l’appui des bras
Pull et plaquettes|Coude haut, tire sans à-coup. Arrête si l’épaule fait mal
Tuba frontal|Tête fixe, regard vers le fond, bras symétriques
Départs plongés|Orteils accrochés, bras tendus, entre par les mains au même endroit. Profondeur suffisante obligatoire
Virages|Rentre le menton, roule serré, pousse à deux pieds, puis coulée`,
  rameur: `Bras seuls|Dos légèrement en arrière, jambes tendues, tire vers les côtes, poignets plats
Dos et bras|Jambes tendues, bascule depuis les hanches, puis tire les bras
Pause en avant|Arrête-toi tibias verticaux, bras longs, dos long, puis pousse les jambes
Coups puissants|Jambes, puis dos, puis bras. Retour dans l’ordre inverse, plus lent
Soulevé de terre=souleve-de-terre
Gainage=gainage-planche`,
  triathlon: `Natation, repérage et relance|Lève juste les yeux hors de l’eau avant de respirer sur le côté, sans casser l’allure
Vélo, vélocité|Petit braquet, plus de 100 tours par minute, buste calme
Transition natation-vélo|Combinaison baissée en courant, casque attaché avant de toucher le vélo
Transition vélo-course|Descends avant la ligne, pose le vélo, puis enlève le casque. Départ à petits pas`,
  rando: `Marche avec sac|Sac haut et serré sur les hanches, pas réguliers, buste droit
Marche en raquettes|Pieds un peu plus écartés, lève juste assez, pose à plat
Montée raide|Petits pas, pied à plat, garde une allure où tu peux parler
Descente|Genoux souples, petits pas, bâtons plantés devant toi
Crête ou passage technique|Trois appuis sur quatre en contact, teste la prise avant de charger`,
  marche: `Pas rapide|Pas plus fréquents plutôt que plus longs, coudes pliés, talon puis orteils
Marche avec bâtons|Bâton opposé à la jambe, planté derrière le pied avant, pousse puis ouvre la main
Escaliers|Pied entier sur la marche, pousse avec la fesse, buste droit`,
  ski: `Virages parallèles|Skis à la même largeur, appui sur le ski extérieur, regarde le prochain virage
Virages courts|Buste face à la pente, jambes qui tournent, plante le bâton pour le rythme
Virages coupés|Incline les genoux, laisse les carres tourner, sans pousser les talons
Bosses|Plie les jambes en montant la bosse, déplie dans le creux, bâton devant
Montée en peaux|Glisse le ski sans le lever, pas courts, buste droit
Conversions|Appuis stables, tourne le ski amont, puis ramène l’autre d’un petit coup de talon
Skating soutenu|Pousse sur le côté, transfère tout le poids sur un ski, puis glisse
Pas alternatif|Bras et jambe opposés, pousse vers l’arrière, longue glisse sur un ski
Double poussée|Bascule le buste sur les bâtons, bras fixes, pousse jusqu’aux hanches`,
  escalade: `Dalle|Hanches éloignées du mur, poids sur les pieds, talons bas, petits pas
Dévers|Bras tendus, bassin collé au mur, pousse et tire avec les pieds
Suspension, prise de 20 mm|Doigts en semi-arqué, épaules actives, 7 à 10 secondes. À éviter si tu débutes ou si un doigt fait mal
Suspension bras tendus|Épaules engagées, bras droits, sans te laisser pendre sur les ligaments
Tractions=tractions-pronation
Tractions lestées=tractions-pronation
Campus|Sans les pieds, mouvement contrôlé, coudes jamais verrouillés. Réservé aux grimpeurs confirmés
Blocage à 90°|Coude plié à angle droit, épaule basse, corps gainé
Gainage=gainage-planche
Pompes, antagonistes=pompes
Pieds silencieux|Regarde la prise jusqu’à la pose, un seul contact, sans bruit
Bras tendus|Garde les bras longs, bouge depuis les jambes et le bassin
Lolottes et crochets|Lolotte : tourne le genou vers l’intérieur. Crochet : talon posé, tire avec l’ischio
Manips, relais et rappel|Vérifie nœud, mousqueton et partenaire à chaque fois. À apprendre avec un encadrant`,
  yoga: `Respiration|Inspire par le nez en gonflant le ventre, expire plus longtemps, épaules relâchées
Salutation au soleil A|Un mouvement par respiration : bras au ciel, pince, planche, chien tête en haut, chien tête en bas
Salutation au soleil B|Comme la A, avec la chaise au début et le guerrier 1 de chaque côté
Chat, vache=chat-vache
Guerrier 1|Genou avant au-dessus de la cheville, hanches vers l’avant, talon arrière au sol, bras hauts
Guerrier 2|Hanches ouvertes, genou avant dans l’axe du pied, bras à l’horizontale, regard devant
Guerrier 3|Bassin plat, jambe arrière et buste sur une ligne, genou d’appui souple
Triangle|Jambes tendues, allonge le flanc vers l’avant, main sur le tibia, poitrine ouverte
Chaise|Poids dans les talons, cuisses vers l’horizontale, dos long, bras hauts
Planche et chaturanga|Corps gainé, descends coudes près des côtes, épaules pas plus bas que les coudes
Chien tête en bas=chien-tete-en-bas
Arbre|Pied sur la cuisse ou le mollet, jamais sur le genou, regard fixe
Corbeau|Genoux sur le haut des bras, regard devant les mains, bascule doucement
Équilibre sur la tête|Appuie sur les avant-bras, peu de poids sur la tête. À éviter en cas de douleur au cou
Fente basse|Genou arrière au sol, bassin vers l’avant et le bas, dos long
Pigeon=pigeon
Papillon|Plantes des pieds jointes, dos droit, laisse descendre les genoux sans forcer
Pince assise|Penche depuis les hanches, dos long, genoux pliés si besoin
Cobra=cobra
Chandelle|Mains dans le dos, poids sur les épaules, ne tourne pas la tête
Pont=pont-fessier
Torsion allongée|Épaules au sol, genoux d’un côté, respire et relâche
Grenouille|Genoux écartés, tibias parallèles, recule les hanches lentement
Enfant=posture-de-l-enfant-bras-tendus
Hundred|Tête et épaules décollées, jambes tendues devant, bras qui pompent, 5 temps inspire, 5 temps expire
Roll-up|Déroule le dos vertèbre par vertèbre, sans élan
Cercles de jambe|Bassin immobile, petits cercles depuis la hanche
Pont pelvien=pont-fessier
Side kick|Sur le côté, bassin stable, jambe du haut qui va devant puis derrière
Planche=gainage-planche
Swimming|Sur le ventre, bras et jambe opposés, petits battements, nuque longue
Single leg stretch|Un genou vers toi, l’autre jambe tendue, bas du dos au sol, alterne
Teaser|Monte buste et jambes en V, dos long, redescends en contrôlant
Relaxation, savasana|Allongé, pieds relâchés, paumes vers le ciel, ne contrôle plus la respiration
Respiration alternée|Bouche une narine, inspire de l’autre, puis change, sans forcer`,
  danse: `Pliés|Genoux dans l’axe des pieds, dos droit, talons au sol le plus longtemps possible
Battements tendus|Glisse le pied au sol jusqu’à la pointe, jambe tendue, hanches fixes
Dégagés et jetés|Comme un tendu, le pied quitte le sol, retour contrôlé
Ronds de jambe|Demi-cercle de la pointe au sol, bassin immobile
Fondus et frappés|Fondu : les deux jambes plient et se tendent ensemble. Frappé : extension vive du bas de la jambe
Grands battements|Lance la jambe tendue, retiens la descente, dos droit
Relevés et pointes|Monte sur demi-pointes, chevilles droites, poids au milieu du pied
Pirouettes|Préparation stable, fixe un point du regard, tête qui tourne en dernier
Petits sauts|Pointes tendues en l’air, réception orteils puis talons, genoux pliés
Grands sauts|Élan long, jambes ouvertes au sommet, réception souple
Isolations|Bouge une seule partie du corps, le reste immobile, lentement d’abord
Footwork|Mains et pieds au sol, appuis légers, hanches hautes
Freezes et power moves|Coude calé contre le ventre, poids réparti sur les mains. Travaille sur un tapis`,
  crossfit: `Tractions=tractions-pronation
Chest-to-bar=tractions-poitrine-a-la-barre
Muscle-up=muscle-up-barre
Toes to bar|Suspendu, épaules actives, ramène les pieds jusqu’à la barre, redescends sans te balancer
Handstand push-ups=pompes-en-equilibre-au-mur
Wall walks|Pieds qui montent au mur, mains qui avancent, ventre serré, redescends lentement
Marche sur les mains|Regarde entre les mains, corps gainé, petits pas de main
Montées à la corde|Bloque la corde entre les pieds, pousse sur les jambes, puis change les mains
Pompes=pompes
Air squats=squat-au-poids-du-corps
Pistols=pistol-squat
Sit-ups|Dos au sol, bras au-dessus de la tête, remonte jusqu’aux pieds
Ring dips=dips-aux-anneaux
Clean|Pousse le sol, étends les hanches, puis tire-toi sous la barre, coudes vite devant
Clean and jerk|Épaule la barre, reprends ton souffle, plie droit, puis jette en passant dessous
Snatch|Prise large, barre près du corps, étends les hanches, puis passe dessous bras tendus
Power clean|Comme un clean, reçu au-dessus du parallèle
Power snatch=arrache-debout
Thrusters|Squat avant, puis remonte fort pour pousser la barre au-dessus de la tête
Front squat=front-squat
Back squat=back-squat
Overhead squat|Prise large, barre au-dessus du milieu du pied, épaules actives, descends lentement
Soulevé de terre=souleve-de-terre
Push press=push-press
Push jerk|Plie, pousse, puis replie-toi sous la barre bras tendus
Strict press|Fessiers et ventre serrés, barre près du visage, pousse sans les jambes
Wall balls|Ballon sous le menton, squat complet, lance dans la montée vers la cible
Kettlebell swings=swing-kettlebell
Box jumps=box-jump
Burpees=burpees
Burpees par-dessus la barre|Poitrine au sol, relève-toi pieds près de la barre, saute par-dessus
Box jump-overs|Saute sur la box, reste bas, descends de l’autre côté
Sumo deadlift high pull|Pieds larges, prise étroite, étends les hanches, puis coudes hauts
Dumbbell snatch=arrache-haltere-a-un-bras
Double-unders=corde-a-sauter-double-tour
Corde, sauts simples=corde-a-sauter
Devil press|Burpee sur les haltères, puis balance-les entre les jambes jusqu’au-dessus de la tête
Fentes=fentes-marchees
Farmer carry=marche-du-fermier
Rameur|Jambes, dos, bras, puis bras, dos, jambes au retour
SkiErg|Bras hauts, bascule le buste et tire avec les abdos, finis mains près des cuisses`,
  hyrox: `SkiErg|Bras hauts, bascule le buste et tire avec les abdos, finis mains près des cuisses
Poussée du traîneau|Bras tendus ou épaules contre les montants, corps penché, petits pas puissants
Traction du traîneau|Assis sur les jambes, recule les hanches et tire la corde main après main
Burpees sautés (broad jumps)|Poitrine au sol, ramène les pieds, saute loin des deux pieds, réception souple
Rameur|Jambes, dos, bras, puis bras, dos, jambes au retour
Marche du fermier=marche-du-fermier
Fentes avec sac|Sac sur les épaules, genou arrière qui touche le sol, buste droit, tends les hanches en haut
Wall balls|Ballon sous le menton, hanches sous les genoux, lance dans la montée
Soulevé de terre=souleve-de-terre
Thrusters|Squat avant, puis remonte fort pour pousser la barre au-dessus de la tête
Kettlebell swings=swing-kettlebell
Box jumps=box-jump
Burpees=burpees
Fentes marchées=fentes-marchees
Tractions=tractions-pronation
Gainage=gainage-planche`,
  hiit: `Squats=squat-au-poids-du-corps
Squats sautés=squat-jump
Fentes alternées|Grand pas vers l’avant, genou arrière près du sol, repousse avec le talon avant
Fentes sautées=fentes-sautees
Pont de hanches=pont-fessier
Chaise=chaise-au-mur
Pas chassés=pas-chasses-rapides
Pompes=pompes
Pompes sur genoux|Genoux, hanches et épaules alignés, coudes à 45 degrés
Dips sur chaise|Mains au bord d’une chaise stable, fesses près du siège, descends coudes vers l’arrière
Planche, touche épaules|Pieds écartés, bassin immobile, touche l’épaule opposée
Superman=superman
Burpees=burpees
Montées de genoux|Avant du pied, genoux à hauteur de hanche, buste droit, bras actifs
Jumping jacks|Écarte pieds et bras ensemble, réception légère, genoux souples
Corde à sauter=corde-a-sauter
Mountain climbers|En planche, épaules au-dessus des mains, ramène un genou puis l’autre, bassin bas
Talons-fesses|Buste droit, talon qui remonte sous la fesse, cadence rapide
Patineurs|Saute d’un côté à l’autre, réception sur une jambe, genou fléchi et stable
Gainage=gainage-planche
Gainage latéral=gainage-lateral
Crunchs=crunch-au-sol
Relevés de jambes=releve-de-jambes-au-sol
Russian twists=russian-twist
Dead bug=dead-bug
Bird dog=bird-dog`,
  corde: `Sauts simples=corde-a-sauter
Pieds alternés|Comme une course sur place, un tour par appui, genoux bas
Montées de genoux|Un tour par appui, genou à hauteur de hanche, buste droit
Sauts sur un pied|Petits sauts, genou souple, change de jambe régulièrement
Boxer step|Passe le poids d’un pied sur l’autre, rebond minuscule, épaules relâchées
Double-unders=corde-a-sauter-double-tour
Croisés|Croise les avant-bras devant le ventre quand la corde descend, mains basses et larges
Avant, arrière|Petits sauts à pieds joints devant puis derrière une ligne
Côté, côté|Petits sauts latéraux à pieds joints, buste immobile
Corde en arrière|Tourne les poignets vers l’arrière, épaules ouvertes
Triple-unders|Saut plus haut, corps gainé, poignets très rapides. D’abord des double-unders réguliers`,
  elliptique: `En arrière|Buste droit, fléchis un peu plus les genoux, pousse avec les talons
Bras seuls|Pieds posés sans pousser, tire et pousse avec le dos et les bras
Jambes seules|Lâche les poignées mobiles, buste droit, ventre gainé`,
  gym: `Rondade|Élan de roue, ramène les jambes ensemble, repousse des mains, arrive à deux pieds
Flip arrière|Assis en arrière, bras vers le haut, corps gainé, repousse des épaules. Avec un encadrant
Salto avant|Monte d’abord, puis groupe et regarde le sol pour ouvrir. Avec un encadrant
Salto arrière|Saut vertical, bras hauts, genoux vers la poitrine, sans jeter la tête. Avec un encadrant
Roue|Main, main, pied, pied sur une ligne, jambes tendues, épaules ouvertes
Souplesse avant|Passe à l’appui renversé, ouvre les épaules, pose un pied puis l’autre
Souplesse arrière|Pars en pont, bras près des oreilles, pousse sur la jambe d’appui
Roulades avant et arrière|Menton rentré, dos rond, pousse sur les mains, ne roule pas sur la tête
Saut de mains|Course courte, mains loin devant, épaules qui repoussent, corps tendu
Bascule|Ramène les chevilles à la barre au bout du balancé, puis appuie bras tendus
Tour d’appui|Ventre contre la barre, bras tendus, tourne gainé d’un seul bloc
Équilibre sur les mains, ATR|Mains à largeur d’épaules, pousse le sol, côtes rentrées, contrôle avec les doigts
Gainage creux=hollow-hold
Appui tendu|Coudes verrouillés, épaules basses, corps gainé
L-sit=l-sit-au-sol
Planche groupée=planche-groupee
Tractions strictes=tractions-pronation
Montées en force à l’ATR|Épaules au-dessus des mains, monte les hanches avant les jambes, sans élan
Dips=dips
Montées à la corde|Bras puis pieds, corps gainé, redescends sans glisser
Grand écart face|Hanches vers l’avant, jambes dans l’axe, descends lentement après l’échauffement
Grand écart latéral|Genoux vers le plafond, bassin basculé vers l’avant, sans à-coup
Pont=pont-complet
Pince assise|Penche depuis les hanches, dos long, genoux tendus`,
  athle: `Départs en blocs|Hanches un peu plus hautes que les épaules, pousse les deux jambes, reste penché 10 à 15 m
Haies|Attaque la haie genou d’abord, buste penché, ramène vite la jambe arrière sur le côté
Vitesse lancée|Buste droit, genoux hauts, pied qui griffe sous le corps, visage relâché
Passage de témoin|Main arrière stable, annonce claire, donne sans ralentir
Longueur, élan réduit|Derniers appuis rapides, pied à plat sur la planche, genou libre qui monte
Longueur, élan complet|Vitesse progressive, garde le buste droit à l’impulsion, ramène les jambes devant
Triple saut|Cloche-pied, foulée, saut : trois appuis actifs de même rythme, buste droit
Hauteur|Course en courbe, impulsion pied extérieur, dos à la barre, hanches hautes. Tapis obligatoire
Perche|Mains hautes, planté bras tendus, impulsion vers l’avant. Avec un entraîneur
Poids|Poids contre le cou, pousse depuis la jambe arrière, tourne la hanche avant le bras
Disque|Bras long et relâché, la hanche précède l’épaule, disque lâché par l’index
Javelot|Bras tendu en arrière, bloque la jambe avant, coude haut puis fouetté
Marteau|Bras longs, contrepoids avec le bassin, tourne sur talon puis pointe. Zone dégagée obligatoire
Médecine-ball|Pousse des jambes, étends les hanches, finis avec les bras
Montées de genoux|Avant du pied, genoux à hauteur de hanche, buste droit
Talons-fesses|Talon qui remonte sous la fesse, buste droit, cadence rapide
Griffés|Monte le genou, déplie, puis ramène le pied activement sous toi
Pas chassés=pas-chasses-rapides
Foulées bondissantes=foulees-bondissantes
Cloche-pied=cloche-pied-enchaine
Sauts de haies=sauts-de-haies`,
  golf: `Wedges|Pieds rapprochés, poids un peu à gauche si tu es droitier, balle puis sol
Fers 7 à 9|Balle au centre, mains légèrement devant, descends sur la balle
Fers 4 à 6|Balle un peu avancée, même tempo, tourne complètement les épaules
Bois et hybrides|Balle avancée, balaye l’herbe, garde la hauteur de ta tête
Driver|Balle face au talon avant, buste un peu incliné en arrière, frappe en remontant
Coups travaillés|Change l’alignement des pieds et l’ouverture de la face, garde le même swing
Approches roulées|Geste de putting, mains devant, poignets fermes, balle qui roule vite
Approches levées|Face ouverte, balle au centre, garde de la vitesse
Sorties de bunker|Face ouverte, frappe le sable 3 à 5 cm derrière la balle, finis ton geste
Lobs|Face très ouverte, jambes souples, accélère sous la balle
À 1 mètre|Yeux au-dessus de la balle, geste court, garde la tête immobile
À 3 mètres|Balancier des épaules, même longueur à l’aller et au retour
À 10 mètres|Pense à la distance d’abord, allonge le geste sans taper plus fort
En pente|Lis la pente depuis le bas, vise le point où la balle tourne`,
  arc: `Allonge tenue|Dos qui serre, épaule d’arc basse, respire, relâche si tu trembles
Tirages à l’élastique|Épaule basse, tire avec le dos jusqu’au menton, sans lâcher d’un coup
Travail de la libération|Continue à tirer avec le dos, laisse les doigts s’ouvrir, main qui part vers l’arrière
Travail du clicker|Monte en tension régulière jusqu’au déclic, ne tire pas d’un coup
Yeux fermés|Tout près de la cible, sens tes appuis, ton ancrage et ton dos
Paille à 5 mètres|Ne vise pas un point précis : pense au geste, même ancrage à chaque flèche`,
  petanque: `Roulette|Genoux fléchis, boule lâchée bas, elle roule presque tout du long
Demi-portée|Paume vers le bas, boule posée à mi-chemin, bras souple
Plombée|Debout, lancer très haut avec un effet arrière, la boule tombe près du but
Derrière un obstacle|Choisis d’abord ta donnée, lève la boule, dose l’effet
Tir au fer à 7 mètres|Balancier droit, bras tendu, regarde la boule visée, pas la tienne
Tir à la rafle|Boule rasante, posée avant la cible, geste tendu
Carreaux|Tir au fer avec un effet arrière, vise le dessus de la boule`,
  equitation: `Trot enlevé|Monte et descends au rythme, mains fixes, talons bas
Trot assis|Bassin souple, dos droit, jambes longues, regarde devant
Sans étriers|Jambes longues, assieds-toi au fond, ne serre pas les genoux
Allongements|Pousse des jambes, laisse avancer la main sans perdre le contact
Arrêt et reculer|Redresse-toi, ferme les doigts, jambes légères, cède dès la réponse
Contre-galop|Garde le pli vers le pied de galop, grandes courbes, buste droit
Galop|Assis au fond, bassin qui suit, mains souples avec l’encolure
Transitions|Prépare par une demi-parade, jambes avant mains, relâche ensuite
Cercles et voltes|Regarde le cercle, jambe intérieure à la sangle, extérieure un peu reculée
Cession à la jambe|Jambe intérieure qui pousse, cheval presque droit, avance et croise
Épaule en dedans|Épaules à l’intérieur, hanches sur la piste, jambe intérieure active
Appuyers|Pli dans le sens du déplacement, jambe extérieure reculée, garde l’impulsion
Croisillons|Équilibre en avant léger, mains le long de l’encolure, regarde après l’obstacle
Verticaux|Galop régulier, dos droit à l’abord, suis avec les mains
Oxers|Plus d’impulsion, reste avec le mouvement, ne regarde pas en bas
Barres au sol|Garde le rythme et le trait droit, buste souple
Longe|Reste au centre, longe jamais enroulée autour de la main, voix et position`,
};
const lire = (sp, t) => t.split('\n').filter(Boolean).map(x => { const [a, c = ''] = x.split('|'), [nom, exo = ''] = a.split('='); return { cle: `${sp}:${slug(nom)}`, sp, nom, exo, c }; });
const G = Object.fromEntries(Object.entries(T).map(([sp, t]) => [sp, lire(sp, t)]));
export const SPORTS_G = Object.keys(G);
// Gestes d'un sport, et rangement par atelier
export const gestes = sp => G[sp] || [];
export const parAtelier = sp => { const l = gestes(sp), vus = new Set(); return Object.entries(LIB[sp] || {}).map(([k, st]) => [k.split('#')[0], st.map(x => x.split('|')[1]).map(n => l.find(g => g.nom === n && !vus.has(g) && vus.add(g))).filter(Boolean)]).filter(x => x[1].length); };
export const geste = cle => gestes(cle.split(':')[0]).find(g => g.cle === cle);
// Identifiant de la démonstration 3D : celle de l'exercice, sinon celle déclarée dans gestes-demo.js
export const demoDe = g => g.exo || DEMO[g.cle] || '';
