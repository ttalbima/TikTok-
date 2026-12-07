# Notes — options par défaut et points non vérifiés

## Vidéo 001 — Pourquoi tu trouves que 9,99 €…
- Sujet choisi sans recherche de tendances payante (aucun crédit vidIQ dépensé).
- Les prix exacts de l'expérience de 2003 ne sont pas cités : les sources secondaires divergent
  (34/39/44 $ ou 44/49/54 $) et l'article original n'a pas pu être lu en entier. Le script dit
  seulement « trois prix, celui du milieu finit par 9 », ce qui est vrai dans les deux versions.
- Les exemples 3,60/3,59 et 4,00/3,99 illustrent la règle de l'étude de 2005 ; ce ne sont pas
  les chiffres de l'étude.
- Les chercheurs ne sont pas nommés à l'écran ni à l'oral (règle « aucune personne vivante »).
- L'ampleur de l'effet est discutée : une étude de 2022 (PLOS ONE) ne l'a pas reproduit en ligne.
  Le script reste donc sur les deux études publiées, sans généraliser.
- L'origine « caisse enregistreuse » n'a aucune preuve d'archive : présentée comme légende.

### Fabrication de la v1 (vidéo 001)
- Voix : ElevenLabs, voix « Adrien Clairon » (id c365oriviHmAhyLhpuN6), modèle eleven_v4. Une seule prise :
  la seconde a échoué faute de crédits (quota de 10 000 atteint, 564 crédits restants après la prise).
  Une vidéo coûte environ 1 340 crédits : la prochaine voix attendra le renouvellement du quota.
- La prise durait 72,2 s, sous le minimum de 75 s. Elle a été ralentie de 4,5 % et les six respirations
  entre paragraphes allongées de 0,25 s : durée finale 77,6 s. Réglages dans `voix.json`.
- Minutage mot à mot : faster-whisper (modèle medium), recalé sur le texte du script.
- Police Anton installée depuis le paquet @fontsource/anton (licence OFL), Inter pour les sous-titres.
- Nuances ajoutées à la palette pour les objets seulement (vert clair, or foncé, crème foncé, corail foncé, bleu moyen).
- Les prix de l'expérience de 2003 étant incertains, les trois étiquettes affichent « - CHER », « …9 », « + CHER ».
  Dans le graphique, les deux prix extrêmes ont des ventes proches et le prix en 9 domine : c'est le sens du
  résultat publié, pas ses chiffres.
- Son non écouté (impossible ici). Mesures : −13,0 LUFS, musique 26 dB sous la voix (300–5000 Hz),
  pointes des bruitages 5 dB sous la voix. 98 bruitages, tous liés à une action visible.
- Environnement cloud « tiktok » créé pour autoriser le téléchargement de la voix et du modèle de minutage.

## Refaire une vidéo
1. `python3 studio/align.py <vidéo>/audio/voix-brute.mp3 <vidéo>/audio/mots-bruts.json` (avec HF_HUB_DISABLE_XET=1)
2. `python3 studio/prep_voice.py <vidéo>` → `audio/voix.wav`, `mots.json`
3. `node studio/render.js <vidéo> sheet` → planche de contrôle ; `scene <n>` pour refaire une scène ; `all` pour tout
4. `python3 studio/audio.py <vidéo> v1` → `livraison/`

### v2 (vidéo 001)
- Musique remontée de 10 dB (16 dB sous la voix au lieu de 26) : elle était inaudible en v1. Image, voix et bruitages inchangés ; l'image muette de la v1 reste valable.

### v3 (vidéo 001)
- Musique baissée de 5 dB par rapport à la v2 (21 dB sous la voix). Image, voix et bruitages inchangés.

## Vidéo 002 — Le jour où un pays a imprimé un billet de cent trillions
- Sujet choisi sans recherche de tendances payante. Format « Le jour où… », fin en boucle.
- « Environ toutes les quinze heures » : les sources donnent 15 h, 15,6 h ou 16 h (une seule dit 11 h).
- « Le triple le lendemain » et « perdre les deux tiers en une nuit » sont calculés à partir de l'inflation quotidienne de 207 %.
- « L'un des pires records d'inflation de l'histoire » plutôt que « le record » : une étude de 2022 le conteste, et la source du record porte un nom de marque, non cité.
- Le taux de conversion du forint (4 × 10^29) est dit « un nombre à trente chiffres », sans le prononcer.
- « La guerre vient de finir, le pays est ruiné, l'État imprime des billets » : contexte général, non chiffré.
### Fabrication de la v1 (vidéo 002)
- Voix : même voix que la vidéo 001 (Adrien Clairon, eleven_v4), deux prises générées après recharge du compte.
  Prise 1 retenue (74,3 s, la plus longue) ; la prise 2 est conservée dans `audio/voix-brute-prise2.mp3`. Choix fait sans écoute.
