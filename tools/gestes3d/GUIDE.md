# Écrire des démonstrations 3D (Sportpagnan)

Un mannequin montre chaque exercice en boucle. Exigence du client : « sois surtout plus propre dans la mécanique des mannequins ». **Un geste douteux ne passe pas** : mieux vaut le mettre en réserve que le livrer faux.

## Où travailler
- Tout est dans `/tmp/w`. Ta liste : `lots/<LOT>.txt` (id | nom | anglais | groupe | matériel | par côté | consigne). Tu écris **uniquement** `lots/<LOT>.js` (et des images dans `shots/<LOT>_*.jpg`). Ne touche ni aux autres fichiers, ni au dépôt git, et n'écris jamais dans les fichiers des autres lots : d'autres agents travaillent en même temps. Un défaut du moteur se signale dans ton rapport.
- Lis d'abord `gestes.js` (32 exemples validés, c'est LE modèle), `commun.js` (matériel partagé), la classe `Perso` (`pose`, `leg`, `arm`) et `piste` dans `moteur.js`, `OBJ` dans `scene.js`, le muscle-up, l'épaulé et le nordic curl dans `exos.js`.
- Ton fichier est concaténé après les autres dans un module : mets chaque geste dans un bloc `{ … }`, aucune déclaration globale hors bloc. Nouveau matériel : `OBJ.<lot>_nom=o=>…` (préfixe du lot en minuscules), `userData.maj(p,o,an)` pour suivre le corps à chaque image.

