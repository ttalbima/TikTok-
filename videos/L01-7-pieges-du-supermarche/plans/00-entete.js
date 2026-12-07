/* Vidéo longue L01 — « 9 pièges du supermarché » — format horizontal 1920×1080 (PAYSAGE=1).
   plans.js est ASSEMBLÉ à partir des fichiers de plans/ (bash assemble.sh) : ne pas le modifier à la main.
   Chaque fichier de chapitre est un bloc { … } : ses constantes lui sont propres ; ses objets O.* portent un préfixe (O.c3_…).

   REPÈRES DU CADRE HORIZONTAL
   - image 1920×1080 ; sous-titres centrés à y = 985 (bande 940–1030) : rien d'important sous y = 900 ;
   - ligne de sol SOL = 850 ; un personnage de hauteur h posé au sol : P(x, h, {…}) ;
   - titres : en haut (y 130 à 210) ou sur un côté ; largeur ≈ caractères × taille × 0,47, à garder sous 1 700 px ;
   - pastille de progression en haut à gauche : hud(n) dans TOUS les plans du piège n ;
   - fonds : 'yellow' (lilas), 'cream' (blanc froid), 'green' (turquoise) ; jamais deux fois de suite le même. */
  const { E, Tx, shot, PAL: P_, TINT: T_ } = V;
  const PAL = P_, TINT = T_;
  V.style = 2;
  const SOL = 850;
  const cnt = o => `<span data-count='${JSON.stringify(o)}'></span>`;
  const draw = o => `data-draw='${JSON.stringify(o)}'`;
  const svg = (w, vw, vh, inner) => `<svg width="${w}" height="${(w * vh) / vw}" viewBox="0 0 ${vw} ${vh}" style="overflow:visible">${inner}</svg>`;
  // un plan : mot de départ, n° de scène (= n° de chapitre, 0 à 11), fond, éléments ; d : décalage en secondes (négatif pour démarrer avant le mot)
  const S = (w, scene, bg, html, d) => shot({ w, d, bg, scene, html });
  // un personnage posé au sol, centré en x, de hauteur h
  const P = (x, h, o = {}, sol = SOL) => E(x, sol - h * 0.443, O.acteur({ ...o, h }), { a: 'none', cut: false });
  const sol = (bg, y = SOL) => E(960, y, O.rect(2200, 14, bg === 'green' ? 'rgba(255,255,255,.28)' : 'rgba(42,30,140,.16)', 7), { a: 'none', cut: false });
  // les personnages de la série (toujours les mêmes)
  const HERO = { peau: '#FFCFB8', haut: PAL.coral, bas: PAL.navy, cheveux: '#2A1E8C', coiffure: 'court' };
  const CH1 = { peau: '#C68B6A', haut: '#5B3BF5', bas: PAL.navy, cheveux: '#1B1260', coiffure: 'chignon', blouse: true };
  const CH2 = { peau: '#FFCFB8', haut: PAL.coral, bas: PAL.navy, cheveux: '#7A5CFF', coiffure: 'court', blouse: true };
  const CH3 = { peau: '#8D5A44', haut: '#00A88A', bas: PAL.navy, cheveux: '#1B1260', coiffure: 'court', blouse: true };
  const CL1 = { peau: '#8D5A44', haut: '#5B3BF5', bas: '#1B1260', cheveux: '#1B1260', coiffure: 'boucle' };
  const CL2 = { peau: '#C68B6A', haut: '#7A5CFF', bas: '#1B1260', cheveux: '#1B1260', coiffure: 'long' };
  const CAISSIERE = { peau: '#C68B6A', haut: '#00A88A', bas: '#1B1260', cheveux: '#1B1260', coiffure: 'chignon' };
  const VIOLET = '#5B3BF5', LIME = '#C8F560', NUIT = '#1B1260';
  // pastille de progression « PIÈGE n / 9 » (en haut à gauche de chaque plan d'un piège)
  const hud = n => E(210, 78, `<svg width="330" height="84" viewBox="0 0 330 84"><rect width="330" height="84" rx="42" fill="${VIOLET}"/><text x="34" y="60" font-size="52" fill="#FFFFFF">PIÈGE ${n} / 9</text></svg>`, { a: 'none' })
    + E(1130, 78, `<svg width="1400" height="20" viewBox="0 0 1400 20">${[...Array(9)].map((_, k) => `<rect x="${k * 156}" y="0" width="140" height="20" rx="10" fill="${k < n ? PAL.coral : 'rgba(42,30,140,.18)'}"/>`).join('')}</svg>`, { a: 'none', cut: false });
  // carton de chapitre : « PIÈGE n » + son nom, pendant le silence qui précède le chapitre (w = premier mot du chapitre)
  const carton = (w, scene, n, nom, bg = 'yellow', extra = '') => S(w, scene, bg, [
    sol(bg),
    E(960, 300, Tx('PIÈGE ' + n, 300, bg === 'green' ? '#FFFFFF' : PAL.navy), { a: 'stamp', sfx: 'stamp' }),
    E(960, 560, Tx(nom, 150, bg === 'green' ? LIME : PAL.coral), { a: 'up', d: .35, dist: 200, sfx: 'pop' }),
    P(960, 420, { ...HERO, x: -1400, dir: 1, k: [{ d: 0, x: 1400, dur: 2.3 }] }, 1010),
    extra,
  ], -2.3);
  // le « repère » de fin de chapitre : bandeau citron vert, toujours la même forme
  const repere = (txt, an = {}) => E(960, 760, `<svg width="${120 + txt.length * 41}" height="130" viewBox="0 0 ${120 + txt.length * 41} 130"><rect width="${120 + txt.length * 41}" height="130" rx="65" fill="${LIME}"/><text x="${60 + txt.length * 20.5}" y="92" text-anchor="middle" font-size="86" fill="${PAL.navy}">${txt}</text></svg>`, { a: 'up', dist: 300, sfx: 'ding', ...an });