- Voix ralentie de 2 % et silences de plus de 0,6 s raccourcis : durée finale 76,1 s.
- « pengős » écrit « pengueus » pour la synthèse ; la prononciation n'a pas pu être vérifiée à l'oreille.
- La transcription plaçait « 1946 » une seconde trop tard : `prep_voice.py` recale désormais les débuts de mots sur les
  reprises de voix mesurées, et un début a été corrigé à la main (`starts` dans `voix.json`).
- Les plans de la vidéo ont été dessinés avant la voix, sur un minutage provisoire, puis recalés sur la vraie voix.
- Mesures : −13,1 LUFS, musique 21 dB sous la voix, pointes des bruitages 5 dB sous la voix, 111 bruitages. Son non écouté.

## Recentrage de la niche (après la vidéo 002)
- Retour du propriétaire : la vidéo 001 plaît plus que la 002, jugée peu intéressante pour le public français. Demande : une niche très serrée où celui qui aime une vidéo aime toutes les autres.
- Décision : niche unique « Les pièges des prix », format unique « Pourquoi tu… », décor français. Les formats « Le jour où… » et « Le vrai prix de… » sont abandonnés.
- La vidéo 002 est conservée mais hors niche. Les sujets à venir sont dans `sujets.md`, le guide de création des comptes dans `guide-comptes.md`.

## Règle de variété (demande du propriétaire)
- Les vidéos ne doivent pas se répéter. Niche et promesse fixes ; univers, famille de hook, structure, fin, objet vedette et tonalité de la musique tournent. Le format unique « Pourquoi tu… » est remplacé par quatre familles de hook.

## Marque à éviter
- « Caddie » est une marque déposée en France (signalé pendant la fabrication de la vidéo 005) : on dit et on écrit « chariot ». Le dossier de la vidéo 005 garde son nom d'origine.