## Repères
- Mètres. +z devant le personnage, +x = sa gauche, y vers le haut, sol y=0. `p` = centre du bassin (debout : m ≈ .988, f ≈ .903). `pr` = [tangage, lacet, roulis] du bassin en degrés : tangage + = buste vers l'avant ; −90 = sur le dos (tête vers −z) ; +90 = à plat ventre (tête vers +z) ; 180 = tête en bas. `sp` = flexion de la colonne (+ = s'enroule, − = cambre), réparti sur 5 vertèbres ; `hd` = tête par rapport au buste.
- `f` = appui de l'avant-pied [x,y,z, talon levé, ouverture, roulis], `k` = direction du genou, `h` = point de prise dans la main, `e` = direction du coude, `t` = direction du pouce, `w` = [flexion poignet, mélange, direction des doigts xyz] (mélange 1 : doigts imposés, main posée à plat = paume), `c` = fermeture de la main, `g` = [haussement, avancée d'épaule], `B` = canal d'objet. Sans suffixe : les deux côtés en miroir ; `fL`,`fR`,`hL`… : un seul côté (aucun miroir n'est appliqué, les valeurs sont en repère absolu).
- `ajoute(id,{sexe,objets,fort,aide,cam,T:[attente,aller,pause,retour],n:[4×[nom,texte]],ch})` : aller-retour. `ch` = fonction u∈[0,1]→pose, ou liste [[u,pose]…]. Autres mouvements (étapes multiples, un côté puis l'autre, sauts, courses, tenues) : `k:[[t,pose]…]` + `etapes:[[tDébut,nom,texte,tImageDeRéférence]…]` + `debut` (instant représentatif), et `boucle:1` si le mouvement est cyclique (première et dernière clé identiques). `lent:<1` (ex. .4) pour les gestes explosifs : temps en vitesse réelle, l'appli ralentit. Objets : `{barre:1}` ou `{banc:{y:.43,l:1.2}}`.
- Muscles (`fort` = principaux 1 à 3, `aide`) : quadriceps ischios fessiers mollets abdos obliques lombaires dorsaux trapèzes pectoraux épaules triceps biceps avant-bras fléchisseurs. adducteurs. (« dorsaux » = grands dorsaux ; n'invente pas d'autre nom.) Étirement : muscles étirés.
- `cam` : c centre visé, h/l hauteur et largeur cadrées (tout le geste et le matériel doivent tenir, avec un peu de marge), az azimut (0 face, 90 profil côté gauche, 180 dos), el élévation. Prends l'angle qui montre le mieux le geste, en 3/4 en général. Avec barre et disques : az ≈ 47-58. `suit`/`fs` : la caméra suit le bassin (voir muscle-up).
- Alterne `sexe` m/f. Longueurs dans `DIM`, `BR`, `SH`. Aides : `ep` (épaule), `loc`, `jambe`, `pied`, `chev`, `pousse`, `deb`, `mix`, `mx`, `ss`, `cycle`.
- Textes : français, phrases courtes, tutoiement à l'impératif, apostrophe ’, pas de tiret long ni de flèche. Cohérents avec la consigne de la liste. Quatre étapes en général, deux pour une tenue.

## Règles de mécanique
1. Pieds et mains en appui ne glissent pas et ne traversent rien. Pas de membre ni de matériel dans le corps, le banc, le sol. Les objets tenus restent dans la main, et touchent ce qu'ils doivent toucher.
2. Le genou suit l'orteil. Coude et genou ne se plient que dans le bon sens. Le vecteur `e`/`k` ne doit jamais être presque parallèle à l'axe épaule→main ou hanche→cheville : c'est la cause des retournements. Fais-le tourner progressivement si le membre change de direction.
3. Longueurs constantes : bras tendu = main sur un arc autour de l'épaule (utilise `ep`), corps rigide = rotation autour de l'appui (exemple : pompes).
4. Équilibre plausible : centre de masse au-dessus de l'appui. En l'air : trajectoire parabolique du bassin, appel puis réception amortie.
5. Rythme naturel, sans à-coup ; descente plus lente que montée en musculation. Tenue : respiration légère (voir gainages).
6. Le geste est celui d'un bon pratiquant et correspond exactement au nom (prise, amplitude, posture). Réfléchis à la vraie technique avant d'écrire.
7. Un exercice « par côté » se montre d'un seul côté. Une variante se construit à partir du geste de base en réutilisant une fonction, avec une différence visible.

## Contrôle (obligatoire, dans l'ordre, pour chaque geste)
- `cd /tmp/w && LOT=<LOT> node ctl.mjs id1 id2…` : écarts de prise (> .02 = à corriger, sauf bras ou jambe volontairement tendu < .03), vitesse max (pic isolé = saut), rotation max (> 700°/s hors geste explosif = retournement), barre dans le corps, corps sous le sol (SOL < −.015).
- `LOT=<LOT> bash planche.sh <LOT>_a.jpg id1 id2 id3 id4` puis **ouvre l'image avec Read** (`shots/…`) : 5 vues par geste. 4 ou 5 gestes par planche au plus. Regarde vraiment : mains, coudes, genoux, pieds, contacts, posture, cadrage.
- `LOT=<LOT> G=300,300,6 node dev.mjs <LOT>_b.jpg id "t:az:el:zoom,…"` : instants choisis (transitions, contacts, zoom <1 pour voir de près). Toujours au moins une vue de profil (az 90) et une de face pour un geste nouveau.
- `LOT=<LOT> node coude.mjs id t0 t1 dt` : trace du bras gauche.
- Quatre processeurs partagés : pas de commandes en parallèle, pas de boucle d'attente. Corrige, revérifie seulement ce qui a changé.

## Rapport final (court)
Pour chaque id : `ok` ou `réserve : raison` (geste retiré du fichier, ou trop douteux). Signale le matériel ajouté et les défauts restants, honnêtement. Ne recopie pas le code.
Écris le même rapport dans `lots/<LOT>.md`.

## Leçons de la première vague (143 gestes faits : `lots/M*.js`, `lots/C*.js`)
- Réutilise les solutions déjà trouvées quand elles existent : lis les lots utiles (corps placé par ses appuis et son centre de masse : C2, C3 ; vraie position de l’épaule pour des bras tendus : `OBJ.m1_` dans M1 ; pieds surélevés : `appui` dans C1 ; marche et pas : `enchaine` dans M3). Recopie ce qu’il te faut dans ton bloc : l’ordre de chargement des lots ne garantit rien, et les autres lots ne sont pas chargés pendant tes contrôles.
- `ep` ignore l’élévation de l’épaule quand le bras monte : un bras « tendu » reste plié à 130°. Vérifie l’angle du coude avec `coude.mjs`.
- `ctl.mjs` ne voit pas les mains, haltères et avant-bras qui entrent dans le corps. Passe aussi `LOT=<LOT> node heurt.mjs ids…` et `LOT=<LOT> node pen.mjs ids…`.
- `fondu:1` : l’image s’efface brièvement en fin de boucle, pour un geste qui ne revient pas à son départ (dernier recours, préfère un vrai retour ou `boucle:1`).
- `sac`, `cible`, `poulie` et `mur` s’effacent quand ils cachent le geste.
- En l’air, vérifie que le bassin suit une parabole et que la durée de vol est crédible (h = 1,226·t² pour t = durée totale de vol).

## Lots S : gestes techniques des sports
- La liste `lots/S?.txt` donne les gestes à faire et les noms des étapes d’ateliers. Chaque entrée porte `nom:'…'` (titre affiché, français, simple : « Cross, direct du bras arrière »). Vérifie que ton id n’existe ni dans `js/exos.js` du dépôt, ni dans un autre lot (`grep -l "'id'" lots/*.js lots/S*.txt`).
- Écris aussi `lots/<LOT>.json` : `{"sport":{"Nom exact de l’étape":"id", …}, …}`. Tu peux y utiliser aussi les 309 id de la bibliothèque (`js/gestes3d-liste.js` du dépôt) quand une étape est exactement ce geste (« Pompes » → `pompes`, « Low kick » en boxe et en muay → même id). Pas de correspondance approximative : une étape de jeu, d’allure, de repos ou un enchaînement libre n’a pas de geste.
- Droitier par défaut : garde de combat pied gauche devant, coups forts à droite.
- Deux personnages : `duo:{sexe:'f',k:[[t,pose]…],pre(o2,t,p){}}` (l’autre mannequin, forcément de l’autre `sexe` que le premier, mêmes canaux, même durée). `pre` reçoit la pose déjà calculée du premier (`p.mainL`, `p.p['foot.L']`…) pour accrocher une main. Les écarts du second sortent avec le préfixe `duo_`. `heurt`, `pen` et `ctl` ne contrôlent que le premier : regarde les images de près.
- Tu connais la technique : décris-toi chaque geste phase par phase (appuis, hanches, épaules, bras, regard) avant d’écrire, et vérifie à l’image que la chaîne pieds, hanches, épaules, main est dans le bon ordre. Un geste rapide porte `lent` autour de .3 à .5.
- Objet lancé ou frappé : il part de la main, de la raquette ou du pied à l’instant exact du contact, dans la bonne direction, puis suit une parabole et sort du cadre.
- Mieux vaut 15 gestes impeccables que 25 moyens : mets en réserve sans hésiter.

## Lots T : suite des gestes de sport
- Les lots S1 à S7 sont en ligne : lis celui de ton domaine avant tout. Les blocs sont privés, recopie ce qu'il te faut avec un préfixe à toi. Ne modifie aucun lot S.
- Contrôle `LOT=T1 bash film.sh …` : écris `lots/T1.ids` (une ligne `id|` par geste), copie-le en `lots/R_T1.txt` et ton js en `lots/R_T1.js`, puis `bash film.sh R_T1` : bandes de 8 images par geste dans `shots/F_R_T1_n.jpg`. Regarde-les toutes : c'est ce que je regarderai.
- La correspondance `lots/T?.json` utilise les noms exacts de la liste (sans la consigne entre parenthèses). N'y mets que ce qui est vraiment `ok`, jamais une réserve.
- Critère de tri du client : « sois surtout plus propre dans la mécanique des mannequins ». Un bras qui traverse un corps, un poignet qui se retourne, un pied qui glisse à l'œil nu : réserve.
- Ton rapport : 15 lignes au plus (ok, réserves avec raison, défauts visibles, points d'intégration).
