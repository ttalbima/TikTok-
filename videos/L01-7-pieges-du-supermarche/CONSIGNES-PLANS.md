# Consignes pour écrire les plans de la vidéo longue L01 (format horizontal)

Vidéo longue YouTube, 9 min 10, 1920×1080, jouée par les bonhommes 2D (`studio/acteurs.js`). La voix est enregistrée : `mots.json` (1 566 mots, indices globaux) et `audio/voix.wav` ne changent pas. Le texte est dans `script.md`.

## Fichiers
- `plans/00-entete.js` : en-tête commun, À LIRE EN PREMIER, NE PAS MODIFIER (S, P, sol, hud, carton, repere, HERO, CH1…, constantes).
- Un fichier par chapitre dans `plans/` (noms imposés ci-dessous). Chaque fichier est UN BLOC `{ … }` : tes `const` y restent locales. Tout objet nouveau `O.xxx` porte le préfixe de ton chapitre (`O.c3_rayon`), pour ne pas écraser ceux des autres.
- `plans.js` est assemblé par `bash assemble.sh` : ne l'écris jamais à la main.
- Pour contrôler TES chapitres seulement : `bash assemble.sh essai-<ta lettre> <tes fichiers sans .js>` puis, depuis la racine du dépôt, `PAYSAGE=1 node studio/render.js videos/L01-7-pieges-du-supermarche/essai-<lettre> meta` et `… sheet` (planches dans `essai-<lettre>/build/planche-*.jpg`), et `PAYSAGE=1 node studio/bande.js videos/L01-7-pieges-du-supermarche/essai-<lettre> <t0> <t1> <pas> <sortie.jpg>` pour voir un mouvement. Dans un essai partiel, le premier plan démarre à 0 s et le dernier dure jusqu'à la fin : leur image de planche est faussée (zoom), c'est normal ; juge-les avec `bande.js` sur leur vraie durée.
- Range tes fichiers temporaires dans ton dossier `essai-<lettre>/`, jamais dans le scratchpad partagé.

## Cadre horizontal
- 1920×1080. Sous-titres centrés à y = 985 : rien d'important sous y = 900. Marges : x de 60 à 1 860, y à partir de 40.
- Ligne de sol `SOL = 850`. `P(x, h, {…})` pose un personnage de hauteur h au sol. Personnages GRANDS : 560 à 680 px seuls ou à deux, 480 px minimum à trois ou plus ; gros plans possibles (h 900 à 1 100, coupés par le bas).
- Le cadre est large : compose en largeur (personnage d'un côté, objet ou décor de l'autre, titre au-dessus ou sur le côté libre). Pas de colonne étroite au milieu avec du vide à gauche et à droite.
- Titres : un titre court par plan, mots dits à ce moment-là (pas de reformulation), taille 110 à 190, largeur ≈ caractères × taille × 0,47 < 1 700 px ; en haut (y 150 à 230) ou sur un côté. Jamais sur un personnage ni sous y = 880.
- Dans TOUS les plans d'un piège : `hud(n)` (pastille « PIÈGE n / 9 » + barre de progression en haut : laisse libre la bande y < 120).
- Fonds : `'yellow'` (lilas), `'cream'` (blanc froid), `'green'` (turquoise), jamais deux fois de suite ; blouse blanche jamais sur `cream` ; un vêtement ou un objet n'a jamais la couleur de son fond. Pas de fond noir ni jaune.

## Structure d'un chapitre « piège »
1. `carton(w, scene, n, 'NOM', fond)` avec w = premier mot du chapitre : il occupe les 2,3 s de silence avant la voix.
2. Les plans du chapitre, tous avec `scene` = le numéro de scène donné ci-dessous.
3. Le dernier plan du chapitre porte le repère : `repere('TEXTE COURT', { w: … })` (bandeau citron vert, mots du script), avec le héros qui applique le geste.
- `V.keywords.push(…)` en tête de ton bloc : 12 à 20 mots-clés par chapitre (indices croissants) pour les accents de la musique.

## Rythme et jeu
- Un plan toutes les 2 à 3 s en moyenne (jamais moins de 1 s, jamais plus de 4,5 s). Dans chaque plan, un personnage change d'attitude toutes les 0,7 s environ (clés `k`).
- Le HÉROS (`HERO`) est « toi » : il doit lui ARRIVER quelque chose (il veut, hésite, se trompe, réagit). Une action doit se VOIR : pousser un chariot = mains sur la poignée et chariot qui avance ; payer = la main touche le terminal ; lire = il regarde l'objet.
- Chaque objet et chaque chiffre à l'écran vient des mots dits à ce moment-là. Aucun objet hors sujet (pas de pièce « 1 c » si on ne parle pas de centimes ; pièce générique `O.coin('€', { small: '' })`).
- Chaque étude citée : chercheurs en blouse (`CH1`, `CH2`, `CH3`) + l'année en grand (compteur `cnt`).
- Quand le script dit « Fais le test » : mets en scène un vrai test à l'écran (deux options côte à côte, un chrono, la main ou le héros qui hésite), voir `essais/test-ecran/plans.js`.
- Reprends ce qui existe : les vidéos courtes ont déjà mis en scène ces pièges en vertical, avec des objets et des aides prêts (chariot poussé `POUSSE` dans `videos/005-le-grand-caddie/plans.js`, terminal et carte dans `videos/009-carte-ou-especes/plans.js`, etc.). Copie dans ton bloc ce dont tu as besoin (en préfixant les `O.xxx`) et recompose pour le cadre large.
- Bruitages : `sfx` sur les actions visibles seulement (`stamp`, `pop`, `whoosh`, `ding` pour un bip, `thud`, `tick`, `swish`, `buzz`, `rise`, `kaching`, `click`).
- Interdits : marque, logo, personne réelle, le mot « caddie » (dire « chariot »), conseil d'investissement.

## Contrôle avant de rendre la main
- `meta` : aucune « ERREUR PAGE », `retires` = 0, `brefs` vide ou presque.
- Regarde TOUTES tes planches ; contrôle le mouvement de 6 à 8 actions avec `bande.js` ; après chaque correction, régénère et REVOIS les plans corrigés.
- Pas de chevauchement titre / personnage / sous-titre / pastille ; mains qui touchent l'objet visé ; personnages entiers dans le cadre (sauf gros plans voulus).