## Lot des vidéos 003 à 015
- Fabriquées en parallèle par des agents, une par dossier ; chaque dossier contient son `script.md`, `sources.md` et `notes.md` (points non vérifiés, écarts).
- Les objets propres à une vidéo sont définis en tête de son `plans.js`, pas dans `studio/objets.js`.
- Les vidéos 011 à 014 ont été interrompues par une limite d'utilisation du compte Claude, puis terminées (rendu, son, contrôle) dans la session principale.
- Plusieurs scripts dépassent légèrement 225 mots (jusqu'à 239 pour la 004) : la voix parle plus vite que 2,5 mots/s, et la durée reste entre 75 et 90 s.
- Vidéo 010 : voix ralentie de 6 % et respirations allongées, les deux prises étant courtes (68 s). À réécouter en priorité.
- Aucune des treize n'a été écoutée ; les prises de voix ont été choisies à la durée.

## Élargissement de la thématique (22/11/2026)
- Le propriétaire refuse une niche qui s'épuise en quelques mois. Thématique élargie : « Les pièges de l'argent au quotidien », six piliers, même promesse, même charte. Les vidéos 001 et 003 à 015 restent valables (pilier 1).
- Nom de compte recommandé : piegesdelargent (aucun profil public trouvé sur TikTok ni Instagram le 22/11/2026).

## Rôle de chef d'orchestre (22/11/2026)
- Le propriétaire demande qu'aucun sujet ne démarre sans sa validation, et confie à la session principale la coordination des agents (connexions, adaptations). Agents créés : fabrication, verification (en plus de croissance). Chaîne de travail dans CLAUDE.md.
- Les fabrications 016 à 018 ont été arrêtées par le propriétaire après la voix (crédits ElevenLabs déjà dépensés) : scripts et voix gardés pour reprise après validation.

## Audit de structure des vidéos 001 et 003 à 015 (22/11/2026)
- Résultat de studio/controle_structure.py : aucune ne respecte toute la structure. Hooks de 3,3 à 6,8 s (sauf 010 et 014), retainers qui finissent entre 9,8 et 15,1 s au lieu de 8 s, fins trop longues (004, 007, 010, 011, 013, 014, 015), hooks sans « tu » (005, 009, 012), défis à deux actions (004, 007, 010, 013). Boucles (001, 005, 008, 011, 014) et durées (75-90 s) conformes, variété respectée entre vidéos consécutives.
- Cause : budgets de mots non chiffrés et aucun contrôle automatique. Corrigé : budgets dans CLAUDE.md et dans les agents, contrôle obligatoire.

## Leçon : décalage d'indices (22/11/2026)
- La première version de studio/remap_plans.py décalait aussi les largeurs d'objets (« w: 200 » dans O.coin, O.person…), signalé par un agent de retouche. Corrigé : l'outil ne décale plus que les « w: » qui désignent un mot déclencheur. Les 12 vidéos en retouche sont corrigées à la main par les agents, d'après plans-avant.js.

## Retouche de structure des vidéos 001 et 003 à 015 (22/11/2026)
- Méthode : remontage de la voix existante (phrases coupées ou déplacées) avec `studio/montage_voix.py`, 9 phrases courtes réenregistrées en une seule prise (920 crédits ElevenLabs, `videos/_retouches/`), indices des plans décalés avec `studio/remap_plans.py`, plans du début et de la fin refaits par trois agents `fabrication` en mode retouche.
- Résultat : `controle_structure.py` répond OK sur les 14 vidéos. 008 et 014 n'ont demandé aucun changement d'image ni de son (seul le découpage du script était mal étiqueté).
- Trois agents qui rendent en même temps saturent la mémoire : `render all` plante. Rendre scène par scène, ou un seul agent de rendu à la fois.
- Après une retouche qui supprime des plans, effacer les anciennes images de `build/planche/` avant de refaire les planches.
- Restent à faire : écoute par le propriétaire (raccords de voix), contrôle indépendant par l'agent `verification`, et deux défauts d'image du corps de la 003 signalés par un agent (titres « ENCORE + FORT » et « TON CHOIX »), non vérifiés.

## Retours du propriétaire sur les versions retouchées (23/11/2026)
- Vidéos 1 et 10, « bug » avant « Résultat » (et avant « Ton cerveau lit » dans la 1) : silences insérés au mauvais endroit, parfois en plein mot, parce que les outils se fiaient aux heures de mots de la transcription. Corrigé dans `montage_voix.py` et `prep_voice.py` : on ne coupe et n'insère que dans un silence mesuré. La voix de base de la 10 a été refaite sans pauses ajoutées.
- Vidéo 4 : flèche corail sur fond corail. Corrigé (flèche bleu nuit sur ce fond).
- Vidéo 8 : la fin répétait « regarde bien ce message », doublon avec le début quand la vidéo boucle. Phrase coupée. Même défaut corrigé d'office sur la 14 (« Et regarde bien ce paquet… »). La 11 finit encore sur « ce petit message rouge… » : laissé tel quel, à trancher par le propriétaire (la couper ferait passer la vidéo sous 75 s).
- Vidéo 9 : un plan de 0,6 s (« UN NOM ») passait trop vite. Supprimé ; « UN NOM » s'affiche dans le plan des chercheurs.
- Règles ajoutées au cahier des charges et aux agents. Nouvelles versions : 001 v5, 008 et 014 v2, les autres v3.

## Retour du propriétaire du 23/11/2026 (suite) — plans éclair et raccords de voix
- Raccord de voix : l'ancienne coupe débordait sur le mot suivant (bout de phrase parasite avant « Ton cerveau lit » dans la 001). `studio/montage_voix.py` coupe maintenant dans le silence mesuré entre deux mots, sans jamais déborder. Appliqué seulement à la 001, la 004 et la 009.
- Plans éclair : le moteur (`studio/engine.js`) refuse tout plan de moins de 0,8 s. Deux plans courts qui se suivent n'en font qu'un ; un plan court isolé est retiré et le plan précédent reste à l'écran. Appliqué seulement aux vidéos 001, 004 et 009.
- Cohérence visuelle : quand une phrase tient sur deux plans, le même objet reste à l'écran et un seul élément change (004 : le pull reste, l'étiquette passe à « ? € » ; 009 : la carte reste pendant toute l'accroche). Pas de plan fait seulement de texte et de points d'interrogation.
- Nouvelles versions : 001 v6 ; 004 et 009 v4 uniquement. Les 11 autres vidéos avaient été refaites sans que le propriétaire le demande : il a refusé, elles ont été remises dans leur état précédent (008 v2, 010 v3, 014 v1, les autres v2).
- RÈGLE : ne corriger que les vidéos désignées par le propriétaire. Ne jamais étendre une correction aux autres vidéos sans son accord.
- RÈGLE (propriétaire, 23/11/2026) : après chaque correction, envoyer tout de suite le mp4 corrigé dans la discussion, sans attendre qu'il le demande.

## Décisions du propriétaire du 23/11/2026 (soir)
- Vidéo 002 supprimée du projet.
- Voix : le fichier ElevenLabs brut, tel quel (option `"brut": true` de `voix.json`, lue par `studio/prep_voice.py`). Aucun crédit dépensé : les fichiers étaient déjà dans `audio/voix-brute.mp3`. Ne régénérer aucune voix sans sa demande.
- Règle des 1,5 s : une animation différente toutes les 1,5 s au plus. Le moteur varie l'entrée de caméra à chaque plan et ajoute une relance de caméra dans tout trou de plus de 1,5 s ; les plans de moins de 0,8 s sont fusionnés ou retirés. Règle ajoutée à l'agent `fabrication`.
- Les 14 vidéos sont refaites sur ces bases, avec les plans de leur première version. Reportés à la main : le pull de la 004 et l'accroche de la 009 (la carte reste à l'écran).
- Durées obtenues : 001 72,8 s ; 003 74,4 ; 004 77,4 ; 005 75,1 ; 006 75,3 ; 007 74,3 ; 008 78,1 ; 009 75,6 ; 010 69,3 ; 011 77,2 ; 012 75,2 ; 013 76,1 ; 014 76,5 ; 015 74,1.
- Visuels éclair (retour du propriétaire, 23/11/2026) : des titres et objets entraient juste avant le changement de plan et ne restaient que 0,1 à 0,4 s. Le moteur impose maintenant 1 s minimum à l'écran pour chaque objet (`V.minVu`) et 1 s minimum par plan (`V.minShot`). Les 14 vidéos sont refaites : 001 v8 ; 004 et 009 v6 ; 010 v5 ; 014 v3 ; les autres v4.

## Consignes du propriétaire du 26/11/2026
- Il valide chaque script avant tout démarrage (voix et image comprises).
- Émotions entre crochets dans les scripts, pour la voix ElevenLabs.
- Visuels plus modernes et dynamiques ; pistes repérées à tester : collection `iart-ai/motion-skills`, skill `gsap-animation` (notedit/happy-skills), skills Remotion. Rien n'est installé ni testé à ce stade.
- La vidéo 001 est à refaire : script proposé dans `videos/001-pourquoi-tu-9-99/script-propose.md`, en attente de validation.
- 001 v9 (26/11/2026) : script validé, voix eleven_v4 avec balises d'émotion (aucune n'est prononcée, vérifié par transcription), 2 prises, 2 808 crédits. La voix expressive parle plus vite : 68,4 s au lieu de 75 s visés. Pour les prochains scripts avec émotions, viser 225 à 240 mots.
- Style visuel 2 (`V.style = 2` dans plans.js) : titres qui entrent mot par mot derrière un cache, transitions poussées ou en cercle entre les plans, fonds animés (halo et formes qui dérivent), ombres douces, entrées sans rebond. Inspiré des fiches « kinetic-typography » et « motion-art-direction » de la collection iart-ai (MIT), lues comme référence ; aucun code externe installé. Les anciennes vidéos gardent le style 1 tant que `V.style` n'est pas posé.
- Sous-titres : corrigé un recouvrement d'une image entre deux blocs (moteur). Il existe encore dans les vidéos 003 à 015 déjà rendues.
- 26/11/2026 : le propriétaire valide la voix de la 001 v9 (« très bien, n'y touche plus ») mais trouve les visuels encore vieillots, surtout les couleurs. Palette du style 2 changée (moteur, `PAL2`/`BG2`) : indigo #2A1E8C, violet #5B3BF5, turquoise #00A88A, lilas #E2D9FF, blanc froid #F7F5FF, rose vif #FF4F7B, citron vert #C8F560 ; fonds en dégradé, pas de fond noir ni jaune. 001 v10 envoyée, en attente de son avis. La charte d'origine (vert billet, bleu nuit, crème, jaune or, corail) reste celle des autres vidéos tant qu'il n'a pas tranché.
- 26/11/2026 : le propriétaire valide la 001 v10 et la nouvelle palette (« j'aime bien, pars sur ça »). Photo de profil et bannière refaites aux nouvelles couleurs. Vidéo suivante : 003, script proposé dans `videos/003-le-menu-du-milieu/script-propose.md`, en attente de validation.
- 003 v5 (26/11/2026) : script validé avec fin en boucle, 235 mots → 75,7 s (la cible de 225 à 240 mots est la bonne). Voix eleven_v4 brute, 2 prises, 3 056 crédits. La transcription entend « Et on ajoute » là où le script dit « Mais on ajoute » : à vérifier à l'écoute. Plans du corps repris de la v1 et recalés, accroche et fin réécrites (la dernière image reprend la carte fermée du premier plan).
- 26/11/2026 : scripts proposés pour 004 à 008 (`videos/<dossier>/script-propose.md`), tous avec émotions, accroche ≤ 8 mots avec « tu », accroche + retainer ≤ 22 mots, 228 à 233 mots, fin en boucle. Faits repris des sources déjà vérifiées, aucun fait nouveau. En attente de validation du propriétaire : rien n'est lancé.
- 26/11/2026 : vidéos 004 à 008 refaites dans la nouvelle charte après validation des cinq scripts. Durées : 004 75,6 s ; 005 74,3 s ; 006 74,7 s ; 007 72,6 s ; 008 78,1 s. Voix : 15 706 crédits pour les cinq (deux prises chacune). Outil : `studio/nouvelle_voix.py` (installe la voix brute, minute, recale les plans) ; il reste à réécrire à la main l'accroche, le retainer, les phrases ajoutées et la boucle.
- Leçons : avec la voix à émotions, 230 mots donnent 72 à 78 s selon le texte : viser 235 à 240 mots. Sur deux lignes de titre, la seconde ne descend pas sous y = 1210 (sinon elle touche le sous-titre). Les nombres font bouger le découpage des mots (« 31 € » devient « 31 euros ») : toujours relire les indices des plans chiffrés après un changement de voix.
- 26/11/2026 : scripts proposés pour 009 à 015 (`videos/<dossier>/script-propose.md`), en attente de validation : rien n'est lancé.

## 27/11/2026 — les 14 vidéos sont dans la nouvelle charte
- 009 à 015 refaites par l'agent `fabrication`, une vidéo par agent, avec `studio/PROCEDURE-refonte.md`. Voix : 22 162 crédits pour les sept (deux prises chacune). Durées : 009 77,8 s ; 010 72,1 ; 011 81,6 ; 012 78,7 ; 013 76,5 ; 014 77,0 ; 015 81,6.
- Deux agents en même temps ont atteint la limite d'utilisation du compte Claude (013 et 014 coupés, repris ensuite avec SendMessage sans perte). Préférer un seul agent de fabrication à la fois.
- Défauts connus, non corrigés (en attente de l'avis du propriétaire) : rythme moyen de 1,44 à 1,7 s par plan au lieu de 1,3 (voix rapide + minimum de 1 s par plan) ; quelques titres en avance de 0,3 à 0,5 s sur le mot ; croix ou loupe qui masque un mot (010 plan 40, 013 plans 34 et 42, 014 plan 46) ; aliments en vert citron dans 009, 011, 013 ; écarts possibles entre voix et script à vérifier à l'écoute (010 « Compte tes pas », 014 « n'a pas bougé », 015 « vingt » vers 51,8 s, 011 « Baisser »).
- `controle_structure.py` ne sait pas lire les scripts à balises d'émotion sans `blocs.json` : à adapter avant la prochaine série. Les sous-titres du sommaire `comptes/optimisation-par-video.md` reprennent encore les anciennes accroches pour plusieurs vidéos : à refaire par `croissance` une fois les vidéos validées.

## Deux cadrages par réseau (demande du propriétaire, 03/12/2026)
- Le propriétaire veut deux fichiers par vidéo : un pour TikTok et YouTube Shorts, un pour Instagram Reels, sans rien de caché par les boutons des applis.
- Fait sans toucher aux plans : `CADRE="nom:échelle:dx:dy:ySousTitres" node studio/render.js <dossier> all` réduit et décale le contenu et les sous-titres, fonds plein écran, sortie dans `build-<nom>/`. Le son est repris tel quel du mp4 déjà livré (`ffmpeg -map 0:v -map 1:a -c copy`).
- Réglages : TikTok et Shorts `tiktok-shorts:0.85:-45:-40:1330` ; Reels `reels:0.92:-20:0:1400`.
- Zones de boutons retenues (guides tiers qui ne s'accordent pas, aucune valeur officielle relue) : TikTok et Shorts : haut 150 px, bas à partir de y = 1480, colonne droite x > 900 entre y = 800 et 1560 ; Reels : haut 220 px, bas à partir de y = 1480, colonne droite x > 975 entre y = 1000 et 1560.
- Fait pour 006 et 014 (jour 2). Planches de contrôle avec les zones en rouge : `comptes/controle-cadrage/`. À faire pour les autres vidéos seulement quand le propriétaire les demande.

- 03/12/2026 : les 12 vidéos des jours 2 à 7 (toutes sauf 010 et 004, déjà publiées) existent en deux cadrages (`-tiktok-shorts.mp4`, `-reels.mp4`), avec planches dans `comptes/controle-cadrage/` et miniatures dans `comptes/miniatures/tiktok-shorts/` et `reels/`. Son repris tel quel des versions livrées.

- 04/12/2026 : essai « personnages qui jouent la scène » (`studio/acteurs.js`, `O.acteur`) sur les 28 premières secondes de la 009 : `videos/009-carte-ou-especes/essai-acte/`. En attente de l avis du propriétaire ; la bulle commentateur (`studio/perso.js`) n a pas été retenue.

- 04/12/2026 : le propriétaire a validé le style « scènes jouées par des personnages » (`studio/acteurs.js`, `O.acteur`) et veut qu on voie bien les actions (écriture : feuille en gros plan + stylo + table). 009 v8 et 001 v11 refaites ainsi, voix inchangée, son recalculé par `audio.py`. Plans précédents gardés : `plans-v7.js` (009), `plans-v10.js` (001). Fonds des plans avec personnages : lilas, blanc froid, turquoise seulement. Manques du moteur relevés : accessoires de tête, objets tenus (étiquette, catalogue, loupe, pièce), pose assise.

- 05/12/2026 : essai 3D demandé par le propriétaire (three.js 0.147, rendu logiciel dans Chromium, environ 0,85 s par image) : `studio/3d/` (scene.js, surcouche.js, rendu.js), sortie `videos/009-carte-ou-especes/essai-3d/009-essai-3d.mp4` (9 s, accroche de la 009). Personnage façon figurine, pas photoréaliste. En attente de son avis.

- 05/12/2026 : le propriétaire préfère la 2D à la 3D (dit après avoir vu l essai 3D). On reste en 2D avec les personnages ; ne pas reproposer la 3D.

- 05/12/2026 : deux essais de format en 2D, avec les voix existantes (aucun crédit) : `essais/test-ecran/` (début de la 003, la carte devient un écran de jeu, chrono, main du spectateur qui coche) et `essais/pov/` (passage de la 009 vu par les yeux du spectateur : ses mains tiennent billet, portefeuille, carte). En attente de l avis du propriétaire.

- 05/12/2026 : 013 v6 et 008 v6 refaites avec les personnages (plans précédents : `plans-v5.js`), voix inchangée. Dans les fiches, « vidéo similaire » YouTube = la plus proche par le sujet (remarque du propriétaire : varier).

- 07/12/2026 : 015 v6 et 005 v6 refaites avec les personnages (plans précédents : `plans-v5.js`). Rendu final : `bash studio/final.sh <dossier> <version>`. Deux agents en parallèle : leur dire de ranger leurs fichiers temporaires dans leur propre `build/` (ils se sont écrasé des fichiers dans le scratchpad partagé).

- 07/12/2026 : vidéo longue L01 lancée (script à 9 pièges validé par le propriétaire, qui a choisi de dépenser les crédits ElevenLabs pour elle d abord : environ 10 000 sur 13 000 restants jusqu au 21/12). Format horizontal : `PAYSAGE=1 node studio/render.js …` (1920×1080, sous-titres à y = 985).
