/* FICHIER ASSEMBLÉ par assemble.sh à partir de plans/ : ne pas modifier à la main. */
(function () {
/* ===== plans/00-entete.js ===== */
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

/* ===== plans/01-accroche.js ===== */
/* ===== LOT A — ACCROCHE (scène 1, mots 0 à 76, 0 à 23,4 s) =====
   Le héros entre dans le magasin, sa liste à la main ; il ressort avec un ticket interminable ; puis on découvre le
   parcours : la porte, neuf repères, la caisse. Pas de carton, pas de pastille. */
{
  V.keywords.push(3, 9, 13, 21, 24, 27, 28, 32, 37, 40, 47, 53, 56, 64, 71, 74, 76);
  const sc = 1, FS = 680;                        // FS : sol relevé des plans à bandeau « repère » (le bandeau passe dessous)
  const pt = (x, h, cx, cy, sl = SOL) => [x + (cx * h) / 700, sl + (cy * h) / 700];       // coordonnées du personnage → écran
  const abs = (inner, an = {}) => E(960, 540, `<svg width="1920" height="1080" viewBox="0 0 1920 1080" style="overflow:visible">${inner}</svg>`, { a: 'none', cut: false, ...an });

  /* ----- objets de l'accroche ----- */
  // porte automatique du magasin (h : hauteur ; largeur = 0,82 h)
  const porte = (h, txt = 'ENTRÉE') => svg(h * .82, 410, 500,
    `<rect width="410" height="500" rx="18" fill="${PAL.navy}"/>
     <rect x="22" y="100" width="176" height="400" fill="#FFFFFF" opacity=".88"/><rect x="212" y="100" width="176" height="400" fill="#FFFFFF" opacity=".88"/>
     <path d="M40 300 L150 120 M70 340 L180 160 M230 300 L340 120 M260 340 L370 160" stroke="#DCD6F5" stroke-width="14" stroke-linecap="round"/>
     <rect x="60" y="18" width="290" height="66" rx="14" fill="${PAL.coral}"/><text x="205" y="70" text-anchor="middle" font-size="54" fill="#FFFFFF">${txt}</text>`);
  // repère de piège numéroté (une épingle) ; ghost : seulement son contour en pointillés
  const pin = (n, w = 100, ghost = false) => svg(w, 100, 140,
    `<path d="M50 138 C20 96 4 76 4 50 A46 46 0 1 1 96 50 C96 76 80 96 50 138 Z" fill="${ghost ? 'rgba(255,79,123,.10)' : PAL.coral}" ${ghost ? `stroke="${PAL.coral}" stroke-width="5" stroke-dasharray="11 9"` : ''}/>
     <circle cx="50" cy="50" r="30" fill="#FFFFFF" opacity="${ghost ? .45 : 1}"/><text x="50" y="69" text-anchor="middle" font-size="52" fill="${PAL.navy}" opacity="${ghost ? .45 : 1}">${n}</text>`);
  // caisse : meuble, tapis, écran
  const caisse = w => svg(w, 300, 300,
    `<rect x="196" y="20" width="16" height="110" fill="${NUIT}"/><rect x="150" y="0" width="110" height="78" rx="12" fill="${NUIT}"/><rect x="162" y="12" width="86" height="54" rx="6" fill="#35D6B6"/>
     <rect x="0" y="120" width="300" height="180" rx="20" fill="${PAL.navy}"/><rect x="0" y="120" width="300" height="34" rx="14" fill="${VIOLET}"/>
     <rect x="40" y="190" width="220" height="14" rx="7" fill="#FFFFFF" opacity=".3"/>`);
  const panneau = (txt, fill = PAL.navy) => `<svg width="${70 + txt.length * 34}" height="84" viewBox="0 0 ${70 + txt.length * 34} 84"><rect width="${70 + txt.length * 34}" height="84" rx="20" fill="${fill}"/><text x="${35 + txt.length * 17}" y="62" text-anchor="middle" font-size="58" fill="#FFFFFF">${txt}</text></svg>`;
  // gondole de rayon : trois tablettes, boîtes sans marque
  const rayon = (w, h, cols, fond) => {
    let s = `<rect width="${w}" height="${h}" rx="16" fill="${fond}"/>`;
    const lh = h / 3;
    for (let r = 0; r < 3; r++) {
      for (let i = 0; i * 92 + 26 < w - 70; i++) { const hh = lh * (.5 + ((i * 7 + r * 5) % 4) * .07); s += `<rect x="${26 + i * 92}" y="${(r + 1) * lh - 22 - hh}" width="70" height="${hh}" rx="9" fill="${cols[(i + r * 2) % cols.length]}"/>`; }
      s += `<rect x="0" y="${(r + 1) * lh - 22}" width="${w}" height="20" rx="8" fill="${NUIT}" opacity=".55"/>`;
    }
    return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="overflow:visible">${s}</svg>`;
  };
  // le ticket de caisse qui se déroule (grandit depuis la main)
  const ticketLong = (w, h, g) => {
    let l = '', z = `M0 0 H${w} V${h - 14}`;
    for (let x = w; x > 0; x -= w / 6) z += ` l${-w / 12} 14 l${-w / 12} -14`;
    for (let y = 44; y < h - 50; y += 40) l += `<path d="M18 ${y} H${(y / 40) % 3 < 1 ? w * .6 : w - 18}"/>`;
    return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="overflow:visible"><g style="transform-box:fill-box;transform-origin:50% 0%" data-grow='${JSON.stringify(g)}'><path d="${z} Z" fill="#FFFFFF"/><g stroke="${PAL.navy}" stroke-width="8" stroke-linecap="round" opacity=".5">${l}</g></g></svg>`;
  };
  const feuille = w => svg(w, 72, 92, `<rect width="72" height="92" rx="6" fill="#FFFFFF"/><path d="M14 22 H58 M14 40 H58 M14 58 H44" stroke="${PAL.navy}" stroke-width="5" stroke-linecap="round" opacity=".55"/>`);
  const trou = w => svg(w, 320, 60, `<ellipse cx="160" cy="30" rx="160" ry="30" fill="${NUIT}"/><ellipse cx="160" cy="38" rx="128" ry="18" fill="#0D0838"/>`);

  /* 1 — « Tu entres pour trois courses. » : il entre, sa liste à la main, la consulte, lève les yeux vers la porte */
  S(0, sc, 'yellow', [
    sol('yellow'),
    E(1500, SOL - 300, porte(600), { a: 'none' }),
    P(760, 620, { ...HERO, tient: 'feuille', x: -560, dir: 1, k: [
      { d: 0, x: 0, dur: 1.1, o: { bc: .8 } },
      { d: 1.15, o: { aD: 34, fD: -112, tete: -6, gy: 7, gx: 3, bc: .5 }, dir: .6 },
      { w: 4, d: .4, o: { aD: 34, fD: -112, gy: -2, gx: 7, bc: 1, bo: .3, tete: 3 }, dir: .6, act: 'hoche' }] }),
    E(600, 195, Tx('TROIS COURSES', 160), { a: 'up', w: 3, dist: 200, sfx: 'pop' }),
  ]);

  /* 2 — « Tu ressors avec un ticket long comme le bras. » : il sort, lève le ticket : il se déroule jusqu'au sol et file par terre */
  S(5, sc, 'green', (() => {
    const [X, H] = [760, 640], m = pt(X, H, 146, -548);
    return [
      sol('green'),
      E(260, SOL - 300, porte(600, 'SORTIE'), { a: 'none' }),
      abs(`<rect x="${m[0]}" y="${SOL - 22}" width="880" height="20" rx="4" fill="#FFFFFF" style="transform-box:fill-box;transform-origin:0% 50%" data-grow='${JSON.stringify({ axis: 'x', w: 11, dur: .7 })}'/>`),
      E(m[0], (m[1] + SOL) / 2 + 6, ticketLong(120, SOL - m[1] - 12, { w: 9, d: -.1, dur: .55, sfx: 'swish' }), { a: 'none' }),
      P(X, H, { ...HERO, x: -420, dir: 1, k: [
        { d: 0, x: 0, dur: .7, o: { bc: .6 } },
        { w: 8, d: -.1, main: [140, -540], o: { gy: -7, gx: 6, sl: 8, bc: .3 }, dir: .5 },
        { w: 10, o: { eo: 1.45, sl: 13, bo: .9, bc: 0, gy: 5, gx: 7 }, act: 'sursaut' },
        { w: 12, d: .1, o: { eo: 1.5, sl: 14, bo: 1, bc: -.2, gy: 9, gx: 9, pen: -5 } }] }),
      E(1420, 430, Tx('LONG COMME LE BRAS', 100, 'var(--a1)'), { a: 'up', w: 10, dist: 200, sfx: 'rise' }),
    ];
  })());

  /* 3 — « Ce n'est pas toi qui manques de volonté. » : gros plan ; mine défaite, « moi ? », puis non de la tête, soulagé */
  S(14, sc, 'cream', [
    P(520, 1000, { ...HERO, k: [
      { d: 0, p: 'decu', o: { gx: 4 } },
      { w: 16, d: -.05, p: 'debout', mainG: [-20, -330], o: { eo: 1.3, sl: 12, bo: .5, bc: .2, tete: -6, sh: 6 } },
      { w: 19, p: 'hausse', o: { bc: .8, gx: 0 }, act: 'non' }] }, 1210),
    E(1310, 370, Tx("CE N'EST PAS TOI", 130), { a: 'up', d: .1, dist: 200, sfx: 'pop' }),
    E(1310, 530, Tx('QUI MANQUES DE VOLONTÉ', 78, 'var(--a1)'), { a: 'up', w: 18, dist: 160 }),
  ]);

  /* 4 — « Entre la porte et la caisse, neuf pièges t'attendent. » : le parcours du magasin en largeur, neuf repères entre la porte et la caisse */
  S(22, sc, 'yellow', [
    sol('yellow'),
    E(250, SOL - 270, porte(540, 'PORTE'), { a: 'none' }),
    E(1700, SOL - 150, caisse(300), { a: 'pop', w: 25, d: .05, sfx: 'pop' }),
    E(1700, 470, panneau('CAISSE'), { a: 'down', w: 26, dist: 160 }),
    abs(`<path d="M650 ${SOL - 8} H1560" fill="none" stroke="${PAL.navy}" stroke-width="10" stroke-linecap="round" opacity=".35" ${draw({ d: .25, dur: .9 })}/>`),
    ...[...Array(9)].map((_, i) => E(700 + i * 104, SOL - 84, pin(i + 1, 96), { a: 'pop', w: 27, d: .06 + i * .1, sfx: i % 3 ? undefined : 'pop' })),
    P(540, 580, { ...HERO, dir: .6, k: [
      { d: 0, p: 'montre', o: { gy: 2 } }, { w: 25, p: 'regarde', o: { gx: 9, sl: 6 } },
      { w: 28, d: .05, p: 'surpris', o: { gx: 8, gy: 3 }, act: 'sursaut' }, { w: 30, d: .1, p: 'cache', o: { gx: 6, gy: 3 } }] }),
    E(1040, 240, Tx(`${cnt({ from: 1, to: 9, w: 27, d: .06, dur: .85 })} PIÈGES`, 190, 'var(--a1)'), { a: 'pop', w: 27, sfx: 'rise' }),
  ]);

  /* 5 — « Tous légaux. Tous étudiés par des chercheurs. » : la coche tombe sur les neuf repères ; deux chercheurs arrivent et les étudient */
  S(31, sc, 'green', [
    sol('green'),
    ...[...Array(9)].map((_, i) => E(640 + i * 62, SOL - 62, pin(i + 1, 70), { a: 'none' })),
    E(888, 520, O.check({ w: 300, col: LIME, sw: 54, draw: { d: .15, dur: .35, sfx: 'pop' } }), { a: 'none' }),
    P(330, 600, { ...HERO, dir: .6, k: [
      { d: 0, p: 'regarde', o: { gy: 5 } }, { d: .3, p: 'surpris', o: { gx: 8, gy: 2 }, act: 'sursaut' },
      { w: 33, d: .25, p: 'regarde', o: { gx: 9, gy: -2, sl: 8 } }, { w: 36, p: 'pense', o: { gx: 7 }, act: 'hoche' }] }),
    E(1400, SOL - 540 * .443, O.acteur({ ...CH1, h: 540, tient: 'stylo:feuille', x: 220, dir: -1, k: [{ w: 33, d: -.1, x: 0, dur: .55 }, { w: 34, d: .2, p: 'ecrit', dir: -.6 }] }), { a: 'right', w: 33, d: -.1, dist: 600, cut: false }),
    E(1690, SOL - 540 * .443, O.acteur({ ...CH2, h: 540, x: 220, dir: -1, k: [{ w: 33, d: .05, x: 0, dur: .55 }, { w: 35, p: 'montreG', o: { bc: .9, gy: 4 }, dir: -.5, act: 'hoche' }] }), { a: 'right', w: 33, d: .05, dist: 600, cut: false }),
    E(700, 195, Tx('TOUS LÉGAUX', 160), { a: 'up', d: .05, dist: 200, sfx: 'stamp' }),
  ]);

  /* 6 — « Et le dernier, tu ne le sens même pas passer. » : il traverse le neuvième repère, à peine visible, sans rien remarquer */
  S(38, sc, 'cream', [
    sol('cream'),
    E(900, 560, pin(9, 250, true), { a: 'none', hw: 46, cut: false }),
    E(900, 560, pin(9, 250), { a: 'pop', w: 46, sfx: 'pop' }),
    P(700, 620, { ...HERO, x: -620, dir: 1, k: [
      { d: 0, x: 760, dur: 2.3, o: { eo: .7, bc: 1, sl: 4, tete: -4 } },
      { w: 47, d: .25, o: { eo: 1, bc: 1, bo: .4 }, dir: .4, act: 'hoche' }] }),
    E(560, 195, Tx('LE DERNIER', 170, 'var(--a1)'), { a: 'up', w: 40, d: -.1, dist: 200, sfx: 'pop' }),
  ]);

  /* 7 — « On fait le tour du magasin ensemble. Un piège à chaque étape. » : il te fait signe, montre les rayons ; un repère tombe sur chacun */
  S(48, sc, 'green', [
    sol('green'),
    ...[900, 1260, 1620].map(x => E(x, SOL - 200, rayon(300, 400, ['#7A5CFF', LIME, '#FFFFFF', PAL.coral], 'rgba(255,255,255,.22)'), { a: 'none' })),
    E(900, 365, pin(1, 100), { a: 'drop', w: 55, sfx: 'thud' }),
    E(1260, 365, pin(2, 100), { a: 'drop', w: 56, d: .2, sfx: 'thud' }),
    E(1620, 365, pin(3, 100), { a: 'drop', w: 57, d: .1, sfx: 'thud' }),
    P(380, 620, { ...HERO, k: [
      { d: 0, p: 'leve', o: { bc: 1, bo: .6 }, act: 'hoche' }, { w: 51, d: -.1, p: 'montre', o: { bc: .9, gy: -2 }, dir: .5 },
      { w: 55, p: 'regarde', o: { gy: -6, gx: 9, sl: 8 }, dir: .6 }, { w: 58, p: 'surpris', o: { gx: 8, gy: -5, pen: -3 }, dir: .6 }] }),
    E(1100, 185, Tx('LE TOUR DU MAGASIN', 120), { a: 'up', w: 50, dist: 200, sfx: 'pop' }),
  ]);

  /* 8 — « Et pour chacun, un repère tout simple pour ne plus tomber dedans. » : il s'arrête au bord du trou, lit le repère, saute par-dessus */
  S(60, sc, 'yellow', [
    sol('yellow', FS),
    E(1010, FS + 8, trou(330), { a: 'none', cut: false }),
    E(1010, 500, pin('!', 110), { a: 'down', d: .1, dist: 300, loop: 'float', amp: 10, per: 1.2 }),
    P(430, 560, { ...HERO, x: 60, dir: 1, k: [
      { d: 0, x: 420, dur: .6, o: { bc: .8, gy: -2 } },
      { w: 62, d: .25, p: 'surpris', o: { gx: 8, gy: 7, pen: -9 }, act: 'sursaut' },
      { w: 64, d: .15, p: 'regarde', o: { gy: 9, gx: 4, bc: .8 }, act: 'hoche' },
      { w: 67, p: 'debout', o: { pen: 8, hy: 16, bc: .6, gx: 8 } },
      { w: 69, d: -.05, x: 1330, dur: .7, act: 'saut', p: 'joie', o: { bc: 1, bo: .6 } },
      { w: 71, d: .15, p: 'fier', dir: 0 }] }, FS),
    repere('UN REPÈRE TOUT SIMPLE', { w: 64 }),
  ]);

  /* 9 — « Attrape ta liste. On entre. » : la liste lui tombe dans la main ; il file vers la porte */
  S(72, sc, 'cream', (() => {
    const [X, H] = [700, 620], m = pt(X, H, 158, -540);
    return [
      sol('cream'),
      E(1500, SOL - 300, porte(600), { a: 'none' }),
      P(X, H, { ...HERO, dir: .4, k: [
        { d: 0, main: [150, -530], o: { gy: -8, gx: 5, sl: 8, bc: .8 } },
        { d: .42, tient: 'feuille', o: { aD: 40, fD: -100, gy: 6, gx: 4, bc: 1, bo: .3, sl: 4 }, act: 'hoche' },
        { w: 75, d: -.1, x: 800, dur: .85, dir: 1, p: 'debout', o: { bc: 1 } }] }),
      E(m[0], m[1] - 20, feuille(66), { a: 'drop', dur: .4, hd: .43, sfx: 'swish' }),
      E(520, 195, Tx('ON ENTRE', 180, 'var(--a1)'), { a: 'up', w: 75, dist: 200, sfx: 'whoosh' }),
    ];
  })());
}

/* ===== plans/02-piege-1.js ===== */
/* ===== LOT A — PIÈGE 1 : LE CHARIOT (scène 2, mots 77 à 236, 25,7 à 78,0 s) =====
   Kit du chariot repris de la vidéo 005 (chariot dessiné dans les coordonnées du personnage, POUSSE / AVEC). */
{
  V.keywords.push(78, 89, 94, 96, 98, 105, 112, 114, 132, 139, 148, 153, 165, 177, 182, 186, 201, 204, 228, 236);
  const sc = 2, FS = 680, BLANC = '#FFFFFF', VIO = '#7A5CFF', LILAS = '#BDAEFF';
  const pt = (x, h, cx, cy, xl = 0, sl = SOL) => [x + ((cx + xl) * h) / 700, sl + (cy * h) / 700];
  const vers = (x, h, X, Y, xl = 0, sl = SOL) => [Math.round(((X - x) * 700) / h - xl), Math.round(((Y - sl) * 700) / h)];
  const abs = (inner, an = {}) => E(960, 540, `<svg width="1920" height="1080" viewBox="0 0 1920 1080" style="overflow:visible">${inner}</svg>`, { a: 'none', cut: false, ...an });
  // personnage « habillé » (qui pousse un chariot, etc.) posé au sol
  const A = (x, h, o, html, sl = SOL) => E(x, sl - h * .443, html({ ...o, h }), { a: 'none', cut: false });

  /* ----- articles ----- */
  const lait = w => svg(w, 160, 270, `<path d="M0,70 L40,0 H120 L160,70 V270 H0 Z" fill="${VIO}"/><path d="M0,70 H160" stroke="rgba(0,0,0,.2)" stroke-width="8"/><rect x="0" y="130" width="160" height="80" fill="#FFFFFF"/><circle cx="80" cy="170" r="24" fill="${VIO}"/>`);
  const pates = w => svg(w, 220, 300, `<rect width="220" height="300" rx="16" fill="${PAL.coral}"/><rect x="0" y="0" width="220" height="56" rx="16" fill="rgba(0,0,0,.2)"/><ellipse cx="110" cy="180" rx="70" ry="80" fill="${PAL.cream}"/><g stroke="${TINT.yellow2}" stroke-width="12" stroke-linecap="round"><path d="M80,130 V230 M110,120 V240 M140,130 V230"/></g>`);
  const pack = (w, fill = PAL.yellow, band = PAL.navy) => svg(w, 200, 240, `<rect width="200" height="240" rx="14" fill="${fill}"/><rect x="0" y="80" width="200" height="70" fill="${band}"/><circle cx="100" cy="115" r="20" fill="${fill}"/>`);
  const ART = {
    pain: (s = 1) => [110 * s, 71.7 * s, O.bread({ w: 110 * s })],
    lait: (s = 1) => [50 * s, 84.4 * s, lait(50 * s)],
    pates: (s = 1) => [62 * s, 84.5 * s, pates(62 * s)],
    pack: (s = 1) => [66 * s, 79.2 * s, pack(66 * s, PAL.yellow, PAL.coral)],
    pack2: (s = 1) => [66 * s, 79.2 * s, pack(66 * s, PAL.green, BLANC)],
    pack3: (s = 1) => [66 * s, 79.2 * s, pack(66 * s, VIO, PAL.yellow)],
  };
  const TROIS = [['pain', 6], ['lait', 128], ['pates', 190]];
  const QUATRE = [...TROIS, ['pack', 248]];
  const PLEIN = [...QUATRE, ['pack3', 30, 76], ['pack2', 110, 86], ['pack', 186, 86], ['lait', 60, 160], ['pack3', 150, 168], ['pack2', 222, 166], ['pates', 236, 86]];

  /* ----- le chariot, dans les coordonnées du personnage (origine = ses pieds, poignée en (94…134, -302)) ----- */
  const CX0 = 150, CTOP = -292;
  const chariot = (c = {}) => {
    const { W = 330, H = 190, items = [] } = c, x1 = CX0 + W, yb = CTOP + H;
    let fils = '';
    const n = Math.round(W / 55);
    for (let i = 1; i < n; i++) { const f = i / n; fils += `<path d="M${CX0 + W * f} ${CTOP} L${CX0 + 22 + (W - 50) * f} ${yb}"/>`; }
    for (let j = 1; j < 3; j++) { const f = j / 3; fils += `<path d="M${CX0 + 22 * f} ${CTOP + H * f} H${x1 - 28 * f}"/>`; }
    const dedans = items.map(([kind, fx, lift = 0]) => { const [, h, html] = ART[kind](); return `<g transform="translate(${CX0 + 26 + fx} ${yb - 5 - h - lift})">${html}</g>`; }).join('');
    const panier = `M${CX0} ${CTOP} H${x1} L${x1 - 28} ${yb} H${CX0 + 22} Z`;
    return `<g><path d="${panier}" fill="rgba(42,30,140,.10)"/>${dedans}
      <g stroke="${PAL.navy}" stroke-width="5" opacity=".42" fill="none">${fils}</g>
      <path d="${panier}" fill="none" stroke="${PAL.navy}" stroke-width="11" stroke-linejoin="round"/>
      <path d="M${CX0 + 22} ${yb} L${CX0 + 16} -58 H${x1 - 44}" fill="none" stroke="${PAL.navy}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M132 -302 L${CX0} ${CTOP}" stroke="${PAL.navy}" stroke-width="11" stroke-linecap="round"/>
      <path d="M94 -302 H134" stroke="${PAL.coral}" stroke-width="18" stroke-linecap="round"/>
      <circle cx="${CX0 + 36}" cy="-28" r="26" fill="${PAL.navy}"/><circle cx="${CX0 + 36}" cy="-28" r="9" fill="${BLANC}"/>
      <circle cx="${x1 - 62}" cy="-28" r="26" fill="${PAL.navy}"/><circle cx="${x1 - 62}" cy="-28" r="9" fill="${BLANC}"/></g>`;
  };
  const brasFixe = (sx, sy, tx, ty, cote, man, peau) => {
    const B1 = 92, B2 = 88, dx = tx - sx, dy = ty - sy, d = Math.min(Math.hypot(dx, dy), B1 + B2 - 1);
    const a = Math.acos((B1 * B1 + d * d - B2 * B2) / (2 * B1 * d)), th1 = Math.atan2(dx, dy) - a * cote;
    const ex = sx + B1 * Math.sin(th1), ey = sy + B1 * Math.cos(th1), th2 = Math.atan2(tx - ex, ty - ey);
    const q = l => `${(ex + l * Math.sin(th2)).toFixed(1)} ${(ey + l * Math.cos(th2)).toFixed(1)}`, m = q(B2 + 12).split(' ');
    return `<path d="M${sx} ${sy} L${ex.toFixed(1)} ${ey.toFixed(1)} L${q(B2 - 22)}" stroke="${man}" stroke-width="40" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M${q(B2 - 20)} L${q(B2)}" stroke="${peau}" stroke-width="34" stroke-linecap="round" fill="none"/><circle cx="${m[0]}" cy="${m[1]}" r="23" fill="${peau}"/>`;
  };
  // POUSSE : les deux mains sur la poignée, le chariot avance avec la marche (bras animés masqués)
  const POUSSE = (c = {}) => o => O.acteur(o)
    .replace(/(<path class="[bp][GD]" d="")/g, '$1 style="display:none"')
    .replace(/<g class="m([GD])">/g, '<g class="m$1" style="display:none">')
    .replace('<g class="tout">', '<g class="tout">' + chariot(c) + brasFixe(-56, -386, 96, -310, -1, o.blouse ? '#F7F5FF' : o.haut, o.peau))
    .replace(/<\/g>\s*<\/g>\s*<\/svg>\s*$/, '</g>' + brasFixe(56, -386, 116, -310, 1, o.blouse ? '#F7F5FF' : o.haut, o.peau) + '</g></svg>');
  // AVEC : le chariot est devant lui, ses bras restent libres
  const AVEC = (c = {}) => o => O.acteur(o).replace('<g class="tout">', '<g class="tout">' + chariot(c));
  const POIGNEE = [112, -306];
  const auFond = (x, h, kind, fx, lift = 0, xl = 0, H = 190) => { const [w, hh] = ART[kind](1); return pt(x, h, CX0 + 26 + fx + w / 2, CTOP + H - 5 - lift - hh / 2, xl); };
  // chariot seul : son origine « personnage » est posée à l'écran en (X0, sol), à l'échelle k
  const chariotSeul = (k, c = {}) => { const W = c.W || 330; return `<svg width="${(W + 100) * k}" height="${318 * k}" viewBox="84 -316 ${W + 100} 318" style="overflow:visible">${chariot(c)}</svg>`; };
  const cartE = (X0, k, c = {}, an = {}, sl = SOL) => E(X0 + (84 + ((c.W || 330) + 100) / 2) * k, sl - 157 * k, chariotSeul(k, c), { a: 'none', ...an });
  // panier à main (repère) : anse en haut, à l'échelle k ; le haut de l'anse est en y = 3, le fond en y = 124
  const panierSvg = k => `<svg width="${220 * k}" height="${140 * k}" viewBox="-110 -10 220 140" style="overflow:visible"><path d="M-70 46 Q0 -40 70 46" fill="none" stroke="${NUIT}" stroke-width="11" stroke-linecap="round"/><path d="M-100 40 H100 L82 124 H-82 Z" fill="${VIOLET}"/><path d="M-102 40 H102" stroke="${NUIT}" stroke-width="14" stroke-linecap="round"/><path d="M-74 66 H74 M-70 88 H70 M-66 108 H66" stroke="#FFFFFF" stroke-width="7" opacity=".45" stroke-linecap="round"/></svg>`;

  /* ----- décors ----- */
  const table = w => svg(w, w, 220, `<rect width="${w}" height="220" rx="18" fill="${VIO}"/><rect width="${w}" height="38" rx="16" fill="${LILAS}"/>`);
  const assiette = w => svg(w, 400, 110, `<ellipse cx="200" cy="62" rx="200" ry="48" fill="rgba(20,10,60,.16)"/><ellipse cx="200" cy="52" rx="200" ry="48" fill="${BLANC}"/><ellipse cx="200" cy="50" rx="132" ry="29" fill="none" stroke="#DCD6F5" stroke-width="7"/>`);
  const portion = w => svg(w, 200, 110, `<path d="M4 104 Q0 30 62 34 Q84 -4 124 22 Q196 22 196 104 Q100 124 4 104 Z" fill="${TINT.yellow2}"/><circle cx="70" cy="62" r="13" fill="${PAL.coral}"/><circle cx="128" cy="52" r="11" fill="${PAL.coral}"/><circle cx="104" cy="84" r="10" fill="${BLANC}" opacity=".8"/>`);
  const rayon = (w, h, cols, fond) => {
    let s = `<rect width="${w}" height="${h}" rx="16" fill="${fond}"/>`;
    const lh = h / 3;
    for (let r = 0; r < 3; r++) {
      for (let i = 0; i * 92 + 26 < w - 70; i++) { const hh = lh * (.5 + ((i * 7 + r * 5) % 4) * .07); s += `<rect x="${26 + i * 92}" y="${(r + 1) * lh - 22 - hh}" width="70" height="${hh}" rx="9" fill="${cols[(i + r * 2) % cols.length]}"/>`; }
      s += `<rect x="0" y="${(r + 1) * lh - 22}" width="${w}" height="20" rx="8" fill="${NUIT}" opacity=".55"/>`;
    }
    return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="overflow:visible">${s}</svg>`;
  };
  const zone = (w, h, col) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="overflow:visible"><rect x="5" y="5" width="${w - 10}" height="${h - 10}" rx="18" fill="${col}" fill-opacity=".22" stroke="${col}" stroke-width="10" stroke-dasharray="26 16" stroke-linecap="round"/></svg>`;
  const mesure = (w, col, dr) => svg(w, 700, 60, `<path d="M30 30 H670 M70 6 L26 30 L70 54 M630 6 L674 30 L630 54" fill="none" stroke="${col}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" ${draw(dr)}/>`);
  const tableau = (w, dr) => svg(w, 520, 800,
    `<path d="M120 420 L60 800 M400 420 L460 800" stroke="${PAL.navy}" stroke-width="18" stroke-linecap="round"/>
     <rect width="520" height="440" rx="26" fill="${BLANC}"/><rect x="7" y="7" width="506" height="426" rx="21" fill="none" stroke="${PAL.navy}" stroke-width="14"/>
     <path d="M70 350 L180 270 L280 300 L440 110" fill="none" stroke="${PAL.coral}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" ${draw(dr)}/>`);
  const pileE = n => svg(260, 260, 40 + n * 16, Array.from({ length: n }, (_, i) => `<g transform="translate(${(i * 37) % 22 - 8} ${(n - 1 - i) * 16})"><rect x="14" width="232" height="34" rx="6" fill="${i % 2 ? '#DCD6F5' : BLANC}"/><path d="M40 17 H190" stroke="${PAL.navy}" stroke-width="5" stroke-linecap="round" opacity=".45"/></g>`).join(''));
  const feuilleE = w => svg(w, 232, 34, `<rect width="232" height="34" rx="6" fill="${BLANC}"/><path d="M26 17 H176" stroke="${PAL.navy}" stroke-width="5" stroke-linecap="round" opacity=".45"/>`);
  // le test : une carte par option (A / B), un chrono
  const carte = (w, h, txt, col = VIOLET) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="overflow:visible"><rect width="${w}" height="${h}" rx="36" fill="#FFFFFF"/><path d="M0 36 a36 36 0 0 1 36 -36 H${w - 36} a36 36 0 0 1 36 36 V96 H0 Z" fill="${col}"/><text x="${w / 2}" y="72" text-anchor="middle" font-size="64" fill="#FFFFFF">${txt}</text></svg>`;
  const chrono = (x, y, w, d, dur) => E(x, y, `<svg width="176" height="176" viewBox="-88 -88 176 176" style="overflow:visible"><circle r="80" fill="#FFFFFF"/><circle r="64" fill="none" stroke="#E2D9FF" stroke-width="17"/>
    <path d="M0 -64 A64 64 0 1 1 -0.01 -64" fill="none" stroke="${PAL.coral}" stroke-width="17" stroke-linecap="round" ${draw({ w, d, dur })}/>
    <text y="31" text-anchor="middle" font-size="88" fill="${PAL.navy}"><tspan data-count='${JSON.stringify({ from: 3, to: 1, w, d, dur: dur * .9, sfx: 'tick' })}'></tspan></text></svg>`, { a: 'pop', w, d: d - .1, sfx: 'pop' });
  // les trois articles, côte à côte, centrés en (x, y) à l'échelle s
  const troisArt = (x, y, s, an = {}) => [['pain', -70], ['lait', 20], ['pates', 85]].map(([k, dx], i) => { const [, h, html] = ART[k](s); return E(x + dx * s, y - h / 2, html, { a: 'none', ...an, ...(an.d != null ? { d: an.d + i * .08 } : {}) }); });

  carton(77, sc, 1, 'LE CHARIOT', 'yellow');

  /* 1 — « Premier piège : il est à l'entrée, et tu le prends toi-même. » : il arrive devant la file de chariots et en prend un, à deux mains */
  S(77, sc, 'green', (() => {
    const K = 640 / 700, X = 1250;
    return [
      hud(1), sol('green'),
      cartE(X + 150, K), cartE(X + 75, K),
      cartE(X, K, {}, { m: [{ w: 86, dx: -24, r: -3, dur: .14, sfx: 'click' }, { w: 86, d: .16, dx: 0, r: 0, dur: .22 }] }),
      P(X, 640, { ...HERO, x: -1000, dir: 1, k: [
        { d: .1, x: 0, dur: 1.5, o: { bc: .8 } },
        { w: 83, o: { gx: 7, gy: 3, bc: .9, sl: 6 }, dir: .6 },
        { w: 86, d: -.12, main: POIGNEE, mainG: [96, -306], o: { pen: 4, gx: 7, gy: 4, bc: .8 } },
        { w: 87, d: .3, o: { gx: 0, gy: 0, bc: 1, bo: .4, pen: 0 }, dir: 0, act: 'hoche' }] }),
      E(620, 205, Tx("À L'ENTRÉE", 170), { a: 'up', w: 81, dist: 200, sfx: 'pop' }),
    ];
  })());

  /* 2 — « Le chariot. » : le voilà, en grand, les mains du héros sur la poignée */
  S(88, sc, 'cream', (() => {
    const [X0, K, X, H] = [700, 1.35, 690, 620];
    return [
      hud(1), sol('cream'),
      cartE(X0, K, {}, { m: [{ d: .12, s: 1.04, dur: .15 }, { d: .3, s: 1, dur: .25 }] }),
      P(X, H, { ...HERO, dir: .6, k: [
        { d: 0, main: vers(X, H, X0 + 118 * K, SOL - 302 * K), mainG: vers(X, H, X0 + 98 * K, SOL - 302 * K), o: { bc: .9, gx: 6, gy: 3 } },
        { d: .5, o: { gx: 0, gy: 0, bc: 1, bo: .4 }, dir: .3, act: 'hoche' }] }),
      E(1240, 250, Tx('LE CHARIOT', 180, 'var(--a1)'), { a: 'stamp', d: .05, sfx: 'stamp' }),
    ];
  })());

  /* 3 — « Tu viens pour du pain, du lait, des pâtes. » : il lit sa liste et montre ses trois courses, une par une */
  S(90, sc, 'yellow', [
    hud(1), sol('yellow'),
    P(380, 640, { ...HERO, tient: '-:feuille', dir: .4, k: [
      { d: 0, o: { aG: 34, fG: -112, tete: 6, gy: 7, gx: -4, bc: .5 } },
      { w: 94, d: -.15, p: 'montre', o: { aG: 34, fG: -112, gy: -2, bc: .9 }, act: 'hoche' },
      { w: 96, d: -.1, p: 'montre', o: { aG: 34, fG: -112, aD: 104, fD: 50, gy: -3, bc: 1 }, act: 'hoche' },
      { w: 97, d: .05, p: 'montre', o: { aG: 34, fG: -112, aD: 112, fD: 36, gy: -3, bc: 1, bo: .4 }, act: 'hoche' }] }),
    E(900, 470, O.bread({ w: 300 }), { a: 'pop', w: 94, d: -.12, sfx: 'pop' }),
    E(900, 700, Tx('PAIN', 110), { a: 'up', w: 94, dist: 150 }),
    E(1250, 450, lait(150), { a: 'pop', w: 96, d: -.12, sfx: 'pop' }),
    E(1250, 700, Tx('LAIT', 110), { a: 'up', w: 96, dist: 150 }),
    E(1590, 450, pates(190), { a: 'pop', w: 97, d: -.12, sfx: 'pop' }),
    E(1590, 700, Tx('PÂTES', 110), { a: 'up', w: 97, d: -.05, dist: 150 }),
  ]);

  /* 4 — « Tu poses tes trois articles au fond. » : un par un, de sa main jusqu'au fond du chariot */
  S(99, sc, 'cream', (() => {
    const [X, H] = [560, 660], s = H / 700, main = pt(X, H, 226, -452);
    const pose = (kind, fx, w, d) => { const [x, y] = auFond(X, H, kind, fx); return E(main[0], main[1], ART[kind](s)[2], { a: 'pop', dur: .16, w, d: d - .16, m: [{ w, d: d + .06, dx: x - main[0], dy: y - main[1], dur: .26, e: 'inOut', sfx: 'thud', so: .24 }] }); };
    return [
      hud(1), sol('cream'),
      A(X, H, { ...HERO, dir: .6, k: [
        { d: 0, mainG: [96, -306], o: { gx: 7, gy: 5, bc: .6 } },
        { w: 100, d: -.1, main: [216, -404], act: 'tap', o: { gx: 7, gy: 5, bc: .7, pen: 5 } }, { w: 101, d: .1, main: [216, -404], act: 'tap', o: { gy: 6 } },
        { w: 103, d: -.05, main: [216, -404], act: 'tap', o: { gy: 5 } }, { w: 104, d: .25, main: [150, -330], o: { gx: 0, gy: 0, bc: .9, pen: 0 }, dir: 0 }] }, AVEC()),
      pose('pain', 6, 100, .06), pose('lait', 128, 101, .26), pose('pates', 190, 103, .11),
      E(1420, 330, Tx('AU FOND', 200, 'var(--a1)'), { a: 'stamp', w: 103, d: .1, sfx: 'stamp' }),
    ];
  })());

  /* 5 — « Et là, ton chariot a l'air vide. Presque triste. » : il se penche au-dessus du panier, immense ; sa mine tombe, le chariot pique du nez */
  S(106, sc, 'green', [
    hud(1), sol('green'),
    cartE(760, 1.5, { items: TROIS }, { org: '22% 100%', m: [{ w: 113, r: 5, dur: .5, e: 'outBounce', sfx: 'thud' }] }),
    P(640, 640, { ...HERO, dir: 1, k: [
      { d: 0, p: 'penche', o: { gy: 6, sl: 8 } }, { w: 110, d: .05, p: 'penche', o: { gy: 7, pen: 17, sl: 11, eo: 1.3, bo: .4, bc: -.2 } },
      { w: 112, d: .1, p: 'hausse', o: { gx: 6, gy: 6, bc: -.5 }, dir: .5 }, { w: 113, d: .1, p: 'decu', o: { gx: 5 }, dir: .5 }] }),
    E(1280, 215, Tx("L'AIR VIDE", 170), { a: 'stamp', w: 110, d: .1, sfx: 'stamp' }),
  ]);

  /* 6 — « Une explication avancée : » : la chercheuse lève le doigt, l'idée s'allume ; il écoute */
  S(115, sc, 'yellow', [
    hud(1), sol('yellow'),
    P(560, 620, { ...CH1, dir: .4, k: [{ d: 0, p: 'pense', o: { gx: 4 } }, { w: 116, d: .1, p: 'leve', o: { bc: 1, bo: .5, gx: 5 }, dir: .4 }] }),
    P(1380, 620, { ...HERO, dir: -.5, k: [{ d: 0, p: 'croise', o: { gx: -6 } }, { w: 116, d: .35, p: 'surpris', o: { gx: -7, gy: -5, pen: 0 } }, { w: 117, d: .2, p: 'pense', o: { gx: -6, gy: -5, tete: -8 }, act: 'hoche' }] }),
    E(970, 500, O.bulb({ w: 190, ink: PAL.navy }), { a: 'pop', w: 116, d: .1, sfx: 'pop', loop: 'pulse', amp: .05, per: .6 }),
    E(970, 200, Tx('UNE EXPLICATION', 130, 'var(--a1)'), { a: 'up', d: .1, dist: 200 }),
  ]);

  /* 7 — « tu ne comptes pas ce que tu as pris, tu regardes la place qui reste. » : il fait non, ses articles sont barrés ; puis ses yeux vont au vide du panier, qui s'allume */
  S(118, sc, 'cream', (() => {
    const [X, H] = [520, 660], s = H / 700, c = pt(X, H, 300, -150), z = pt(X, H, 314, -240);
    return [
      hud(1), sol('cream'),
      A(X, H, { ...HERO, dir: .5, k: [
        { d: 0, p: 'regarde', o: { gy: 6 } }, { w: 120, p: 'croise', o: { gx: 0, bc: -.1 }, dir: 0, act: 'non' },
        { w: 127, p: 'penche', o: { gy: 4, gx: 8, sl: 10, eo: 1.3 }, dir: .6 }, { w: 130, d: .1, p: 'regarde', o: { gy: 4, bc: .9, bo: .4, eo: 1.2 }, act: 'hoche' }] }, AVEC({ items: TROIS })),
      E(c[0], c[1], O.cross({ w: 230, sw: 44, draw: { w: 120, d: .15, sfx: 'buzz' } }), { a: 'none', hw: 127 }),
      E(z[0], z[1], zone(290 * s, 92 * s, PAL.coral), { a: 'pop', w: 127, sfx: 'pop', loop: 'pulse', amp: .05, per: .6 }),
      E(1350, 300, Tx('TU NE COMPTES PAS', 120), { a: 'up', d: .1, dist: 200, hw: 127 }),
      E(1350, 300, Tx('LA PLACE QUI RESTE', 118, 'var(--a1)'), { a: 'stamp', w: 127, d: .1, sfx: 'stamp' }),
    ];
  })());

  /* 8 — « Alors au rayon suivant, une promo… hop. » : il pousse, le rayon défile ; l'étiquette tombe, le paquet saute dans le chariot */
  S(133, sc, 'green', (() => {
    const [X, H] = [560, 640], cible = auFond(X, H, 'pack', 248, 0, 60), p0 = [1330, 640];
    return [
      hud(1), sol('green'),
      E(1500, SOL - 250, rayon(2800, 500, ['#7A5CFF', LILAS, PAL.yellow, BLANC], 'rgba(255,255,255,.22)'), { a: 'none', m: [{ d: 0, dx: -560, dur: 1.3, e: 'inOut' }] }),
      A(X, H, { ...HERO, x: -260, dir: 1, k: [
        { d: 0, x: 60, dur: 1.3, o: { pen: 2, bc: .6 } }, { w: 137, d: .1, o: { eo: 1.4, bc: 1, bo: .6, sl: 11, gx: 8, gy: -7, pen: 0 } },
        { w: 139, d: .05, o: { eo: 1.1, bc: 1, bo: .7, gx: 8, gy: 5 } }] }, POUSSE({ items: TROIS })),
      E(1330, 400, O.tag('PROMO', { w: 340, fs: 120, fill: PAL.coral, ink: BLANC }), { a: 'drop', w: 137, rot: -5, sfx: 'thud' }),
      E(p0[0], p0[1], ART.pack(H / 700 * 1.5)[2], { a: 'pop', w: 137, d: .25, m: [{ w: 139, dx: cible[0] - p0[0], dy: cible[1] - p0[1], s: .67, r: -360, dur: .34, e: 'inOut', sfx: 'pop' }] }),
      E(620, 205, Tx('RAYON SUIVANT', 130), { a: 'up', d: .1, dist: 200 }),
    ];
  })());

  /* 9 — « Des chercheurs ont testé ça en magasin, en 2024. » : deux chercheurs observent un client qui pousse son chariot ; l'année s'affiche */
  S(140, sc, 'yellow', [
    hud(1), sol('yellow'),
    P(230, 540, { ...CH1, tient: 'stylo:feuille', dir: .7, k: [{ d: 0, p: 'ecrit' }, { w: 145, p: 'regarde', o: { aD: 34, fD: -112, aG: 30, fG: -80 } }, { w: 148, d: .1, p: 'ecrit' }] }),
    P(520, 540, { ...CH2, dir: .7, k: [{ d: 0, p: 'montre', o: { bc: .8 } }, { w: 144, p: 'montre', o: { bc: 1, bo: .4 }, act: 'hoche' }, { w: 148, p: 'leve', o: { bc: 1, gy: -5, gx: 6 } }] }),
    A(950, 540, { ...CL1, x: -150, dir: 1, k: [{ d: 0, x: 60, dur: 1.7, o: { pen: 2, bc: .5 } }] }, POUSSE({ items: QUATRE })),
    E(640, 200, Tx('TESTÉ EN MAGASIN', 110), { a: 'up', w: 143, dist: 200, sfx: 'pop' }),
    E(1520, 320, Tx(cnt({ from: 2000, to: 2024, w: 148, d: -.15, dur: .5, sfx: 'tick' }), 250, 'var(--a1)'), { a: 'pop', w: 147, d: -.1 }),
    E(1520, 480, O.line('M20,20 H460', { w: 480, vw: 480, vh: 40, col: PAL.navy, sw: 22, draw: { w: 148, d: .3, dur: .3 } }), { a: 'none', cut: false }),
  ]);

  /* 10 — « Avec un chariot plus grand, les clients prennent plus de produits, » : petit chariot, grand chariot ; dans le grand, les produits s'entassent */
  S(149, sc, 'cream', (() => {
    const [X, H] = [1080, 580], s = H / 700;
    const lance = (kind, fx, lift, w, d) => { const [x, y] = auFond(X, H, kind, fx, lift); return E(x, y, ART[kind](s)[2], { a: 'drop', w, d, dur: .42, sfx: 'thud' }); };
    return [
      hud(1), sol('cream'),
      A(400, H, { ...CL1, dir: .5, k: [{ d: 0, main: POIGNEE, o: { bc: .5 } }, { w: 152, p: 'regarde', o: { aD: 20, fD: 40, sl: 9, eo: 1.3 } }, { w: 156, d: .1, p: 'montre', o: { eo: 1.35, bo: .6, sl: 10 } }] }, AVEC({ W: 170, H: 120, items: [['pack', 20]] })),
      A(X, H, { ...CL2, dir: .6, k: [
        { d: 0, main: POIGNEE, mainG: [96, -306], o: { bc: .6 } }, { w: 155, d: .05, main: [216, -404], act: 'tap', o: { gx: 7, gy: 5, bc: .8, pen: 5 } },
        { w: 156, d: .1, main: [216, -404], act: 'tap', o: { gy: 6 } }, { w: 157, d: .05, main: [216, -404], act: 'tap', o: { gy: 5, bc: 1, bo: .4 } },
        { w: 158, d: .2, main: POIGNEE, o: { gx: 0, gy: 0, bc: 1, bo: .5, pen: 0 }, dir: .2 }] }, AVEC({ items: [['pack', 20]] })),
      lance('pack3', 100, 0, 155, .1), lance('lait', 180, 0, 156, 0), lance('pack2', 234, 0, 156, .18), lance('pates', 60, 84, 157, 0), lance('pack', 150, 86, 157, .1),
      E(X + 315 * s, SOL - 340 * s, mesure(300, PAL.coral, { w: 152, d: .1, dur: .3 }), { a: 'none' }),
      E(1300, 205, Tx('PLUS GRAND', 160, 'var(--a1)'), { a: 'stamp', w: 152, sfx: 'stamp' }),
    ];
  })());

  /* 11 — « dépensent plus et restent plus longtemps. » : elle sort le billet devant son chariot plein ; l'horloge tourne, elle bâille */
  S(160, sc, 'green', [
    hud(1), sol('green'),
    A(430, 620, { ...CL2, tient: 'billet', dir: .6, k: [
      { d: 0, p: 'tend', mainG: [96, -306], o: { bc: -.5, sa: 6, gx: 5, sl: 4, aD: 84 } }, { w: 161, d: .1, o: { aD: 98, eo: 1.2, bc: -.7, sa: 8 } },
      { w: 163, tient: null, p: 'debout', mainG: [96, -306], o: { eo: .5, bo: .85, bc: -.2, sl: -2, aD: 24, fD: -150, tete: 5 } }] }, AVEC({ items: PLEIN })),
    E(1500, 570, O.clock({ w: 340, fill: BLANC, ink: PAL.navy }), { a: 'pop', w: 163, d: -.1, sfx: 'pop' }),
    E(1500, 570, O.hand({ w: 340, col: PAL.coral }), { a: 'pop', w: 163, d: -.1, loop: 'spin', per: .9, cut: false }),
    E(1500, 570, O.hand({ w: 340, col: PAL.navy, len: .24, sw: 30 }), { a: 'pop', w: 163, d: -.1, loop: 'spin', per: 6, cut: false }),
    E(1200, 205, Tx('DÉPENSENT PLUS', 140, 'var(--a1)'), { a: 'up', d: .05, dist: 200, sfx: 'kaching' }),
  ]);

  /* 12 — « C'est un résultat de congrès, pas encore confirmé dans une grande revue. » : elle présente sa courbe ; sur la revue, le tampon tombe : elle sursaute, puis s'affaisse */
  S(166, sc, 'yellow', [
    hud(1), sol('yellow'),
    E(790, SOL - 277, tableau(360, { w: 168, dur: .5 }), { a: 'pop', sfx: 'pop' }),
    P(360, 620, { ...CH1, dir: .4, k: [
      { d: 0, p: 'montre', o: { gy: -4, aD: 112, fD: 30 } }, { w: 168, d: .3, p: 'montre', o: { bc: 1, bo: .4, gx: 3, aD: 112, fD: 30 }, act: 'hoche' },
      { w: 171, d: .3, p: 'surpris', o: { gx: 8 }, act: 'sursaut' }, { w: 174, p: 'decu', o: { gx: 6 } }] }),
    E(1450, SOL - 215, O.book('REVUE', { w: 350, fs: 96 }), { a: 'pop', w: 170, d: .2, sfx: 'pop' }),
    E(1450, 510, O.stamp('PAS ENCORE CONFIRMÉ', { w: 560, fs: 72, h: 170, col: PAL.coral }), { a: 'stamp', w: 171, d: .15, rot: -8, sfx: 'stamp' }),
    E(700, 200, Tx('RÉSULTAT DE CONGRÈS', 110, 'var(--a1)'), { a: 'up', w: 167, d: .05, dist: 200 }),
  ]);

  /* 13 — « Mais l'idée derrière est solide. » : l'idée, posée sur son socle ; il la montre, puis gonfle les bras */
  S(178, sc, 'green', [
    hud(1), sol('green'),
    E(1080, SOL - 110, O.rect(320, 220, PAL.navy, 22), { a: 'none' }), E(1080, SOL - 204, O.rect(320, 34, VIO, 14), { a: 'none' }),
    E(1080, SOL - 366, O.bulb({ w: 210, ink: BLANC }), { a: 'pop', sfx: 'pop' }),
    P(520, 660, { ...HERO, dir: .4, k: [
      { d: 0, p: 'regarde', o: { gy: -2 } }, { w: 179, d: .1, p: 'montre', o: { bc: .9 } },
      { w: 181, d: .15, p: 'fier', o: { aD: 100, fD: -112, aG: 100, fG: -112, bc: 1, bo: .6, sl: 6 }, dir: 0, act: 'saut' }] }),
    E(1540, 430, Tx('SOLIDE', 200, 'var(--a1)'), { a: 'stamp', w: 181, sfx: 'stamp' }),
  ]);

  /* 14 — « Une synthèse de 72 études le montre : » : les deux chercheurs empilent les études, le compteur monte */
  S(183, sc, 'yellow', (() => {
    const yTop = SOL - 250;
    return [
      hud(1), sol('yellow'),
      E(960, SOL - 60, table(400), { a: 'none' }),
      E(960, SOL - 220, pileE(7), { a: 'pop', sfx: 'pop' }),
      ...[0, 1, 2].map(i => E(960 + (i - 1) * 8, yTop - 26 - i * 16, feuilleE(232), { a: 'drop', d: .25 + i * .22, dur: .4, sfx: i === 1 ? 'thud' : undefined })),
      P(640, 600, { ...CH1, dir: .6, k: [
        { d: 0, main: vers(640, 600, 820, yTop - 40), act: 'tap', o: { gx: 7, gy: 4, bc: .7, pen: 5 } }, { w: 186, d: .1, p: 'surpris', o: { gy: -8, gx: 5, bc: .8, bo: .6, pen: 0 } }, { w: 187, d: .1, p: 'joie', o: { gy: -6 } }] }),
      P(1280, 600, { ...CH2, dir: -.6, k: [
        { d: .22, mainG: vers(1280, 600, 1100, yTop - 50), o: { gx: -7, gy: 4, bc: .7, pen: -5 } }, { w: 186, d: .2, p: 'regardeG', o: { gy: -8, sl: 10, bo: .4 } }, { w: 188, p: 'fier', o: { gy: -5, gx: -4 } }] }),
      E(960, 270, Tx(cnt({ from: 1, to: 72, d: .25, dur: .9, sfx: 'tick' }), 240, 'var(--a1)'), { a: 'pop', d: .05 }),
      E(960, 440, Tx('ÉTUDES', 100), { a: 'stamp', w: 187, sfx: 'stamp' }),
    ];
  })());

  /* 15 — « assiette plus grande, paquet plus grand, portion plus grande… » : à table ; l'assiette grandit, puis le paquet, puis la portion sous son nez */
  S(190, sc, 'cream', [
    hud(1), sol('cream'),
    P(960, 680, { ...HERO, k: [
      { d: 0, p: 'regardeG', o: { gy: 7 } }, { w: 191, p: 'montreG', o: { eo: 1.4, bo: .6, gy: 6, sl: 10 } },
      { w: 193, d: .1, p: 'regarde', o: { gy: 7 } }, { w: 194, d: .1, p: 'montre', o: { eo: 1.4, bo: .6, gy: 6, sl: 10 } },
      { w: 196, d: .1, p: 'debout', o: { gy: 9, tete: 0, eo: 1.2 }, dir: 0 }, { w: 197, d: .15, p: 'surpris', o: { gy: 8 }, dir: 0 }] }),
    E(960, SOL - 110, table(1560), { a: 'none' }),
    E(420, 612, assiette(200), { a: 'pop', sfx: 'pop', org: '50% 70%', m: [{ w: 191, s: 1.75, dur: .4, sfx: 'rise' }] }),
    E(1500, 572, pack(104, PAL.green, BLANC), { a: 'pop', w: 193, d: -.2, org: '50% 100%', sfx: 'pop', m: [{ w: 194, d: .1, s: 1.7, dur: .4, sfx: 'rise' }] }),
    E(960, 618, assiette(250), { a: 'none' }),
    E(960, 598, portion(80), { a: 'pop', w: 196, org: '50% 100%', sfx: 'pop', m: [{ w: 197, d: .1, s: 2.4, dur: .45, sfx: 'rise' }] }),
    E(400, 250, Tx('PLUS GRAND', 140, 'var(--a1)'), { a: 'stamp', w: 191, sfx: 'stamp' }),
  ]);

  /* 16 — « on consomme plus. » : il mange, bouchée après bouchée ; la portion fond */
  S(199, sc, 'green', [
    hud(1), sol('green'),
    P(700, 700, { ...HERO, k: [
      { d: 0, o: { aD: 22, fD: -158, bo: .9, bc: .6, gy: 4, eo: .9 } }, { d: .3, o: { aD: 44, fD: -62, bo: 0, bc: 1, gy: 6 }, act: 'hoche' },
      { d: .62, o: { aD: 22, fD: -158, bo: .9, bc: .6, gy: 4 } }, { d: .92, o: { aD: 44, fD: -62, bo: 0, bc: 1, gy: 6, eo: .6 }, act: 'hoche' }] }),
    E(820, SOL - 110, table(1000), { a: 'none' }),
    E(880, 616, assiette(480), { a: 'none' }),
    E(880, 596, portion(330), { a: 'none', org: '50% 100%', m: [{ d: .3, s: .72, dur: .25 }, { d: .92, s: .45, dur: .25 }] }),
    E(1440, 330, Tx('ON CONSOMME PLUS', 100, 'var(--a1)'), { a: 'stamp', d: .05, sfx: 'stamp' }),
  ]);

  /* 17 — « Fais le test la prochaine fois. » : l'écran de test : deux cartes, A (ce que tu portes) et B (le chariot), lui au milieu */
  S(202, sc, 'yellow', [
    hud(1), sol('yellow'),
    E(390, 590, carte(600, 480, 'A'), { a: 'left', d: .1, dist: 700, sfx: 'whoosh' }),
    ...troisArt(390, 740, 2.1, { a: 'left', d: .1, dist: 700 }),
    E(1530, 590, carte(600, 480, 'B', PAL.coral), { a: 'right', d: .2, dist: 700 }),
    cartE(1250, .95, {}, { a: 'right', d: .2, dist: 700 }, 800),
    P(960, 600, { ...HERO, k: [{ d: 0, p: 'hausse', o: { bc: .4 } }, { d: .55, p: 'regardeG', o: { gy: 2 } }, { d: 1.0, p: 'regarde', o: { gy: 2 } }] }),
    E(960, 200, Tx('FAIS LE TEST', 170, 'var(--a1)'), { a: 'stamp', d: .02, sfx: 'stamp' }),
  ]);

  /* 18 — « Regarde ce que tu as dans les mains en entrant. » : gros plan ; il baisse les yeux sur ses trois articles, serrés dans ses bras */
  S(208, sc, 'cream', (() => {
    const [X, H, SL] = [600, 1000, 1210], c = pt(X, H, 0, -300, 0, SL);
    return [
      hud(1),
      P(X, H, { ...HERO, k: [
        { d: 0, o: { aD: 24, fD: -96, aG: 24, fG: -96, gy: 2, bc: .5 } },
        { w: 209, d: .1, o: { gy: 10, tete: 4, sl: 8, eo: 1.2, bc: .3 } },
        { w: 213, o: { gy: 10, tete: -4, sl: 10, eo: 1.25, bc: .8 }, act: 'hoche' }] }, SL),
      ...troisArt(X, c[1] + 70, 2.3),
      E(c[0], c[1] - 20, zone(560, 300, PAL.coral), { a: 'pop', w: 213, sfx: 'pop', loop: 'pulse', amp: .04, per: .6, cut: false }),
      E(1350, 380, Tx('DANS LES MAINS', 150, 'var(--a1)'), { a: 'stamp', w: 213, sfx: 'stamp' }),
    ];
  })());

  /* 19 — « Et demande-toi : est-ce que j'ai vraiment besoin de toute cette place ? » : le test ; le chrono tourne, il hésite entre ses mains et le grand chariot */
  S(218, sc, 'green', [
    hud(1), sol('green'),
    E(390, 590, carte(600, 480, 'DANS TES MAINS'), { a: 'none' }),
    ...troisArt(390, 740, 2.1),
    E(1530, 590, carte(600, 480, 'B', PAL.coral), { a: 'none', hw: 225 }),
    E(1530, 590, carte(600, 480, 'TOUTE CETTE PLACE ?', PAL.coral), { a: 'pop', w: 225, sfx: 'stamp' }),
    cartE(1250, .95, {}, {}, 800),
    E(1250 + 314 * .95, 800 - 196 * .95, zone(290 * .95, 170 * .95, PAL.coral), { a: 'pop', w: 226, sfx: 'pop', loop: 'pulse', amp: .05, per: .6, cut: false }),
    chrono(960, 215, 220, 0, 2.2),
    P(960, 600, { ...HERO, k: [
      { d: 0, p: 'pense', o: { gx: 0 } }, { w: 220, p: 'regardeG', o: { gy: 3 } }, { w: 222, d: .1, p: 'regarde', o: { gy: 3 } },
      { w: 223, d: .25, p: 'regardeG', o: { gy: 3, sl: 9 } }, { w: 225, d: .1, p: 'regarde', o: { gy: 2, sl: 10, eo: 1.3 } }, { w: 227, d: .1, p: 'pense', o: { gx: 6, gy: 2 } }] }),
  ]);

  /* 20 — « Le repère : pour trois courses, prends un panier. » : il va à la pile de paniers, en prend un par l'anse et le soulève */
  S(229, sc, 'yellow', (() => {
    const [X, H, K, PX] = [560, 560, 1.1, 1240], s = H / 700, XL = 640;
    const top = FS - 60 - 121 * K;                 // le haut de l'anse du panier du dessus
    return [
      hud(1), sol('yellow', FS),
      E(PX, FS - 64 * K, panierSvg(K), { a: 'none' }), E(PX, FS - 30 - 64 * K, panierSvg(K), { a: 'none' }),
      P(X, H, { ...HERO, x: -300, dir: 1, k: [
        { d: 0, x: 0, dur: .6, o: { bc: .7 } }, { d: .65, p: 'montre', o: { bc: .9, gy: 2 }, dir: .6 },
        { w: 232, d: 0, x: XL, dur: .65, dir: 1, p: 'debout', o: { bc: .9 } },
        { w: 234, d: -.12, main: vers(X, H, PX, top + 6, XL, FS), o: { gx: 8, gy: 6, bc: .9, pen: 4 }, dir: .6 },
        { w: 235, d: .1, main: vers(X, H, PX - 50, top - 64, XL, FS), o: { gx: 4, gy: 2, bc: 1, bo: .6, eo: 1.1, pen: 0 }, dir: .4, act: 'hoche' }] }, FS),
      E(PX, FS - 60 - 64 * K, panierSvg(K), { a: 'none', m: [{ w: 235, d: .1, dx: -50, dy: -70, dur: .3, sfx: 'pop' }] }),
      repere('POUR 3 COURSES, PRENDS UN PANIER', { w: 231 }),
    ];
  })());
}

/* ===== plans/03-piege-2.js ===== */
/* ===== LOT A — PIÈGE 2 : LA MUSIQUE (scène 3, mots 237 à 354, 80,3 à 120,8 s) ===== */
{
  V.keywords.push(238, 244, 246, 249, 255, 257, 268, 272, 276, 285, 289, 296, 298, 310, 319, 324, 333, 338, 342, 348);
  const sc = 3, FS = 680, BLANC = '#FFFFFF', VIO = '#7A5CFF', LILAS = '#BDAEFF';
  const abs = (inner, an = {}) => E(960, 540, `<svg width="1920" height="1080" viewBox="0 0 1920 1080" style="overflow:visible">${inner}</svg>`, { a: 'none', cut: false, ...an });
  const A = (x, h, o, html, sl = SOL) => E(x, sl - h * .443, html({ ...o, h }), { a: 'none', cut: false });

  /* ----- objets du chapitre ----- */
  // note de musique (simple ou double croche)
  const note = (w, col, deux = false) => deux
    ? svg(w, 150, 130, `<ellipse cx="28" cy="106" rx="25" ry="18" transform="rotate(-20 28 106)" fill="${col}"/><ellipse cx="112" cy="92" rx="25" ry="18" transform="rotate(-20 112 92)" fill="${col}"/><path d="M44 104 V18 L138 4 V90 H128 V34 L54 46 V104 Z" fill="${col}"/>`)
    : svg(w, 100, 130, `<ellipse cx="30" cy="104" rx="26" ry="19" transform="rotate(-20 30 104)" fill="${col}"/><path d="M46 104 V8 Q90 14 92 56 Q76 36 56 38 V104 Z" fill="${col}"/>`);
  // haut-parleur du magasin, fixé sous le plafond (platine et tige en haut)
  const hp = w => svg(w, 200, 200,
    `<rect x="60" y="0" width="80" height="16" rx="8" fill="${NUIT}"/><rect x="92" y="8" width="16" height="44" fill="${NUIT}"/>
     <rect x="10" y="46" width="180" height="150" rx="26" fill="${PAL.navy}"/><circle cx="100" cy="128" r="52" fill="${VIO}"/><circle cx="100" cy="128" r="22" fill="${BLANC}"/><circle cx="42" cy="76" r="9" fill="${LILAS}"/><circle cx="158" cy="76" r="9" fill="${LILAS}"/>`);
  const ondes = (w, col) => svg(w, 160, 200, `<g fill="none" stroke="${col}" stroke-width="13" stroke-linecap="round"><path d="M120 60 Q84 100 120 140"/><path d="M82 34 Q28 100 82 166"/><path d="M44 8 Q-28 100 44 192" opacity=".6"/></g>`);
  const rayon = (w, h, cols, fond) => {
    let s = `<rect width="${w}" height="${h}" rx="16" fill="${fond}"/>`;
    const lh = h / 3;
    for (let r = 0; r < 3; r++) {
      for (let i = 0; i * 92 + 26 < w - 70; i++) { const hh = lh * (.5 + ((i * 7 + r * 5) % 4) * .07); s += `<rect x="${26 + i * 92}" y="${(r + 1) * lh - 22 - hh}" width="70" height="${hh}" rx="9" fill="${cols[(i + r * 2) % cols.length]}"/>`; }
      s += `<rect x="0" y="${(r + 1) * lh - 22}" width="${w}" height="20" rx="8" fill="${NUIT}" opacity=".55"/>`;
    }
    return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="overflow:visible"><rect x="-6" y="-6" width="${w + 12}" height="${h + 12}" rx="20" fill="rgba(42,30,140,.14)"/>${s}</svg>`;
  };
  const RAY = [VIO, PAL.coral, '#35D6B6', PAL.navy, LIME];
  const pack = (w, fill = LIME, band = PAL.navy) => svg(w, 200, 240, `<rect width="200" height="240" rx="14" fill="${fill}"/><rect x="0" y="80" width="200" height="70" fill="${band}"/><circle cx="100" cy="115" r="20" fill="${fill}"/>`);
  // un jour / une semaine du calendrier
  const jour = w => svg(w, 120, 120, `<rect width="120" height="120" rx="18" fill="${BLANC}"/><path d="M0 18 a18 18 0 0 1 18 -18 H102 a18 18 0 0 1 18 18 V40 H0 Z" fill="${PAL.coral}"/><rect x="28" y="-10" width="12" height="30" rx="6" fill="${NUIT}"/><rect x="80" y="-10" width="12" height="30" rx="6" fill="${NUIT}"/><path d="M34 82 l18 18 l34 -38" fill="none" stroke="${PAL.navy}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`);
  // la console de la sono : un curseur entre « lente » et « rapide »
  const console_ = w => svg(w, 440, 190, `<rect width="440" height="190" rx="22" fill="${PAL.navy}"/><rect width="440" height="34" rx="14" fill="${VIO}"/><rect x="60" y="100" width="320" height="16" rx="8" fill="${BLANC}" opacity=".35"/>`);
  const magasin = w => {
    let aw = '';
    for (let i = 0; i < 8; i++) aw += `<path d="M${i * 75},110 h75 v70 a37.5,30 0 0 1 -75,0 Z" fill="${i % 2 ? BLANC : PAL.coral}"/>`;
    return svg(w, 600, 520, `<rect x="150" y="0" width="300" height="86" rx="12" fill="${NUIT}"/><text x="300" y="64" text-anchor="middle" font-size="58" fill="${BLANC}">MAGASIN</text>
      <rect x="30" y="110" width="540" height="410" fill="${PAL.navy}"/>${aw}<rect x="240" y="290" width="120" height="230" rx="8" fill="${BLANC}"/>
      <rect x="70" y="290" width="130" height="130" rx="8" fill="${BLANC}" opacity=".85"/><rect x="400" y="290" width="130" height="130" rx="8" fill="${BLANC}" opacity=".85"/>`);
  };
  // une vieille étude : feuille jaunie, coin corné, toile d'araignée
  const vieille = w => svg(w, 210, 270, `<path d="M0 0 H160 L210 50 V270 H0 Z" fill="#EFE6C8"/><path d="M160 0 V50 H210 Z" fill="#CFC39A"/>
    <path d="M30 80 H170 M30 118 H170 M30 156 H170 M30 194 H120" stroke="${PAL.navy}" stroke-width="10" stroke-linecap="round" opacity=".4"/>
    <g fill="none" stroke="${NUIT}" stroke-width="3" opacity=".55"><path d="M0 270 L70 200 M0 270 L20 180 M0 270 L92 250 M14 208 Q40 214 56 214 Q76 232 82 250 M8 236 Q26 238 36 236 Q46 246 50 258"/></g>`);
  const roue = (w, col, n = 10) => { let d = ''; for (let i = 0; i < n; i++) d += `<rect x="-17" y="-100" width="34" height="44" rx="8" fill="${col}" transform="rotate(${(360 / n) * i})"/>`; return `<svg width="${w}" height="${w}" viewBox="-100 -100 200 200" style="overflow:visible">${d}<circle r="74" fill="${col}"/><circle r="28" fill="${BLANC}"/></svg>`; };
  const courbe = (w, dr) => svg(w, 760, 460, `<rect width="760" height="460" rx="30" fill="${BLANC}"/><path d="M80 60 V380 H700" fill="none" stroke="${PAL.navy}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" opacity=".5"/>
    <path d="M110 340 L250 300 L380 316 L520 190 L660 90" fill="none" stroke="${PAL.coral}" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" ${draw(dr)}/><path d="M588 82 L672 76 L650 158" fill="none" stroke="${PAL.coral}" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" ${draw({ ...dr, d: (dr.d || 0) + dr.dur * .8, dur: .2 })}/>`);
  const barre = (w, h, col, g) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="overflow:visible"><rect width="${w}" height="${h}" rx="16" fill="${col}" style="transform-box:fill-box;transform-origin:50% 100%" data-grow='${JSON.stringify(g)}'/></svg>`;
  /* ----- le panier à la main (le bras droit, fixe, le porte) ----- */
  const brasFixe = (sx, sy, tx, ty, cote, man, peau) => {
    const B1 = 92, B2 = 88, dx = tx - sx, dy = ty - sy, d = Math.min(Math.hypot(dx, dy), B1 + B2 - 1);
    const a = Math.acos((B1 * B1 + d * d - B2 * B2) / (2 * B1 * d)), th1 = Math.atan2(dx, dy) - a * cote;
    const ex = sx + B1 * Math.sin(th1), ey = sy + B1 * Math.cos(th1), th2 = Math.atan2(tx - ex, ty - ey);
    const q = l => `${(ex + l * Math.sin(th2)).toFixed(1)} ${(ey + l * Math.cos(th2)).toFixed(1)}`, m = q(B2 + 12).split(' ');
    return `<path d="M${sx} ${sy} L${ex.toFixed(1)} ${ey.toFixed(1)} L${q(B2 - 22)}" stroke="${man}" stroke-width="40" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M${q(B2 - 20)} L${q(B2)}" stroke="${peau}" stroke-width="34" stroke-linecap="round" fill="none"/><circle cx="${m[0]}" cy="${m[1]}" r="23" fill="${peau}"/>`;
  };
  const panierG = `<g transform="translate(104 -226)"><path d="M-70 46 Q0 -40 70 46" fill="none" stroke="${NUIT}" stroke-width="11" stroke-linecap="round"/><path d="M-100 40 H100 L82 124 H-82 Z" fill="${VIOLET}"/><path d="M-102 40 H102" stroke="${NUIT}" stroke-width="14" stroke-linecap="round"/><path d="M-74 66 H74 M-70 88 H70 M-66 108 H66" stroke="#FFFFFF" stroke-width="7" opacity=".45" stroke-linecap="round"/></g>`;
  const PORTE = () => o => O.acteur(o)
    .replace(/(<path class="[bp]D" d="")/g, '$1 style="display:none"').replace('<g class="mD">', '<g class="mD" style="display:none">')
    .replace(/<\/g>\s*<\/g>\s*<\/svg>\s*$/, '</g>' + panierG + brasFixe(56, -386, 100, -236, 1, o.blouse ? '#F7F5FF' : o.haut, o.peau) + '</g></svg>');

  carton(237, sc, 2, 'LA MUSIQUE', 'green');

  /* 1 — « Deuxième piège. Celui-là, tu ne le vois pas. » : dans l'allée, il cherche partout, la main en visière ; rien */
  S(237, sc, 'cream', [
    hud(2), sol('cream'),
    E(1380, SOL - 230, rayon(820, 460, RAY, BLANC), { a: 'none' }),
    P(560, 640, { ...HERO, k: [
      { d: 0, p: 'regardeG', o: { gy: -3 } }, { d: .8, p: 'regarde', o: { gy: -4 } },
      { w: 239, d: .1, p: 'regardeG', main: [70, -556], o: { gx: -9, gy: -2, sl: 9, eo: 1.15 } },
      { w: 241, d: .1, p: 'regarde', main: [70, -556], o: { gx: 9, gy: -2, sl: 9, eo: 1.15 } },
      { w: 243, d: .15, p: 'hausse', o: { gx: 0, bc: -.3 }, dir: 0 }] }),
    E(1150, 200, Tx('TU NE LE VOIS PAS', 130), { a: 'up', w: 240, dist: 200, sfx: 'pop' }),
  ]);

  /* 2 — « Tu l'entends. » : gros plan, la main à l'oreille ; les notes arrivent */
  S(245, sc, 'green', [
    hud(2),
    P(560, 1000, { ...HERO, dir: .3, k: [
      { d: 0, main: [122, -498], o: { tete: 9, gx: 7, gy: -3, sl: 9, eo: 1.2, bc: .6, bo: .3, pen: 5 } }, { d: .6, o: { bc: 1, bo: .5 }, act: 'hoche' }] }, 1210),
    E(1060, 500, note(130, BLANC), { a: 'right', d: .1, dist: 500, loop: 'float', amp: 18, per: 1.6, sfx: 'pop' }),
    E(1340, 640, note(180, LIME, true), { a: 'right', d: .2, dist: 500, loop: 'float', amp: 22, per: 1.9 }),
    E(1620, 480, note(120, BLANC), { a: 'right', d: .3, dist: 500, loop: 'float', amp: 16, per: 1.4 }),
    E(1300, 225, Tx("TU L'ENTENDS", 160, 'var(--a1)'), { a: 'stamp', d: .08, sfx: 'stamp' }),
  ]);

  /* 3 — « Écoute la musique du magasin. Est-ce qu'elle est lente ? » : il montre le haut-parleur du plafond, puis se balance, lentement, au rythme des notes */
  S(247, sc, 'yellow', [
    hud(2), sol('yellow'),
    E(1560, 250, hp(260), { a: 'down', d: .05, dist: 300, sfx: 'pop', m: [{ w: 249, s: 1.06, dur: .2 }, { w: 249, d: .25, s: 1, dur: .3 }] }),
    E(1370, 290, ondes(150, PAL.coral), { a: 'pop', d: .3, loop: 'pulse', amp: .1, per: 1.6, cut: false }),
    E(1210, 430, note(130, PAL.navy), { a: 'pop', w: 248, loop: 'float', amp: 24, per: 2.6, sfx: 'pop' }),
    E(1010, 560, note(170, VIOLET, true), { a: 'pop', w: 249, d: .1, loop: 'float', amp: 28, per: 3 }),
    E(800, 430, note(120, PAL.navy), { a: 'pop', w: 251, loop: 'float', amp: 22, per: 2.8 }),
    P(430, 640, { ...HERO, dir: .4, k: [
      { d: 0, p: 'montre', o: { aD: 132, fD: 16, gy: -7, gx: 7, sl: 8 } },
      { w: 249, d: .1, p: 'debout', o: { pen: -7, tete: -7, eo: .5, bc: .9 }, dir: 0 },
      { w: 251, d: .2, p: 'debout', o: { pen: 7, tete: 7, eo: .5, bc: .9 } }, { w: 252, d: .35, p: 'debout', o: { pen: -7, tete: -7, eo: .5, bc: .9 } },
      { w: 254, d: .1, p: 'pense', o: { pen: 5, gx: 6, gy: -5 } }] }),
    E(700, 200, Tx('LA MUSIQUE DU MAGASIN', 105), { a: 'up', w: 248, dist: 200 }),
    E(1150, 730, Tx('LENTE ?', 170, 'var(--a1)'), { a: 'stamp', w: 253, sfx: 'stamp' }),
  ]);

  /* 4 — « En 1982, » : le chercheur montre l'année */
  S(256, sc, 'green', [
    hud(2), sol('green'),
    P(520, 640, { ...CH3, dir: .4, k: [{ d: 0, p: 'montre', o: { gy: -6, aD: 120, fD: 20 } }, { d: .8, p: 'fier', dir: 0 }] }),
    E(1250, 440, Tx(cnt({ from: 1962, to: 1982, d: .12, dur: .5, sfx: 'tick' }), 300), { a: 'pop', d: .02 }),
    E(1250, 640, O.line('M20,20 H560', { w: 580, vw: 580, vh: 40, col: LIME, sw: 24, draw: { d: .55, dur: .3 } }), { a: 'none', cut: false }),
  ]);

  /* 5 — « un chercheur fait une expérience dans un supermarché, pendant neuf semaines. » : il arrive dans le rayon, note, lève les yeux vers le haut-parleur ; les neuf semaines se cochent */
  S(258, sc, 'yellow', [
    hud(2), sol('yellow'),
    E(1010, SOL - 230, rayon(600, 460, RAY, 'rgba(255,255,255,.7)'), { a: 'none' }),
    E(1010, 250, hp(220), { a: 'down', w: 262, dist: 300, sfx: 'pop' }),
    E(1190, 300, note(100, PAL.coral), { a: 'pop', w: 262, d: .25, loop: 'float', amp: 16, per: 2 }),
    P(360, 620, { ...CH3, tient: 'stylo:feuille', x: -420, dir: 1, k: [
      { d: 0, x: 0, dur: .8 }, { d: .85, p: 'ecrit', dir: .6 },
      { w: 262, d: .1, p: 'regarde', o: { aD: 34, fD: -112, aG: 30, fG: -80, gy: -8, gx: 8 } },
      { w: 264, d: .1, p: 'ecrit' },
      { w: 267, d: -.1, p: 'regarde', o: { aD: 34, fD: -112, aG: 30, fG: -80, gy: -3, gx: 9, bc: .9 }, act: 'hoche' }] }),
    ...[...Array(9)].map((_, i) => E(1420 + (i % 3) * 150, 330 + Math.floor(i / 3) * 140, jour(120), { a: 'pop', w: 267, d: -.1 + i * .06, sfx: i % 3 ? undefined : 'tick' })),
    E(1570, 770, Tx('9 SEMAINES', 100, 'var(--a1)'), { a: 'up', w: 267, d: .1, dist: 160, sfx: 'pop' }),
    E(470, 200, Tx('UNE EXPÉRIENCE', 110), { a: 'up', w: 261, dist: 200 }),
  ]);

  /* 6 — « Certains jours, musique lente. D'autres jours, musique rapide. » : à la console de la sono, il pousse le curseur d'un côté, puis de l'autre */
  S(269, sc, 'green', [
    hud(2), sol('green'),
    P(960, 620, { ...CH3, k: [
      { d: 0, p: 'regardeG', o: { gy: 4 } }, { d: .25, p: 'montreG', o: { bc: .8, gy: 2 } },
      { w: 273, p: 'regarde', o: { gy: 4 } }, { w: 275, d: -.1, p: 'montre', o: { bc: 1, bo: .4, gy: 2 } }, { w: 276, d: .1, p: 'montre', o: { bc: 1, bo: .5 }, act: 'hoche' }] }),
    E(960, SOL - 95, console_(440), { a: 'none' }),
    E(960, SOL - 82, O.rect(54, 84, LIME, 14), { a: 'none', m: [{ d: .25, dx: -130, dur: .4, sfx: 'click' }, { w: 275, d: -.1, dx: 130, dur: .3, sfx: 'click' }] }),
    E(170, 250, jour(110), { a: 'pop', d: .1, sfx: 'pop' }),
    E(450, 250, Tx('LENTE', 150), { a: 'up', w: 272, dist: 200, sfx: 'stamp' }),
    E(330, 500, note(170, BLANC), { a: 'pop', w: 271, d: -.1, loop: 'float', amp: 26, per: 2.8 }),
    E(560, 610, note(200, LIME, true), { a: 'pop', w: 271, d: .05, loop: 'float', amp: 30, per: 3.2 }),
    E(1270, 250, jour(110), { a: 'pop', w: 273, sfx: 'pop' }),
    E(1570, 250, Tx('RAPIDE', 150, 'var(--a1)'), { a: 'up', w: 275, d: .05, dist: 200, sfx: 'stamp' }),
    E(1380, 520, note(120, BLANC), { a: 'pop', w: 275, d: -.1, loop: 'shake', amp: 9 }),
    E(1560, 620, note(150, LIME, true), { a: 'pop', w: 275, d: -.05, loop: 'shake', amp: 11 }),
    E(1730, 500, note(110, BLANC), { a: 'pop', w: 275, d: 0, loop: 'shake', amp: 9 }),
  ]);

  /* 7 — « Avec la musique lente, les clients marchent moins vite. » : deux clients avancent à tout petits pas, les notes flottent */
  S(277, sc, 'cream', [
    hud(2), sol('cream'),
    E(820, 470, note(130, VIOLET), { a: 'pop', d: .1, loop: 'float', amp: 24, per: 2.8 }),
    E(1140, 420, note(170, PAL.navy, true), { a: 'pop', d: .25, loop: 'float', amp: 28, per: 3.1 }),
    E(1740, 450, note(120, VIOLET), { a: 'pop', d: .4, loop: 'float', amp: 22, per: 2.6 }),
    A(480, 580, { ...CL1, x: -230, dir: 1, k: [{ d: 0, x: 90, dur: 2.75, o: { pen: 1, eo: .6, bc: .5 } }] }, PORTE()),
    A(1380, 580, { ...CL2, x: -200, dir: 1, k: [{ d: 0, x: 60, dur: 2.75, o: { eo: .6, bc: .6, tete: 4 } }] }, PORTE()),
    E(960, 205, Tx('MOINS VITE', 170, 'var(--a1)'), { a: 'stamp', w: 284, sfx: 'stamp' }),
  ]);

  /* 8 — « Ils restent plus longtemps dans les allées. » : elle flâne devant le rayon et bâille ; l'horloge tourne */
  S(286, sc, 'yellow', [
    hud(2), sol('yellow'),
    E(520, SOL - 220, rayon(800, 440, RAY, 'rgba(255,255,255,.7)'), { a: 'none' }),
    A(560, 620, { ...CL2, x: -160, dir: 1, k: [{ d: 0, x: 60, dur: 1.85, o: { eo: .5, bo: .8, bc: -.2, sl: -2 } }] }, PORTE()),
    E(1450, 570, O.clock({ w: 360, fill: BLANC, ink: PAL.navy }), { a: 'pop', d: .05, sfx: 'pop' }),
    E(1450, 570, O.hand({ w: 360, col: PAL.coral }), { a: 'none', loop: 'spin', per: .9, cut: false }),
    E(1450, 570, O.hand({ w: 360, col: PAL.navy, len: .24, sw: 30 }), { a: 'none', loop: 'spin', per: 6, cut: false }),
    E(1250, 215, Tx('PLUS LONGTEMPS', 140, 'var(--a1)'), { a: 'up', d: .15, dist: 200, sfx: 'stamp' }),
  ]);

  /* 9 — « Et les ventes grimpent : » : le chercheur montre la courbe, qui monte */
  S(293, sc, 'green', [
    hud(2), sol('green'),
    E(1220, 570, courbe(760, { d: .15, dur: .7 }), { a: 'pop', sfx: 'rise' }),
    P(480, 620, { ...CH3, dir: .4, k: [{ d: 0, p: 'montre', o: { gy: -3, aD: 108, fD: 36 } }, { d: .7, p: 'montre', o: { gy: -6, aD: 124, fD: 22, bc: 1, bo: .4 }, act: 'hoche' }] }),
    E(1040, 200, Tx('LES VENTES GRIMPENT', 110), { a: 'up', d: .05, dist: 200 }),
  ]);

  /* 10 — « environ 38 % de plus que les jours de musique rapide. » : deux barres, « rapide » et « lente » ; le compteur monte à 38 */
  S(297, sc, 'yellow', [
    hud(2), sol('yellow'),
    P(280, 600, { ...CH3, dir: .5, k: [
      { d: 0, p: 'montre', o: { aD: 110, fD: 40, gy: -2 } }, { w: 298, d: .45, p: 'leve', o: { bc: 1, bo: .5, gx: 6 }, act: 'hoche' }, { w: 302, p: 'regarde', o: { gx: 9, gy: -2, bc: .8 } }] }),
    E(1330, SOL - 130, barre(200, 260, PAL.navy, { d: .1, dur: .4 }), { a: 'none' }),
    E(1630, SOL - 180, barre(200, 360, PAL.coral, { d: .35, dur: .5, sfx: 'rise' }), { a: 'none' }),
    E(1330, SOL - 260 - 52, Tx('RAPIDE', 64), { a: 'up', d: .3, dist: 100 }),
    E(1630, SOL - 360 - 52, Tx('LENTE', 64, 'var(--a1)'), { a: 'up', d: .65, dist: 100 }),
    E(1330, SOL - 70, note(90, BLANC), { a: 'pop', d: .5, loop: 'shake', amp: 4, cut: false }),
    E(1630, SOL - 80, note(100, BLANC, true), { a: 'pop', d: .8, loop: 'float', amp: 8, per: 2.4, cut: false }),
    E(800, 225, Tx('ENVIRON', 90), { a: 'up', d: .05, dist: 120 }),
    E(800, 400, Tx(cnt({ from: 0, to: 38, w: 298, dur: .6, pre: '+', suf: ' %', sfx: 'tick' }), 240, 'var(--a1)'), { a: 'pop', w: 298, d: -.08 }),
    E(800, 590, Tx('DE PLUS', 120), { a: 'up', w: 300, d: .1, dist: 150, sfx: 'pop' }),
  ]);

  /* 11 — « Un seul magasin, une étude ancienne : » : un seul magasin (le doigt levé) ; la vieille étude tombe, il se penche dessus */
  S(308, sc, 'cream', [
    hud(2), sol('cream'),
    E(1400, SOL - 251, magasin(580), { a: 'pop', d: .05, sfx: 'pop' }),
    P(460, 620, { ...HERO, dir: .4, k: [
      { d: 0, p: 'montre', o: { gy: -2 } },
      { w: 309, d: -.1, p: 'leve', o: { aD: 150, fD: 14, bc: .4, bo: 0, sl: 8, gx: 5 } },
      { w: 311, d: .1, p: 'penche', o: { gy: 5, gx: 8, sl: 9, eo: 1.2 } },
      { w: 313, d: .1, p: 'hausse', o: { bc: -.2, gx: 4 } }] }),
    E(880, 590, vieille(210), { a: 'drop', w: 311, rot: -7, sfx: 'thud' }),
    E(880, 790, Tx('ANCIENNE', 84, 'var(--a1)'), { a: 'up', w: 312, d: .1, dist: 120 }),
    E(1230, 205, Tx('UN SEUL MAGASIN', 130), { a: 'up', d: .1, dist: 200 }),
  ]);

  /* 12 — « ce chiffre ne vaut pas partout. » : devant l'étiquette « 38 % », il lève la main : doucement */
  S(314, sc, 'green', [
    hud(2), sol('green'),
    P(520, 640, { ...HERO, k: [{ d: 0, p: 'pense', o: { gx: 6 } }, { w: 316, d: -.1, p: 'leve', o: { aD: 118, fD: 34, bc: -.1, bo: 0, sl: 2, sa: 5, eo: .9, tete: 5 }, act: 'non' }] }),
    E(1250, 570, O.tag('38 %', { w: 500, fs: 150, fill: BLANC, ink: PAL.navy }), { a: 'drop', d: .05, rot: -5, sfx: 'thud', loop: 'swing', amp: 4, per: 1.2 }),
    E(1250, 235, Tx('PAS PARTOUT', 150, 'var(--a1)'), { a: 'stamp', w: 316, d: .1, sfx: 'stamp' }),
  ]);

  /* 13 — « Mais le mécanisme est simple. » : deux roues qui s'entraînent ; il lève le doigt */
  S(320, sc, 'yellow', [
    hud(2), sol('yellow'),
    E(1270, 560, roue(270, PAL.navy), { a: 'pop', d: .05, sfx: 'pop', loop: 'spin', per: 4 }),
    E(1482, 690, roue(190, VIOLET, 8), { a: 'pop', d: .15, loop: 'spin', per: -3.2 }),
    P(600, 660, { ...HERO, dir: .3, k: [{ d: 0, p: 'pense', o: { gx: 7 } }, { w: 322, p: 'leve', o: { bc: 1, bo: .4, gx: 5 }, act: 'hoche' }] }),
    E(1400, 240, Tx('SIMPLE', 180, 'var(--a1)'), { a: 'stamp', w: 323, sfx: 'stamp' }),
  ]);

  /* 14 — « Plus tu traînes, plus tu passes devant des produits. Et plus tu en prends. » : il flâne, le rayon défile ; puis trois produits sautent dans son panier */
  S(325, sc, 'cream', (() => {
    const X = 620, H = 620, xf = X + (150 * H) / 700, by = SOL - (170 * H) / 700, yN = SOL - 250 - 250 + 311 - 48;
    const saute = (x0, w, d) => E(x0, yN, pack(80), { a: 'none', m: [{ d: 0, dx: -500, dur: 2.7, e: 'inOut' }, { w, d, dx: xf + 92 - x0, dy: by - yN, r: -360, s: .8, dur: .32, e: 'inOut', sfx: 'pop' }, { w, d: d + .3, o: 0, dur: .08 }] });
    return [
      hud(2), sol('cream'),
      E(1500, SOL - 250, rayon(3000, 500, RAY, BLANC), { a: 'none', m: [{ d: 0, dx: -500, dur: 2.7, e: 'inOut' }] }),
      saute(1700, 335, 0), saute(1840, 336, .1), saute(1980, 338, 0),
      A(X, H, { ...HERO, x: -350, dir: 1, k: [
        { d: 0, x: 150, dur: 2.7, o: { eo: .6, bc: .4, gx: 7, gy: -3 } },
        { w: 334, d: .05, o: { eo: 1.25, bc: 1, bo: .4, gx: 8, gy: -4 }, dir: .6 },
        { w: 337, o: { eo: 1.1, gx: 8, gy: 7, bc: 1, bo: .5 }, dir: .6, act: 'hoche' }] }, PORTE()),
      E(760, 200, Tx('PLUS TU TRAÎNES', 130), { a: 'up', d: .1, dist: 200, hw: 334 }),
      E(760, 200, Tx('PLUS TU EN PRENDS', 130, 'var(--a1)'), { a: 'stamp', w: 334, d: .05, sfx: 'stamp' }),
    ];
  })());

  /* 15 — « Le repère : une liste, et tu marches à ton rythme. Pas à celui de la sono. » : il brandit sa liste, file d'un bon pas ; le haut-parleur est barré */
  S(339, sc, 'green', [
    hud(2), sol('green', FS),
    E(1640, 250, hp(240), { a: 'none', loop: 'shake', amp: 2 }),
    E(1440, 330, note(100, BLANC), { a: 'none', loop: 'float', amp: 14, per: 2.4, cut: false }),
    E(1640, 265, O.cross({ w: 250, sw: 40, draw: { w: 349, d: .1, sfx: 'buzz' } }), { a: 'none', cut: false }),
    A(520, 560, { ...HERO, tient: '-:feuille', x: -420, dir: 1, k: [
      { d: 0, x: -150, dur: .6 },
      { w: 341, d: -.1, p: 'debout', o: { aG: 140, fG: 20, gy: -4, gx: -5, bc: 1, bo: .4, sl: 6 }, dir: 0 },
      { w: 344, d: -.1, x: 520, dur: 1.2, dir: 1, p: 'debout', o: { bc: .9, tete: -3 } },
      { w: 349, d: .08, p: 'debout', o: { gx: 8, gy: -8, bc: .3, sl: -3, sa: 6 }, dir: .5, act: 'non' },
      { w: 353, p: 'debout', o: { bc: 1, bo: .4 }, dir: 0, act: 'hoche' }] }, PORTE(), FS),
    repere('UNE LISTE, ET TON RYTHME', { w: 341 }),
  ]);
}

/* ===== plans/04-piege-3.js ===== */
/* ===== LOT A — PIÈGE 3 : L'ÉTAGÈRE (scène 4, mots 355 à 473, 123,1 à 162 s) ===== */
{
  V.keywords.push(356, 361, 366, 374, 376, 381, 386, 390, 395, 398, 406, 415, 420, 425, 433, 439, 447, 461, 469, 473);
  const sc = 4, FS = 680, BLANC = '#FFFFFF', VIO = '#7A5CFF';
  const vers = (x, h, X, Y, xl = 0, sl = SOL) => [Math.round(((X - x) * 700) / h - xl), Math.round(((Y - sl) * 700) / h)];
  const abs = (inner, an = {}) => E(960, 540, `<svg width="1920" height="1080" viewBox="0 0 1920 1080" style="overflow:visible">${inner}</svg>`, { a: 'none', cut: false, ...an });

  /* ----- le rayon à trois niveaux (haut, milieu, bas) ----- */
  const COLS = [VIO, PAL.coral, '#35D6B6', PAL.navy, LIME, '#BDAEFF'];
  const etagIn = (w, h) => {
    const lh = h / 3, n = Math.max(3, Math.floor((w - 50) / 104)), pas = (w - 50) / n;
    let s = `<rect x="-7" y="-7" width="${w + 14}" height="${h + 14}" rx="22" fill="${PAL.navy}"/><rect width="${w}" height="${h}" rx="16" fill="${BLANC}"/>`;
    for (let r = 0; r < 3; r++) {
      for (let i = 0; i < n; i++) { const hh = lh * (.52 + ((i * 7 + r * 5) % 4) * .06), bw = pas * .72; s += `<rect x="${25 + i * pas + (pas - bw) / 2}" y="${(r + 1) * lh - 22 - hh}" width="${bw}" height="${hh}" rx="9" fill="${COLS[(i + r * 2) % COLS.length]}"/><rect x="${25 + i * pas + (pas - bw) / 2}" y="${(r + 1) * lh - 22 - hh * .62}" width="${bw}" height="${hh * .26}" fill="rgba(255,255,255,.5)"/>`; }
      s += `<rect x="0" y="${(r + 1) * lh - 22}" width="${w}" height="22" ${r === 2 ? 'rx="10"' : ''} fill="${PAL.navy}"/>`;
    }
    return s;
  };
  const etagere = (w, h) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="overflow:visible">${etagIn(w, h)}</svg>`;
  const niv = (cy, h, r) => cy - h / 2 + (r + .5) * (h / 3) - 11;                    // hauteur à l'écran du milieu du niveau r (0 haut, 1 milieu, 2 bas)
  const halo = (w, h, col) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="overflow:visible"><rect x="6" y="6" width="${w - 12}" height="${h - 12}" rx="18" fill="${col}" fill-opacity=".2" stroke="${col}" stroke-width="12"/></svg>`;
  const voile = (w, h) => O.rect(w, h, 'rgba(27,18,96,.55)', 0);
  const pastille = (txt, fill = PAL.navy, ink = BLANC) => `<svg width="${64 + txt.length * 36}" height="92" viewBox="0 0 ${64 + txt.length * 36} 92"><rect width="${64 + txt.length * 36}" height="92" rx="46" fill="${fill}"/><text x="${32 + txt.length * 18}" y="67" text-anchor="middle" font-size="62" fill="${ink}">${txt}</text></svg>`;
  // trait de regard : pointillés qui se tracent de l'œil vers la cible, puis un point sur la cible
  let nReg = 0;
  const regard = (x1, y1, x2, y2, dr, col = PAL.coral) => { const id = 'c3reg' + (nReg++), d = `M${x1} ${y1} L${x2} ${y2}`; return `<mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080"><path d="${d}" fill="none" stroke="#fff" stroke-width="40" ${dr ? draw(dr) : ''}/></mask><path d="${d}" fill="none" stroke="${col}" stroke-width="11" stroke-dasharray="24 18" stroke-linecap="round" mask="url(#${id})"/>`; };
  const cible = (x, y, an = {}) => E(x, y, `<svg width="70" height="70" viewBox="-35 -35 70 70"><circle r="28" fill="none" stroke="${PAL.coral}" stroke-width="10"/><circle r="9" fill="${PAL.coral}"/></svg>`, { a: 'pop', cut: false, ...an });
  // l'œil d'un personnage posé en (x, sol) de hauteur h, tourné vers la droite
  const oeil = (x, h, sl = SOL) => [x + (62 * h) / 700, sl - (512 * h) / 700];
  // la photo de rayon grandeur nature, sur ses pieds
  const photo = (w, h) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="overflow:visible"><path d="M${w * .2} ${h - 40} L${w * .14} ${h} M${w * .8} ${h - 40} L${w * .86} ${h}" stroke="${NUIT}" stroke-width="16" stroke-linecap="round"/><rect width="${w}" height="${h - 30}" rx="14" fill="${BLANC}"/><svg x="26" y="26" width="${w - 52}" height="${h - 82}" viewBox="-7 -7 ${w + 14} ${h + 14}" preserveAspectRatio="none">${etagIn(w, h)}</svg><path d="M-18 40 L60 -22" stroke="${LIME}" stroke-width="30" opacity=".9"/><path d="M${w + 18} 40 L${w - 60} -22" stroke="${LIME}" stroke-width="30" opacity=".9"/></svg>`;
  const boite = (w, h, col) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" rx="14" fill="${col}"/><rect y="${h * .34}" width="${w}" height="${h * .28}" fill="rgba(255,255,255,.55)"/><circle cx="${w / 2}" cy="${h * .48}" r="${w * .13}" fill="${col}"/></svg>`;
  const etoile = (w, col) => svg(w, 100, 100, `<path d="M50 4 L62 36 L96 38 L70 60 L79 94 L50 75 L21 94 L30 60 L4 38 L38 36 Z" fill="${col}"/>`);
  // le gros plan sur une tablette : fond, planche, un produit seul (A) et un produit qui prend toute la place (B)
  const TAB = { y: 700, xa: 640, xb: 900, pas: 170, bw: 150, bh: 300 };
  const tablette = () => abs(`<rect x="500" y="340" width="1340" height="386" rx="20" fill="${BLANC}"/><rect x="493" y="333" width="1354" height="400" rx="24" fill="none" stroke="${PAL.navy}" stroke-width="14"/><rect x="500" y="${TAB.y}" width="1340" height="26" fill="${PAL.navy}"/>`);
  const prodA = (an = {}) => E(TAB.xa, TAB.y - TAB.bh / 2, boite(TAB.bw, TAB.bh, PAL.navy), { a: 'none', ...an });
  const prodB = (i, an = {}) => E(TAB.xb + i * TAB.pas, TAB.y - TAB.bh / 2, boite(TAB.bw, TAB.bh, PAL.coral), { a: 'none', ...an });

  carton(355, sc, 3, "L'ÉTAGÈRE", 'yellow');

  /* 1 — « Troisième piège. » : il arrive devant le rayon */
  S(355, sc, 'cream', [
    hud(3), sol('cream'),
    E(1250, SOL - 270, etagere(900, 540), { a: 'right', dist: 600, d: .05, sfx: 'swish' }),
    P(520, 640, { ...HERO, x: -520, dir: 1, k: [{ d: 0, x: 0, dur: .9, o: { bc: .8 } }, { d: .95, p: 'regarde', o: { gy: -3 }, dir: .7 }] }),
  ]);

  /* 2 — « Tu es devant le rayon, et tu crois tout regarder. » : sûr de lui, il balaie le rayon du regard : haut, milieu, bas */
  S(357, sc, 'green', (() => {
    const [X, H, cy] = [520, 640, SOL - 270], [ex, ey] = oeil(X, H);
    return [
      hud(3), sol('green'),
      E(1250, cy, etagere(900, 540), { a: 'none' }),
      abs(regard(ex, ey, 830, niv(cy, 540, 0), { w: 363, dur: .3 }, LIME) + regard(ex, ey, 830, niv(cy, 540, 1), { w: 364, d: .12, dur: .3 }, LIME) + regard(ex, ey, 830, niv(cy, 540, 2), { w: 365, d: .2, dur: .3 }, LIME)),
      P(X, H, { ...HERO, dir: .7, k: [
        { d: 0, p: 'regarde', o: { gy: -2 } }, { w: 359, d: .1, p: 'fier', o: { gx: 7, bc: .9 }, act: 'hoche' },
        { w: 363, p: 'fier', o: { gx: 8, gy: -8, tete: -5 } }, { w: 364, d: .12, p: 'fier', o: { gx: 8, gy: 0 } }, { w: 365, d: .2, p: 'fier', o: { gx: 8, gy: 8, tete: 9 } },
        { w: 366, d: .3, p: 'fier', o: { bc: 1, eo: .8, gx: 4 }, dir: .3 }] }),
      E(650, 200, Tx('TOUT REGARDER', 130, 'var(--a1)'), { a: 'up', w: 364, dist: 200, sfx: 'pop' }),
    ];
  })());

  /* 3 — « En vrai, tes yeux ne vont pas partout. » : gros plan ; son regard va en haut, au milieu… et le bas du rayon reste dans l'ombre */
  S(367, sc, 'yellow', (() => {
    const [X, H, SL, cy, eh] = [480, 1000, 1210, 535, 700], [ex, ey] = oeil(X, H, SL);
    return [
      hud(3),
      E(1430, cy, etagere(780, eh), { a: 'none' }),
      E(1430, niv(cy, eh, 2) + 11, voile(780, eh / 3), { a: 'fade', w: 371, cut: false }),
      abs(regard(ex + 40, ey, 1070, niv(cy, eh, 0), { d: .2, dur: .35 }) + regard(ex + 40, ey, 1070, niv(cy, eh, 1), { w: 369, d: .1, dur: .35 })),
      cible(1070, niv(cy, eh, 0), { d: .5 }), cible(1070, niv(cy, eh, 1), { w: 369, d: .4 }),
      P(X, H, { ...HERO, dir: .6, k: [
        { d: 0, p: 'regarde', o: { gy: -8, sl: 8 } }, { w: 369, d: .1, p: 'regarde', o: { gy: -1 } },
        { w: 371, p: 'regarde', o: { gy: -8 } }, { w: 373, d: .1, p: 'regarde', o: { gy: -2, eo: 1.2 } }] }, SL),
      E(640, 215, Tx('PAS PARTOUT', 140, 'var(--a1)'), { a: 'stamp', w: 372, sfx: 'stamp' }),
    ];
  })());

  /* 4 — « En 2009, des chercheurs suivent le regard de clients » : deux chercheurs notent où se posent les yeux d'un client */
  S(375, sc, 'green', (() => {
    const [X, H, cy] = [1120, 580, SOL - 270], [ex, ey] = oeil(X, H);
    return [
      hud(3), sol('green'),
      E(1690, cy, etagere(300, 540), { a: 'none' }),
      abs(regard(ex, ey, 1560, niv(cy, 540, 0), { w: 379, dur: .3 }, LIME) + regard(ex, ey, 1560, niv(cy, 540, 1), { w: 381, dur: .3 }, LIME)),
      P(300, 560, { ...CH1, tient: 'stylo:feuille', dir: .7, k: [{ d: 0, p: 'regarde', o: { aD: 34, fD: -112, aG: 30, fG: -80 } }, { w: 379, d: .2, p: 'ecrit' }] }),
      P(640, 560, { ...CH2, dir: .7, k: [{ d: 0, p: 'pense', o: { gx: 6 } }, { w: 379, d: .1, p: 'montre', o: { bc: .9, gy: -3 }, act: 'hoche' }] }),
      P(X, H, { ...CL1, dir: .8, k: [{ d: 0, p: 'regarde', o: { gy: 4 } }, { w: 379, p: 'regarde', o: { gy: -7, tete: -4 } }, { w: 381, p: 'regarde', o: { gy: 0 } }] }),
      E(480, 235, Tx(cnt({ from: 1989, to: 2009, d: .12, dur: .5, sfx: 'tick' }), 190, 'var(--a1)'), { a: 'pop', d: .03 }),
    ];
  })());

  /* 5 — « devant des photos de rayons, grandeur nature. » : le client face à une photo de rayon aussi haute que lui */
  S(384, sc, 'yellow', [
    hud(3), sol('yellow'),
    E(1300, SOL - 290, photo(800, 580), { a: 'pop', d: .05, sfx: 'pop' }),
    P(250, 540, { ...CH2, tient: 'stylo:feuille', dir: .7, k: [{ d: 0, p: 'ecrit' }, { w: 388, p: 'regarde', o: { aD: 34, fD: -112, aG: 30, fG: -80, gy: -4 } }] }),
    P(680, 620, { ...CL1, dir: .8, k: [{ d: 0, p: 'regarde', o: { gy: -5 } }, { w: 386, d: .1, p: 'penche', o: { gx: 8 } }, { w: 389, p: 'surpris', o: { gx: 8, gy: -6, pen: -4 } }] }),
    abs(`<path d="M1775 300 V840 M1750 340 L1775 296 L1800 340 M1750 800 L1775 844 L1800 800" fill="none" stroke="${PAL.coral}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" ${draw({ w: 389, dur: .4 })}/>`),
    E(1640, 288, pastille('PHOTO', PAL.coral), { a: 'pop', w: 386, rot: 7, sfx: 'pop' }),
    E(620, 200, Tx('GRANDEUR NATURE', 110, 'var(--a1)'), { a: 'up', w: 389, d: -.1, dist: 200, sfx: 'pop' }),
  ]);

  /* 6 — « Résultat : les étagères du haut et du milieu attirent plus le regard » : le haut s'allume, puis le milieu ; les regards du client s'y posent */
  S(391, sc, 'cream', (() => {
    const [X, H, cy, eh] = [300, 600, SOL - 280, 560], [ex, ey] = oeil(X, H), y0 = niv(cy, eh, 0), y1 = niv(cy, eh, 1);
    return [
      hud(3), sol('cream'),
      E(1080, cy, etagere(960, eh), { a: 'none' }),
      E(1080, y0, halo(984, eh / 3 - 6, VIOLET), { a: 'pop', w: 395, sfx: 'pop', cut: false }), E(1726, y0, pastille('HAUT', VIOLET), { a: 'left', w: 395, dist: 200 }),
      E(1080, y1, halo(984, eh / 3 - 6, VIOLET), { a: 'pop', w: 398, sfx: 'pop', cut: false }), E(1726, y1, pastille('MILIEU', VIOLET), { a: 'left', w: 398, dist: 200 }),
      abs(regard(ex, ey, 640, y0, { w: 399, d: .1, dur: .3 }) + regard(ex, ey, 640, y1, { w: 401, dur: .3 })),
      P(X, H, { ...CL1, dir: .8, k: [
        { d: 0, p: 'regarde', o: { gy: 3 } }, { w: 395, p: 'regarde', o: { gy: -8, tete: -4, sl: 8 } }, { w: 398, p: 'regarde', o: { gy: -1 } },
        { w: 399, d: .1, p: 'regarde', o: { gy: -8, eo: 1.2 } }, { w: 401, p: 'regarde', o: { gy: -1, eo: 1.2 }, act: 'hoche' }] }),
      E(430, 200, Tx('RÉSULTAT', 130), { a: 'up', d: .1, dist: 200 }),
    ];
  })());

  /* 7 — « que celles du bas. » : le bas reste dans l'ombre ; le client n'y jette pas un œil */
  S(403, sc, 'green', (() => {
    const [X, H, cy, eh] = [300, 600, SOL - 280, 560], [ex, ey] = oeil(X, H), y2 = niv(cy, eh, 2);
    return [
      hud(3), sol('green'),
      E(1080, cy, etagere(960, eh), { a: 'none' }),
      abs(regard(ex, ey, 640, niv(cy, eh, 0), null, LIME) + regard(ex, ey, 640, niv(cy, eh, 1), null, LIME)),
      E(1080, y2 + 11, voile(960, eh / 3), { a: 'fade', d: .1, cut: false }),
      E(1726, y2, pastille('BAS', PAL.coral), { a: 'left', d: .15, dist: 200, sfx: 'pop' }),
      P(X, H, { ...CL1, dir: .8, k: [{ d: 0, p: 'regarde', o: { gy: -6, tete: -4 } }, { d: .5, p: 'regarde', o: { gy: -2 }, act: 'non' }] }),
    ];
  })());

  /* 8 — « Autre résultat : un produit qui occupe plus de place sur l'étagère » : gros plan sur une tablette ; le produit rose se multiplie et prend toute la place */
  S(407, sc, 'yellow', [
    hud(3), sol('yellow'),
    tablette(),
    prodA(), prodB(0),
    prodB(1, { a: 'pop', w: 412, sfx: 'pop' }), prodB(2, { a: 'pop', w: 413, sfx: 'pop' }), prodB(3, { a: 'pop', w: 414, sfx: 'pop' }), prodB(4, { a: 'pop', w: 415, sfx: 'pop' }),
    abs(`<path d="M835 778 H1645 M865 756 L831 778 L865 800 M1615 756 L1649 778 L1615 800" fill="none" stroke="${PAL.coral}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" ${draw({ w: 415, dur: .35 })}/>`),
    P(270, 640, { ...HERO, dir: .7, k: [
      { d: 0, p: 'regarde', o: { gy: 2 } }, { w: 410, p: 'montre', o: { gy: 2, bc: .6 } },
      { w: 412, d: .1, p: 'surpris', o: { gx: 8, gy: 2, pen: -4 } }, { w: 415, d: .2, p: 'pense', o: { gx: 8, gy: 2 } }] }),
    E(1170, 215, Tx('AUTRE RÉSULTAT', 130), { a: 'up', d: .1, dist: 200, hw: 411 }),
    E(1170, 215, Tx('PLUS DE PLACE', 130, 'var(--a1)'), { a: 'stamp', w: 412, d: -.3, sfx: 'stamp' }),
  ]);

  /* 9 — « est plus regardé. Et du coup, mieux jugé. » : même tablette ; ses regards vont tous au produit rose, puis les étoiles tombent dessus */
  S(418, sc, 'cream', (() => {
    const [X, H] = [270, 640], [ex, ey] = oeil(X, H);
    return [
      hud(3), sol('cream'),
      tablette(),
      prodA(), ...[0, 1, 2, 3, 4].map(i => prodB(i)),
      abs(regard(ex, ey, 990, 520, { d: .15, dur: .3 }) + regard(ex, ey, 1240, 500, { d: .32, dur: .3 }) + regard(ex, ey, 1500, 520, { d: .5, dur: .3 })),
      ...[1090, 1240, 1390].map((x, i) => E(x, 372, etoile(96, VIOLET), { a: 'drop', w: 423, d: .15 + i * .1, sfx: i ? undefined : 'ding' })),
      P(X, H, { ...HERO, dir: .7, k: [
        { d: 0, p: 'regarde', o: { gx: 9, gy: 1, eo: 1.2 } }, { w: 421, p: 'pense', o: { gx: 8 } },
        { w: 423, d: .3, p: 'montre', o: { bc: 1, bo: .5, gy: -3 }, act: 'hoche' }] }),
      E(1170, 215, Tx('PLUS REGARDÉ', 130), { a: 'up', d: .1, dist: 200, hw: 423 }),
      E(1170, 215, Tx('MIEUX JUGÉ', 130, 'var(--a1)'), { a: 'stamp', w: 423, d: .05, sfx: 'stamp' }),
    ];
  })());

  /* 10 — « Autrement dit : ce que tu vois en premier n'est pas forcément le meilleur prix. » : sa main part vers le produit à hauteur des yeux (étiquette chère) ; tout en bas, l'étiquette la moins chère */
  S(426, sc, 'green', (() => {
    const [X, H, cy] = [700, 640, SOL - 270], y1 = niv(cy, 540, 1), y2 = niv(cy, 540, 2);
    return [
      hud(3), sol('green'),
      E(1300, cy, etagere(860, 540), { a: 'none' }),
      E(1010, y1 + 10, O.tag('€€€', { w: 230, fs: 130, fill: PAL.coral, ink: BLANC }), { a: 'pop', w: 431, rot: -6, sfx: 'pop' }),
      E(1010, y2 + 10, O.tag('€', { w: 210, fs: 150, fill: LIME, ink: PAL.navy }), { a: 'pop', w: 436, rot: 5, sfx: 'ding' }),
      P(X, H, { ...HERO, dir: .7, k: [
        { d: 0, p: 'regarde', o: { gy: -2 } },
        { w: 430, d: -.1, p: 'regarde', main: vers(X, H, 884, y1 - 10), o: { gy: 0, eo: 1.2, bc: .9 } },
        { w: 434, p: 'pense', o: { gx: 8, gy: 0 } },
        { w: 437, d: .1, p: 'surpris', o: { gx: 8, gy: 9, tete: 8, pen: 4 } }] }),
      E(760, 200, Tx('PAS LE MEILLEUR PRIX', 110, 'var(--a1)'), { a: 'up', w: 434, d: .1, dist: 200, sfx: 'stamp' }),
    ];
  })());

  /* 11 — « C'est souvent ce qui a la meilleure place. » : même rayon ; le niveau des yeux s'allume, la couronne tombe dessus */
  S(440, sc, 'yellow', (() => {
    const [X, H, cy] = [700, 640, SOL - 270], y1 = niv(cy, 540, 1);
    return [
      hud(3), sol('yellow'),
      E(1300, cy, etagere(860, 540), { a: 'none' }),
      E(1300, y1, halo(884, 174, PAL.coral), { a: 'pop', w: 441, sfx: 'pop', cut: false, loop: 'pulse', amp: .015, per: .7 }),
      E(1300, y1 - 96, O.crown({ w: 170, fill: LIME, band: PAL.navy }), { a: 'drop', w: 444, d: .05, sfx: 'thud' }),
      P(X, H, { ...HERO, dir: .7, k: [
        { d: 0, p: 'pense', o: { gx: 8, gy: 0 } }, { w: 441, d: .1, p: 'regarde', main: vers(X, H, 880, y1), o: { bc: .8, gy: 0 } },
        { w: 446, d: .1, p: 'hausse', o: { bc: .2, gx: 0 }, dir: 0 }] }),
      E(760, 200, Tx('LA MEILLEURE PLACE', 115, 'var(--a1)'), { a: 'up', w: 445, dist: 200, sfx: 'stamp' }),
    ];
  })());

  /* 12 — « Les mêmes chercheurs le précisent : » : les deux chercheurs ; elle lève le doigt, il approuve */
  S(448, sc, 'green', [
    hud(3), sol('green'),
    P(640, 620, { ...CH1, dir: .3, k: [{ d: 0, p: 'pense', o: { gx: 5 } }, { w: 450, d: .1, p: 'leve', o: { bc: .3, sl: 8, bo: .3, gx: 0 }, dir: 0 }] }),
    P(1280, 620, { ...CH2, tient: '-:feuille', dir: -.3, k: [{ d: 0, p: 'regardeG', o: { gy: 0 } }, { w: 451, p: 'croise', o: { bc: .6, gx: -5 }, act: 'hoche' }] }),
    E(960, 200, Tx('LES MÊMES CHERCHEURS', 120), { a: 'up', d: .1, dist: 200, sfx: 'pop' }),
  ]);

  /* 13 — « attirer l'œil ne suffit pas toujours à faire vendre. » : le client regarde le produit, tend la main… hausse les épaules et repart sans rien */
  S(453, sc, 'cream', (() => {
    const [X, H, cy] = [700, 620, SOL - 270], [ex, ey] = oeil(X, H), y1 = niv(cy, 540, 1);
    return [
      hud(3), sol('cream'),
      E(1420, cy, etagere(760, 540), { a: 'none' }),
      abs(regard(ex, ey, 1070, y1 - 10, { d: .15, dur: .3 }), { hw: 458 }),
      cible(1090, y1 - 10, { d: .4, loop: 'pulse', amp: .12, per: .6 }),
      P(X, H, { ...CL1, dir: .8, k: [
        { d: 0, p: 'regarde', o: { gy: -1, eo: 1.3, sl: 9 } }, { w: 454, d: .25, p: 'regarde', main: vers(X, H, 880, y1 + 10), o: { gy: 0, bc: .8 } },
        { w: 456, d: .1, p: 'hausse', o: { bc: -.2, gx: 4 }, dir: .3 },
        { w: 458, d: .1, p: 'debout', x: -900, dur: 1.3, dir: -1, o: { bc: 0 } }] }),
      E(720, 200, Tx('NE SUFFIT PAS TOUJOURS', 105, 'var(--a1)'), { a: 'up', w: 456, dist: 200, sfx: 'buzz' }),
    ];
  })());

  /* 14 — « Le repère : avant de prendre, baisse les yeux. Regarde l'étagère du bas. » : sa main part vers le milieu, s'arrête ; il se baisse, et le bas du rayon s'allume */
  S(462, sc, 'yellow', (() => {
    const [X, H, cy, eh] = [690, 560, FS - 250, 500], y1 = niv(cy, eh, 1), y2 = niv(cy, eh, 2);
    return [
      hud(3), sol('yellow', FS),
      E(1260, cy, etagere(820, eh), { a: 'none' }),
      E(1260, y2, halo(844, eh / 3 - 4, PAL.coral), { a: 'pop', w: 470, d: .1, sfx: 'pop', cut: false, loop: 'pulse', amp: .015, per: .7 }),
      E(1010, y2 + 6, O.tag('€', { w: 190, fs: 150, fill: LIME, ink: PAL.navy }), { a: 'pop', w: 471, rot: 5 }),
      abs(regard(790, 395, 880, y2 - 6, { w: 468, dur: .3 })),
      P(X, H, { ...HERO, dir: .7, k: [
        { d: 0, p: 'regarde', main: vers(X, H, 868, y1, 0, FS), o: { gy: 0, bc: .8 } },
        { w: 464, d: .1, p: 'regarde', o: { aD: 40, fD: -70, gy: 0, eo: 1.25, sl: 9, bc: .2 } },
        { w: 467, d: -.1, p: 'penche', o: { hy: 62, pen: 20, gy: 9, tete: 10, gx: 8, sl: 6, aD: 30, fD: 20 } },
        { w: 470, d: .2, p: 'penche', o: { hy: 62, pen: 20, gy: 9, tete: 10, gx: 8, bc: 1, bo: .4, eo: 1.2, aD: 62, fD: 16 }, act: 'hoche' }] }, FS),
      repere("REGARDE L'ÉTAGÈRE DU BAS", { w: 470 }),
    ];
  })());
}

/* ===== plans/05-piege-4.js ===== */
/* ===== PIÈGE 4 — LE PRIX BARRÉ (scène 5, mots 474 à 660) =====
   L'étiquette de promo (6 € barrés, 3 € dessous), la roue de loterie truquée de 1974, l'ancrage,
   la règle des 30 jours (2022), et le repère : le pouce sur le prix barré. */
{
  V.keywords.push(475, 480, 483, 494, 498, 502, 515, 521, 529, 533, 536, 554, 563, 572, 584, 595, 602, 615, 619, 641);
  const sc = 5;
  // point de l'écran (X, Y) → coordonnées d'un personnage posé en x, de hauteur h (pour main: / mainG:)
  const vers = (x, h, X, Y, s0 = SOL) => [Math.round(((X - x) * 700) / h), Math.round(((Y - s0) * 700) / h)];
  const pill = (txt, fill, ink = '#FFFFFF', fs = 60) => { const w = Math.round(70 + txt.length * fs * .5); return `<svg width="${w}" height="${fs * 1.5}" viewBox="0 0 ${w} ${fs * 1.5}"><rect width="${w}" height="${fs * 1.5}" rx="${fs * .75}" fill="${fill}"/><text x="${w / 2}" y="${fs * 1.12}" text-anchor="middle" font-size="${fs}" fill="${ink}">${txt}</text></svg>`; };
  // l'étiquette de promo : prix barré en haut, prix plus bas dessous (blanche, cernée d'indigo : lisible sur tous les fonds)
  const ptag = (o = {}) => {
    const { w = 700, old = '6 €', now = '3 €', strike = true, fso = 120, fsn = 190 } = o;
    return svg(w, 620, 400, `<path d="M120,0 H590 a30,30 0 0 1 30,30 V370 a30,30 0 0 1 -30,30 H120 L0,200 Z" fill="#FFFFFF" stroke="${PAL.navy}" stroke-width="10" stroke-linejoin="round"/>
      <circle cx="84" cy="200" r="24" fill="${PAL.navy}"/>
      ${old ? `<text x="372" y="${108 + fso * .36}" text-anchor="middle" font-size="${fso}" fill="${PAL.navy}" opacity=".6">${old}</text>` : ''}
      ${old && strike ? `<path d="M${372 - old.length * fso * .26},124 L${372 + old.length * fso * .26},96" stroke="${PAL.coral}" stroke-width="18" stroke-linecap="round"/>` : ''}
      ${now ? `<text x="372" y="${279 + fsn * .36}" text-anchor="middle" font-size="${fsn}" fill="${PAL.coral}">${now}</text>` : ''}`);
  };
  // la même étiquette, construite morceau par morceau : wo = mot où le prix barré apparaît, ws = où il est barré, wn = où le prix du bas arrive
  const etiq = (x, y, w, o = {}) => {
    const k = w / 620, to = o.old || '6 €', tn = o.now || '3 €', fo = (o.fso || 120) * k, fn = (o.fsn || 190) * k, lw = to.length * (o.fso || 120) * .52 * k;
    return [
      E(x, y, ptag({ w, old: '', now: '' }), { a: 'none', ...(o.an || {}) }),
      E(x + 62 * k, y - 92 * k, Tx(to, fo, PAL.navy, { css: 'opacity:.6;white-space:nowrap' }), o.wo != null ? { a: 'pop', w: o.wo, sfx: 'pop' } : { a: 'none' }),
      E(x + 62 * k, y - 92 * k, O.line(`M9,${40 * k} L${lw - 9},${12 * k}`, { w: lw, vw: lw, vh: 52 * k, col: PAL.coral, sw: 18 * k, draw: o.ws != null ? { w: o.ws, dur: .3, sfx: 'swish' } : { dur: .01 } }), { a: 'none', cut: false }),
      E(x + 62 * k, y + 79 * k, Tx(tn, fn, PAL.coral, { css: 'white-space:nowrap' }), o.wn != null ? { a: 'stamp', w: o.wn, sfx: 'stamp' } : { a: 'none' }),
    ].join('');
  };
  // la roue de loterie : huit parts ; nums = elle porte « 10 » (en haut) et « 65 » (en bas)
  const roue = (o = {}) => {
    const { w = 560, nums = false } = o, cols = [PAL.coral, '#FFFFFF', LIME, '#FFFFFF', VIOLET, '#FFFFFF', LIME, '#FFFFFF'];
    let seg = '';
    for (let i = 0; i < 8; i++) {
      const a0 = ((i * 45 - 112.5) * Math.PI) / 180, a1 = ((i * 45 - 67.5) * Math.PI) / 180;
      seg += `<path d="M300,300 L${300 + 268 * Math.cos(a0)},${300 + 268 * Math.sin(a0)} A268,268 0 0 1 ${300 + 268 * Math.cos(a1)},${300 + 268 * Math.sin(a1)} Z" fill="${cols[i]}"/>`;
    }
    return svg(w, 600, 600, `<circle cx="300" cy="300" r="300" fill="${PAL.navy}"/>${seg}
      ${nums ? `<text x="300" y="150" text-anchor="middle" font-size="130" fill="#FFFFFF">10</text><text x="300" y="150" text-anchor="middle" font-size="130" fill="#FFFFFF" transform="rotate(180 300 300)">65</text>` : ''}
      <circle cx="300" cy="300" r="50" fill="${PAL.navy}"/><circle cx="300" cy="300" r="20" fill="#FFFFFF"/>`);
  };
  // pied et flèche de la roue (cx, cy : centre ; r : rayon)
  const pied = (cx, cy, r) => E(cx, (cy + SOL) / 2, O.rect(44, SOL - cy, NUIT, 12), { a: 'none', cut: false }) + E(cx, SOL - 14, O.rect(300, 30, NUIT, 15), { a: 'none', cut: false });
  const fleche = (cx, cy, r) => E(cx, cy - r - 6, `<svg width="70" height="84" viewBox="0 0 70 84"><path d="M0,0 H70 L35,84 Z" fill="${NUIT}"/></svg>`, { a: 'none' });
  // petite roue arrêtée sur un nombre (rappel de ce que le volontaire a vu)
  const vu = n => `<svg width="300" height="330" viewBox="0 0 300 330" style="overflow:visible"><circle cx="150" cy="180" r="150" fill="${PAL.navy}"/><circle cx="150" cy="180" r="128" fill="${n === 10 ? PAL.coral : VIOLET}"/><path d="M118,0 H182 L150,62 Z" fill="${NUIT}"/><text x="150" y="232" text-anchor="middle" font-size="150" fill="#FFFFFF">${n}</text></svg>`;
  const bulle = (x, y, w, flip) => E(x, y, `<div style="transform:scaleX(${flip ? -1 : 1})">${O.bubble({ w, fill: '#FFFFFF' })}</div>`, { a: 'pop', sfx: 'pop' });
  const globe = w => svg(w, 400, 400, `<circle cx="200" cy="200" r="200" fill="${PAL.green}"/><circle cx="200" cy="200" r="200" fill="none" stroke="${PAL.navy}" stroke-width="10"/>
    <path d="M70,90 q50,-40 90,-10 q20,30 -20,50 q-50,10 -70,-40 Z M250,60 q60,0 80,50 q-30,30 -70,10 q-30,-30 -10,-60 Z M40,250 q40,-20 60,30 q-10,50 -40,40 q-30,-30 -20,-70 Z" fill="#FFFFFF" opacity=".85"/>
    <path id="afr" d="M190,170 q50,-26 96,4 q30,40 0,84 q-12,50 -44,84 q-34,-30 -34,-80 q-44,-40 -18,-92 Z" fill="#FFFFFF" opacity=".85"/>`);
  const afrique = w => svg(w, 400, 400, `<path d="M190,170 q50,-26 96,4 q30,40 0,84 q-12,50 -44,84 q-34,-30 -34,-80 q-44,-40 -18,-92 Z" fill="${PAL.coral}"/>`);
  const ancre = (w, col = PAL.navy) => svg(w, 460, 560, `<g fill="none" stroke="${col}" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"><circle cx="230" cy="70" r="46"/><path d="M230,116 V500"/><path d="M110,220 H350"/><path d="M40,330 Q60,500 230,500 Q400,500 420,330"/></g>`);
  const drapeau = () => `<svg width="330" height="380" viewBox="0 0 330 380"><rect x="0" y="0" width="18" height="380" rx="9" fill="${NUIT}"/><path d="M18,14 H330 L290,84 L330,154 H18 Z" fill="${LIME}"/><text x="160" y="112" text-anchor="middle" font-size="76" fill="${PAL.navy}">DÉPART</text></svg>`;
  const produit = w => svg(w, 300, 420, `<rect x="60" y="0" width="180" height="60" rx="14" fill="${NUIT}"/><rect y="50" width="300" height="370" rx="40" fill="${VIOLET}"/><rect x="34" y="150" width="232" height="150" rx="16" fill="#FFFFFF"/><circle cx="150" cy="225" r="46" fill="${LIME}"/>`);
  const pouce = () => `<svg width="120" height="233" viewBox="0 0 170 330"><path d="M10,330 V90 Q10,0 85,0 Q160,0 160,90 V330 Z" fill="${HERO.peau}"/><path d="M40,92 Q40,30 85,30 Q130,30 130,92 Q130,132 85,132 Q40,132 40,92 Z" fill="#FFE8DD"/><path d="M40,232 h90" stroke="rgba(20,10,60,.14)" stroke-width="7" stroke-linecap="round"/></svg>`;

  // loupe au verre transparent : ce qu'elle montre reste lisible
  const loupe = w => svg(w, 420, 420, `<path d="M270,270 L400,400" stroke="${NUIT}" stroke-width="46" stroke-linecap="round"/><circle cx="170" cy="170" r="150" fill="rgba(255,255,255,.14)" stroke="${NUIT}" stroke-width="30"/>`);

  carton(474, sc, 4, 'LE PRIX BARRÉ', 'green');

  /* « Quatrième piège. Une grosse étiquette de promo. » — il arrive, l'étiquette lui tombe sous le nez */
  S(474, sc, 'yellow', [
    sol('yellow'), hud(4),
    E(1270, 520, O.burst({ w: 640, col: '#FFFFFF' }), { a: 'spin', w: 478, cut: false, loop: 'spin', per: 10 }),
    E(1270, 520, O.tag('PROMO', { w: 700, fill: PAL.coral, ink: '#FFFFFF' }), { a: 'drop', w: 477, d: -.25, sfx: 'thud', rot: -4, loop: 'swing', amp: 2.5, per: 1.5 }),
    E(1270, 215, Tx('GROSSE ÉTIQUETTE', 110, PAL.navy), { a: 'down', w: 477, d: .1, dist: 200 }),
    P(520, 620, { ...HERO, x: -1000, dir: 1, k: [{ d: 0, x: 0, dur: 1.5, dir: .6 }, { w: 476, d: .1, p: 'regarde', o: { gy: -6 } }, { w: 478, p: 'surpris', act: 'sursaut', o: { gx: 8, gy: -5 } }, { w: 480, p: 'montre', o: { bc: 1, bo: .6 }, act: 'hoche' }] }),
  ]);
  /* « Un prix barré, et juste en dessous, un prix plus bas. » — il lit l'étiquette, ligne par ligne */
  S(481, sc, 'cream', [
    sol('cream'), hud(4),
    etiq(1220, 490, 900, { old: 'PRIX BARRÉ', now: 'PRIX PLUS BAS', fso: 80, fsn: 72, wo: 481, ws: 483, wn: 488, an: { a: 'right', dist: 900, sfx: 'whoosh' } }),
    P(430, 640, { ...HERO, dir: .6, k: [{ d: 0, p: 'regarde', o: { gy: -8 } }, { w: 483, p: 'montre', o: { gy: -8 } }, { w: 485, d: .1, p: 'regarde', o: { gy: 2 } }, { w: 488, d: .1, p: 'montre', o: { aD: 82, fD: 30, gy: 2, bc: .9, bo: .4 }, act: 'hoche' }] }),
  ]);
  /* « 6 euros barrés. 3 euros en dessous. » */
  S(492, sc, 'green', [
    sol('green'), hud(4),
    etiq(760, 490, 860, { wo: 492, ws: 494, wn: 495 }),
    P(1500, 640, { ...HERO, dir: -.6, k: [{ d: 0, p: 'regardeG', o: { gy: -8 } }, { w: 494, p: 'pencheG', o: { gy: -6 } }, { w: 495, d: .1, p: 'montreG', o: { gy: 0, bc: 1, bo: .5 }, act: 'sursaut' }, { w: 498, p: 'regardeG', o: { bc: .9, gy: 2 } }] }),
  ]);
  /* « Tu vois une affaire. » — il saute de joie */
  S(499, sc, 'yellow', [
    sol('yellow'), hud(4),
    E(1330, 560, ptag({ w: 620 }), { a: 'right', rot: 4, loop: 'swing', amp: 2, per: 1.4 }),
    E(1330, 225, Tx('UNE AFFAIRE !', 150, PAL.coral), { a: 'stamp', w: 501, sfx: 'stamp', rot: -3 }),
    P(600, 660, { ...HERO, dir: .5, k: [{ d: 0, p: 'regarde', o: { bc: .9 } }, { w: 500, p: 'joie', act: 'saut', n: 2 }] }),
  ]);
  /* « Pourtant, tu ne sais toujours pas ce que vaut ce produit. » — le produit sur son socle, lui qui ne sait pas */
  S(503, sc, 'cream', [
    sol('cream'), hud(4),
    E(1150, 740, O.rect(360, 220, PAL.navy, 18), { a: 'none' }),
    E(1150, 470, produit(230), { a: 'drop', sfx: 'thud' }),
    E(1420, 520, ptag({ w: 300 }), { a: 'pop', d: .25, rot: 6 }),
    E(1150, 200, Tx('CE QUE VAUT CE PRODUIT ?', 100, PAL.navy), { a: 'down', w: 509, dist: 200, sfx: 'pop' }),
    E(880, 430, Tx('?', 260, PAL.coral), { a: 'pop', w: 506, sfx: 'pop', rot: -10, loop: 'float', per: 1.3 }),
    P(470, 640, { ...HERO, dir: .5, k: [{ d: 0, p: 'pense', o: { gx: 7 } }, { w: 506, p: 'hausse', o: { gx: 6 } }, { w: 509, d: .1, p: 'penche', o: { gy: -2 } }, { w: 512, p: 'pense', act: 'non' }] }),
  ]);
  /* « En 1974, » — deux psychologues arrivent */
  S(514, sc, 'green', [
    sol('green'), hud(4),
    E(1300, 300, Tx('EN', 130, LIME), { a: 'down', dist: 200 }),
    E(1300, 520, Tx(cnt({ from: 2026, to: 1974, dur: .7, sfx: 'tick' }), 330, '#FFFFFF'), { a: 'pop', d: .05 }),
    P(330, 600, { ...CH1, x: -900, dir: 1, k: [{ d: 0, x: 0, dur: .9, dir: .5 }, { d: 1, p: 'montre', o: { bc: .8 } }] }),
    P(660, 600, { ...CH2, x: -900, dir: 1, tient: 'feuille', k: [{ d: .12, x: 0, dur: .9, dir: .5 }, { d: 1.1, p: 'tend', o: { gy: 4 } }] }),
  ]);
  /* « deux psychologues font tourner une roue de loterie devant des volontaires. » */
  S(516, sc, 'yellow', [
    sol('yellow'), hud(4),
    pied(900, 520, 270),
    E(900, 520, roue({ w: 540 }), { a: 'pop', sfx: 'whoosh', loop: 'spin', per: 1.15, lw: 518 }),
    fleche(900, 520, 270),
    E(1500, 215, Tx('ROUE DE LOTERIE', 100, PAL.navy), { a: 'down', w: 520, dist: 200 }),
    P(200, 520, { ...CH2, tient: 'feuille', dir: .5, k: [{ d: 0, p: 'tend', o: { gy: 4 } }, { w: 519, p: 'ecrit' }, { w: 524, p: 'regarde' }] }),
    P(520, 540, { ...CH1, dir: .7, k: [{ d: 0, p: 'regarde' }, { w: 518, main: vers(520, 540, 680, 420), o: { bc: .8, gx: 7 } }, { w: 519, main: vers(520, 540, 680, 600), o: { pen: 8, gx: 7, bc: .9 }, dur: .2 }, { w: 521, p: 'fier', o: { gx: 7 } }, { w: 524, p: 'montre' }] }),
    P(1380, 500, { ...CL1, dir: -.5, k: [{ d: 0, p: 'regardeG' }, { w: 520, p: 'surpris', o: { gx: -8 } }, { w: 524, p: 'pencheG' }] }),
    P(1640, 500, { ...CL2, dir: -.5, k: [{ d: 0, p: 'croise', o: { gx: -7 } }, { w: 521, p: 'regardeG', o: { bc: .8 } }, { w: 525, p: 'montreG' }] }),
  ]);
  /* « Elle est truquée : elle s'arrête sur 10, ou sur 65. » */
  S(527, sc, 'green', [
    sol('green'), hud(4),
    pied(960, 540, 280),
    E(960, 540, roue({ w: 560, nums: true }), { a: 'none', m: [{ d: 0, r: 500, dur: 1.04, e: 'lin' }, { w: 530, r: 1080, dur: .75, e: 'outCubic', sfx: 'tick' }, { w: 534, r: 1620, dur: .75, e: 'outCubic', sfx: 'tick' }] }),
    fleche(960, 540, 280),
    E(340, 215, Tx('TRUQUÉE', 140, LIME), { a: 'stamp', w: 529, sfx: 'stamp', rot: -4 }),
    E(1560, 230, Tx('10', 200, '#FFFFFF'), { a: 'pop', w: 533, sfx: 'ding', hw: 536 }),
    E(1560, 230, Tx('65', 200, '#FFFFFF'), { a: 'pop', w: 536, sfx: 'ding' }),
    P(340, 560, { ...CH1, dir: .5, k: [{ d: 0, p: 'cache', o: { gx: 7 } }, { w: 529, p: 'fier', o: { gx: 6, bc: 1 } }, { w: 533, p: 'montre' }, { w: 536, p: 'cache', o: { gx: 7 } }] }),
    P(1560, 500, { ...CL1, dir: -.5, k: [{ d: 0, p: 'regardeG' }, { w: 533, p: 'surpris', act: 'sursaut', o: { gx: -8 } }, { w: 534, d: .2, p: 'regardeG' }, { w: 536, p: 'hausse', o: { gx: -6 } }] }),
  ]);
  /* « Ensuite, ils posent une question sans aucun rapport : » */
  S(537, sc, 'yellow', [
    sol('yellow'), hud(4),
    E(830, 330, `<div style="transform:scaleX(-1)">${O.bubble({ w: 300, fill: '#FFFFFF' })}</div>`, { a: 'pop', w: 539, sfx: 'pop' }),
    E(830, 305, Tx('?', 150, PAL.coral), { a: 'pop', w: 539, d: .1 }),
    E(1400, 205, Tx('SANS AUCUN RAPPORT', 104, PAL.navy), { a: 'down', w: 542, dist: 200, sfx: 'stamp' }),
    P(500, 600, { ...CH1, tient: 'feuille', dir: .6, k: [{ d: 0, p: 'tend', o: { gy: 5 } }, { w: 539, p: 'montre', o: { bo: .7, bc: .6 } }, { w: 542, p: 'tend', o: { gy: 0, bo: .5 } }] }),
    P(1250, 540, { ...CL1, dir: -.5, k: [{ d: 0, p: 'regardeG' }, { w: 541, p: 'pencheG' }, { w: 543, p: 'hausse', o: { gx: -6 } }] }),
    P(1560, 540, { ...CL2, dir: -.5, k: [{ d: 0, p: 'croise', o: { gx: -7 } }, { w: 542, p: 'surpris', o: { gx: -7 } }, { w: 544, p: 'pense' }] }),
  ]);
  /* « quel pourcentage des pays de l'ONU se trouve en Afrique ? » */
  S(545, sc, 'cream', [
    sol('cream'), hud(4),
    E(1330, 560, globe(480), { a: 'spin', sfx: 'whoosh' }),
    E(1330, 560, afrique(480), { a: 'pop', w: 553, sfx: 'pop', cut: false }),
    E(1250, 195, Tx('QUEL POURCENTAGE ?', 110, PAL.navy), { a: 'down', dist: 200 }),
    E(900, 400, Tx('? %', 170, PAL.coral), { a: 'pop', w: 546, sfx: 'pop', rot: -8, loop: 'float', per: 1.3 }),
    P(330, 580, { ...CL1, dir: .5, k: [{ d: 0, p: 'regarde', o: { gy: -4 } }, { w: 547, p: 'pense', o: { gx: 6 } }, { w: 553, p: 'hausse', o: { gx: 6 } }] }),
    P(640, 580, { ...CL2, dir: .5, k: [{ d: 0, p: 'pense', o: { gx: 6 } }, { w: 549, p: 'regarde', o: { gy: -4 } }, { w: 554, p: 'pense', o: { gx: 6 }, act: 'non' }] }),
  ]);
  /* « Ceux qui ont vu 10 répondent autour de 25 %. » */
  S(555, sc, 'green', [
    sol('green'), hud(4),
    E(300, 470, vu(10), { a: 'left', dist: 500, sfx: 'pop' }),
    E(300, 730, pill('ONT VU 10', NUIT, '#FFFFFF', 56), { a: 'up', w: 557, dist: 200 }),
    bulle(1330, 420, 640),
    E(1330, 370, Tx(cnt({ from: 0, to: 25, w: 562, dur: .5, suf: ' %', sfx: 'rise' }), 250, PAL.coral), { a: 'pop', w: 561 }),
    P(760, 620, { ...CL1, dir: -.5, k: [{ d: 0, p: 'regardeG' }, { w: 560, p: 'pense', dir: .3 }, { w: 563, p: 'montre', o: { bo: .7, bc: .8 }, dir: .5 }] }),
  ]);
  /* « Ceux qui ont vu 65, autour de 45. » */
  S(565, sc, 'yellow', [
    sol('yellow'), hud(4),
    E(1620, 470, vu(65), { a: 'right', dist: 500, sfx: 'pop' }),
    E(1620, 730, pill('ONT VU 65', NUIT, '#FFFFFF', 56), { a: 'up', w: 567, dist: 200 }),
    bulle(590, 420, 640, true),
    E(590, 370, Tx(cnt({ from: 0, to: 45, w: 571, dur: .5, suf: ' %', sfx: 'rise' }), 250, VIOLET), { a: 'pop', w: 570 }),
    P(1160, 620, { ...CL2, dir: .5, k: [{ d: 0, p: 'regarde' }, { w: 569, d: .3, p: 'pense', dir: -.3 }, { w: 572, p: 'montreG', o: { bo: .7, bc: .8 }, dir: -.5 }] }),
  ]);
  /* « Un nombre tiré au hasard a déplacé leur réponse. » — la réponse glisse de 25 à 45 */
  S(573, sc, 'cream', [
    sol('cream'), hud(4),
    E(1200, 640, O.rect(1100, 26, PAL.navy, 13), { a: 'none', cut: false }),
    ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => E(700 + i * 100, 640, O.rect(12, i % 5 ? 50 : 86, PAL.navy, 6), { a: 'none', cut: false })),
    E(950, 740, Tx('25 %', 70, PAL.coral), { a: 'none' }),
    E(1150, 740, Tx('45 %', 70, VIOLET), { a: 'pop', w: 580, sfx: 'pop' }),
    E(950, 530, O.pin({ w: 130, fill: PAL.coral, ink: '#FFFFFF' }), { a: 'drop', sfx: 'thud', m: [{ w: 579, dx: 200, dur: .5, e: 'inOut', sfx: 'swish' }] }),
    E(1050, 400, O.arrow({ w: 190, fill: LIME }), { a: 'left', w: 579, dist: 200, cut: false }),
    E(1650, 400, roue({ w: 260 }), { a: 'pop', loop: 'spin', per: .9, ldur: 1.6, sfx: 'tick' }),
    E(1080, 200, Tx('TIRÉ AU HASARD', 110, PAL.navy), { a: 'down', w: 575, dist: 200 }),
    P(330, 600, { ...HERO, dir: .5, k: [{ d: 0, p: 'regarde', o: { gy: -5 } }, { w: 577, p: 'pense', o: { gx: 6 } }, { w: 579, d: .15, p: 'surpris', act: 'sursaut', o: { gx: 8 } }, { w: 581, p: 'montre' }] }),
  ]);
  /* « Ça s'appelle l'ancrage : » — l'ancre tombe à ses pieds */
  S(582, sc, 'green', [
    sol('green'), hud(4),
    E(1300, 590, ancre(400, '#FFFFFF'), { a: 'drop', w: 583, d: .1, sfx: 'thud' }),
    E(1300, 225, Tx("L'ANCRAGE", 170, LIME), { a: 'stamp', w: 584, sfx: 'stamp' }),
    P(560, 640, { ...HERO, dir: .5, k: [{ d: 0, p: 'regarde' }, { w: 583, d: .35, p: 'surpris', act: 'sursaut', o: { gx: 8 } }] }),
  ]);
  /* « le premier chiffre que tu vois devient ton point de départ. » — il rejoint l'ancre : c'est de là qu'il part */
  S(585, sc, 'yellow', [
    sol('yellow'), hud(4),
    E(1330, 640, ancre(300), { a: 'none' }),
    E(1330, 370, pill('1er CHIFFRE', PAL.coral, '#FFFFFF', 70), { a: 'pop', w: 586, sfx: 'pop', rot: -4 }),
    E(1640, 660, drapeau(), { a: 'up', w: 592, dist: 300, sfx: 'pop' }),
    E(960, 836, O.line('M10,10 H330', { w: 340, vw: 340, vh: 20, col: PAL.coral, sw: 12, draw: { w: 592, dur: .4 } }), { a: 'none', cut: false }),
    E(900, 195, Tx('TON POINT DE DÉPART', 120, PAL.navy), { a: 'down', w: 592, dist: 200, sfx: 'stamp' }),
    P(420, 600, { ...HERO, dir: .5, k: [{ d: 0, p: 'regarde', o: { gy: -4 } }, { w: 589, p: 'penche', o: { eo: 1.3 } }, { w: 591, x: 420, dur: .7, dir: .7 }, { w: 593, d: .2, p: 'pense', dir: .3 }, { w: 595, p: 'hausse' }] }),
  ]);
  /* « Sur l'étiquette, l'ancre, c'est le prix barré. » */
  S(596, sc, 'cream', [
    sol('cream'), hud(4),
    E(1280, 560, ptag({ w: 700 }), { a: 'right', dist: 800, sfx: 'whoosh' }),
    E(1350, 458, `<svg width="420" height="200" viewBox="0 0 420 200"><ellipse cx="210" cy="100" rx="196" ry="86" fill="none" stroke="${VIOLET}" stroke-width="14" ${draw({ w: 601, dur: .4, sfx: 'swish' })}/></svg>`, { a: 'none', cut: false }),
    E(960, 470, ancre(190), { a: 'drop', w: 598, sfx: 'thud', rot: 14 }),
    E(1180, 205, Tx("L'ANCRE = LE PRIX BARRÉ", 100, PAL.navy), { a: 'down', w: 599, dist: 200 }),
    P(400, 640, { ...HERO, dir: .5, k: [{ d: 0, p: 'regarde', o: { gy: -3 } }, { w: 598, p: 'surpris', o: { gx: 8 } }, { w: 600, p: 'montre', o: { bc: .9, bo: .5 }, act: 'hoche' }] }),
  ]);
  /* « Tu ne juges plus 3 euros. Tu juges 3 par rapport à 6. » — même étiquette : la loupe sur le 3, puis la flèche du 6 au 3 */
  S(603, sc, 'green', [
    sol('green'), hud(4),
    E(1180, 540, ptag({ w: 720 }), { a: 'none' }),
    E(1280, 660, loupe(330), { a: 'pop', sfx: 'pop', hw: 609 }),
    E(1620, 540, `<svg width="200" height="330" viewBox="0 0 200 330" style="overflow:visible"><path d="M20,290 C190,270 190,60 30,40" fill="none" stroke="${LIME}" stroke-width="22" stroke-linecap="round" ${draw({ w: 612, dur: .5, sfx: 'swish' })}/><path d="M78,6 L22,40 L72,84" fill="none" stroke="${LIME}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" ${draw({ w: 614, dur: .2 })}/></svg>`, { a: 'none', cut: false }),
    E(1180, 205, Tx('3 PAR RAPPORT À 6', 120, '#FFFFFF'), { a: 'down', w: 611, dist: 200, sfx: 'stamp' }),
    P(430, 640, { ...HERO, dir: .5, k: [{ d: 0, p: 'penche', o: { gy: 5 } }, { w: 605, p: 'croise', act: 'non', o: { gx: 6 } }, { w: 609, p: 'regarde', o: { gy: 5 } }, { w: 612, d: .1, o: { gy: -8, gx: 8 } }, { w: 615, p: 'montre', o: { bc: -.2, sl: 8 } }] }),
  ]);
  /* « En France, depuis 2022, la loi encadre ce chiffre : » */
  S(616, sc, 'yellow', [
    sol('yellow'), hud(4),
    E(840, 570, O.book('LOI', { w: 340, fill: PAL.navy, ink: '#FFFFFF', fs: 150 }), { a: 'drop', sfx: 'thud' }),
    E(840, 215, Tx(`DEPUIS ${cnt({ from: 2000, to: 2022, w: 619, dur: .5, sfx: 'tick' })}`, 150, PAL.navy), { a: 'down', w: 618, dist: 200 }),
    E(1440, 560, ptag({ w: 560 }), { a: 'right', d: .2 }),
    E(1496, 478, `<svg width="380" height="170" viewBox="0 0 380 170"><rect x="10" y="10" width="360" height="150" rx="22" fill="none" stroke="${VIOLET}" stroke-width="16" ${draw({ w: 622, dur: .5, sfx: 'swish' })}/></svg>`, { a: 'none', cut: false }),
    P(330, 600, { ...HERO, dir: .5, k: [{ d: 0, p: 'regarde' }, { w: 619, p: 'penche', o: { gy: 2 } }, { w: 622, p: 'montre', o: { bc: .8 }, act: 'hoche' }] }),
  ]);
  /* « sauf exceptions, le prix barré doit être le plus bas » — les prix des jours passés : le prix barré, c'est la plus petite colonne */
  S(625, sc, 'green', [
    sol('green'), hud(4),
    ...[330, 260, 380, 150, 300, 240, 350].map((h, i) => E(790 + i * 150, SOL - h / 2, O.bar(h, { w: 112, fill: i === 3 ? LIME : 'rgba(27,18,96,.5)', grow: { d: .05 + i * .06 } }), { a: 'none', cut: false })),
    E(1240, 560, O.tag('6 €', { w: 340, fs: 150 }), { a: 'drop', w: 628, sfx: 'thud' }),
    E(1268, 560, O.line('M8,34 L172,10', { w: 210, vw: 180, vh: 44, col: PAL.coral, sw: 16, draw: { w: 629, dur: .25 } }), { a: 'none', cut: false }),
    E(1240, 215, Tx('LE PLUS BAS', 150, '#FFFFFF'), { a: 'down', w: 632, dist: 200, sfx: 'stamp' }),
    E(330, 190, pill('SAUF EXCEPTIONS', '#FFFFFF', PAL.navy, 50), { a: 'left', dist: 500, sfx: 'pop', rot: -3 }),
    P(400, 620, { ...HERO, dir: .5, k: [{ d: 0, p: 'hausse' }, { w: 627, p: 'regarde' }, { w: 630, p: 'penche', o: { gy: 3 } }, { w: 632, p: 'montre', o: { aD: 80, fD: 20, bc: .8, gy: 3 }, act: 'hoche' }] }),
  ]);
  /* « pratiqué par le vendeur pendant les 30 jours d'avant. » */
  S(635, sc, 'cream', [
    sol('cream'), hud(4),
    E(880, 540, O.calendar(`<tspan data-count='{"from":0,"to":30,"w":640,"dur":0.5,"sfx":"tick"}'></tspan>`, { w: 440, fs: 250 }), { a: 'drop', sfx: 'thud' }),
    E(1470, 440, Tx('JOURS', 180, PAL.navy), { a: 'right', w: 641, dist: 400 }),
    E(1470, 620, Tx("D'AVANT", 150, PAL.coral), { a: 'right', w: 641, d: .12, dist: 400 }),
    E(1470, 770, `<div style="transform:scaleX(-1)">${O.arrow({ w: 240, fill: VIOLET })}</div>`, { a: 'right', w: 641, d: .2, dist: 300, cut: false }),
    E(330, 180, pill('LE VENDEUR', PAL.navy, '#FFFFFF', 50), { a: 'down', w: 637, dist: 150, sfx: 'pop' }),
    P(330, 620, { ...CAISSIERE, dir: .5, k: [{ d: 0, p: 'regarde' }, { w: 637, p: 'fier', o: { gx: 5 } }, { w: 640, p: 'montre', o: { bc: .8 } }] }),
  ]);
  /* « Le repère : cache le prix barré avec ton pouce. » — gros plan : il tient l'étiquette et pose le pouce sur le 6 € barré */
  const gp = k => P(270, 1700, { ...HERO, dir: .5, k }, 1650);
  S(644, sc, 'yellow', [
    hud(4),
    gp([{ d: 0, p: 'regarde', o: { gy: 6, gx: 9 }, main: vers(270, 1700, 640, 600, 1650), mainG: vers(270, 1700, 520, 560, 1650) }, { w: 647, main: vers(270, 1700, 830, 350, 1650), mainG: vers(270, 1700, 520, 560, 1650), o: { gy: 2, gx: 9, bc: .7 } }, { w: 652, o: { bc: 1, bo: .4, gy: 2, gx: 9 }, act: 'hoche' }]),
    E(840, 500, ptag({ w: 520 }), { a: 'right', dist: 900, sfx: 'whoosh', rot: 3 }),
    E(890, 365, pouce(), { a: 'down', w: 647, d: .12, dist: 260, rot: 172, sfx: 'pop' }),
    E(1500, 330, Tx('TON POUCE', 150, PAL.navy), { a: 'right', w: 651, dist: 400 }),
    repere('CACHE LE PRIX BARRÉ AVEC TON POUCE', { w: 646 }),
  ]);
  /* « Ce produit, à ce prix-là, tu l'aurais pris ? » — même geste : il ne reste que le 3 €, et il se pose la question */
  S(653, sc, 'green', [
    hud(4),
    gp([{ d: 0, p: 'regarde', o: { gy: 2, gx: 9, bc: .3 }, main: vers(270, 1700, 830, 350, 1650), mainG: vers(270, 1700, 520, 560, 1650) }, { w: 655, o: { gy: 6, gx: 9, sl: 9, sa: 3, bc: -.1, tete: 8 } }, { w: 658, o: { gy: 0, gx: 4, sl: 10, bc: 0, tete: 9 }, act: 'non' }]),
    E(840, 500, ptag({ w: 520 }), { a: 'none', rot: 3 }),
    E(890, 365, pouce(), { a: 'none', rot: 172 }),
    E(1490, 270, Tx('À CE PRIX-LÀ,', 120, '#FFFFFF'), { a: 'right', w: 655, dist: 400 }),
    E(1490, 430, Tx("TU L'AURAIS PRIS ?", 100, LIME), { a: 'right', w: 658, dist: 400, sfx: 'pop' }),
    repere('CACHE LE PRIX BARRÉ AVEC TON POUCE', { a: 'none', sfx: undefined }),
  ]);
}

/* ===== plans/06-mi-parcours.js ===== */
/* ===== MI-PARCOURS (scène 6, mots 661 à 698) =====
   Le parcours du magasin en largeur : neuf étapes. Les quatre premières se cochent une à une sur leur mot,
   les cinq autres restent cachées ; le héros est au milieu du trajet, souffle, puis repart. */
{
  V.keywords.push(662, 666, 671, 674, 676, 677, 680, 685, 686, 690, 696, 698);
  const sc = 6, XS = k => 200 + 190 * k, YS = 165, HX = 865;
  const I = (inner) => `<g fill="none" stroke="${PAL.navy}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">${inner}</g>`;
  const ICONES = [
    I(`<path d="M8,22 h14 l10,42 h44 l8,-30 h-56"/><circle cx="38" cy="80" r="6"/><circle cx="70" cy="80" r="6"/>`),
    I(`<path d="M38,74 V22 L78,14 V66"/><circle cx="27" cy="76" r="11" fill="${PAL.navy}"/><circle cx="67" cy="68" r="11" fill="${PAL.navy}"/>`),
    I(`<path d="M12,34 H88 M12,62 H88 M12,90 H88"/><path d="M26,16 v14 M54,12 v18 M72,18 v12 M34,46 v12 M64,44 v14 M24,74 v12 M48,72 v14 M74,74 v12" stroke-width="12"/>`),
    `<text x="50" y="76" text-anchor="middle" font-size="76" fill="${PAL.navy}">€</text><path d="M12,64 L88,32" stroke="${PAL.coral}" stroke-width="10" stroke-linecap="round"/>`,
  ];
  const NOMS = ['CHARIOT', 'MUSIQUE', 'ÉTAGÈRE', 'PRIX BARRÉ'];
  const ouverte = k => `<svg width="140" height="140" viewBox="-20 -20 140 140"><circle cx="50" cy="50" r="66" fill="#FFFFFF" stroke="${PAL.navy}" stroke-width="8"/>${ICONES[k]}</svg>`;
  const cachee = () => `<svg width="140" height="140" viewBox="-20 -20 140 140"><circle cx="50" cy="50" r="66" fill="${VIOLET}" opacity=".55"/><text x="50" y="84" text-anchor="middle" font-size="96" fill="#FFFFFF">?</text></svg>`;
  const coche = (k, an) => E(XS(k) + 52, YS - 50, `<svg width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="32" r="32" fill="${PAL.coral}"/><path d="M17,33 l11,11 l20,-23" fill="none" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg>`, an);
  // o.entree : les étapes entrent une à une ; o.pouls : les quatre premières battent ; o.coches : mots des quatre coches (ou 'fixe') ; o.reste : mot où les cinq cachées s'agitent
  const parcours = (o = {}) => [
    E(960, YS, O.rect(1540, 12, 'rgba(42,30,140,.25)', 6), { a: 'none', cut: false }),
    E((XS(0) + HX) / 2, YS, O.rect(HX - XS(0), 12, PAL.coral, 6), { a: 'none', cut: false }),
    ...[0, 1, 2, 3].map(k => E(XS(k), YS, ouverte(k), { a: o.entree ? 'pop' : 'none', d: o.entree ? .1 + k * .08 : 0, m: o.pouls ? [{ d: .15 + k * .22, s: 1.25, dur: .16 }, { d: .37 + k * .22, s: 1, dur: .2 }] : [] })),
    ...[4, 5, 6, 7, 8].map(k => E(XS(k), YS, cachee(), { a: o.entree ? 'pop' : 'none', d: o.entree ? .1 + k * .08 : 0, ...(o.reste != null ? { loop: 'shake', amp: 6, lw: o.reste, ldur: .6, m: [{ w: o.reste, s: 1.15, dur: .25 }] } : {}) })),
    ...(o.coches ? [0, 1, 2, 3].map(k => coche(k, o.coches === 'fixe' ? { a: 'none' } : { a: 'pop', w: o.coches[k], sfx: 'ding' })
      + E(XS(k), YS + 108, Tx(NOMS[k], 44, o.ink || PAL.navy), o.coches === 'fixe' ? { a: 'none' } : { a: 'up', w: o.coches[k], dist: 80 })) : []),
  ].join('');

  /* « Petite pause au milieu du magasin. » — il arrive au milieu du trajet et souffle */
  S(661, sc, 'yellow', [
    sol('yellow'),
    parcours({ entree: true }),
    E(1430, 560, Tx('PETITE PAUSE', 150, PAL.navy), { a: 'right', w: 661, d: .2, dist: 400, sfx: 'pop' }),
    P(HX, 560, { ...HERO, x: -500, dir: 1, k: [{ d: 0, x: 0, dur: 1, dir: .5 }, { w: 664, p: 'decu', o: { bc: .1, bo: .5 }, dir: 0 }, { w: 666, p: 'hausse', o: { bc: .6 } }] }),
  ]);
  /* « Tu as déjà croisé quatre pièges : » — il lève les yeux vers les quatre premières étapes */
  S(667, sc, 'cream', [
    sol('cream'),
    parcours({ pouls: true }),
    E(1430, 560, Tx('QUATRE PIÈGES', 140, PAL.coral), { a: 'right', w: 670, dist: 400, sfx: 'stamp' }),
    P(HX, 560, { ...HERO, k: [{ d: 0, p: 'regardeG', o: { gy: -8 } }, { w: 670, p: 'leveG', o: { gx: -8, gy: -8 } }, { w: 672, p: 'regardeG', o: { gy: -8, bc: .7 } }] }),
  ]);
  /* « le chariot, la musique, l'étagère, le prix barré. » — les quatre coches, une par mot */
  S(673, sc, 'green', [
    sol('green'),
    parcours({ coches: [674, 676, 677, 679], ink: '#FFFFFF' }),
    E(1430, 560, Tx('DÉJÀ CROISÉS', 140, LIME), { a: 'right', d: .1, dist: 400 }),
    P(HX, 560, { ...HERO, k: [{ d: 0, p: 'montreG', o: { aG: 150, fG: 10, gx: -9, gy: -8 } }, { w: 676, o: { aG: 140, gx: -7, gy: -8 }, act: 'hoche' }, { w: 677, o: { aG: 128, gx: -5, gy: -8 }, act: 'hoche' }, { w: 679, o: { aG: 112, gx: -2, gy: -8 }, act: 'hoche' }, { w: 680, d: .3, p: 'fier' }] }),
  ]);
  /* « Et tu n'as encore rien payé. » — son billet est toujours dans sa main */
  S(681, sc, 'yellow', [
    sol('yellow'),
    parcours({ coches: 'fixe' }),
    E(1440, 560, Tx('ENCORE RIEN PAYÉ', 110, PAL.navy), { a: 'right', w: 683, dist: 400, sfx: 'pop' }),
    P(HX, 560, { ...HERO, tient: 'billet', k: [{ d: 0, p: 'tend', o: { gy: 5 } }, { w: 684, p: 'leve', o: { bc: 1, bo: .5 } }, { w: 686, p: 'fier', act: 'hoche' }] }),
  ]);
  /* « Il en reste cinq. Et ce sont les plus discrets. On continue. » — les cinq étapes cachées s'agitent, il repart */
  S(687, sc, 'cream', [
    sol('cream'),
    parcours({ coches: 'fixe', reste: 689 }),
    E(410, 480, Tx('IL EN RESTE CINQ', 90, PAL.coral), { a: 'left', w: 688, dist: 400, sfx: 'stamp' }),
    E(410, 640, Tx('LES PLUS DISCRETS', 84, PAL.navy), { a: 'left', w: 694, dist: 400 }),
    P(HX, 560, { ...HERO, dir: .5, k: [{ d: 0, p: 'regarde', o: { gy: -8 } }, { w: 690, p: 'surpris', o: { gx: 8, gy: -8 } }, { w: 693, p: 'pense', o: { gx: 7, gy: -6 } }, { w: 697, d: -.15, x: 1300, dur: 1.2, dir: 1 }] }),
  ]);
}

/* ===== plans/07-piege-5.js ===== */
/* ===== PIÈGE 5 — LE 9,99 (scène 7, mots 699 à 828) =====
   Mise en scène de la vidéo 001 recomposée en largeur : l'étiquette 9,99 €, les boîtes « 9 € et quelques » / « 10 »,
   la lecture de gauche à droite, 2005 (3,60 / 3,59 puis 4 / 3,99), le catalogue de 2003 et son podium. Repère : « 9,99, c'est 10 ». */
{
  V.keywords.push(700, 702, 708, 715, 726, 730, 733, 746, 753, 767, 769, 771, 777, 780, 785, 789, 799, 813, 820, 828);
  const sc = 7;
  const vers = (x, h, X, Y, s0 = SOL) => [Math.round(((X - x) * 700) / h), Math.round(((Y - s0) * 700) / h)];
  const neuf = `<tspan fill="${PAL.coral}">9</tspan>,99 €`;
  const t3 = (k, o = {}) => O.tag(['- CHER', '…9', '+ CHER'][k], { w: 290, fs: 110, fill: k === 1 ? LIME : PAL.navy, ink: k === 1 ? PAL.navy : '#FFFFFF', ...o });
  const regle = w => `<svg width="${w}" height="${w * 60 / 560}" viewBox="0 0 560 60"><rect width="560" height="60" rx="10" fill="${LIME}"/>${Array.from({ length: 13 }, (_, i) => `<rect x="${36 + i * 40}" y="0" width="6" height="${i % 2 ? 22 : 36}" fill="${PAL.navy}"/>`).join('')}</svg>`;
  const panneau = wd => `<svg width="500" height="470" viewBox="0 0 500 470" style="overflow:visible"><path d="M90 300 L40 470 M410 300 L460 470" stroke="${PAL.navy}" stroke-width="16" stroke-linecap="round"/>
    <rect width="500" height="310" rx="24" fill="#FFFFFF"/><text x="250" y="232" text-anchor="middle" font-size="220" fill="${PAL.navy}"><tspan fill="${PAL.coral}">9</tspan>,99</text>
    <ellipse cx="92" cy="155" rx="74" ry="122" fill="none" stroke="${PAL.coral}" stroke-width="12" ${draw({ w: wd, dur: .4, sfx: 'swish' })}/></svg>`;
  const tuile = (txt, fill, ink, bord) => `<svg width="210" height="270" viewBox="0 0 210 270"><rect x="6" y="6" width="198" height="258" rx="30" fill="${fill}" stroke="${bord}" stroke-width="12"/><text x="105" y="196" text-anchor="middle" font-size="190" fill="${ink}">${txt}</text></svg>`;
  // le podium du catalogue : trois colonnes, celle du « …9 » est la plus haute. clair : fond clair (colonnes indigo)
  const PX = [1150, 1400, 1650], PH = [250, 430, 320];
  const podium = (clair, fixe, wm) => PX.map((x, i) =>
    E(x, SOL - PH[i] / 2, O.bar(PH[i], { w: 200, fill: i === 1 ? PAL.coral : clair ? PAL.navy : 'rgba(255,255,255,.85)', grow: fixe ? { dur: .01 } : i === 1 ? { w: wm, sfx: 'rise' } : { d: .05 + i * .06 } }), { a: 'none', cut: false })
    + E(x, SOL - PH[i] - 62, t3(i, { w: 210 }), fixe ? { a: 'none' } : { a: 'pop', d: .2 + i * .08 })).join('');

  carton(699, sc, 5, 'LE 9,99', 'green');

  /* « Cinquième piège : l'étiquette. 9,99 euros. » — il arrive, l'étiquette tombe devant lui */
  S(699, sc, 'yellow', [
    sol('yellow'), hud(5),
    E(1280, 520, O.tag('9,99 €', { w: 700 }), { a: 'drop', w: 701, d: -.15, sfx: 'thud', rot: -4, loop: 'swing', amp: 2.5, per: 1.4 }),
    E(1280, 215, Tx("L'ÉTIQUETTE", 130, PAL.navy), { a: 'down', w: 701, d: .2, dist: 200 }),
    P(500, 620, { ...HERO, x: -1000, dir: 1, k: [{ d: 0, x: 0, dur: 1.3, dir: .6 }, { w: 701, d: .25, p: 'penche', o: { gy: -6 } }, { w: 702, d: .6, p: 'pense', o: { gx: 7 } }, { w: 703, d: .2, p: 'montre', o: { bc: 1, bo: .6 }, act: 'hoche' }, { w: 703, d: 1.1, p: 'regarde', o: { bc: .9 } }] }),
  ]);
  /* « Un centime d'écart avec 10. » — il regarde une étiquette, puis l'autre */
  S(704, sc, 'cream', [
    sol('cream'), hud(5),
    E(400, 480, O.tag('9,99 €', { w: 500, fill: LIME }), { a: 'left', rot: -4 }),
    E(1520, 480, O.tag('10 €', { w: 500, fill: VIOLET, ink: '#FFFFFF' }), { a: 'right', w: 707, d: -.3, rot: 4, sfx: 'pop' }),
    E(960, 190, Tx("1 CENTIME D'ÉCART", 100, PAL.coral), { a: 'down', w: 705, d: -.1, dist: 200, sfx: 'pop' }),
    P(960, 580, { ...HERO, k: [{ d: 0, p: 'regardeG', o: { gy: -5 } }, { w: 707, p: 'regarde', o: { gy: -5 } }, { w: 708, d: .15, p: 'hausse' }] }),
  ]);
  /* « Et pourtant, tu le ranges dans « neuf euros et quelques ». » — il porte l'étiquette et la range dans la mauvaise boîte */
  S(709, sc, 'green', [
    sol('green'), hud(5),
    E(1180, 700, O.box('9 €…', { w: 340, fs: 92 }), { a: 'up' }),
    E(1600, 700, O.box('10 €', { w: 340, fs: 92, fill: VIOLET }), { a: 'up', d: .08 }),
    E(640, 205, O.tag('9,99 €', { w: 330 }), { a: 'down', dist: 300, m: [{ w: 713, dx: 540, dy: 395, s: .62, r: 8, dur: .5, e: 'inOut', sfx: 'swish' }] }),
    E(1180, 470, O.check({ w: 110, col: LIME, sw: 50, draw: { w: 714, d: .1, sfx: 'pop' } }), { a: 'none' }),
    E(1390, 215, Tx('9 € ET QUELQUES', 110, '#FFFFFF'), { a: 'down', w: 715, dist: 200, sfx: 'stamp' }),
    P(640, 600, { ...HERO, dir: .4, k: [{ d: 0, p: 'joie', o: { aG: 165, aD: 165, fG: 8, fD: 8, bo: 0, bc: .5, eo: 1, sl: 3, gy: -6 } }, { w: 713, p: 'tend', o: { gy: 5 } }, { w: 715, d: .2, p: 'fier', act: 'hoche' }] }),
  ]);
  /* « Ton cerveau lit de gauche à droite. » — ses yeux suivent la flèche */
  S(720, sc, 'yellow', [
    sol('yellow'), hud(5),
    E(610, 290, O.brain({ w: 210, fill: '#FFFFFF' }), { a: 'pop', sfx: 'pop', loop: 'float', per: 1.4 }),
    E(1270, 430, Tx(`<span style="color:${PAL.coral}">9</span>,99 €`, 270, PAL.navy), { a: 'pop', d: .05 }),
    E(1270, 610, O.line('M16,30 H640 M596,6 L644,30 L596,54', { w: 700, vw: 660, vh: 60, col: VIOLET, sw: 20, draw: { w: 723, dur: .7, sfx: 'swish' } }), { a: 'none', cut: false }),
    E(1270, 740, Tx('DE GAUCHE À DROITE', 100, PAL.navy), { a: 'up', w: 723, dist: 200 }),
    P(340, 620, { ...HERO, dir: .4, k: [{ d: 0, p: 'pense', o: { gx: 4 } }, { w: 723, o: { gx: -2, gy: -2 } }, { w: 724, d: .1, o: { gx: 6, gy: -2 } }, { w: 726, o: { gx: 10, gy: -2 }, act: 'hoche' }] }),
  ]);
  /* « Il voit le 9, et il classe le prix avant d'avoir fini de lire. » */
  S(727, sc, 'cream', [
    sol('cream'), hud(5),
    E(900, 700, O.box('9 €', { w: 380, fs: 100 }), { a: 'up', d: .05 }),
    E(900, 330, O.tag(neuf, { w: 460, fill: LIME }), { a: 'right', m: [{ w: 730, s: 1.15, dur: .2, sfx: 'pop' }, { w: 733, d: .2, dy: 300, s: .6, dur: .45, e: 'inOut', sfx: 'swish' }] }),
    E(1510, 310, Tx('DÉJÀ CLASSÉ', 120, PAL.coral), { a: 'stamp', w: 734, sfx: 'stamp', rot: -3 }),
    E(1510, 470, O.rect(560, 40, 'rgba(42,30,140,.2)', 20), { a: 'none', cut: false }),
    E(1510, 470, O.line('M20,20 H190', { w: 560, vw: 560, vh: 40, col: PAL.coral, sw: 40, draw: { w: 736, dur: .5 } }), { a: 'none', cut: false }),
    E(1510, 550, Tx(`LECTURE : ${cnt({ from: 0, to: 33, w: 736, dur: .5, suf: ' %' })}`, 60, PAL.navy, { font: 'inter' }), { a: 'fade', cut: false }),
    P(380, 640, { ...HERO, dir: .5, k: [{ d: 0, p: 'regarde', o: { gy: -6 } }, { w: 730, p: 'montre', act: 'hoche' }, { w: 733, d: .1, p: 'tend', o: { gy: 5 } }, { w: 737, p: 'fier', act: 'hoche' }] }),
  ]);
  /* « Des chercheurs l'ont mesuré en 2005. » — deux chercheurs, une règle sous l'étiquette */
  S(741, sc, 'green', [
    sol('green'), hud(5),
    E(600, 400, O.tag('9,99 €', { w: 380 }), { a: 'pop', rot: -3 }),
    E(600, 545, regle(430), { a: 'up', d: .1, dist: 200, sfx: 'pop' }),
    E(1490, 260, Tx('EN', 120, LIME), { a: 'down', w: 745, dist: 200 }),
    E(1490, 480, Tx(cnt({ from: 2026, to: 2005, w: 745, dur: .5, sfx: 'tick' }), 320, '#FFFFFF'), { a: 'pop', w: 745 }),
    P(300, 600, { ...CH1, dir: .6, k: [{ d: 0, p: 'regarde' }, { d: .2, main: vers(300, 600, 420, 545), o: { gx: 7, gy: 3, bc: .7 } }, { w: 744, o: { gx: 7, gy: 3, pen: 8 }, act: 'hoche' }] }),
    P(900, 600, { ...CH2, dir: -.6, tient: 'stylo', k: [{ d: 0, p: 'regardeG' }, { d: .3, mainG: vers(900, 600, 780, 545), o: { gx: -7, gy: 3, bc: .7 } }, { w: 745, p: 'montre', o: { gx: 6, bc: .9 }, dir: .3 }] }),
  ]);
  /* « Ils l'appellent l'effet du chiffre de gauche. » — la chercheuse entoure le 9 */
  S(747, sc, 'yellow', [
    sol('yellow'), hud(5),
    E(1340, 615, panneau(751), { a: 'up', dist: 300 }),
    E(430, 380, Tx("L'EFFET DU", 120, PAL.navy), { a: 'left', w: 749, dist: 400 }),
    E(430, 540, Tx('CHIFFRE DE GAUCHE', 90, PAL.coral), { a: 'left', w: 750, d: .1, dist: 400, sfx: 'stamp' }),
    E(430, 700, `<div style="transform:scaleX(-1)">${O.arrow({ w: 250, fill: VIOLET })}</div>`, { a: 'right', w: 752, dist: 300, cut: false }),
    P(970, 620, { ...CH1, dir: .7, k: [{ d: 0, p: 'regarde' }, { w: 749, p: 'montre', o: { bo: .5 } }, { w: 751, d: -.1, main: vers(970, 620, 1112, 520), o: { gx: 7, bc: .8 } }, { w: 753, p: 'fier', o: { gx: 6 }, act: 'hoche' }] }),
  ]);
  /* « Et il a une règle : il ne marche que si le premier chiffre change. » — trois cases, la première bascule */
  S(754, sc, 'cream', [
    sol('cream'), hud(5),
    E(1300, 235, O.stamp('UNE RÈGLE', { w: 560, fs: 130, h: 200 }), { a: 'stamp', w: 757, sfx: 'stamp', rot: -3 }),
    E(1040, 520, tuile('?', '#FFFFFF', PAL.navy, PAL.navy), { a: 'pop', d: .1, hw: 767 }),
    E(1040, 520, tuile('?', PAL.coral, '#FFFFFF', PAL.navy), { a: 'spin', w: 767, sfx: 'swish' }),
    E(1170, 610, Tx(',', 200, PAL.navy), { a: 'none' }),
    E(1300, 520, tuile('?', '#FFFFFF', PAL.navy, PAL.navy), { a: 'pop', d: .18 }),
    E(1530, 520, tuile('?', '#FFFFFF', PAL.navy, PAL.navy), { a: 'pop', d: .26 }),
    E(1040, 520, `<svg width="260" height="320" viewBox="0 0 260 320"><rect x="8" y="8" width="244" height="304" rx="40" fill="none" stroke="${VIOLET}" stroke-width="12" stroke-dasharray="26 18" ${draw({ w: 765, dur: .4 })}/></svg>`, { a: 'none', cut: false }),
    E(1290, 760, Tx('LE PREMIER CHIFFRE', 90, PAL.coral), { a: 'up', w: 765, dist: 200, sfx: 'pop' }),
    P(420, 640, { ...HERO, dir: .5, k: [{ d: 0, p: 'pense', o: { gx: 6 } }, { w: 757, p: 'leve', o: { gx: 6, bc: .6 } }, { w: 761, p: 'regarde' }, { w: 765, p: 'montre', o: { bc: .8 } }, { w: 767, p: 'surpris', o: { gx: 8 } }] }),
  ]);
  /* « Entre 3,60 et 3,59, tu ne sens rien. » — même premier chiffre : il hausse les épaules */
  S(768, sc, 'green', [
    sol('green'), hud(5),
    E(420, 470, O.tag(`<tspan fill="${VIOLET}">3</tspan>,60 €`, { w: 520 }), { a: 'left', w: 769, d: -.1, rot: -3, sfx: 'pop' }),
    E(1500, 470, O.tag(`<tspan fill="${VIOLET}">3</tspan>,59 €`, { w: 520 }), { a: 'right', w: 771, d: -.1, rot: 3, sfx: 'pop' }),
    E(960, 190, Tx('TU NE SENS RIEN', 100, '#FFFFFF'), { a: 'down', w: 772, dist: 200 }),
    P(960, 600, { ...HERO, k: [{ d: 0, p: 'debout' }, { w: 769, p: 'regardeG', o: { gy: -4 } }, { w: 771, p: 'regarde', o: { gy: -4 } }, { w: 771, d: .9, p: 'hausse', o: { bc: 0 } }] }),
  ]);
  /* « Entre 4 euros et 3,99, » — le premier chiffre change */
  S(776, sc, 'yellow', [
    sol('yellow'), hud(5),
    E(420, 470, O.tag(`<tspan fill="${LIME}">4</tspan> €`, { w: 520, fill: VIOLET, ink: '#FFFFFF' }), { a: 'left', w: 777, d: -.1, rot: -3, sfx: 'pop' }),
    E(1500, 470, O.tag(`<tspan fill="${PAL.coral}">3</tspan>,99 €`, { w: 520 }), { a: 'right', w: 780, d: -.1, rot: 3, sfx: 'pop' }),
    P(960, 600, { ...HERO, k: [{ d: 0, p: 'debout' }, { w: 777, p: 'regardeG', o: { gy: -4 } }, { w: 780, p: 'regarde', o: { gy: -4 } }, { w: 780, d: .7, p: 'surpris', o: { gx: 8, gy: -4 }, act: 'sursaut' }] }),
  ]);
  /* « tu sens une vraie baisse. » — mêmes étiquettes : cette fois, il saute de joie */
  S(781, sc, 'cream', [
    sol('cream'), hud(5),
    E(420, 470, O.tag(`<tspan fill="${LIME}">4</tspan> €`, { w: 520, fill: VIOLET, ink: '#FFFFFF' }), { a: 'none', rot: -3 }),
    E(1500, 470, O.tag(`<tspan fill="${PAL.coral}">3</tspan>,99 €`, { w: 520, fill: LIME }), { a: 'none', rot: 3, m: [{ w: 783, dy: 90, s: 1.08, dur: .35, e: 'outBounce', sfx: 'thud' }] }),
    E(960, 190, Tx('UNE VRAIE BAISSE', 110, PAL.coral), { a: 'stamp', w: 783, sfx: 'stamp' }),
    P(960, 600, { ...HERO, k: [{ d: 0, p: 'regarde', o: { gy: -2, bc: .9 } }, { w: 782, p: 'joie', act: 'saut', n: 2 }] }),
  ]);
  /* « Plus étrange : en 2003, » */
  S(786, sc, 'green', [
    sol('green'), hud(5),
    E(1400, 250, Tx('PLUS ÉTRANGE', 130, LIME), { a: 'down', dist: 200, sfx: 'pop' }),
    E(1400, 500, Tx(cnt({ from: 2026, to: 2003, w: 788, dur: .5, sfx: 'tick' }), 320, '#FFFFFF'), { a: 'pop', w: 788 }),
    P(330, 600, { ...CH3, x: -900, dir: 1, k: [{ d: 0, x: 0, dur: .9, dir: .5 }, { d: 1, p: 'montre', o: { bc: .8 } }] }),
    P(680, 600, { ...CH1, x: -900, dir: 1, tient: 'feuille', k: [{ d: .12, x: 0, dur: .9, dir: .5 }, { d: 1.1, p: 'tend', o: { gy: 4 } }] }),
  ]);
  /* « deux chercheurs testent un catalogue de vêtements. » */
  S(790, sc, 'yellow', [
    sol('yellow'), hud(5),
    E(920, 540, O.catalogue({ w: 380, fill: PAL.coral, mark: LIME }), { a: 'drop', w: 792, d: -.2, sfx: 'thud', rot: -3 }),
    E(960, 185, Tx('UN CATALOGUE DE VÊTEMENTS', 84, PAL.navy), { a: 'down', w: 793, dist: 200 }),
    P(480, 600, { ...CH3, dir: .6, k: [{ d: 0, p: 'regarde' }, { w: 792, d: .2, p: 'montre', o: { bc: .9, bo: .4 } }, { w: 795, p: 'tend', o: { gy: 4 } }] }),
    P(1400, 600, { ...CH1, dir: -.6, tient: 'stylo:feuille', k: [{ d: 0, p: 'regardeG' }, { w: 792, d: .3, p: 'ecrit', o: { gx: -5 } }, { w: 796, p: 'regardeG', act: 'hoche' }] }),
  ]);
  /* « Même article, trois prix selon le catalogue reçu. » */
  S(797, sc, 'cream', [
    sol('cream'), hud(5),
    ...[0, 1, 2].map(i => E(760 + i * 400, 450, O.catalogue({ w: 270, fill: [VIOLET, PAL.coral, PAL.green][i], mark: i === 1 ? '#FFFFFF' : LIME }), { a: 'drop', d: i * .14, sfx: i ? undefined : 'thud' })),
    ...[0, 1, 2].map(i => E(760 + i * 400, 750, t3(i, { w: 270 }), { a: 'pop', w: 799, d: i * .15, sfx: 'pop' })),
    E(1160, 185, Tx('MÊME ARTICLE, TROIS PRIX', 90, PAL.navy), { a: 'down', w: 798, dist: 200 }),
    P(270, 580, { ...HERO, dir: .5, k: [{ d: 0, p: 'regarde' }, { w: 799, p: 'surpris', o: { gx: 8 } }, { w: 801, p: 'pense', o: { gx: 7 } }, { w: 803, p: 'regarde', o: { gx: 9 } }] }),
  ]);
  /* « Celui qui finit par un 9 vend le plus. » — le podium : la colonne du 9 monte le plus haut */
  S(805, sc, 'green', [
    sol('green'), hud(5),
    podium(false, false, 807),
    E(1400, SOL - 430 - 165, O.crown({ w: 130, fill: LIME, band: '#9BD12C' }), { a: 'drop', w: 811, sfx: 'ding' }),
    E(500, 190, Tx('VEND LE PLUS', 110, '#FFFFFF'), { a: 'down', w: 811, dist: 200 }),
    P(500, 580, { ...CH3, dir: .5, k: [{ d: 0, p: 'regarde' }, { w: 807, p: 'montre', o: { bc: .8 } }, { w: 811, p: 'joie', act: 'saut' }] }),
  ]);
  /* « Plus que le prix le moins cher. » — même podium : le héros n'en revient pas */
  S(814, sc, 'yellow', [
    sol('yellow'), hud(5),
    podium(true, true),
    E(1400, SOL - 430 - 165, O.crown({ w: 130, fill: LIME, band: '#9BD12C' }), { a: 'none' }),
    E(1150, SOL - 250 - 190, `<div style="transform:rotate(90deg)">${O.arrow({ w: 150, fill: VIOLET })}</div>`, { a: 'down', w: 818, dist: 200, sfx: 'pop', cut: false }),
    E(520, 185, Tx('PLUS QUE LE MOINS CHER', 84, PAL.coral), { a: 'down', w: 815, dist: 200, sfx: 'stamp' }),
    P(520, 580, { ...HERO, dir: .5, k: [{ d: 0, p: 'regarde' }, { w: 817, p: 'surpris', act: 'sursaut', o: { gx: 8 } }, { w: 820, p: 'hausse', o: { gx: 6 } }] }),
  ]);
  /* « Le repère : arrondis toujours au-dessus. » — il pousse le prix vers le haut */
  S(821, sc, 'cream', [
    sol('cream'), hud(5),
    E(1100, 600, O.tag('9,99 €', { w: 560, fill: LIME }), { a: 'right', dist: 800, sfx: 'whoosh', m: [{ w: 824, dy: -90, dur: .4, sfx: 'rise' }] }),
    E(1600, 540, `<div style="transform:rotate(-90deg)">${O.arrow({ w: 300, fill: VIOLET })}</div>`, { a: 'up', w: 824, dist: 300, cut: false }),
    E(1250, 195, Tx('ARRONDIS AU-DESSUS', 110, PAL.navy), { a: 'down', w: 823, dist: 200, sfx: 'pop' }),
    P(420, 640, { ...HERO, dir: .5, k: [{ d: 0, p: 'regarde' }, { w: 823, p: 'tend', o: { gy: 2 } }, { w: 824, p: 'leve', o: { gx: 7, gy: -6, bc: .8 } }, { w: 825, d: .3, act: 'hoche' }] }),
  ]);
  /* « 9,99, c'est 10. » — l'étiquette devient 10 € */
  S(826, sc, 'green', [
    sol('green'), hud(5),
    E(1060, 410, O.tag('9,99 €', { w: 660 }), { a: 'pop', rot: -3, hw: 827, hd: -.3 }),
    E(1060, 410, O.tag('10 €', { w: 660, fill: PAL.coral, ink: '#FFFFFF' }), { a: 'stamp', w: 827, d: -.3, sfx: 'stamp', rot: -3 }),
    P(330, 620, { ...HERO, dir: .5, k: [{ d: 0, p: 'montre', o: { bc: .6 } }, { w: 826, d: .9, p: 'pense', o: { gx: 7 } }, { w: 827, d: -.2, p: 'fier', o: { gx: 6, bc: 1 }, act: 'hoche' }] }),
    repere("9,99, C'EST 10", { w: 826, d: .5 }),
  ]);
}

/* ===== plans/08-piege-6.js ===== */
/* ===== PIÈGE 6 — LE PAQUET (scène 8, mots 829 à 991) =====
   Le paquet qui rétrécit (300 g puis 270 g, même prix 2,49 €, 8,30 € puis 9,22 € au kilo, + 11 %), la « réduflation »,
   les dix ans d'achats de glace, juillet 2024 et l'affichage en rayon, le test sur le paquet de biscuits. Repère : « lis le prix au kilo ». */
{
  V.keywords.push(830, 834, 836, 842, 846, 852, 861, 865, 867, 880, 888, 892, 903, 915, 918, 933, 936, 951, 970, 982);
  const sc = 8;
  const vers = (x, h, X, Y, s0 = SOL) => [Math.round(((X - x) * 700) / h), Math.round(((Y - s0) * 700) / h)];
  const pill = (txt, fill, ink = '#FFFFFF', fs = 60) => { const w = Math.round(70 + txt.length * fs * .5); return `<svg width="${w}" height="${fs * 1.5}" viewBox="0 0 ${w} ${fs * 1.5}"><rect width="${w}" height="${fs * 1.5}" rx="${fs * .75}" fill="${fill}"/><text x="${w / 2}" y="${fs * 1.12}" text-anchor="middle" font-size="${fs}" fill="${ink}">${txt}</text></svg>`; };
  const bisc = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#DCD6F5"/><circle cx="${cx}" cy="${cy}" r="${r * .82}" fill="#FFFFFF"/>
    <g fill="${PAL.navy}"><circle cx="${cx - r * .3}" cy="${cy - r * .3}" r="${r * .11}"/><circle cx="${cx + r * .28}" cy="${cy - r * .16}" r="${r * .11}"/><circle cx="${cx - r * .04}" cy="${cy + r * .32}" r="${r * .11}"/><circle cx="${cx + r * .4}" cy="${cy + r * .3}" r="${r * .09}"/><circle cx="${cx - r * .42}" cy="${cy + r * .16}" r="${r * .09}"/></g>`;
  // paquet de biscuits générique (400 × 520) ; g : poids écrit en bas
  const paquet = (o = {}) => {
    const { w = 360, fill = VIOLET, g = '' } = o;
    return svg(w, 400, 520, `<rect y="30" width="400" height="490" rx="26" fill="${fill}"/><rect width="400" height="70" rx="20" fill="${fill}"/><rect width="400" height="70" rx="20" fill="rgba(0,0,0,.2)"/>
      ${bisc(200, 215, 92)}<rect x="40" y="340" width="320" height="86" rx="12" fill="#FFFFFF"/><text x="200" y="402" text-anchor="middle" font-size="62" fill="${PAL.navy}">BISCUITS</text>
      ${g ? `<text x="200" y="490" text-anchor="middle" font-size="52" fill="#FFFFFF">${g}</text>` : ''}`);
  };
  // le dos du paquet : des lignes, et le poids
  const dos = (o = {}) => {
    const { w = 360, fill = VIOLET } = o;
    return svg(w, 400, 520, `<rect y="30" width="400" height="490" rx="26" fill="${fill}"/><rect width="400" height="70" rx="20" fill="${fill}"/><rect width="400" height="70" rx="20" fill="rgba(0,0,0,.2)"/>
      <g stroke="#FFFFFF" stroke-width="12" stroke-linecap="round" opacity=".6"><path d="M50,130 H350 M50,175 H350 M50,220 H280 M50,265 H330"/></g>
      <rect x="40" y="330" width="320" height="130" rx="14" fill="#FFFFFF"/><text x="200" y="376" text-anchor="middle" font-size="40" fill="${PAL.navy}" opacity=".7">POIDS NET</text><text x="200" y="444" text-anchor="middle" font-size="70" fill="${PAL.navy}">270 g</text>`);
  };
  // étiquette de rayon (640 × 380) : gros prix, et en dessous, en petit, le prix au kilo ; hl : cadre tracé autour du prix au kilo
  const rayon = (prix, kg, o = {}) => {
    const { w = 640, hl = null, fs = 176 } = o;
    return svg(w, 640, 380, `<rect x="5" y="5" width="630" height="370" rx="22" fill="#FFFFFF" stroke="${PAL.navy}" stroke-width="10"/><rect x="5" y="5" width="630" height="54" rx="22" fill="${PAL.navy}"/><rect x="5" y="34" width="630" height="26" fill="${PAL.navy}"/>
      <text x="320" y="240" text-anchor="middle" font-size="${fs}" fill="${PAL.navy}">${prix}</text>
      ${kg ? `<text x="320" y="334" text-anchor="middle" font-size="56" fill="${PAL.navy}" opacity=".85">${kg}</text>` : ''}
      ${hl ? `<rect x="120" y="276" width="400" height="80" rx="14" fill="none" stroke="${PAL.coral}" stroke-width="12" ${draw(hl)}/>` : ''}`);
  };
  const planche = (x, w, y = 800) => E(x, y + 12, O.rect(w, 24, PAL.navy, 12), { a: 'none', cut: false });
  const pot = w => svg(w, 200, 220, `<path d="M20,70 H180 L160,220 H40 Z" fill="#FFFFFF"/><rect x="8" y="48" width="184" height="34" rx="12" fill="${VIOLET}"/><circle cx="70" cy="34" r="34" fill="${PAL.coral}"/><circle cx="128" cy="30" r="36" fill="#35D6B6"/><rect x="60" y="120" width="80" height="50" rx="10" fill="${PAL.coral}" opacity=".85"/>`);
  const maison = w => svg(w, 260, 280, `<path d="M130,0 L260,120 H0 Z" fill="${PAL.coral}"/><rect x="24" y="110" width="212" height="170" fill="#FFFFFF"/><rect x="100" y="170" width="60" height="110" rx="6" fill="${PAL.navy}"/>`);
  const etageres = w => { const cols = [PAL.coral, LIME, '#35D6B6', '#FFFFFF', PAL.coral, '#DCD6F5']; let s = '';
    for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) s += `<rect x="${50 + c * 112}" y="${40 + r * 190 + (c % 2) * 14}" width="84" height="${128 - (c % 2) * 14}" rx="8" fill="${cols[(r * 2 + c) % 6]}"/>`;
    return svg(w, 760, 610, `<rect width="760" height="610" rx="18" fill="${PAL.navy}"/><rect x="20" y="20" width="720" height="570" rx="8" fill="#7A5CFF"/>${s}<g fill="#FFFFFF"><rect x="20" y="168" width="720" height="22"/><rect x="20" y="358" width="720" height="22"/><rect x="20" y="548" width="720" height="22"/></g>`); };
  const affichette = w => svg(w, 620, 320, `<rect width="620" height="320" rx="22" fill="#FFFFFF"/><rect x="16" y="16" width="588" height="288" rx="12" fill="none" stroke="${PAL.navy}" stroke-width="10"/>
    <text x="310" y="140" text-anchor="middle" font-size="96" fill="${PAL.navy}">QUANTITÉ</text><text x="310" y="252" text-anchor="middle" font-size="96" fill="${PAL.coral}">EN BAISSE</text>`);

  // loupe au verre transparent : ce qu'elle montre reste lisible
  const loupe = w => svg(w, 420, 420, `<path d="M270,270 L400,400" stroke="${NUIT}" stroke-width="46" stroke-linecap="round"/><circle cx="170" cy="170" r="150" fill="rgba(255,255,255,.14)" stroke="${NUIT}" stroke-width="30"/>`);

  carton(829, sc, 6, 'LE PAQUET', 'yellow');

  /* « Sixième piège : le paquet qui rétrécit. » — il tend la main vers le paquet, qui rétrécit sous ses yeux */
  S(829, sc, 'cream', [
    sol('cream'), hud(6),
    planche(1200, 700),
    E(1200, 553, paquet({ w: 380 }), { a: 'drop', d: .1, sfx: 'thud', org: '50% 100%', m: [{ w: 833, d: .15, s: .78, dur: .55, e: 'inOut', sfx: 'swish' }] }),
    E(1180, 195, Tx('LE PAQUET QUI RÉTRÉCIT', 100, PAL.navy), { a: 'down', w: 831, dist: 200 }),
    P(480, 640, { ...HERO, dir: .5, k: [{ d: 0, p: 'regarde' }, { d: .9, p: 'tend', o: { bc: .8 } }, { w: 831, p: 'montre', o: { bc: .9, bo: .4 } }, { w: 833, d: .3, p: 'surpris', act: 'sursaut', o: { gx: 8 } }, { w: 834, d: .7, p: 'penche', o: { sl: 9 } }] }),
  ]);
  /* « Hier : 300 grammes, 2 euros 49. » */
  const hier = (bg, auj) => [
    planche(840, 560, 774),
    auj ? E(840, 540, `<svg width="368" height="476" viewBox="0 0 368 476"><rect x="4" y="4" width="360" height="468" rx="26" fill="none" stroke="${PAL.navy}" stroke-width="7" stroke-dasharray="20 16" opacity=".55"/></svg>`, { a: 'none', cut: false }) : '',
  ].join('');
  S(835, sc, 'green', [
    sol('green'), hud(6),
    hier('green'),
    E(840, 540, paquet({ w: 360 }), { a: 'pop', sfx: 'pop' }),
    E(310, 190, Tx('HIER', 100, LIME), { a: 'down', dist: 200 }),
    E(840, 205, Tx('300 g', 140, '#FFFFFF'), { a: 'pop', w: 836, sfx: 'pop' }),
    E(1440, 540, rayon('2,49 €', ''), { a: 'right', w: 838, d: -.1, dist: 600, sfx: 'stamp' }),
    P(310, 600, { ...HERO, dir: .5, k: [{ d: 0, p: 'regarde' }, { w: 836, p: 'montre', o: { bc: .8 } }, { w: 838, p: 'regarde', o: { gx: 10 } }, { w: 840, p: 'fier', o: { gx: 6 }, act: 'hoche' }] }),
  ]);
  /* « Aujourd'hui : 270 grammes, 2 euros 49. » — même décor : le paquet est plus petit, le prix n'a pas bougé */
  S(841, sc, 'yellow', [
    sol('yellow'), hud(6),
    hier('yellow', true),
    E(840, 563, paquet({ w: 324 }), { a: 'pop', sfx: 'pop' }),
    E(330, 192, Tx("AUJOURD'HUI", 84, PAL.coral), { a: 'down', dist: 200 }),
    E(840, 205, Tx('270 g', 140, PAL.navy), { a: 'pop', w: 843, d: -.7, sfx: 'pop' }),
    E(1440, 540, rayon('2,49 €', ''), { a: 'none', m: [{ w: 844, s: 1.1, dur: .2, sfx: 'stamp' }, { w: 844, d: .45, s: 1, dur: .3 }] }),
    P(310, 600, { ...HERO, dir: .5, k: [{ d: 0, p: 'regarde' }, { w: 843, d: -.6, p: 'penche', o: { sl: 8 } }, { w: 844, p: 'regarde', o: { gx: 10 } }, { w: 846, p: 'pense', o: { gx: 6 } }] }),
  ]);
  /* « Même boîte, ou presque. Même étiquette. » — les deux paquets côte à côte */
  S(847, sc, 'cream', [
    sol('cream'), hud(6),
    planche(1020, 860, 760),
    E(820, 539, paquet({ w: 340 }), { a: 'left', dist: 500 }),
    E(1220, 561, paquet({ w: 306 }), { a: 'right', d: .1, dist: 500 }),
    E(1020, 318, O.line('M10,10 H770', { w: 780, vw: 780, vh: 20, col: PAL.coral, sw: 10, draw: { w: 849, dur: .5, sfx: 'swish' } }), { a: 'none', cut: false }),
    E(1040, 190, Tx('MÊME BOÎTE, OU PRESQUE', 100, PAL.navy), { a: 'down', d: .1, dist: 200 }),
    E(1610, 600, rayon('2,49 €', '', { w: 380 }), { a: 'pop', w: 851, sfx: 'pop' }),
    E(1610, 420, Tx('MÊME ÉTIQUETTE', 60, PAL.coral), { a: 'up', w: 851, d: .1, dist: 150 }),
    P(300, 600, { ...HERO, dir: .5, k: [{ d: 0, p: 'regarde' }, { w: 849, p: 'penche', o: { eo: .6, sl: -2 } }, { w: 851, p: 'regarde', o: { gx: 10 } }, { w: 852, d: .3, p: 'hausse', o: { gx: 6 } }] }),
  ]);
  /* « Sauf qu'au kilo, tu passes de 8 euros 30 à 9 euros 22. » — l'étiquette de rayon en grand : la petite ligne grimpe */
  S(853, sc, 'green', [
    sol('green'), hud(6),
    E(1180, 530, rayon('2,49 €', '', { w: 840, hl: { w: 855, dur: .5, sfx: 'swish' } }), { a: 'up', dist: 500 }),
    E(1180, 687, Tx(cnt({ from: 8.3, to: 9.22, dec: 2, w: 863, dur: .6, suf: ' € / KG', sfx: 'rise' }), 76, PAL.coral), { a: 'pop', w: 859, d: -.1, sfx: 'pop' }),
    E(1180, 195, Tx('AU KILO', 120, LIME), { a: 'down', w: 854, dist: 200 }),
    P(340, 620, { ...HERO, dir: .5, k: [{ d: 0, p: 'regarde' }, { w: 855, p: 'penche', o: { gy: 5 } }, { w: 859, p: 'montre', o: { gy: 5, aD: 84, fD: 20 } }, { w: 863, d: .3, p: 'surpris', act: 'sursaut', o: { gx: 8, gy: 4 } }] }),
  ]);
  /* « 11 % de hausse, sans toucher au prix. » */
  S(866, sc, 'yellow', [
    sol('yellow'), hud(6),
    E(840, 400, Tx(cnt({ from: 0, to: 11, dur: .6, pre: '+ ', suf: ' %', sfx: 'rise' }), 300, PAL.coral), { a: 'pop' }),
    E(840, 660, Tx('DE HAUSSE', 130, PAL.navy), { a: 'up', w: 868, dist: 200 }),
    E(1610, 430, O.tag('2,49 €', { w: 400 }), { a: 'right', w: 870, d: -.2, rot: 3 }),
    E(1500, 660, Tx('SANS TOUCHER AU PRIX', 62, VIOLET), { a: 'up', w: 870, dist: 200, sfx: 'pop' }),
    P(300, 620, { ...HERO, dir: .5, k: [{ d: 0, p: 'surpris', act: 'sursaut', o: { gx: 8 } }, { w: 868, p: 'douleur' }, { w: 870, p: 'regarde', o: { gx: 10, gy: -3 } }, { w: 872, p: 'hausse', o: { gx: 6, bc: -.4 } }] }),
  ]);
  /* « Cette pratique a un nom : la réduflation. » */
  S(874, sc, 'cream', [
    sol('cream'), hud(6),
    planche(1250, 520, 800),
    E(1250, 632, paquet({ w: 260 }), { a: 'pop', org: '50% 100%', loop: 'pulse', amp: .06, per: 1.1 }),
    E(1010, 640, O.arrow({ w: 150, fill: PAL.coral }), { a: 'left', d: .15, dist: 300, cut: false, loop: 'pulse', amp: .1, per: 1.1 }),
    E(1490, 640, `<div style="transform:scaleX(-1)">${O.arrow({ w: 150, fill: PAL.coral })}</div>`, { a: 'right', d: .15, dist: 300, cut: false, loop: 'pulse', amp: .1, per: 1.1 }),
    E(1250, 270, Tx('RÉDUFLATION', 190, PAL.navy), { a: 'stamp', w: 879, d: .1, sfx: 'stamp' }),
    P(400, 640, { ...HERO, dir: .5, k: [{ d: 0, p: 'pense', o: { gx: 7 } }, { w: 877, p: 'regarde', o: { gy: -3 } }, { w: 879, d: .3, p: 'montre', o: { gy: -8, bc: .5 }, act: 'hoche' }] }),
  ]);
  /* « Pourquoi ça passe ? » */
  S(881, sc, 'green', [
    sol('green'), hud(6),
    E(1320, 360, Tx('POURQUOI', 190, '#FFFFFF'), { a: 'right', dist: 500, sfx: 'pop' }),
    E(1320, 590, Tx('ÇA PASSE ?', 150, LIME), { a: 'right', d: .15, dist: 500 }),
    P(560, 660, { ...HERO, k: [{ d: 0, p: 'hausse' }, { d: .7, p: 'pense' }] }),
  ]);
  /* « Des chercheurs ont étudié dix ans d'achats de glace, dans des foyers américains. » */
  S(884, sc, 'yellow', [
    sol('yellow'), hud(6),
    E(1090, 300, Tx('DIX ANS', 200, PAL.navy), { a: 'pop', w: 888, sfx: 'stamp' }),
    E(1090, 480, Tx("D'ACHATS DE GLACE", 80, PAL.coral), { a: 'up', w: 890, dist: 150 }),
    ...[0, 1, 2].map(i => E(910 + i * 180, 760, pot(150), { a: 'drop', w: 890 + i, d: .1, sfx: i ? undefined : 'thud' })),
    E(1640, 707, maison(260), { a: 'pop', w: 894, sfx: 'pop' }),
    P(280, 600, { ...CH1, tient: 'stylo:feuille', dir: .5, k: [{ d: 0, p: 'ecrit' }, { w: 888, p: 'montre', o: { bc: .8 } }, { w: 891, p: 'ecrit' }, { w: 894, p: 'regarde', o: { gx: 10 } }] }),
    P(570, 600, { ...CH2, dir: .5, k: [{ d: 0, p: 'pense', o: { gx: 6 } }, { w: 889, p: 'regarde' }, { w: 892, p: 'penche', o: { gy: 5 } }, { w: 895, p: 'montre' }] }),
  ]);
  /* « Résultat : on réagit à peu près quatre fois plus à une hausse de prix » — la colonne du prix monte, il sursaute */
  S(897, sc, 'green', [
    sol('green'), hud(6),
    E(1120, SOL - 260, O.bar(520, { w: 240, fill: PAL.coral, grow: { w: 903, dur: .6, sfx: 'rise' } }), { a: 'none', cut: false }),
    E(1120, 270, Tx('HAUSSE DE PRIX', 60, '#FFFFFF'), { a: 'up', w: 907, dist: 150 }),
    E(760, 330, Tx('× 4', 200, LIME), { a: 'stamp', w: 903, d: .2, sfx: 'stamp' }),
    E(760, 190, Tx('RÉSULTAT', 90, '#FFFFFF'), { a: 'down', dist: 200 }),
    P(400, 640, { ...HERO, dir: .5, k: [{ d: 0, p: 'regarde' }, { w: 899, p: 'penche' }, { w: 903, d: .1, p: 'surpris', act: 'saut', o: { gx: 8 } }, { w: 908, p: 'douleur' }] }),
  ]);
  /* « qu'à une baisse de quantité. » — même graphique : la petite colonne arrive, il hausse à peine les épaules */
  S(911, sc, 'cream', [
    sol('cream'), hud(6),
    E(1120, SOL - 260, O.bar(520, { w: 240, fill: PAL.coral, grow: { dur: .01 } }), { a: 'none', cut: false }),
    E(1120, 270, Tx('HAUSSE DE PRIX', 60, PAL.navy), { a: 'none' }),
    E(760, 330, Tx('× 4', 200, VIOLET), { a: 'none' }),
    E(1500, SOL - 65, O.bar(130, { w: 240, fill: VIOLET, grow: { d: .15, dur: .4, sfx: 'pop' } }), { a: 'none', cut: false }),
    E(1500, 660, Tx('BAISSE DE QUANTITÉ', 60, PAL.navy), { a: 'up', d: .3, dist: 150 }),
    P(400, 640, { ...HERO, dir: .5, k: [{ d: 0, p: 'douleur' }, { d: .35, p: 'regarde', o: { gx: 10, gy: 4 } }, { w: 914, p: 'hausse', o: { gx: 6, bc: .2 } }] }),
  ]);
  /* « Depuis juillet 2024, en France, les grandes surfaces doivent le signaler en rayon. » */
  S(916, sc, 'yellow', [
    sol('yellow'), hud(6),
    E(330, 500, O.calendar(`<tspan data-count='{"from":2020,"to":2024,"w":918,"dur":0.4,"sfx":"tick"}'></tspan>`, { w: 380, fs: 170 }), { a: 'drop', sfx: 'thud' }),
    E(330, 361, Tx('JUILLET', 64, '#FFFFFF'), { a: 'fade', d: .5, cut: false }),
    E(1400, 543, etageres(640), { a: 'right', w: 921, dist: 900, sfx: 'whoosh' }),
    E(1400, 330, affichette(400), { a: 'stamp', w: 926, sfx: 'stamp', rot: -3 }),
    P(860, 580, { ...HERO, k: [{ d: 0, p: 'regardeG', o: { gy: -3 } }, { w: 918, p: 'montreG', o: { bc: .7 } }, { w: 921, d: .2, p: 'regarde', dir: .5 }, { w: 926, d: .1, p: 'surpris', o: { gx: 8, gy: -6 } }, { w: 927, d: .3, p: 'montre', o: { gy: -6 }, dir: .5 }] }),
  ]);
  /* « Mais seulement pendant deux mois. » — même rayon : l'affichette tombe */
  S(929, sc, 'cream', [
    sol('cream'), hud(6),
    E(1400, 543, etageres(640), { a: 'none' }),
    E(1400, 330, affichette(400), { a: 'none', rot: -3, m: [{ w: 932, dx: 120, dy: 900, r: 40, dur: .55, e: 'inOut', sfx: 'swish' }] }),
    E(380, 250, Tx('SEULEMENT', 130, PAL.navy), { a: 'left', dist: 400 }),
    E(380, 420, Tx('DEUX MOIS', 150, PAL.coral), { a: 'left', d: .25, dist: 400, sfx: 'stamp' }),
    P(900, 580, { ...HERO, dir: .5, k: [{ d: 0, p: 'montre', o: { gy: -6 } }, { w: 932, d: .2, p: 'surpris', o: { gx: 8, gy: 4 } }, { w: 933, d: .2, p: 'decu' }] }),
  ]);
  /* « Fais le test sur ton prochain paquet de biscuits. » — il attrape un paquet */
  S(934, sc, 'green', [
    sol('green'), hud(6),
    E(1380, 300, O.burst({ w: 620, col: 'rgba(255,255,255,.35)' }), { a: 'spin', cut: false, loop: 'spin', per: 9 }),
    E(1380, 300, Tx('FAIS LE TEST', 150, LIME), { a: 'stamp', sfx: 'stamp', rot: -4 }),
    E(930, 600, paquet({ w: 270 }), { a: 'drop', w: 938, sfx: 'thud', m: [{ w: 941, dx: -30, dy: -70, r: -8, dur: .3 }] }),
    P(580, 660, { ...HERO, dir: .5, k: [{ d: 0, p: 'leve', o: { bc: .9 } }, { w: 938, p: 'regarde', o: { gy: 4 } }, { w: 940, main: vers(580, 660, 770, 560), o: { gx: 8, gy: 3, bc: .8 } }, { w: 942, act: 'hoche' }] }),
  ]);
  /* « Cherche le poids. Puis cherche le prix au kilo, écrit tout petit sous le prix. » — il retourne le paquet ; la loupe va du poids au prix au kilo */
  S(943, sc, 'yellow', [
    sol('yellow'), hud(6),
    planche(780, 520, 760),
    E(780, 539, dos({ w: 340 }), { a: 'spin', sfx: 'swish' }),
    E(1400, 540, rayon('2,49 €', '9,22 € / KG', { w: 620, hl: { w: 952, dur: .5, sfx: 'swish' } }), { a: 'right', w: 946, d: -.2, dist: 700 }),
    E(780, 200, Tx('LE POIDS', 120, PAL.navy), { a: 'down', d: .1, dist: 200, hw: 947 }),
    E(1400, 205, Tx('LE PRIX AU KILO', 110, PAL.coral), { a: 'down', w: 948, dist: 200, sfx: 'pop' }),
    E(900, 690, loupe(290), { a: 'pop', d: .45, sfx: 'pop', m: [{ w: 947, dx: 670, dy: 0, dur: .7, e: 'inOut', sfx: 'whoosh' }, { w: 953, s: 1.15, dur: .25 }] }),
    P(290, 600, { ...HERO, dir: .5, k: [{ d: 0, p: 'tend', o: { gy: 4 } }, { d: .5, p: 'penche', o: { gy: 5 } }, { w: 947, p: 'regarde', o: { gx: 10, gy: 3 } }, { w: 952, p: 'penche', o: { eo: .6, gx: 9, gy: 4 } }, { w: 955, p: 'montre', o: { gy: 4 }, act: 'hoche' }] }),
  ]);
  /* « Compare deux marques : c'est parfois là que la bonne affaire change de camp. » */
  S(958, sc, 'cream', [
    sol('cream'), hud(6),
    E(380, 440, paquet({ w: 240 }), { a: 'left', dist: 500 }),
    E(1540, 440, paquet({ w: 240, fill: PAL.green }), { a: 'right', dist: 500 }),
    E(380, 730, rayon('€', '€ € € / KG', { w: 360, fs: 150 }), { a: 'up', d: .15, dist: 300 }),
    E(1540, 730, rayon('€ €', '€ / KG', { w: 360, fs: 150, hl: { w: 968, dur: .4 } }), { a: 'up', d: .22, dist: 300 }),
    E(380, 215, pill('BONNE AFFAIRE', LIME, PAL.navy, 64), { a: 'pop', w: 963, sfx: 'pop', m: [{ w: 968, dx: 1160, dur: .45, e: 'inOut', sfx: 'swish' }] }),
    P(960, 600, { ...HERO, k: [{ d: 0, p: 'regardeG', o: { gy: 2 } }, { w: 959, d: .15, p: 'regarde', o: { gy: 2 } }, { w: 961, p: 'pense' }, { w: 964, p: 'montreG', o: { bc: .8 } }, { w: 968, d: .15, p: 'surpris', act: 'sursaut', o: { gx: 9 } }] }),
  ]);
  /* « Le vrai repère reste sur l'étiquette, » */
  S(971, sc, 'green', [
    sol('green'), hud(6),
    E(1220, 540, rayon('2,49 €', '9,22 € / KG', { w: 800 }), { a: 'up', dist: 500, sfx: 'whoosh' }),
    E(1220, 195, Tx('LE VRAI REPÈRE', 110, LIME), { a: 'down', w: 972, dist: 200 }),
    P(380, 640, { ...HERO, dir: .5, k: [{ d: 0, p: 'regarde' }, { w: 974, p: 'montre', o: { bc: .8 } }, { w: 976, act: 'hoche' }] }),
  ]);
  /* « en petit : le prix au kilo. » — même étiquette : la loupe se pose sur la petite ligne */
  S(977, sc, 'yellow', [
    sol('yellow'), hud(6),
    E(1220, 540, rayon('2,49 €', '9,22 € / KG', { w: 800, hl: { w: 979, dur: .4, sfx: 'swish' } }), { a: 'none' }),
    E(1500, 730, loupe(330), { a: 'right', d: .1, dist: 500, sfx: 'pop' }),
    E(1220, 195, Tx('LE PRIX AU KILO', 120, PAL.coral), { a: 'down', w: 979, dist: 200, sfx: 'stamp' }),
    P(380, 640, { ...HERO, dir: .5, k: [{ d: 0, p: 'penche', o: { gy: 5, eo: .7 } }, { w: 979, p: 'montre', o: { gy: 5, aD: 84, fD: 20, bc: .8 } }, { w: 982, act: 'hoche' }] }),
  ]);
  /* « Ne lis pas le gros chiffre. Lis le petit. » — il barre le gros prix et montre la petite ligne */
  S(983, sc, 'cream', [
    sol('cream'), hud(6),
    E(1100, 400, rayon('2,49 €', '9,22 € / KG', { w: 640, hl: { w: 989, dur: .4, sfx: 'pop' } }), { a: 'none' }),
    E(1100, 385, O.cross({ w: 230, col: PAL.coral, sw: 40, draw: { w: 985, dur: .25, sfx: 'swish' } }), { a: 'none', cut: false }),
    E(1570, 525, `<div style="transform:scaleX(-1)">${O.arrow({ w: 230, fill: VIOLET })}</div>`, { a: 'right', w: 989, dist: 300, cut: false }),
    P(300, 600, { ...HERO, dir: .5, k: [{ d: 0, p: 'croise', act: 'non', o: { gx: 6 } }, { w: 986, p: 'regarde', o: { gy: 2 } }, { w: 989, d: -.3, p: 'montre', o: { gy: 3, bc: 1, bo: .4 }, act: 'hoche' }] }),
    repere('LIS LE PRIX AU KILO', { d: .15 }),
  ]);
}

/* ===== plans/09-piege-7.js ===== */
/* ===== PIÈGE 7 — LA CAISSE (scène 9, mots 992 à 1171, 351,44 à 405 s) ===== */
{
  V.keywords.push(993, 1001, 1009, 1013, 1018, 1024, 1026, 1028, 1033, 1041, 1050, 1061, 1071, 1072, 1085, 1099, 1117, 1133, 1159, 1171);
  const SC = 9, H = hud(7);
  const T = (x, y, txt, size, col, an = {}) => E(x, y, Tx(txt, size, col), an);
  // point de l'écran → coordonnées du personnage posé en X (hauteur h, décalage xl), pour main: / mainG:
  const vers = (X, h, sx, sy, xl = 0, s0 = SOL) => [Math.round(((sx - X) * 700) / h - xl), Math.round(((sy - s0) * 700) / h)];
  const EMP = { peau: '#FFCFB8', haut: VIOLET, bas: NUIT, cheveux: '#7A5CFF', coiffure: 'long' };   // l'employé du magasin

  /* ----- les produits de la caisse (génériques, sans marque) ----- */
  const ITEM = {
    gum: (x, y) => `<rect x="${x}" y="${y - 44}" width="56" height="44" rx="8" fill="${LIME}"/><rect x="${x}" y="${y - 31}" width="56" height="14" fill="${NUIT}"/>`,
    barre: (x, y) => `<rect x="${x - 4}" y="${y - 32}" width="64" height="32" rx="8" fill="${PAL.coral}"/><rect x="${x + 16}" y="${y - 32}" width="20" height="32" fill="${NUIT}"/>`,
    bonbon: (x, y) => `<path d="M${x} ${y - 38} l16 16 l-16 16 Z M${x + 56} ${y - 38} l-16 16 l16 16 Z" fill="${PAL.coral}"/><circle cx="${x + 28}" cy="${y - 22}" r="19" fill="${PAL.coral}"/><circle cx="${x + 22}" cy="${y - 28}" r="5" fill="#FFFFFF" opacity=".75"/>`,
    chips: (x, y) => `<path d="M${x + 4} ${y - 64} h48 l4 64 h-56 Z" fill="${VIOLET}"/><circle cx="${x + 28}" cy="${y - 28}" r="13" fill="${LIME}"/>`,
  };
  // présentoir de caisse : 4 tablettes de 3 produits ; n = nombre de produits encore en place (ils partent par le haut)
  const rack = (kind, n = 12) => {
    let s = `<rect x="40" y="456" width="160" height="24" rx="10" fill="${NUIT}"/><rect x="108" y="40" width="24" height="424" fill="${NUIT}"/>
      <rect x="24" y="0" width="192" height="62" rx="18" fill="${NUIT}"/><rect x="50" y="22" width="140" height="18" rx="9" fill="#FFFFFF" opacity=".5"/>`;
    for (let r = 0; r < 4; r++) {
      const y = 152 + r * 92;
      s += `<rect x="6" y="${y}" width="228" height="16" rx="8" fill="#7A5CFF"/>`;
      for (let c = 0; c < 3; c++) if (r * 3 + c >= 12 - n) s += ITEM[kind](22 + c * 70, y);
    }
    return svg(264, 240, 480, s);
  };
  const RY = SOL - 264, RG = 612, RD = 1308;                                   // les deux présentoirs de la file, vus de face
  const rackE = (x, kind, n, an = {}) => E(x, RY, rack(kind, n), { a: 'none', ...an });
  // un présentoir qui se vide par étapes : [[n], [n, mot, décalage], …]
  const etapes = (x, kind, st) => st.map(([n, w, d = 0], i) => E(x, RY, rack(kind, n), { a: 'none', ...(w != null ? { w, d } : {}), ...(st[i + 1] ? { hw: st[i + 1][1], hd: st[i + 1][2] || 0 } : {}) })).join('');
  const gum = w => svg(w, 300, 200, `<rect width="300" height="200" rx="30" fill="${LIME}"/><rect y="62" width="300" height="70" fill="${NUIT}"/><rect x="36" y="84" width="228" height="26" rx="13" fill="#FFFFFF" opacity=".85"/>`);
  const barre = w => svg(w, 300, 110, `<rect width="300" height="110" rx="22" fill="${PAL.coral}"/><rect x="86" width="92" height="110" fill="${NUIT}"/><rect x="100" y="42" width="64" height="26" rx="13" fill="#FFFFFF" opacity=".85"/>`);

  /* ----- le chariot vu de profil (coordonnées du personnage : origine à ses pieds, poignée vers (114, -304)) ----- */
  const CX0 = 150, CTOP = -292;
  const COURSES = [[8, 60, 96, VIOLET], [74, 52, 120, '#FF9DB5'], [132, 70, 84, LIME], [208, 56, 110, '#7A5CFF'], [30, 64, 70, PAL.coral, 100], [112, 84, 62, NUIT, 124], [200, 60, 76, VIOLET, 112], [60, 70, 50, LIME, 174]];
  const chariot = (items = COURSES) => {
    const W = 330, Hh = 190, x1 = CX0 + W, yb = CTOP + Hh;
    let fils = '';
    for (let i = 1; i < 6; i++) { const f = i / 6; fils += `<path d="M${CX0 + W * f} ${CTOP} L${CX0 + 22 + (W - 50) * f} ${yb}"/>`; }
    for (let j = 1; j < 3; j++) { const f = j / 3; fils += `<path d="M${CX0 + 22 * f} ${CTOP + Hh * f} H${x1 - 28 * f}"/>`; }
    const dedans = items.map(([fx, w, h, col, lift = 0]) => `<rect x="${CX0 + 26 + fx}" y="${yb - 5 - h - lift}" width="${w}" height="${h}" rx="9" fill="${col}"/><rect x="${CX0 + 26 + fx}" y="${yb - 5 - h * .62 - lift}" width="${w}" height="${h * .22}" fill="#FFFFFF" opacity=".55"/>`).join('');
    const panier = `M${CX0} ${CTOP} H${x1} L${x1 - 28} ${yb} H${CX0 + 22} Z`;
    return `<g>${dedans}<path d="${panier}" fill="rgba(255,255,255,.28)"/>
      <g stroke="${NUIT}" stroke-width="5" opacity=".42" fill="none">${fils}</g>
      <path d="${panier}" fill="none" stroke="${NUIT}" stroke-width="11" stroke-linejoin="round"/>
      <path d="M${CX0 + 22} ${yb} L${CX0 + 16} -58 H${x1 - 44}" fill="none" stroke="${NUIT}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M132 -302 L${CX0} ${CTOP}" stroke="${NUIT}" stroke-width="11" stroke-linecap="round"/>
      <path d="M94 -302 H134" stroke="${VIOLET}" stroke-width="18" stroke-linecap="round"/>
      <circle cx="${CX0 + 36}" cy="-28" r="26" fill="${NUIT}"/><circle cx="${CX0 + 36}" cy="-28" r="9" fill="#FFFFFF"/>
      <circle cx="${x1 - 62}" cy="-28" r="26" fill="${NUIT}"/><circle cx="${x1 - 62}" cy="-28" r="9" fill="#FFFFFF"/></g>`;
  };
  const brasFixe = (sx, sy, tx, ty, cote, man, peau) => {
    const B1 = 92, B2 = 88, dx = tx - sx, dy = ty - sy, d = Math.min(Math.hypot(dx, dy), B1 + B2 - 1);
    const a = Math.acos((B1 * B1 + d * d - B2 * B2) / (2 * B1 * d)), th1 = Math.atan2(dx, dy) - a * cote;
    const ex = sx + B1 * Math.sin(th1), ey = sy + B1 * Math.cos(th1), th2 = Math.atan2(tx - ex, ty - ey);
    const q = l => `${(ex + l * Math.sin(th2)).toFixed(1)} ${(ey + l * Math.cos(th2)).toFixed(1)}`, m = q(B2 + 12).split(' ');
    return `<path d="M${sx} ${sy} L${ex.toFixed(1)} ${ey.toFixed(1)} L${q(B2 - 22)}" stroke="${man}" stroke-width="40" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M${q(B2 - 20)} L${q(B2)}" stroke="${peau}" stroke-width="34" stroke-linecap="round" fill="none"/><circle cx="${m[0]}" cy="${m[1]}" r="23" fill="${peau}"/>`;
  };
  // POUSSE : il pousse le chariot, les deux mains sur la poignée (bras fixes) ; AVEC : le chariot est devant lui, bras libres
  const POUSSE = (o, items) => O.acteur(o)
    .replace(/(<path class="[bp][GD]" d="")/g, '$1 style="display:none"')
    .replace(/<g class="m([GD])">/g, '<g class="m$1" style="display:none">')
    .replace('<g class="tout">', '<g class="tout">' + chariot(items) + brasFixe(-56, -386, 96, -310, -1, o.haut, o.peau))
    .replace(/<\/g>\s*<\/g>\s*<\/svg>\s*$/, '</g>' + brasFixe(56, -386, 116, -310, 1, o.haut, o.peau) + '</g></svg>');
  const AVEC = (o, items) => O.acteur(o).replace('<g class="tout">', '<g class="tout">' + chariot(items));
  const PX = (x, h, html) => E(x, SOL - h * 0.443, html, { a: 'none', cut: false });

  /* ----- le chariot vu de face : le héros est derrière, les mains sur la barre ----- */
  const chariotFace = () => svg(400, 360, 300, `
    <rect x="130" y="-34" width="50" height="90" rx="8" fill="${VIOLET}"/><rect x="184" y="-58" width="48" height="110" rx="8" fill="${LIME}"/>
    <path d="M24 40 H336 L304 220 H56 Z" fill="#FFFFFF" opacity=".82"/>
    <rect x="62" y="96" width="70" height="118" rx="8" fill="#7A5CFF"/><rect x="138" y="70" width="64" height="144" rx="8" fill="${PAL.coral}" opacity=".9"/><rect x="208" y="110" width="84" height="104" rx="8" fill="${LIME}"/><rect x="208" y="140" width="84" height="22" fill="${NUIT}" opacity=".6"/>
    <g stroke="${NUIT}" stroke-width="5" opacity=".4" fill="none"><path d="M76 40 L98 220 M128 40 L139 220 M180 40 V220 M232 40 L221 220 M284 40 L262 220 M35 100 H325 M45 160 H315"/></g>
    <path d="M24 40 H336 L304 220 H56 Z" fill="none" stroke="${NUIT}" stroke-width="11" stroke-linejoin="round"/>
    <path d="M86 220 L80 262 M274 220 L280 262" stroke="${NUIT}" stroke-width="11" stroke-linecap="round"/>
    <circle cx="80" cy="276" r="22" fill="${NUIT}"/><circle cx="80" cy="276" r="8" fill="#FFFFFF"/><circle cx="280" cy="276" r="22" fill="${NUIT}"/><circle cx="280" cy="276" r="8" fill="#FFFFFF"/>
    <rect x="8" y="10" width="344" height="24" rx="12" fill="${VIOLET}"/>`);
  const cartF = (an = {}) => E(960, 684, chariotFace(), { a: 'none', ...an });
  const HC = { main: [103, -330], mainG: [-103, -330] };                         // les deux mains sur la barre
  const GA = [-218, -239], DR = [218, -239];                                   // la main vers le présentoir de gauche, de droite
  const hero = k => P(960, 680, { ...HERO, k });

  /* ----- décors ----- */
  // le tapis de caisse, de profil (haut du tapis à y = 650 quand il est posé en y = 750)
  const tapis = (w, label = '') => `<svg width="${w}" height="200" viewBox="0 0 ${w} 200" style="overflow:visible"><rect y="18" width="${w}" height="182" rx="22" fill="${PAL.navy}"/><rect width="${w}" height="42" rx="16" fill="#7A5CFF"/>
    <g fill="#FFFFFF" opacity=".28">${[...Array(Math.floor(w / 90))].map((_, i) => `<rect x="${30 + i * 90}" y="12" width="46" height="18" rx="9"/>`).join('')}</g>
    ${label ? `<text x="${w / 2}" y="140" text-anchor="middle" font-size="70" fill="#FFFFFF" opacity=".9">${label}</text>` : ''}</svg>`;
  const liste = () => `<svg width="420" height="500" viewBox="0 0 420 500" style="overflow:visible"><rect width="420" height="500" rx="24" fill="#FFFFFF"/><rect width="420" height="96" rx="24" fill="${PAL.navy}"/><rect y="60" width="420" height="36" fill="${PAL.navy}"/>
    <text x="210" y="70" text-anchor="middle" font-size="62" fill="#FFFFFF">MA LISTE</text>
    ${[0, 1, 2, 3].map(i => `<rect x="44" y="${136 + i * 86}" width="52" height="52" rx="12" fill="none" stroke="${PAL.navy}" stroke-width="8" opacity=".5"/><rect x="124" y="${152 + i * 86}" width="${[230, 180, 250, 150][i]}" height="20" rx="10" fill="${PAL.navy}" opacity=".35"/>
      <path d="M50 ${160 + i * 86} l18 20 l34 -42" fill="none" stroke="${PAL.coral}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" ${draw({ w: 1003, d: i * .16, dur: .25 })}/>`).join('')}</svg>`;
  const lien = w => svg(w, 420, 220, `<rect x="20" y="40" width="220" height="140" rx="70" fill="none" stroke="${LIME}" stroke-width="36"/><rect x="180" y="40" width="220" height="140" rx="70" fill="none" stroke="#FFFFFF" stroke-width="36"/><path d="M180 110 a70 70 0 0 1 28 -56" fill="none" stroke="${LIME}" stroke-width="36"/>`);
  const balance = w => svg(w, 560, 480, `<rect x="190" y="446" width="180" height="34" rx="14" fill="${PAL.navy}"/><rect x="268" y="100" width="24" height="356" fill="${PAL.navy}"/><rect x="40" y="94" width="480" height="24" rx="12" fill="${PAL.navy}"/><circle cx="280" cy="106" r="28" fill="${PAL.coral}"/>
    <g stroke="${PAL.navy}" stroke-width="7" fill="none"><path d="M70 112 L14 300 M70 112 L126 300 M490 112 L434 300 M490 112 L546 300"/></g>
    <path d="M0 300 H140 Q70 362 0 300 Z M420 300 H560 Q490 362 420 300 Z" fill="${VIOLET}"/>
    <rect x="40" y="258" width="60" height="42" rx="8" fill="${LIME}"/><rect x="40" y="272" width="60" height="13" fill="${NUIT}"/>`);

  carton(992, SC, 7, 'LA CAISSE', 'yellow');

  /* « Tu as fini. Tu es dans la file, » : il arrive en poussant son chariot plein, derrière un autre client */
  S(994, SC, 'cream', [
    H, sol('cream'),
    P(1660, 560, { ...CAISSIERE, dir: -.5, k: [{ d: 0, p: 'tendG', o: { bc: .7 } }, { d: .8, p: 'debout', dir: -.5 }, { w: 999, p: 'regardeG', act: 'hoche' }] }),
    E(1560, 750, tapis(620, 'CAISSE'), { a: 'none' }),
    P(1130, 560, { ...CL1, dir: 1, k: [{ d: 0, p: 'tend', o: { gx: 7 } }, { d: .8, p: 'debout', dir: 1 }, { w: 999, d: .2, p: 'regardeG', dir: 0 }] }),
    PX(400, 560, POUSSE({ ...HERO, h: 560, x: -760, dir: 1, k: [{ d: 0, x: 0, dur: 1.25 }, { w: 999, p: 'debout', o: { bc: .9, sl: 4 }, dir: 1 }] })),
    T(700, 205, 'DANS LA FILE', 150, PAL.navy, { a: 'down', w: 997, dist: 200, sfx: 'pop' }),
  ]);
  /* « ta liste est bouclée, tu as bien résisté. » : il relit sa liste, toute cochée, et il est fier de lui */
  S(1002, SC, 'green', [
    H, sol('green'),
    P(520, 640, { ...HERO, tient: '-:feuille', k: [{ d: 0, p: 'pencheG', o: { pen: -6, gx: -7, gy: 4, aG: 62, fG: 62 } }, { w: 1005, p: 'fier', act: 'hoche' }, { w: 1008, p: 'joie', act: 'saut' }] }),
    E(1300, 570, liste(), { a: 'right', dist: 700, sfx: 'whoosh', rot: 3 }),
    E(1330, 640, O.stamp('BOUCLÉE', { w: 430, fs: 140, h: 230, col: PAL.coral }), { a: 'stamp', w: 1005, rot: -9, sfx: 'stamp' }),
    T(1300, 215, 'BIEN RÉSISTÉ', 130, '#FFFFFF', { a: 'down', w: 1008, dist: 200, sfx: 'pop' }),
  ]);
  /* « À gauche, des chewing-gums. » : vu de face, derrière son chariot ; le présentoir glisse à sa gauche */
  S(1010, SC, 'yellow', [
    H, sol('yellow'),
    rackE(RG, 'gum', 12, { a: 'left', d: .1, dist: 800, sfx: 'whoosh' }),
    hero([{ d: 0, p: 'debout', ...HC }, { w: 1011, p: 'regardeG', ...HC, o: { sl: 9, bo: .3 } }]),
    cartF(),
    T(290, 190, 'À GAUCHE', 140, PAL.navy, { a: 'down', d: .05, dist: 200 }),
    T(290, 305, 'CHEWING-GUMS', 70, PAL.coral, { a: 'up', w: 1012, dist: 160 }),
  ]);
  /* « À droite, des barres chocolatées. » : l'autre présentoir arrive à sa droite, il tourne la tête */
  S(1014, SC, 'cream', [
    H, sol('cream'),
    rackE(RG, 'gum', 12), rackE(RD, 'barre', 12, { a: 'right', d: .1, dist: 800, sfx: 'whoosh' }),
    hero([{ d: 0, p: 'regardeG', ...HC }, { w: 1015, p: 'regarde', ...HC, o: { sl: 9 } }, { w: 1017, p: 'regarde', ...HC, o: { sl: 10, bo: .5, bc: .8, eo: 1.2 } }]),
    cartF(),
    T(1640, 190, 'À DROITE', 140, PAL.navy, { a: 'down', d: .05, dist: 200 }),
    T(1640, 305, 'BARRES CHOCOLATÉES', 52, PAL.coral, { a: 'up', w: 1016, dist: 160 }),
  ]);
  /* « Pile à hauteur de ta main. » : ses deux mains quittent la barre et arrivent pile sur les produits */
  S(1019, SC, 'green', [
    H, sol('green'),
    rackE(RG, 'gum', 12), rackE(RD, 'barre', 12),
    E(960, 610, O.line('M10,10 H1110', { w: 1120, vw: 1120, vh: 20, col: LIME, sw: 10, draw: { d: .2, dur: .5 } }), { a: 'none', cut: false }),
    hero([{ d: 0, p: 'debout', ...HC }, { d: .25, p: 'debout', mainG: GA, main: DR, o: { eo: 1.25, sl: 9, bo: .4 } }]),
    cartF(),
    T(960, 176, 'À HAUTEUR DE TA MAIN', 100, '#FFFFFF', { a: 'down', d: .05, dist: 200, sfx: 'pop' }),
  ]);
  /* « 1 euro, 2 euros. » : les deux petits prix tombent, il regarde l'un, puis l'autre, tenté */
  S(1025, SC, 'yellow', [
    H, sol('yellow'),
    rackE(RG, 'gum', 12), rackE(RD, 'barre', 12),
    hero([{ d: 0, p: 'regardeG', ...HC, o: { sl: 8 } }, { w: 1027, p: 'regarde', ...HC, o: { sl: 8 } }, { w: 1028, d: .25, p: 'pense', o: { bc: .6 } }]),
    cartF(),
    E(360, 300, O.tag('1 €', { w: 380, fs: 170 }), { a: 'pop', d: .1, rot: -7, sfx: 'pop' }),
    E(1570, 300, O.tag('2 €', { w: 380, fs: 170 }), { a: 'pop', w: 1027, rot: 6, sfx: 'pop' }),
  ]);
  /* « À côté de tes 80 euros de courses, ça ne pèse rien. » : la barre dans la main, le chariot plein devant lui : il hausse les épaules */
  S(1029, SC, 'cream', [
    H, sol('cream'),
    PX(500, 620, AVEC({ ...HERO, h: 620, dir: .6, k: [{ d: 0, main: [150, -440], mainG: [100, -306], o: { gx: 6, gy: -5, sl: 6 } }, { w: 1033, main: [150, -440], mainG: [100, -306], o: { gx: 8, gy: 7, sl: 2 } }, { w: 1037, d: .1, p: 'hausse', o: { gx: 0 }, dir: 0 }, { w: 1039, d: .1, p: 'hausse', o: { gx: 0, bc: .7 }, act: 'hoche' }] })),
    E(645, 438, barre(110), { a: 'none', rot: -24, m: [{ w: 1037, dx: 150, dy: 150, r: 50, dur: .35, e: 'inOut', sfx: 'thud' }] }),
    E(1420, 520, O.tag('80 €', { w: 460, fs: 150, sub: 'DE COURSES' }), { a: 'right', w: 1033, dist: 700, rot: 4, sfx: 'pop' }),
    T(1250, 215, 'ÇA NE PÈSE RIEN', 130, PAL.coral, { a: 'down', w: 1037, dist: 200, sfx: 'stamp' }),
  ]);
  /* « Hop, sur le tapis. » : il pose la barre sur le tapis, elle part avec le reste */
  S(1041, SC, 'green', [
    H, sol('green'),
    E(1330, 750, tapis(1180), { a: 'none' }),
    E(1560, 596, O.rect(120, 110, VIOLET, 12), { a: 'none', m: [{ d: .8, dx: 260, dur: .62, e: 'lin' }] }),
    E(1700, 606, O.rect(96, 90, LIME, 12), { a: 'none', m: [{ d: .8, dx: 260, dur: .62, e: 'lin' }] }),
    P(430, 640, { ...HERO, dir: .6, k: [{ d: 0, main: [170, -335], o: { bc: .8, gx: 7 } }, { d: .3, main: [236, -262], o: { bc: .8, gx: 8, gy: 4, pen: 9 } }, { d: .75, p: 'fier', dir: 0 }] }),
    E(598, 520, barre(120), { a: 'none', rot: -10, m: [{ d: .3, dx: 322, dy: 113, r: 10, dur: .3, e: 'inOut', sfx: 'thud', so: .26 }, { d: .8, dx: 582, dy: 113, r: 10, dur: .62, e: 'lin' }] }),
    T(1300, 300, 'HOP', 280, LIME, { a: 'stamp', d: .28, rot: -6, sfx: 'pop' }),
    T(1300, 500, 'SUR LE TAPIS', 110, '#FFFFFF', { a: 'up', w: 1042, dist: 200 }),
  ]);
  /* « Et quand on retire tout ça ? » : les deux présentoirs s'en vont, il reste seul avec son chariot */
  S(1045, SC, 'yellow', [
    H, sol('yellow'),
    rackE(RG, 'gum', 12, { m: [{ w: 1048, dx: -1000, r: -8, dur: .5, e: 'inOut', sfx: 'whoosh' }] }), rackE(RD, 'barre', 12, { m: [{ w: 1048, d: .08, dx: 1000, r: 8, dur: .5, e: 'inOut' }] }),
    hero([{ d: 0, p: 'pense', o: { gx: -6 } }, { w: 1048, d: .1, p: 'surpris', act: 'sursaut' }, { w: 1050, p: 'hausse', o: { gx: 0 } }]),
    cartF(),
    T(960, 176, 'ON RETIRE TOUT ÇA ?', 100, PAL.navy, { a: 'down', d: .05, dist: 200, sfx: 'pop' }),
  ]);
  /* « Des supermarchés britanniques ont enlevé bonbons et chips de leurs caisses. » : l'employé vide les deux présentoirs */
  S(1051, SC, 'cream', [
    H, sol('cream'),
    etapes(560, 'bonbon', [[12], [6, 1055, .2], [0, 1056, .25]]),
    etapes(1140, 'chips', [[12], [6, 1058, .2], [0, 1059, .35]]),
    E(1660, 750, tapis(420, 'CAISSE'), { a: 'none' }),
    P(850, 600, { ...EMP, k: [{ d: 0, p: 'debout' }, { d: .5, p: 'regardeG', o: { sl: 6 } }, { w: 1055, mainG: [-230, -330], act: 'tap', dir: -.5 }, { w: 1056, d: .05, mainG: [-230, -250], dir: -.5 }, { w: 1058, p: 'debout', main: [230, -330], dir: .5 }, { w: 1059, d: .15, main: [230, -250], dir: .5 }, { w: 1060, d: .35, p: 'fier', dir: 0 }] }),
    T(960, 200, 'SUPERMARCHÉS BRITANNIQUES', 96, PAL.navy, { a: 'down', d: .05, dist: 200, hw: 1055 }),
    T(560, 250, 'BONBONS', 110, PAL.coral, { a: 'pop', w: 1055, d: .1, sfx: 'swish' }),
    T(1140, 250, 'CHIPS', 110, PAL.coral, { a: 'pop', w: 1058, sfx: 'swish' }),
  ]);
  /* « Des chercheurs ont suivi les achats. » : elle note, il épluche le ticket */
  S(1062, SC, 'green', [
    H, sol('green'),
    P(400, 600, { ...CH1, tient: 'stylo:feuille', k: [{ d: 0, p: 'regarde' }, { w: 1064, p: 'ecrit', trace: [-60, -330, 10, -330, 1] }] }),
    P(830, 600, { ...CH3, dir: .5, k: [{ d: 0, p: 'penche', o: { gy: -3 } }, { w: 1065, p: 'montre', o: { gx: 7 } }, { w: 1067, p: 'montre', o: { gx: 7 }, act: 'hoche' }] }),
    E(1300, 560, O.receipt({ w: 330 }), { a: 'down', d: .1, dist: 700, rot: 3, sfx: 'whoosh', loop: 'float', amp: 8, per: 1.6 }),
    T(1210, 215, 'ONT SUIVI LES ACHATS', 110, '#FFFFFF', { a: 'down', w: 1064, dist: 200 }),
  ]);
  /* « Résultat, publié en 2018 : » */
  S(1068, SC, 'yellow', [
    H, sol('yellow'),
    T(960, 185, 'RÉSULTAT', 100, PAL.coral, { a: 'down', d: .05, dist: 160, sfx: 'pop' }),
    E(960, 440, Tx(cnt({ from: 2000, to: 2018, w: 1069, d: .05, dur: .5, sfx: 'tick' }), 340, PAL.navy), { a: 'pop', w: 1069 }),
    P(330, 600, { ...CH1, x: -460, k: [{ d: 0, x: 0, dur: .6 }, { w: 1069, p: 'montre', o: { gy: -5 }, dir: 0 }, { w: 1071, p: 'leve', dir: 0 }] }),
    P(1590, 600, { ...CH3, x: 460, k: [{ d: .08, x: 0, dur: .6 }, { w: 1070, p: 'montreG', o: { gy: -5 }, dir: 0 }, { w: 1071, d: .2, p: 'fier', act: 'hoche' }] }),
  ]);
  /* « 17 % d'achats en moins pour ces produits, tout de suite. » : un client passe devant le présentoir vide, sans rien prendre */
  S(1072, SC, 'cream', [
    H, sol('cream'),
    rackE(250, 'bonbon', 0), rackE(980, 'chips', 0),
    PX(480, 560, POUSSE({ ...CL1, h: 560, x: -520, dir: 1, k: [{ d: 0, x: -50, dur: 1.1 }, { d: 1.2, p: 'regarde', o: { gy: -4, sl: 8 }, dir: 1 }, { w: 1077, p: 'hausse', dir: 1 }, { w: 1080, x: 330, dur: .9 }] }, COURSES.slice(0, 4))),
    E(1500, 320, Tx(cnt({ from: 0, to: 17, d: .1, dur: .55, pre: '−', suf: ' %', sfx: 'tick' }), 290, PAL.coral), { a: 'pop', d: .05 }),
    T(1500, 520, "D'ACHATS EN MOINS", 90, PAL.navy, { a: 'up', w: 1074, dist: 200 }),
    E(1500, 700, O.stamp('TOUT DE SUITE', { w: 600, fs: 104, h: 190, col: PAL.navy }), { a: 'stamp', w: 1080, rot: -4, sfx: 'stamp' }),
  ]);
  /* « Et encore 15 % un an plus tard. » */
  S(1083, SC, 'green', [
    H, sol('green'),
    P(360, 620, { ...CH3, k: [{ d: 0, p: 'montre', o: { gx: 7 } }, { w: 1087, p: 'leve', o: { gx: 7 } }, { w: 1089, p: 'fier', act: 'hoche' }] }),
    E(1000, 330, Tx(cnt({ from: 17, to: 15, w: 1085, d: -.2, dur: .4, pre: '−', suf: ' %', sfx: 'tick' }), 290, '#FFFFFF'), { a: 'pop', d: .05 }),
    E(1600, 430, O.calendar('+1 AN', { w: 320, fs: 120 }), { a: 'drop', w: 1087, rot: 5, sfx: 'thud' }),
    T(1080, 690, 'UN AN PLUS TARD', 120, LIME, { a: 'up', w: 1087, d: .12, dist: 200 }),
  ]);
  /* « C'est une étude d'observation : » : elle observe à la loupe, sans rien toucher */
  S(1091, SC, 'yellow', [
    H, sol('yellow'),
    E(1150, 560, O.receipt({ w: 290 }), { a: 'none', rot: 4 }),
    P(700, 640, { ...CH1, dir: .5, k: [{ d: 0, p: 'penche', main: [223, -289], o: { gx: 9, gy: 2, eo: 1.2, sl: 8 } }, { w: 1093, p: 'penche', main: [245, -300], o: { gx: 9, gy: 3, eo: .8, sl: -2 } }] }),
    E(1040, 470, `<div style="transform:scaleX(-1)">${O.magnifier({ w: 300, ring: PAL.navy })}</div>`, { a: 'pop', d: .08, sfx: 'pop', m: [{ w: 1093, dx: 24, dy: -12, dur: .4 }] }),
    T(960, 205, "ÉTUDE D'OBSERVATION", 120, PAL.navy, { a: 'down', d: .05, dist: 200 }),
  ]);
  /* « un lien, pas une preuve absolue. » */
  S(1095, SC, 'green', [
    H, sol('green'),
    P(440, 620, { ...CH1, k: [{ d: 0, p: 'montre', o: { gx: 6 } }, { w: 1097, p: 'croise', act: 'non' }, { w: 1099, d: .2, p: 'hausse' }] }),
    E(1220, 440, lien(430), { a: 'pop', d: .08, sfx: 'pop', loop: 'swing', amp: 3, per: 1.4 }),
    T(1220, 225, 'UN LIEN', 150, '#FFFFFF', { a: 'down', d: .05, dist: 200 }),
    E(1240, 690, O.stamp('PAS UNE PREUVE', { w: 700, fs: 100, h: 180, col: PAL.coral }), { a: 'stamp', w: 1097, rot: -5, sfx: 'stamp' }),
  ]);
  /* « Mais l'idée tient : ce que tu achètes à la caisse dépend de ce qu'on y a posé. » : il prend ce qui est là ; l'employé regarnit l'autre côté */
  S(1101, SC, 'cream', [
    H, sol('cream'),
    etapes(RG, 'gum', [[0], [6, 1113, .3], [12, 1116, 0]]),
    etapes(RD, 'barre', [[12], [11, 1107, .22]]),
    P(330, 560, { ...EMP, x: -640, dir: 1, k: [{ w: 1111, d: -.25, x: 0, dur: .6 }, { w: 1113, d: .1, main: vers(330, 560, 492, 520), act: 'tap', dir: .6 }, { w: 1116, d: -.15, main: vers(330, 560, 492, 640), act: 'tap', dir: .6 }, { w: 1117, d: .15, p: 'fier', dir: 0 }] }),
    hero([{ d: 0, p: 'debout', ...HC, o: { bc: .7 }, act: 'hoche' }, { w: 1104, p: 'regarde', ...HC, o: { sl: 7 } }, { w: 1107, p: 'regarde', mainG: HC.mainG, main: DR, o: { bc: .8 } }, { w: 1108, d: .15, p: 'debout', ...HC, o: { bc: .9 } }, { w: 1113, p: 'regardeG', ...HC, o: { sl: 10, bo: .3 } }]),
    cartF(),
    E(1178, 600, barre(90), { a: 'none', w: 1107, d: .22, m: [{ w: 1108, d: .15, dx: -150, dy: -70, r: -12, dur: .35 }] }),
    T(960, 176, "L'IDÉE TIENT", 100, PAL.navy, { a: 'stamp', d: .02, sfx: 'stamp', hw: 1104 }),
    T(960, 176, 'CE QUE TU ACHÈTES', 100, PAL.navy, { a: 'down', w: 1104, dist: 200, hw: 1113 }),
    T(960, 176, "CE QU'ON Y A POSÉ", 100, PAL.coral, { a: 'up', w: 1113, dist: 200, sfx: 'pop' }),
  ]);
  /* « Et ce n'est pas un hasard si ces produits sont si petits et si peu chers. » : gros plan, il examine le petit paquet au bout de ses doigts */
  S(1118, SC, 'yellow', [
    H,
    P(470, 1100, { ...HERO, k: [{ d: 0, main: [150, -470], o: { gx: 5, gy: -5, sl: 6 } }, { w: 1123, main: [150, -470], o: { gx: 6, gy: -5, eo: .65, sl: -3, sa: 4, pen: 5, tete: 5 } }, { w: 1128, main: [150, -470], o: { gx: 6, gy: -5, eo: 1.2, sl: 9, bo: .3 } }, { w: 1131, main: [150, -470], o: { gx: 0, gy: 0, bc: .8, sl: 5 }, act: 'hoche' }] }, 1200),
    E(716, 420, gum(96), { a: 'none', rot: -10 }),
    T(1320, 210, 'PAS UN HASARD', 120, PAL.navy, { a: 'down', w: 1121, dist: 200 }),
    E(1250, 440, gum(320), { a: 'pop', d: .12, rot: -5, sfx: 'pop', m: [{ w: 1128, s: .42, r: 4, dur: .4, sfx: 'swish' }] }),
    T(1320, 640, 'SI PETITS', 150, PAL.coral, { a: 'stamp', w: 1128, d: .1, sfx: 'stamp' }),
    E(1560, 440, O.coin('€', { w: 130, small: '' }), { a: 'drop', w: 1131, sfx: 'thud' }),
    T(1320, 790, 'SI PEU CHERS', 130, PAL.navy, { a: 'up', w: 1131, d: .1, dist: 200 }),
  ]);
  /* « Une explication avancée : » */
  S(1134, SC, 'green', [
    H, sol('green'),
    P(520, 640, { ...CH2, k: [{ d: 0, p: 'pense' }, { d: .35, p: 'leve', o: { bc: .4, bo: .3 }, dir: 0 }] }),
    E(1200, 520, O.bulb({ w: 230 }), { a: 'pop', d: .35, sfx: 'pop', loop: 'pulse', amp: .05, per: .9 }),
    T(1200, 215, 'UNE EXPLICATION', 120, '#FFFFFF', { a: 'down', d: .05, dist: 200 }),
  ]);
  /* « un petit achat, tu ne le pèses pas vraiment. » : la balance est là, il regarde ailleurs */
  S(1137, SC, 'cream', [
    H, sol('cream'),
    P(500, 620, { ...HERO, k: [{ d: 0, p: 'regarde', o: { bc: .5 } }, { w: 1140, p: 'regardeG', o: { bc: .6, eo: .7 } }, { w: 1143, p: 'hausse', o: { gx: -6 }, act: 'non' }] }),
    E(1280, 550, balance(480), { a: 'up', d: .08, dist: 300, sfx: 'pop' }),
    E(1280, 520, O.cross({ w: 360, sw: 40, draw: { w: 1143, sfx: 'buzz' } }), { a: 'none', w: 1143 }),
    T(1280, 215, 'UN PETIT ACHAT', 120, PAL.coral, { a: 'down', d: .05, dist: 200 }),
    T(1280, 812, 'TU NE LE PÈSES PAS', 96, PAL.navy, { a: 'up', w: 1140, dist: 160 }),
  ]);
  /* « Tu ne te demandes pas si tu en as besoin. Tu tends la main. » : la question se barre toute seule, la main part vers le présentoir */
  S(1146, SC, 'yellow', [
    H, sol('yellow'),
    rackE(RG, 'gum', 12), rackE(RD, 'barre', 12),
    hero([{ d: 0, p: 'debout', ...HC, o: { gx: 5, gy: -5, sl: 6 } }, { w: 1150, p: 'debout', ...HC, act: 'non' }, { w: 1156, p: 'regardeG', main: HC.main, mainG: GA, o: { bo: .35, sl: 9, bc: .8 } }]),
    cartF(),
    E(1560, 250, `<div style="transform:scaleX(-1)">${O.bubble({ w: 380, fill: '#FFFFFF' })}</div>`, { a: 'pop', d: .1, sfx: 'pop' }),
    T(1560, 222, 'BESOIN ?', 84, PAL.navy, { a: 'pop', d: .22 }),
    E(1560, 222, O.cross({ w: 190, sw: 30, draw: { w: 1150, sfx: 'buzz' } }), { a: 'none', w: 1150, cut: false }),
    T(410, 190, 'TU TENDS LA MAIN', 90, PAL.coral, { a: 'down', w: 1156, dist: 200, sfx: 'pop' }),
  ]);
  /* « Le repère : dans la file, garde les deux mains sur le chariot. » : ses mains reviennent sur la barre et n'en bougent plus */
  S(1160, SC, 'green', [
    H, sol('green'),
    rackE(RG, 'gum', 12), rackE(RD, 'barre', 12),
    hero([{ d: 0, p: 'debout', mainG: GA, main: DR, o: { sl: 8, eo: 1.2 } }, { w: 1165, p: 'debout', ...HC, o: { bc: .4, sa: -3 } }, { w: 1168, p: 'debout', ...HC, o: { bc: 1, bo: .4 }, act: 'hoche' }]),
    cartF({ m: [{ w: 1165, d: .12, s: 1.07, dur: .14, sfx: 'click' }, { w: 1165, d: .26, s: 1, dur: .22 }] }),
    T(960, 176, 'LE REPÈRE', 100, LIME, { a: 'stamp', d: .02, sfx: 'stamp', hw: 1163 }),
    T(960, 176, 'DANS LA FILE', 100, '#FFFFFF', { a: 'down', w: 1163, dist: 200 }),
    repere('LES DEUX MAINS SUR LE CHARIOT', { w: 1165 }),
  ]);
}

/* ===== plans/10-piege-8.js ===== */
/* ===== PIÈGE 8 — LA CARTE DE FIDÉLITÉ (scène 10, mots 1172 à 1349, 407,64 à 466,4 s) ===== */
{
  V.keywords.push(1173, 1181, 1187, 1195, 1198, 1203, 1210, 1216, 1218, 1227, 1235, 1237, 1249, 1264, 1277, 1286, 1297, 1316, 1324, 1344);
  const SC = 10, H = hud(8);
  const T = (x, y, txt, size, col, an = {}) => E(x, y, Tx(txt, size, col), an);
  const vers = (X, h, sx, sy, xl = 0, s0 = SOL) => [Math.round(((sx - X) * 700) / h - xl), Math.round(((sy - s0) * 700) / h)];

  /* ----- la carte à tampons (générique) : n cases sur deux rangées, `filled` déjà tamponnées ----- */
  const pos = (n, i) => { const cols = n / 2; return [100 + (i % cols) * (600 / (cols - 1)), 240 + Math.floor(i / cols) * 150]; };
  const coche = (cx, cy, col = PAL.coral, ink = '#FFFFFF') => `<circle cx="${cx}" cy="${cy}" r="52" fill="${col}"/><path d="M${cx - 24} ${cy + 2} l17 17 l31 -36" fill="none" stroke="${ink}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`;
  const carteT = (n, filled, o = {}) => {
    const { w = 760, label = 'FIDÉLITÉ', vides = true } = o;
    let c = '';
    for (let i = 0; i < n; i++) { const [cx, cy] = pos(n, i); c += i < filled ? coche(cx, cy) : vides ? `<circle cx="${cx}" cy="${cy}" r="48" fill="rgba(42,30,140,.07)" stroke="${PAL.navy}" stroke-width="8" opacity=".45" stroke-dasharray="14 12"/>` : ''; }
    return svg(w, 800, 500, `<rect width="800" height="500" rx="40" fill="#FFFFFF" stroke="${VIOLET}" stroke-width="8"/><path d="M0 40 a40 40 0 0 1 40 -40 H760 a40 40 0 0 1 40 40 V130 H0 Z" fill="${PAL.navy}"/>
      <text x="400" y="98" text-anchor="middle" font-size="84" fill="#FFFFFF">${label}</text>${c}`);
  };
  // centre à l'écran de la case i d'une carte de largeur w posée en (X, Y)
  const cell = (n, i, X, Y, w) => { const [cx, cy] = pos(n, i), k = w / 800; return [X - w / 2 + cx * k, Y - w * .3125 + cy * k]; };
  // une marque posée sur la case i : tampon rose coché, ou pastille citron vert numérotée (un achat à faire)
  const marque = (w, txt) => svg((104 * w) / 800, 104, 104, txt == null ? coche(52, 52) : `<circle cx="52" cy="52" r="50" fill="${LIME}" stroke="${PAL.navy}" stroke-width="5"/><text x="52" y="78" text-anchor="middle" font-size="72" fill="${PAL.navy}">${txt}</text>`);
  const M = (n, i, X, Y, w, an = {}, txt) => E(...cell(n, i, X, Y, w), marque(w, txt), { a: 'stamp', cut: false, ...an });
  const tampon = w => svg(w, 260, 360, `<rect x="92" y="0" width="76" height="210" rx="38" fill="${NUIT}"/><rect x="60" y="190" width="140" height="70" rx="16" fill="${NUIT}"/><path d="M20,250 H240 L260,330 H0 Z" fill="${PAL.coral}"/><rect x="0" y="322" width="260" height="38" rx="10" fill="#D92C5F"/>`);
  const voiture = w => svg(w, 640, 320, `<path d="M40,240 V170 Q50,140 110,130 L190,40 Q205,20 240,20 H420 Q450,20 470,42 L540,130 Q610,140 610,180 V240 Z" fill="${PAL.coral}"/>
    <path d="M224,60 H310 V130 H164 Z M340,60 H410 L474,130 H340 Z" fill="#FFFFFF"/><circle cx="170" cy="250" r="62" fill="${NUIT}"/><circle cx="170" cy="250" r="24" fill="#FFFFFF"/><circle cx="480" cy="250" r="62" fill="${NUIT}"/><circle cx="480" cy="250" r="24" fill="#FFFFFF"/>`);
  // portique de lavage : deux montants, une poutre, des rouleaux et des jets
  const portique = w => svg(w, 680, 520, `<rect x="0" y="40" width="54" height="480" rx="14" fill="${VIOLET}"/><rect x="626" y="40" width="54" height="480" rx="14" fill="${VIOLET}"/><rect x="0" y="0" width="680" height="76" rx="22" fill="${NUIT}"/>
    <g fill="#BDAEFF">${[150, 250, 350, 450].map(y => `<ellipse cx="78" cy="${y}" rx="34" ry="46"/><ellipse cx="602" cy="${y}" rx="34" ry="46"/>`).join('')}</g>
    <g stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" opacity=".8"><path d="M200 96 v40 M280 110 v46 M360 96 v40 M440 110 v46 M520 96 v40 M240 180 v30 M400 176 v30 M480 200 v30"/></g>`);
  const drapeau = w => { let sq = ''; for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) sq += `<rect x="${40 + c * 60}" y="${10 + r * 50}" width="60" height="50" fill="${(r + c) % 2 ? NUIT : '#FFFFFF'}"/>`; return svg(w, 300, 520, `<rect x="16" y="0" width="24" height="520" rx="12" fill="${NUIT}"/>${sq}<rect x="40" y="10" width="240" height="200" fill="none" stroke="${NUIT}" stroke-width="6"/>`); };
  const cadeau = w => svg(w, 460, 460, `<path d="M230,110 C150,10 60,60 120,110 Z M230,110 C310,10 400,60 340,110 Z" fill="${LIME}"/><rect x="20" y="110" width="420" height="100" rx="14" fill="${PAL.coral}"/><rect x="50" y="210" width="360" height="250" rx="10" fill="${PAL.coral}"/>
    <rect x="50" y="210" width="360" height="26" fill="rgba(0,0,0,.18)"/><rect x="196" y="110" width="68" height="350" fill="${LIME}"/>`);
  const tasse = w => svg(w, 420, 420, `<g fill="none" stroke="#FFFFFF" stroke-width="16" stroke-linecap="round" opacity=".85"><path d="M130,90 q-26,-36 0,-72"/><path d="M210,100 q26,-40 0,-84"/><path d="M290,90 q-26,-36 0,-72"/></g>
    <path d="M330,190 h30 a56,56 0 0 1 0,112 h-36" fill="none" stroke="#FFFFFF" stroke-width="30"/><path d="M60,150 H350 V290 a110,110 0 0 1 -110,110 H170 a110,110 0 0 1 -110,-110 Z" fill="#FFFFFF"/><rect x="84" y="170" width="242" height="34" rx="17" fill="${NUIT}"/>`);
  const tapis = (w, label = '') => `<svg width="${w}" height="200" viewBox="0 0 ${w} 200" style="overflow:visible"><rect y="18" width="${w}" height="182" rx="22" fill="${PAL.navy}"/><rect width="${w}" height="42" rx="16" fill="#7A5CFF"/>
    ${label ? `<text x="${w / 2}" y="140" text-anchor="middle" font-size="70" fill="#FFFFFF" opacity=".9">${label}</text>` : ''}</svg>`;
  // bulle de parole (la queue part vers la droite, vers la caissière)
  const bulle = (txt, w, fs) => `<svg width="${w}" height="230" viewBox="0 0 ${w} 230" style="overflow:visible"><path d="M40 0 H${w - 40} a40 40 0 0 1 40 40 V130 a40 40 0 0 1 -40 40 H${w - 90} L${w - 30} 230 L${w - 190} 170 H40 a40 40 0 0 1 -40 -40 V40 a40 40 0 0 1 40 -40 Z" fill="#FFFFFF" stroke="${VIOLET}" stroke-width="8"/>
    <text x="${w / 2}" y="${85 + fs * .36}" text-anchor="middle" font-size="${fs}" fill="${PAL.navy}">${txt}</text></svg>`;
  const badge = (txt, fill, ink = '#FFFFFF') => `<svg width="${44 + txt.length * 38}" height="98" viewBox="0 0 ${44 + txt.length * 38} 98"><rect width="${44 + txt.length * 38}" height="98" rx="49" fill="${fill}"/><text x="${22 + txt.length * 19}" y="70" text-anchor="middle" font-size="66" fill="${ink}">${txt}</text></svg>`;
  const chrono = (x, y, w, d, dur, an = {}) => E(x, y, `<svg width="176" height="176" viewBox="-88 -88 176 176" style="overflow:visible"><circle r="80" fill="#FFFFFF"/><circle r="64" fill="none" stroke="#E2D9FF" stroke-width="17"/>
    <path d="M0 -64 A64 64 0 1 1 -0.01 -64" fill="none" stroke="${PAL.coral}" stroke-width="17" stroke-linecap="round" ${draw({ w, d, dur })}/>
    <text y="31" text-anchor="middle" font-size="88" fill="${PAL.navy}"><tspan data-count='${JSON.stringify({ from: 3, to: 1, w, d, dur: dur * .9, sfx: 'tick' })}'></tspan></text></svg>`, { a: 'pop', w, d: d - .1, sfx: 'pop', ...an });
  // barre de progression : fond + remplissage tracé
  const piste = (x, y, w) => E(x, y, O.rect(w, 90, 'rgba(42,30,140,.20)', 45), { a: 'none', cut: false });
  const plein = (x, y, w, pct, col, dr) => E(x, y, O.line(`M45,45 H${45 + (w - 90) * pct}`, { w, vw: w, vh: 90, col, sw: 90, draw: dr }), { a: 'none', cut: false });

  /* ----- l'écran du TEST : carte A à gauche, carte B à droite, le héros au milieu qui hésite ----- */
  const XA = 370, XB = 1550, YC = 480, WC = 600;
  const cA = (an = {}) => E(XA, YC, carteT(8, 0, { w: WC, label: 'CARTE A' }), { a: 'none', ...an });
  const cB = (filled, an = {}) => E(XB, YC, carteT(10, filled, { w: WC, label: 'CARTE B' }), { a: 'none', ...an });
  const bA = (an = {}) => E(XA, 215, badge('CARTE A', VIOLET), { a: 'none', ...an });
  const bB = (an = {}) => E(XB, 215, badge('CARTE B', PAL.coral), { a: 'none', ...an });
  const lA = (col, an = {}) => T(XA, 745, '8 CASES VIDES', 84, col, { a: 'none', ...an });
  const lB = (col, an = {}, an2 = an) => T(XB, 722, '10 CASES', 76, col, { a: 'none', ...an }) + T(XB, 800, 'DONT 2 OFFERTES', 66, PAL.coral, { a: 'none', ...an2 });
  const joueur = k => P(960, 600, { ...HERO, k });

  carton(1172, SC, 8, 'LA CARTE DE FIDÉLITÉ', 'yellow');

  /* « La caissière te demande : Vous avez la carte ? » */
  S(1174, SC, 'cream', [
    H, sol('cream'),
    P(1640, 600, { ...CAISSIERE, ctient: LIME, dir: -.5, k: [{ d: 0, p: 'debout', dir: -.5 }, { w: 1177, p: 'leveG', o: { bc: .8, bo: .5 }, dir: -.5 }, { w: 1178, p: 'tendG', tient: '-:carte', o: { bc: .9, bo: .5 }, dir: -.5 }, { w: 1181, p: 'tendG', o: { bc: .9 }, act: 'hoche', dir: -.5 }] }),
    E(1580, 750, tapis(560, 'CAISSE'), { a: 'none' }),
    P(700, 620, { ...HERO, x: -420, dir: 1, k: [{ d: 0, x: 0, dur: .7, dir: .6 }, { w: 1178, p: 'surpris', o: { eo: 1.2, bo: .4 }, dir: .6 }, { w: 1180, d: .2, p: 'hausse', dir: .4 }] }),
    E(1130, 280, bulle('VOUS AVEZ LA CARTE ?', 800, 78), { a: 'pop', w: 1178, d: -.1, sfx: 'pop' }),
  ]);
  /* « Une carte à tampons. Dix cases. » : la carte en grand, les dix cases s'allument une à une */
  S(1182, SC, 'green', [
    H, sol('green'),
    P(360, 640, { ...HERO, k: [{ d: 0, p: 'penche', o: { gx: 8, sl: 8 } }, { w: 1186, p: 'montre', o: { gx: 8, gy: -3 }, act: 'hoche' }] }),
    E(1180, 520, carteT(10, 0, { w: 880, vides: false }), { a: 'right', d: .05, dist: 900, sfx: 'whoosh' }),
    ...[...Array(10)].map((_, i) => E(...cell(10, i, 1180, 520, 880), svg(110, 104, 104, `<circle cx="52" cy="52" r="48" fill="rgba(42,30,140,.07)" stroke="${PAL.navy}" stroke-width="8" opacity=".5" stroke-dasharray="14 12"/>`), { a: 'pop', w: 1186, d: -.1 + i * .07, cut: false, ...(i ? {} : { sfx: 'tick' }) })),
    T(1180, 172, 'UNE CARTE À TAMPONS', 96, '#FFFFFF', { a: 'down', d: .1, dist: 160 }),
  ]);
  /* « Et bonne nouvelle : deux sont déjà tamponnées, offertes. » : le tampon tombe deux fois, il n'en revient pas */
  S(1188, SC, 'yellow', [
    H, sol('yellow'),
    P(1640, 600, { ...CAISSIERE, dir: -.5, k: [{ d: 0, p: 'leveG', o: { bc: .9, bo: .5 }, dir: -.5 }, { w: 1191, p: 'montreG', o: { bc: .9 }, dir: -.5 }, { w: 1195, p: 'joie', o: { bo: .5 }, dir: -.3 }] }),
    E(1620, 750, tapis(460), { a: 'none' }),
    P(1190, 600, { ...HERO, dir: -.5, k: [{ d: 0, p: 'regardeG', o: { sl: 8 }, dir: -.5 }, { w: 1191, d: .1, p: 'surpris', act: 'sursaut', dir: -.5 }, { w: 1194, d: .15, p: 'joie', act: 'saut', dir: -.3 }] }),
    E(600, 500, carteT(10, 0, { w: 720 }), { a: 'none' }),
    M(10, 0, 600, 500, 720, { w: 1191, d: -.02 }), M(10, 1, 600, 500, 720, { w: 1194, d: -.02 }),
    E(cell(10, 0, 600, 500, 720)[0], cell(10, 0, 600, 500, 720)[1] - 280, tampon(150), { a: 'down', d: .15, dist: 500, m: [
      { w: 1191, d: -.14, dy: 176, dur: .12, e: 'lin', sfx: 'stamp', so: .12 }, { w: 1191, d: .16, dy: 0, dur: .22 }, { w: 1192, d: .2, dx: 135, dur: .3 },
      { w: 1194, d: -.14, dx: 135, dy: 176, dur: .12, e: 'lin', sfx: 'stamp', so: .12 }, { w: 1194, d: .16, dx: 135, dy: 0, dur: .22 }, { w: 1195, dx: 420, dy: -320, o: 0, dur: .4 }] }),
    T(760, 180, 'BONNE NOUVELLE', 100, PAL.navy, { a: 'down', d: .05, dist: 200 }),
    T(600, 812, 'OFFERTES', 110, PAL.coral, { a: 'stamp', w: 1195, sfx: 'pop' }),
  ]);
  /* « Fais le test. » */
  S(1196, SC, 'cream', [
    H, sol('cream'),
    P(500, 640, { ...HERO, k: [{ d: 0, p: 'fier', o: { bc: .9 } }, { d: .45, p: 'leve', o: { bc: 1, bo: .5 }, act: 'hoche' }] }),
    E(1240, 500, O.burst({ w: 760, col: LIME }), { a: 'spin', cut: false, loop: 'spin', per: 9 }),
    T(1240, 500, 'FAIS LE TEST', 190, PAL.coral, { a: 'stamp', d: .05, rot: -4, sfx: 'stamp' }),
  ]);
  /* « Carte A : huit cases vides. » */
  S(1199, SC, 'green', [
    H, sol('green'),
    bA({ a: 'pop', d: .05, sfx: 'pop' }), cA({ a: 'left', d: .1, dist: 900, sfx: 'whoosh' }),
    E(XB, YC, svg(WC, 800, 500, `<rect x="6" y="6" width="788" height="488" rx="40" fill="rgba(255,255,255,.14)" stroke="#FFFFFF" stroke-width="10" stroke-dasharray="30 22" opacity=".7"/><text x="400" y="330" text-anchor="middle" font-size="240" fill="#FFFFFF" opacity=".7">?</text>`), { a: 'none', cut: false }),
    joueur([{ d: 0, p: 'regardeG', o: { sl: 8 } }, { w: 1201, p: 'montreG', o: { gy: -3 } }, { w: 1203, p: 'montreG', o: { gy: -3 }, act: 'hoche' }]),
    lA('#FFFFFF', { a: 'up', w: 1201, dist: 160 }),
  ]);
  /* « Carte B : dix cases, dont deux offertes. » */
  S(1204, SC, 'yellow', [
    H, sol('yellow'),
    bA(), cA(), lA(PAL.navy),
    bB({ a: 'pop', d: .05, sfx: 'pop' }), cB(0, { a: 'right', d: .1, dist: 900, sfx: 'whoosh' }),
    M(10, 0, XB, YC, WC, { w: 1209, sfx: 'stamp' }), M(10, 1, XB, YC, WC, { w: 1209, d: .16, sfx: 'stamp' }),
    joueur([{ d: 0, p: 'regarde', o: { sl: 8 } }, { w: 1206, p: 'montre', o: { gy: -3 } }, { w: 1209, d: .12, p: 'surpris', act: 'sursaut', o: { gx: 8 } }]),
    lB(PAL.navy, { a: 'up', w: 1206, dist: 160 }, { a: 'up', w: 1208, dist: 160 }),
  ]);
  /* « Laquelle tu finirais le plus vite ? Compte. » : le chrono tourne, il regarde l'une, puis l'autre */
  S(1211, SC, 'cream', [
    H, sol('cream'),
    bA(), cA({ m: [{ d: .55, s: 1.05, dur: .2 }, { w: 1214, s: 1, dur: .2 }] }), lA(PAL.navy),
    bB(), cB(2, { m: [{ w: 1214, s: 1.05, dur: .2 }, { w: 1216, s: 1, dur: .2 }] }), lB(PAL.navy),
    chrono(960, 215, 1211, .15, 1.4, { hw: 1217 }),
    joueur([{ d: 0, p: 'pense', o: { gx: -7 } }, { d: .55, p: 'montreG', o: { sl: 8 } }, { w: 1214, p: 'montre', o: { sl: 8 } }, { w: 1216, p: 'pense', o: { gx: 6, sa: 4 } }, { w: 1217, p: 'hausse', o: { gx: 0 } }]),
    T(960, 205, 'COMPTE', 130, PAL.coral, { a: 'stamp', w: 1217, sfx: 'stamp' }),
  ]);
  /* « Huit achats dans les deux cas. » : les achats à faire se numérotent sur les deux cartes, de 1 à 8 */
  S(1218, SC, 'green', [
    H, sol('green'),
    bA(), cA(), bB(), cB(2),
    ...[...Array(8)].map((_, i) => M(8, i, XA, YC, WC, { a: 'pop', d: .12 + i * .1, ...(i % 3 ? {} : { sfx: 'tick' }) }, i + 1)),
    ...[...Array(8)].map((_, i) => M(10, i + 2, XB, YC, WC, { a: 'pop', d: .17 + i * .1 }, i + 1)),
    joueur([{ d: 0, p: 'regardeG', o: { sl: 8 } }, { d: .6, p: 'regarde', o: { sl: 8 } }, { w: 1222, p: 'surpris', act: 'sursaut' }]),
    T(XA, 745, '8 ACHATS', 100, '#FFFFFF', { a: 'up', d: .9, dist: 160, sfx: 'pop' }),
    T(XB, 745, '8 ACHATS', 100, '#FFFFFF', { a: 'up', d: .95, dist: 160 }),
    T(960, 205, 'DANS LES DEUX CAS', 96, LIME, { a: 'down', w: 1220, dist: 200 }),
  ]);
  /* « Exactement le même effort. » */
  S(1224, SC, 'yellow', [
    H, sol('yellow'),
    bA(), cA(), bB(), cB(2),
    ...[...Array(8)].map((_, i) => M(8, i, XA, YC, WC, { a: 'none' }, i + 1)),
    ...[...Array(8)].map((_, i) => M(10, i + 2, XB, YC, WC, { a: 'none' }, i + 1)),
    joueur([{ d: 0, p: 'hausse' }, { w: 1226, p: 'croise', act: 'hoche' }]),
    T(XA, 745, '8 ACHATS', 100, PAL.navy, { a: 'none' }), T(XB, 745, '8 ACHATS', 100, PAL.navy, { a: 'none' }),
    T(960, 205, 'LE MÊME EFFORT', 106, PAL.coral, { a: 'stamp', d: .1, sfx: 'stamp' }),
  ]);
  /* « La seule différence, c'est l'impression d'avoir déjà commencé. » : gros plan, les deux tampons brillent, il se sent en avance */
  S(1228, SC, 'cream', [
    H,
    P(420, 1100, { ...HERO, k: [{ d: 0, p: 'regarde', o: { gx: 8, gy: 2, sl: 6 } }, { w: 1232, p: 'pense', o: { gx: 7, bc: .5 } }, { w: 1234, p: 'fier', o: { bc: 1, bo: .4, gx: 6 } }] }, 1200),
    E(...cell(10, 0, 1280, 540, 860).map((v, i) => v + (i ? 0 : 80)), O.burst({ w: 420, col: LIME }), { a: 'spin', w: 1232, cut: false, loop: 'spin', per: 7 }),
    E(1280, 540, carteT(10, 0, { w: 860, label: 'CARTE B' }), { a: 'none' }),
    M(10, 0, 1280, 540, 860, { a: 'none', loop: 'pulse', amp: .1, per: .8, lw: 1232 }), M(10, 1, 1280, 540, 860, { a: 'none', loop: 'pulse', amp: .1, per: .8, lw: 1232 }),
    T(1280, 185, 'LA SEULE DIFFÉRENCE', 100, PAL.navy, { a: 'down', d: .1, dist: 160, hw: 1232 }),
    T(1280, 185, 'DÉJÀ COMMENCÉ', 120, PAL.coral, { a: 'stamp', w: 1232, sfx: 'stamp' }),
  ]);
  /* « En 2006, deux chercheurs testent ça dans une station de lavage auto. » */
  S(1236, SC, 'green', [
    H, sol('green'),
    E(540, 250, Tx(cnt({ from: 1990, to: 2006, d: .1, dur: .55, sfx: 'tick' }), 240, '#FFFFFF'), { a: 'pop' }),
    P(340, 520, { ...CH1, x: -620, k: [{ d: 0, x: 0, dur: .7 }, { w: 1238, p: 'leveG', dir: 0 }, { w: 1242, p: 'montre', o: { gx: 7 } }] }),
    P(720, 520, { ...CH2, x: -620, k: [{ d: .12, x: 0, dur: .7 }, { w: 1240, p: 'fier', dir: 0 }, { w: 1244, p: 'regarde', act: 'hoche' }] }),
    E(1420, 720, voiture(500), { a: 'right', w: 1244, dist: 900, sfx: 'whoosh' }),
    E(1420, 590, portique(680), { a: 'down', w: 1242, dist: 700, sfx: 'thud' }),
    T(1420, 245, 'LAVAGE AUTO', 110, LIME, { a: 'down', w: 1244, d: .15, dist: 200 }),
  ]);
  /* « Trois cents cartes distribuées, la moitié de chaque sorte. » : elle tend une carte au client, les deux sortes s'affichent */
  S(1248, SC, 'yellow', [
    H, sol('yellow'),
    P(300, 560, { ...CH1, tient: 'carte', ctient: LIME, dir: .5, k: [{ d: 0, p: 'tend', o: { bc: .8 }, dir: .5 }, { w: 1251, tient: null, p: 'fier', dir: .3 }, { w: 1253, p: 'montre', o: { gx: 7 } }] }),
    P(680, 560, { ...CL1, ctient: LIME, dir: -.5, k: [{ d: 0, p: 'tendG', dir: -.5 }, { w: 1251, p: 'leveG', tient: '-:carte', o: { bc: .9, bo: .4 }, dir: 0 }, { w: 1253, p: 'regarde', o: { gy: -3 } }] }),
    E(960, 215, Tx(cnt({ from: 0, to: 300, d: .1, dur: .7, suf: ' CARTES', sfx: 'tick' }), 160, PAL.navy), { a: 'pop' }),
    E(1220, 560, carteT(8, 0, { w: 380, label: 'CARTE A' }), { a: 'right', w: 1252, dist: 900, sfx: 'pop' }),
    E(1640, 560, carteT(10, 2, { w: 380, label: 'CARTE B' }), { a: 'right', w: 1254, dist: 900, sfx: 'pop' }),
    T(1220, 745, 'LA MOITIÉ', 84, PAL.navy, { a: 'up', w: 1253, dist: 160 }),
    T(1640, 745, 'LA MOITIÉ', 84, PAL.coral, { a: 'up', w: 1255, dist: 160 }),
  ]);
  /* « La carte déjà tamponnée est terminée plus souvent. » : la carte B se remplit jusqu'au bout, la A reste en route */
  S(1257, SC, 'cream', [
    H, sol('cream'),
    E(400, 500, carteT(8, 3, { w: 560, label: 'CARTE A' }), { a: 'none' }),
    E(1520, 500, carteT(10, 2, { w: 560, label: 'CARTE B' }), { a: 'none', m: [{ w: 1262, s: 1.06, dur: .2 }, { w: 1262, d: .25, s: 1, dur: .25 }] }),
    ...[...Array(8)].map((_, i) => M(10, i + 2, 1520, 500, 560, { d: .25 + i * .13, ...(i % 2 ? {} : { sfx: 'stamp' }) })),
    P(960, 560, { ...CL2, k: [{ d: 0, p: 'regarde', o: { sl: 8 } }, { d: .9, p: 'montre', o: { gx: 7, bc: .8 } }, { w: 1262, p: 'joie', act: 'saut' }] }),
    E(1520, 520, O.stamp('TERMINÉE', { w: 520, fs: 150, h: 240, col: PAL.navy }), { a: 'stamp', w: 1262, rot: -8, sfx: 'ding' }),
    T(960, 185, 'LA CARTE DÉJÀ TAMPONNÉE', 90, PAL.navy, { a: 'down', d: .1, dist: 160 }),
  ]);
  /* « Et ses clients reviennent plus vite. » : la voiture file vers le portique, la cliente court derrière, sa carte à la main */
  S(1265, SC, 'green', [
    H, sol('green'),
    E(1480, 590, portique(680), { a: 'none' }),
    E(320, 720, voiture(460), { a: 'left', d: .0, dist: 700, m: [{ d: .45, dx: 1160, dur: .6, e: 'outExpo', sfx: 'whoosh' }] }),
    P(300, 560, { ...CL2, tient: 'carte', ctient: LIME, x: -700, dir: 1, k: [{ d: .3, x: 0, dur: .75, p: 'leve' }, { d: 1.1, p: 'leve', o: { bc: 1, bo: .5 }, dir: .5 }] }),
    T(760, 200, 'ILS REVIENNENT', 110, '#FFFFFF', { a: 'down', d: .05, dist: 200 }),
    T(760, 340, 'PLUS VITE', 150, LIME, { a: 'stamp', w: 1269, sfx: 'stamp' }),
  ]);
  /* « Ils appellent ça l'effet de progrès offert. » */
  S(1271, SC, 'yellow', [
    H, sol('yellow'),
    P(300, 600, { ...CH1, k: [{ d: 0, p: 'montre', o: { gx: 7 } }, { w: 1276, p: 'leve', o: { gx: 6 }, act: 'hoche' }] }),
    P(1620, 600, { ...CH2, k: [{ d: 0, p: 'fier' }, { w: 1274, p: 'montreG', o: { gx: -7 } }, { w: 1277, p: 'joie' }] }),
    T(960, 240, "L'EFFET DE", 110, PAL.navy, { a: 'down', w: 1274, d: -.3, dist: 200 }),
    T(960, 400, 'PROGRÈS OFFERT', 150, PAL.coral, { a: 'stamp', w: 1275, d: .15, sfx: 'stamp' }),
    piste(960, 610, 900), plein(960, 610, 900, .2, LIME, { d: .25, dur: .5, sfx: 'rise' }),
  ]);
  /* « Une tâche entamée, on a envie de la finir. » : la barre est commencée, il la pousse jusqu'au bout */
  S(1278, SC, 'cream', [
    H, sol('cream'),
    P(400, 640, { ...HERO, dir: .5, k: [{ d: 0, p: 'penche', o: { gx: 8, sl: 8 }, dir: .5 }, { w: 1281, p: 'pense', o: { gx: 7 }, dir: .5 }, { w: 1283, p: 'tend', o: { bc: .8, sa: -3, pen: 9 }, dir: .6 }, { w: 1286, p: 'joie', act: 'saut', dir: 0 }] }),
    piste(1200, 520, 1000), plein(1200, 520, 1000, 1, PAL.coral, { w: 1283, dur: .7, sfx: 'rise' }), plein(1200, 520, 1000, .2, LIME, { d: .1, dur: .3 }),
    T(1200, 300, 'UNE TÂCHE ENTAMÉE', 110, PAL.navy, { a: 'down', d: .1, dist: 200 }),
    T(1200, 720, 'ENVIE DE LA FINIR', 120, PAL.coral, { a: 'up', w: 1283, dist: 200, sfx: 'pop' }),
  ]);
  /* « La même année, une autre équipe suit des cartes de café. » */
  S(1287, SC, 'green', [
    H, sol('green'),
    T(540, 240, '2006', 220, '#FFFFFF', { a: 'pop', d: .08, sfx: 'pop' }),
    P(360, 540, { ...CH3, tient: 'stylo:feuille', k: [{ d: 0, p: 'debout' }, { w: 1290, p: 'leve', dir: 0 }, { w: 1293, p: 'ecrit', trace: [-60, -330, 10, -330, 1] }] }),
    P(740, 540, { ...CH2, dir: .5, k: [{ d: 0, p: 'fier' }, { w: 1293, p: 'penche', o: { gx: 8 } }, { w: 1295, p: 'montre', o: { gx: 8 } }] }),
    E(1140, 620, tasse(280), { a: 'drop', w: 1290, sfx: 'thud' }),
    E(1570, 600, carteT(10, 4, { w: 500, label: 'CAFÉ' }), { a: 'right', w: 1294, dist: 900, sfx: 'whoosh' }),
    T(1400, 250, 'CARTES DE CAFÉ', 110, LIME, { a: 'down', w: 1295, dist: 200 }),
  ]);
  /* « Plus tu approches de la récompense, plus tu reviens vite. » : les tampons tombent de plus en plus vite, il finit en courant */
  S(1298, SC, 'yellow', [
    H, sol('yellow'),
    E(860, 330, svg(1440, 1440, 130, `<rect width="1440" height="130" rx="65" fill="#FFFFFF" stroke="${VIOLET}" stroke-width="8"/>${[...Array(10)].map((_, i) => `<circle cx="${70 + i * 140}" cy="65" r="44" fill="rgba(42,30,140,.07)" stroke="${PAL.navy}" stroke-width="7" opacity=".45" stroke-dasharray="12 10"/>`).join('')}`), { a: 'none' }),
    ...[.15, .5, .82, 1.08, 1.3, 1.5, 1.66, 1.8, 1.93, 2.05].map((d, i) => E(210 + i * 140, 330, marque(700), { a: 'stamp', d, cut: false, ...(i % 2 ? {} : { sfx: 'stamp' }) })),
    E(1730, 320, O.burst({ w: 330, col: PAL.coral }), { a: 'spin', d: 2.1, cut: false, loop: 'spin', per: 6 }),
    E(1730, 320, cadeau(170), { a: 'none', m: [{ d: 2.1, s: 1.25, dur: .25, sfx: 'ding' }, { d: 2.4, s: 1.1, dur: .3 }] }),
    P(960, 500, { ...HERO, x: -1000, dir: 1, k: [{ d: 0, x: -250, dur: 1.45 }, { d: 1.45, x: 800, dur: .78 }, { d: 2.26, p: 'joie', act: 'saut', dir: .5 }] }),
    T(960, 185, 'PLUS TU APPROCHES', 100, PAL.navy, { a: 'down', d: .05, dist: 160, hw: 1304 }),
    T(960, 185, 'PLUS TU REVIENS VITE', 100, PAL.coral, { a: 'down', w: 1304, dist: 160 }),
  ]);
  /* « Comme un coureur qui accélère en voyant la ligne. » */
  S(1308, SC, 'cream', [
    H, sol('cream'),
    E(1600, 800, O.rect(40, 100, PAL.coral, 8), { a: 'none', cut: false }),
    E(1620, 620, drapeau(270), { a: 'none', loop: 'swing', amp: 2, per: 1.2 }),
    P(960, 580, { ...CL1, x: -1150, dir: 1, k: [{ d: 0, x: -420, dur: .95 }, { w: 1312, x: 430, dur: .8 }, { w: 1315, d: .2, p: 'joie', act: 'saut', dir: .5 }] }),
    T(760, 205, 'COMME UN COUREUR', 110, PAL.navy, { a: 'down', d: .05, dist: 200, hw: 1313 }),
    T(760, 215, 'IL ACCÉLÈRE', 150, PAL.coral, { a: 'stamp', w: 1313, sfx: 'whoosh' }),
  ]);
  /* « Ces deux tampons ne sont pas un cadeau. » */
  S(1317, SC, 'green', [
    H, sol('green'),
    P(380, 640, { ...HERO, k: [{ d: 0, p: 'regarde', o: { sa: 6, bc: -.3, sl: -2 } }, { w: 1320, p: 'croise', act: 'non' }] }),
    E(980, 560, carteT(10, 0, { w: 560, label: 'CARTE B' }), { a: 'none' }),
    M(10, 0, 980, 560, 560, { a: 'none', loop: 'pulse', amp: .1, per: .7 }), M(10, 1, 980, 560, 560, { a: 'none', loop: 'pulse', amp: .1, per: .7 }),
    E(1570, 560, cadeau(300), { a: 'pop', d: .15, sfx: 'pop' }),
    E(1570, 560, O.cross({ w: 360, col: '#FFFFFF', sw: 44, draw: { w: 1321, sfx: 'buzz' } }), { a: 'none', w: 1321, cut: false }),
    T(1200, 215, 'PAS UN CADEAU', 140, '#FFFFFF', { a: 'down', w: 1320, dist: 200 }),
  ]);
  /* « C'est un élan qu'on te donne, pour que tu reviennes. » : elle le pousse, il part… et il revient vers la carte qu'elle agite */
  S(1325, SC, 'yellow', [
    H, sol('yellow'),
    E(1270, 410, svg(820, 820, 150, `<path d="M780,130 C600,-20 220,-20 40,130" fill="none" stroke="${PAL.coral}" stroke-width="20" stroke-linecap="round" ${draw({ w: 1332, d: .1, dur: .6 })}/><path d="M96,112 L40,130 L52,72" fill="none" stroke="${PAL.coral}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" ${draw({ w: 1332, d: .45, dur: .2 })}/>`), { a: 'none', cut: false }),
    P(360, 600, { ...CAISSIERE, tient: '-:carte', ctient: LIME, dir: .5, k: [{ d: 0, p: 'debout', dir: .5 }, { w: 1327, d: -.2, p: 'tend', o: { bc: .9, pen: 8 }, dir: .6 }, { w: 1329, p: 'fier', dir: .4 }, { w: 1332, p: 'leveG', o: { bc: 1, bo: .5 }, dir: .3 }] }),
    P(700, 600, { ...HERO, x: -95, dir: -.5, k: [{ d: 0, p: 'debout', dir: -.5 }, { w: 1327, x: 760, dur: .75, dir: 1 }, { w: 1331, p: 'regardeG', o: { sl: 9 }, dir: -.5 }, { w: 1333, x: 60, dur: .7, dir: -1 }] }),
    T(1150, 215, 'UN ÉLAN', 170, PAL.coral, { a: 'stamp', w: 1327, d: -.3, sfx: 'whoosh', hw: 1331 }),
    T(1150, 215, 'POUR QUE TU REVIENNES', 100, PAL.navy, { a: 'down', w: 1331, dist: 200 }),
  ]);
  /* « Le repère : compte les achats qu'il te reste à faire. Pas les cases déjà remplies. » : il numérote les cases vides, de 1 à 8, et ne regarde plus les deux tampons */
  S(1335, SC, 'cream', [
    H, sol('cream'),
    P(230, 620, { ...HERO, k: [{ d: 0, p: 'regarde', o: { sl: 7 } }, { w: 1337, p: 'montre', o: { gx: 8, gy: -3 }, act: 'hoche' }, { w: 1342, p: 'leve', o: { gx: 6 } }, { w: 1345, p: 'croise', act: 'non' }, { w: 1348, p: 'fier', o: { bc: 1 } }] }),
    E(1010, 420, carteT(10, 2, { w: 760, label: 'CARTE B' }), { a: 'right', d: .05, dist: 900, sfx: 'whoosh' }),
    ...[...Array(8)].map((_, i) => M(10, i + 2, 1010, 420, 760, { a: 'pop', w: 1337, d: i * .16, ...(i % 2 ? {} : { sfx: 'tick' }) }, i + 1)),
    ...[0, 1].map(i => E(...cell(10, i, 1010, 420, 760), svg(110, 104, 104, `<circle cx="52" cy="52" r="54" fill="#FFFFFF" opacity=".78"/><path d="M22 22 L82 82 M82 22 L22 82" stroke="${PAL.navy}" stroke-width="12" stroke-linecap="round" opacity=".7"/>`), { a: 'pop', w: 1347, d: i * .12, cut: false, ...(i ? {} : { sfx: 'swish' }) })),
    E(1640, 360, Tx(cnt({ from: 0, to: 8, w: 1337, dur: 1.2 }), 320, PAL.coral), { a: 'pop', w: 1337 }),
    T(1640, 560, 'ACHATS', 100, PAL.navy, { a: 'up', w: 1339, dist: 160 }),
    repere("COMPTE LES ACHATS QU'IL RESTE", { w: 1338 }),
  ]);
}

/* ===== plans/11-piege-9.js ===== */
/* ===== PIÈGE 9 — LA CARTE BANCAIRE (scène 11, mots 1350 à 1486, 468,96 à 518,6 s) ===== */
{
  V.keywords.push(1351, 1353, 1360, 1364, 1366, 1370, 1375, 1389, 1397, 1401, 1405, 1414, 1427, 1434, 1442, 1451, 1455, 1465, 1468, 1481);
  const SC = 11, H = hud(9);
  const T = (x, y, txt, size, col, an = {}) => E(x, y, Tx(txt, size, col), an);
  const vers = (X, h, sx, sy, xl = 0, s0 = SOL) => [Math.round(((sx - X) * 700) / h - xl), Math.round(((sy - s0) * 700) / h)];
  const ET3 = { peau: '#8D5A44', haut: LIME, bas: NUIT, cheveux: NUIT, coiffure: 'court' };

  /* ----- objets (génériques, sans logo) ----- */
  const carteB = (w, fill = PAL.navy) => svg(w, 560, 350, `<rect width="560" height="350" rx="34" fill="${fill}"/><rect x="50" y="110" width="96" height="74" rx="12" fill="${LIME}"/><path d="M50,147 H146 M98,110 V184" stroke="#9BD12C" stroke-width="6"/>
    <g fill="#FFFFFF" opacity=".85">${[0, 1, 2, 3].map(g => [0, 1, 2, 3].map(i => `<circle cx="${62 + g * 118 + i * 24}" cy="250" r="8"/>`).join('')).join('')}</g><rect x="50" y="290" width="200" height="16" rx="8" fill="#FFFFFF" opacity=".5"/>`);
  const terminal = (w, fill = NUIT) => svg(w, 400, 640, `<rect width="400" height="640" rx="44" fill="${fill}"/><rect x="40" y="46" width="320" height="210" rx="18" fill="#35D6B6"/>
    <g fill="#FFFFFF">${[0, 1, 2, 3].map(r => [0, 1, 2].map(c => `<rect x="${56 + c * 104}" y="${300 + r * 78}" width="80" height="54" rx="12"/>`).join('')).join('')}</g>`);
  const comptoir = (x, w = 300, h = 300, col = PAL.navy) => E(x, SOL - h / 2, O.rect(w, h, col, 28), { a: 'none' });
  const ballon = w => svg(w, 420, 420, `<circle cx="210" cy="210" r="205" fill="${PAL.coral}"/><g fill="none" stroke="${NUIT}" stroke-width="14"><path d="M5,210 H415 M210,5 V415"/><path d="M60,70 Q210,210 60,350 M360,70 Q210,210 360,350"/></g>`);
  const place = (w, fill = '#FFFFFF') => svg(w, 520, 240, `<path d="M0,0 H520 V80 a40,40 0 0 0 0,80 V240 H0 V160 a40,40 0 0 0 0,-80 Z" fill="${fill}"/><path d="M370,20 V220" stroke="${PAL.navy}" stroke-width="8" stroke-dasharray="18 14" opacity=".6"/><text x="205" y="150" text-anchor="middle" font-size="96" fill="${PAL.navy}">PLACE</text>`);
  const eclair = (w, fill = PAL.coral, vide = false) => svg(w, 300, 460, vide ? `<path d="M190,0 L20,260 H140 L100,460 L290,180 H160 Z" fill="rgba(255,255,255,.12)" stroke="${fill}" stroke-width="12" stroke-dasharray="26 18" stroke-linejoin="round"/>` : `<path d="M190,0 L20,260 H140 L100,460 L290,180 H160 Z" fill="${fill}"/>`);
  const billet = w => svg(w, 420, 220, `<rect width="420" height="220" rx="20" fill="#35D6B6"/><rect x="18" y="18" width="384" height="184" rx="10" fill="none" stroke="#FFFFFF" stroke-width="6" opacity=".6"/><circle cx="210" cy="110" r="62" fill="#FFFFFF"/><text x="210" y="148" text-anchor="middle" font-size="100" fill="#00A88A">€</text>`);
  const table = w => svg(w, w, 240, `<rect width="${w}" height="240" rx="20" fill="#7A5CFF"/><rect width="${w}" height="42" rx="18" fill="#BDAEFF"/>`);
  const pile = w => svg(w, 360, 250, [...Array(7)].map((_, i) => `<g transform="translate(${(i % 2) * 14 - 7} ${214 - i * 30}) rotate(${(i % 3 - 1) * 2.5} 180 16)"><rect x="20" width="320" height="30" rx="6" fill="#FFFFFF" stroke="${PAL.navy}" stroke-width="4"/><path d="M50 15 H${200 + (i % 3) * 40}" stroke="${PAL.navy}" stroke-width="5" stroke-linecap="round" opacity=".45"/></g>`).join(''));
  // l'afficheur de la caisse : le total à payer
  const afficheur = (w, txt) => svg(w, 460, 380, `<rect x="212" y="250" width="36" height="130" fill="${NUIT}"/><rect width="460" height="270" rx="30" fill="${NUIT}"/><rect x="24" y="24" width="412" height="222" rx="16" fill="#35D6B6"/>
    <text x="230" y="92" text-anchor="middle" font-size="62" fill="${NUIT}">TOTAL</text><text x="230" y="214" text-anchor="middle" font-size="128" fill="#FFFFFF">${txt}</text>`);

  carton(1350, SC, 9, 'LA CARTE BANCAIRE', 'green');

  /* « Le dernier. Celui que tu ne sens pas passer. » : il sifflote, la carte file dans son dos sans qu'il la remarque */
  S(1352, SC, 'yellow', [
    H, sol('yellow'),
    E(-260, 560, carteB(340), { a: 'none', rot: -10, m: [{ w: 1357, dx: 2500, r: 14, dur: 1.0, e: 'lin', sfx: 'whoosh' }] }),
    P(560, 640, { ...HERO, k: [{ d: 0, p: 'debout', o: { bc: .6 } }, { w: 1354, p: 'fier', o: { eo: .5, bc: .9, tete: 6 } }, { w: 1357, d: .1, p: 'fier', o: { eo: .5, bc: .9, tete: -6 } }, { w: 1359, d: .2, p: 'hausse', o: { eo: .8, bc: .6 } }] }),
    T(1250, 215, 'LE DERNIER', 170, PAL.coral, { a: 'stamp', d: .08, sfx: 'stamp', hw: 1356 }),
    T(1250, 215, 'TU NE LE SENS PAS', 120, PAL.navy, { a: 'down', w: 1356, dist: 200 }),
  ]);
  /* « Tu sors ta carte. Ça bipe. C'est fini. » : il arrive à la caisse, sort la carte, la pose sur le terminal */
  S(1361, SC, 'cream', [
    H, sol('cream'),
    P(1620, 600, { ...CAISSIERE, dir: -.5, k: [{ d: 0, p: 'debout', dir: -.5 }, { w: 1363, p: 'montreG', o: { bc: .8 }, dir: -.5 }, { w: 1367, p: 'fier', act: 'hoche', dir: -.3 }] }),
    comptoir(1150, 300, 310),
    E(1150, 440, terminal(150), { a: 'none', m: [{ w: 1366, dx: 10, r: 3, dur: .1 }, { w: 1366, d: .12, dx: 0, r: 0, dur: .25 }] }),
    P(600, 640, { ...HERO, x: -500, dir: 1, k: [{ d: 0, x: 290, dur: .8, dir: .6 }, { w: 1363, p: 'leve', tient: 'carte', o: { bc: .7 }, dir: .6 }, { w: 1365, d: -.1, main: vers(600, 640, 1082, 450, 290), act: 'tap', o: { pen: 7, gx: 7, bc: .7 }, dir: .6 }, { w: 1367, d: .1, p: 'fier', dir: 0 }] }),
    E(1380, 290, Tx('BIP', 190, PAL.coral), { a: 'stamp', w: 1366, d: -.12, rot: -6, sfx: 'ding' }),
    T(520, 205, 'TU SORS TA CARTE', 110, PAL.navy, { a: 'down', w: 1362, dist: 200, hw: 1367 }),
    T(520, 205, "C'EST FINI", 150, PAL.navy, { a: 'stamp', w: 1367, sfx: 'stamp' }),
  ]);
  /* « En 2001, deux chercheurs organisent une enchère dans une école de commerce. » : le marteau se lève et frappe */
  S(1369, SC, 'green', [
    H, sol('green'),
    E(960, 265, Tx(cnt({ from: 1985, to: 2001, d: .1, dur: .5, sfx: 'tick' }), 250, '#FFFFFF'), { a: 'pop' }),
    P(400, 600, { ...CH1, tient: '-:feuille', x: -520, k: [{ d: 0, x: 0, dur: .62 }, { d: .66, p: 'montreG', dir: 0 }, { w: 1373, p: 'regarde', act: 'hoche' }, { w: 1377, p: 'montreG', o: { gx: 0, tete: 0 } }] }),
    E(1640, 730, O.rect(210, 240, VIOLET, 22), { a: 'none' }),
    P(1480, 600, { ...CH2, tient: 'marteau', x: 520, k: [{ d: .08, x: 0, dur: .62 }, { d: .74, p: 'debout', dir: 0 }, { w: 1373, d: .1, p: 'leve' }, { w: 1375, d: -.1, main: [158, -330], act: 'tap', o: { pen: 8, hy: 12, bc: .8, bo: .4 } }, { w: 1378, p: 'fier' }] }),
    E(960, 560, O.stamp('ENCHÈRE', { w: 640, fs: 160, h: 260, col: PAL.coral }), { a: 'stamp', w: 1375, rot: -4, sfx: 'stamp' }),
    T(960, 780, 'ÉCOLE DE COMMERCE', 100, LIME, { a: 'up', w: 1378, dist: 200 }),
  ]);
  /* « À gagner : deux places pour un match de basket. » : elle brandit les places, l'étudiant saute de joie */
  S(1381, SC, 'yellow', [
    H, sol('yellow'),
    P(380, 600, { ...CH1, tient: 'ticket', k: [{ d: 0, p: 'debout' }, { w: 1383, p: 'leve', dir: 0 }, { w: 1387, p: 'leve', o: { tete: 6, gx: 7 } }] }),
    P(1320, 600, { ...CL1, k: [{ d: 0, p: 'regardeG' }, { w: 1384, d: .1, p: 'pencheG', o: { eo: 1.3, bo: .6 } }, { w: 1388, p: 'joie', act: 'saut', n: 2 }] }),
    E(830, 480, place(360), { a: 'pop', w: 1383, rot: -8, sfx: 'pop' }),
    E(900, 590, place(360), { a: 'pop', w: 1384, rot: 5, sfx: 'pop' }),
    E(1640, 360, ballon(190), { a: 'drop', w: 1387, sfx: 'thud', loop: 'float', amp: 20, per: .64 }),
    T(900, 215, 'À GAGNER', 150, PAL.coral, { a: 'down', d: .05, dist: 200 }),
    T(850, 780, 'MATCH DE BASKET', 96, PAL.navy, { a: 'up', w: 1387, dist: 200 }),
  ]);
  /* « Une moitié des étudiants devra payer en espèces. » : les quatre étudiants à leur table ; à gauche, on sort les billets */
  S(1390, SC, 'cream', [
    H, sol('cream'),
    P(380, 560, { ...CL1, tient: 'billet', k: [{ d: 0, p: 'debout' }, { w: 1394, p: 'leve', o: { bc: .3 } }, { w: 1397, p: 'tend', o: { sa: 5, bc: -.3 } }] }),
    P(760, 560, { ...CL2, tient: 'billet', k: [{ d: .1, p: 'debout' }, { w: 1395, p: 'leve', o: { bc: .3 } }, { w: 1397, d: .15, p: 'montre', o: { sa: 5, bc: -.2 } }] }),
    P(1160, 560, { ...ET3, k: [{ d: 0, p: 'pense', o: { gx: -7 } }, { w: 1395, p: 'regardeG', o: { sl: 8 } }] }),
    P(1540, 560, { ...HERO, k: [{ d: .1, p: 'croise' }, { w: 1396, p: 'regardeG', o: { sl: 8 } }] }),
    E(960, 740, table(1560), { a: 'none' }),
    T(570, 172, 'UNE MOITIÉ', 96, PAL.navy, { a: 'down', d: .05, dist: 160 }),
    T(570, 282, 'EN ESPÈCES', 110, PAL.coral, { a: 'stamp', w: 1396, sfx: 'stamp' }),
  ]);
  /* « L'autre moitié, par carte. » : à droite, on lève les cartes */
  S(1398, SC, 'green', [
    H, sol('green'),
    P(380, 560, { ...CL1, tient: 'billet', k: [{ d: 0, p: 'tend', o: { sa: 5, bc: -.3 } }, { w: 1400, p: 'regarde', o: { sl: 8 } }] }),
    P(760, 560, { ...CL2, tient: 'billet', k: [{ d: 0, p: 'montre', o: { sa: 5, bc: -.2 } }, { w: 1400, d: .1, p: 'regarde', o: { sl: 8 } }] }),
    P(1160, 560, { ...ET3, tient: '-:carte', k: [{ d: 0, p: 'debout' }, { w: 1400, p: 'leveG', o: { bc: .9 } }] }),
    P(1540, 560, { ...HERO, tient: 'carte', ctient: '#5B3BF5', k: [{ d: .1, p: 'debout' }, { w: 1400, d: .12, p: 'leve', o: { bc: 1, bo: .4 } }] }),
    E(960, 740, table(1560), { a: 'none' }),
    T(1350, 172, "L'AUTRE MOITIÉ", 96, '#FFFFFF', { a: 'down', d: .05, dist: 160 }),
    T(1350, 282, 'PAR CARTE', 110, LIME, { a: 'stamp', w: 1400, sfx: 'stamp' }),
  ]);
  /* « Même match. Mêmes places. » : face à face, les places au milieu */
  S(1402, SC, 'yellow', [
    H, sol('yellow'),
    P(480, 620, { ...CL1, tient: 'billet', dir: .6, k: [{ d: 0, p: 'croise', o: { gx: 8 }, dir: .6 }, { w: 1404, p: 'montre', o: { gy: -6 }, dir: .6 }] }),
    P(1440, 620, { ...HERO, tient: '-:carte', ctient: '#5B3BF5', dir: -.6, k: [{ d: .08, p: 'croise', o: { gx: -8 }, dir: -.6 }, { w: 1404, d: .1, p: 'montreG', o: { gy: -6 }, dir: -.6 }] }),
    E(920, 500, place(340), { a: 'pop', d: .05, rot: -7, sfx: 'pop', loop: 'float', amp: 10, per: 1.4 }),
    E(1010, 590, place(340), { a: 'pop', d: .15, rot: 5, loop: 'float', amp: 10, per: 1.5 }),
    T(960, 215, 'MÊME MATCH', 140, PAL.navy, { a: 'down', d: .05, dist: 200 }),
    T(960, 780, 'MÊMES PLACES', 130, PAL.coral, { a: 'up', w: 1404, dist: 200, sfx: 'stamp' }),
  ]);
  /* « Ceux qui paient par carte proposent plus du double. » : la barre de la carte s'envole */
  S(1406, SC, 'cream', [
    H, sol('cream'),
    E(800, SOL - 80, O.bar(160, { w: 170, fill: '#35D6B6', grow: { d: .3 } }), { a: 'none' }),
    E(1120, SOL - 205, O.bar(410, { w: 170, fill: VIOLET, grow: { w: 1411, dur: .7, sfx: 'rise' } }), { a: 'none' }),
    P(400, 600, { ...CL1, tient: '-:billet', k: [{ d: 0, p: 'tendG' }, { w: 1411, d: .2, p: 'regarde', o: { gy: -8, sl: 9, bo: .4 } }, { w: 1412, d: .2, p: 'surpris', act: 'sursaut' }, { w: 1414, p: 'decu' }] }),
    P(1520, 600, { ...HERO, tient: 'carte', ctient: '#5B3BF5', k: [{ d: 0, p: 'debout' }, { w: 1408, p: 'tend' }, { w: 1412, d: .3, p: 'joie', act: 'saut', n: 2 }] }),
    T(800, 640, 'ESPÈCES', 60, PAL.navy, { a: 'up', d: .3, dist: 120 }),
    T(1120, 395, 'CARTE', 60, PAL.navy, { a: 'up', w: 1411, d: .5, dist: 120 }),
    T(960, 215, 'PAR CARTE', 140, PAL.navy, { a: 'down', d: .05, dist: 200, hw: 1412 }),
    T(960, 215, 'PLUS DU DOUBLE', 140, PAL.coral, { a: 'stamp', w: 1412, sfx: 'stamp' }),
  ]);
  /* « Ce qui manque avec la carte a un nom : la douleur de payer. » : il cherche ce qui manque ; l'éclair en pointillés se remplit */
  S(1415, SC, 'green', [
    H, sol('green'),
    P(500, 640, { ...HERO, tient: 'carte', ctient: '#5B3BF5', k: [{ d: 0, p: 'montre', o: { gx: 5, gy: -3 } }, { w: 1417, p: 'pense', o: { gx: 7, gy: -5 } }, { w: 1425, p: 'surpris', act: 'sursaut', o: { gx: 8 } }] }),
    E(1180, 560, eclair(250, '#FFFFFF', true), { a: 'pop', w: 1417, rot: 10, sfx: 'pop', hw: 1425 }),
    E(1180, 560, eclair(250), { a: 'stamp', w: 1425, rot: 10, sfx: 'thud', loop: 'shake', amp: 5, lw: 1425, ldur: .5 }),
    T(1250, 215, 'CE QUI MANQUE', 120, '#FFFFFF', { a: 'down', d: .05, dist: 200, hw: 1424 }),
    T(1250, 215, 'LA DOULEUR DE PAYER', 110, '#FFFFFF', { a: 'down', w: 1424, dist: 200, sfx: 'stamp' }),
  ]);
  /* « Avec un billet, tu vois l'argent partir. » : il tend le billet, le billet s'envole, il se crispe */
  S(1428, SC, 'yellow', [
    H, sol('yellow'),
    comptoir(1250, 300, 310),
    P(700, 640, { ...HERO, tient: 'billet', dir: .6, k: [{ d: 0, p: 'debout', dir: .6 }, { w: 1430, p: 'tend', dir: .6 }, { w: 1431, d: .1, p: 'tend', tient: null, dir: .6 }, { w: 1432, d: .1, p: 'regarde', o: { sa: 8, bc: -.6, gy: -5, aD: 50, fD: 20 } }, { w: 1434, p: 'douleur', act: 'sursaut', dir: 0 }] }),
    E(930, 520, billet(170), { a: 'none', w: 1431, d: .1, rot: -8, m: [{ w: 1431, d: .15, dx: 200, dy: -150, r: 20, dur: .5, sfx: 'whoosh' }, { w: 1433, dx: 900, dy: -520, r: 70, o: 0, dur: .8 }] }),
    E(900, 400, eclair(130), { a: 'drop', w: 1434, rot: 14, sfx: 'thud' }),
    T(600, 205, 'AVEC UN BILLET', 120, PAL.navy, { a: 'down', d: .05, dist: 200 }),
    T(1400, 330, "L'ARGENT PART", 120, PAL.coral, { a: 'stamp', w: 1433, sfx: 'stamp' }),
  ]);
  /* « Avec une carte, rien ne quitte ta main. » : gros plan, la carte est toujours là */
  S(1435, SC, 'cream', [
    H,
    P(520, 1100, { ...HERO, tient: 'carte', ctient: '#5B3BF5', k: [{ d: 0, p: 'montre', o: { gx: 6, gy: -3 } }, { w: 1438, p: 'montre', o: { gx: 6, gy: -3, sl: 9 }, act: 'hoche' }, { w: 1441, p: 'montre', o: { gx: 0, gy: 0, bc: .9, bo: .4 } }] }, 1200),
    T(1340, 190, 'AVEC UNE CARTE', 100, PAL.navy, { a: 'down', d: .05, dist: 160 }),
    T(1340, 400, 'RIEN NE QUITTE', 120, PAL.navy, { a: 'up', w: 1438, dist: 200 }),
    T(1340, 570, 'TA MAIN', 170, PAL.coral, { a: 'stamp', w: 1441, sfx: 'stamp' }),
  ]);
  /* « Attention : l'écart n'est pas toujours aussi énorme. » : la chercheuse lève la main, la grande barre redescend */
  S(1443, SC, 'green', [
    H, sol('green'),
    P(420, 620, { ...CH1, x: -400, k: [{ d: 0, x: 0, dur: .5 }, { d: .52, p: 'leve', o: { bc: 0, bo: .3, sl: 6 }, dir: 0 }, { w: 1445, p: 'croise', act: 'non' }, { w: 1448, p: 'montre', o: { gx: 7 } }] }),
    E(1180, SOL - 80, O.bar(160, { w: 170, fill: '#FFFFFF', grow: { d: .15 } }), { a: 'none' }),
    E(1460, SOL - 205, O.bar(410, { w: 170, fill: LIME, grow: { d: .25 } }), { a: 'none', org: '50% 100%', m: [{ w: 1446, s: .62, dur: .7, e: 'inOut', sfx: 'swish' }] }),
    T(1100, 215, 'ATTENTION', 160, LIME, { a: 'stamp', d: .05, sfx: 'stamp' }),
    T(1100, 360, 'PAS TOUJOURS ÉNORME', 84, '#FFFFFF', { a: 'up', w: 1446, dist: 160 }),
  ]);
  /* « En 2024, une analyse de 71 articles de recherche » : ils épluchent la pile d'articles */
  S(1450, SC, 'yellow', [
    H, sol('yellow'),
    E(960, 250, Tx(cnt({ from: 2001, to: 2024, d: .1, dur: .5, sfx: 'tick' }), 230, PAL.navy), { a: 'pop' }),
    P(380, 600, { ...CH3, tient: 'stylo:feuille', k: [{ d: 0, p: 'ecrit', trace: [-60, -330, 10, -330, 1] }, { w: 1455, p: 'regarde', o: { gy: -6, sl: 8 } }, { w: 1457, p: 'ecrit', trace: [-60, -330, 10, -330, 1] }] }),
    P(1540, 600, { ...CH2, tient: '-:feuille', k: [{ d: .1, p: 'pencheG', o: { gy: 5 } }, { w: 1454, p: 'montreG', o: { gy: 3 } }, { w: 1458, p: 'fier' }] }),
    E(960, 710, pile(380), { a: 'drop', w: 1453, d: -.2, sfx: 'thud' }),
    E(960, 480, Tx(cnt({ from: 0, to: 71, w: 1455, d: -.25, dur: .6, suf: ' ARTICLES', sfx: 'tick' }), 130, PAL.coral), { a: 'pop', w: 1455, d: -.3 }),
  ]);
  /* « conclut que l'effet est réel, mais petit. » */
  S(1459, SC, 'green', [
    H, sol('green'),
    P(440, 620, { ...CH1, k: [{ d: 0, p: 'montre', o: { gx: 6 } }, { w: 1463, p: 'leve', act: 'hoche' }, { w: 1465, main: [120, -470], o: { bc: .2, sl: 4, gx: 5, gy: -4, tete: 5 } }] }),
    E(1150, 580, O.check({ w: 300, col: LIME, sw: 54, draw: { w: 1463, sfx: 'pop' } }), { a: 'none', w: 1463 }),
    T(1250, 240, "L'EFFET EST RÉEL", 130, '#FFFFFF', { a: 'down', w: 1461, dist: 200, hw: 1464 }),
    T(1250, 240, 'MAIS PETIT', 170, LIME, { a: 'stamp', w: 1464, sfx: 'stamp' }),
    E(1540, 610, O.coin('€', { w: 120, small: '' }), { a: 'pop', w: 1465, sfx: 'pop' }),
  ]);
  /* « Petit. Mais répété à chaque passage en caisse. » : il passe de caisse en caisse, la carte bipe à chaque fois */
  S(1466, SC, 'cream', [
    H, sol('cream'),
    ...[620, 1000, 1380].map(x => comptoir(x, 130, 290)),
    ...[620, 1000, 1380].map((x, j) => E(x, 480, terminal(110), { a: 'none', m: [{ ...[{ d: .62 }, { w: 1469, d: -.08 }, { w: 1471, d: .22 }][j], dy: -10, dur: .1 }, { ...[{ d: .72 }, { w: 1469, d: .02 }, { w: 1471, d: .32 }][j], dy: 0, dur: .2, sfx: 'ding' }] })),
    ...[620, 1000, 1380].map((x, j) => E(x, 345, O.coin('€', { w: 90, small: '' }), { a: 'up', ...[{ d: .7 }, { w: 1469, d: 0 }, { w: 1471, d: .3 }][j], dist: 120 })),
    P(960, 560, { ...HERO, tient: 'carte', ctient: '#5B3BF5', x: -1050, dir: 1, k: [
      { d: 0, x: -719, dur: .5 }, { d: .55, main: [231, -450], act: 'tap' }, { w: 1467, x: -244, dur: .45 }, { w: 1469, d: -.15, main: [231, -450], act: 'tap' },
      { w: 1470, d: -.2, x: 231, dur: .45 }, { w: 1471, d: .15, main: [231, -450], act: 'tap' }, { w: 1473, p: 'fier', dir: 0 }] }),
    T(960, 205, 'PETIT', 150, PAL.navy, { a: 'down', d: .05, dist: 200, hw: 1469 }),
    T(960, 205, 'MAIS RÉPÉTÉ', 150, PAL.coral, { a: 'stamp', w: 1469, sfx: 'stamp' }),
  ]);
  /* « Le repère : avant le bip, lis le total. » : la carte s'arrête à mi-chemin, il lève les yeux vers l'afficheur */
  S(1474, SC, 'yellow', [
    H, sol('yellow'),
    comptoir(1300, 300, 310),
    E(1300, 440, terminal(150), { a: 'none' }),
    E(1640, 360, afficheur(380, 'TOTAL'), { a: 'none', m: [{ w: 1479, s: 1.12, dur: .2, sfx: 'pop' }, { w: 1480, d: .1, s: 1.05, dur: .3 }] }),
    P(760, 640, { ...HERO, tient: 'carte', ctient: '#5B3BF5', x: -300, dir: .6, k: [{ d: 0, x: 0, dur: .5, dir: .6 }, { d: .52, p: 'tend', o: { bc: .6 }, dir: .6 }, { w: 1476, p: 'leve', o: { eo: 1.3, sl: 9, bo: .3 }, act: 'sursaut', dir: .6 }, { w: 1479, p: 'leve', o: { gx: 9, gy: -7, sl: 8, tete: -6 }, dir: .6 }] }),
    E(1210, 395, svg(520, 520, 150, `<path d="M10,140 Q260,60 510,10" fill="none" stroke="${PAL.coral}" stroke-width="10" stroke-linecap="round" ${draw({ w: 1479, dur: .4 })}/>`), { a: 'none', cut: false }),
    T(400, 205, 'LE REPÈRE', 130, PAL.coral, { a: 'stamp', d: .05, sfx: 'stamp' }),
    repere('AVANT LE BIP, LIS LE TOTAL', { w: 1476 }),
  ]);
  /* « Et dis-le dans ta tête. » : il se le répète, les yeux fermés, et seulement après il pose la carte */
  S(1482, SC, 'green', [
    H, sol('green'),
    comptoir(1620, 300, 310),
    E(1620, 440, terminal(150), { a: 'none', m: [{ w: 1486, d: .52, dx: 10, r: 3, dur: .1 }, { w: 1486, d: .64, dx: 0, r: 0, dur: .25, sfx: 'ding' }] }),
    P(1180, 600, { ...HERO, tient: 'carte', ctient: '#5B3BF5', x: 110, dir: .4, k: [{ d: 0, p: 'pense', o: { gx: 5, gy: -6 }, dir: .3 }, { w: 1484, p: 'pense', o: { eo: .12, bc: .6 }, act: 'hoche', dir: 0 }, { w: 1486, d: .3, main: vers(1180, 600, 1552, 450, 110), act: 'tap', o: { bc: .9, gx: 7 }, dir: .6 }] }),
    E(820, 330, `<div style="transform:scaleX(-1)">${O.bubble({ w: 520, fill: '#FFFFFF' })}</div>`, { a: 'pop', d: .1, sfx: 'pop' }),
    T(820, 290, 'TOTAL', 170, PAL.navy, { a: 'pop', d: .28, loop: 'pulse', amp: .04, per: .9 }),
    repere('AVANT LE BIP, LIS LE TOTAL', { a: 'none', sfx: undefined }),
  ]);
}

/* ===== plans/12-fin.js ===== */
/* ===== FIN — LE RÉCAPITULATIF (scène 12, mots 1487 à 1565, 519,76 à 549,6 s) =====
   Les 4 dernières secondes : le cadre de droite (620 × 350, centré en 1480, 430) reste VIDE, YouTube y affiche la vidéo suggérée. */
{
  V.keywords.push(1488, 1490, 1494, 1496, 1500, 1503, 1505, 1509, 1514, 1518, 1532, 1544, 1548, 1549, 1565);
  const SC = 12;
  const T = (x, y, txt, size, col, an = {}) => E(x, y, Tx(txt, size, col), an);
  const vers = (X, h, sx, sy, xl = 0, s0 = SOL) => [Math.round(((sx - X) * 700) / h - xl), Math.round(((sy - s0) * 700) / h)];
  const N = PAL.navy, C = PAL.coral;
  /* ----- les neuf vignettes : un piège, un objet (dessins génériques dans un carré de 176) ----- */
  const ICONE = [
    `<path d="M26 50 H50 L68 114 H134 L148 68 H56" fill="none" stroke="${N}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><circle cx="78" cy="138" r="11" fill="${N}"/><circle cx="126" cy="138" r="11" fill="${N}"/><rect x="74" y="74" width="26" height="34" rx="5" fill="${C}"/><rect x="104" y="80" width="24" height="28" rx="5" fill="${VIOLET}"/>`,
    `<path d="M70 128 V54 L130 40 V114" fill="none" stroke="${N}" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="54" cy="130" rx="20" ry="14" fill="${C}"/><ellipse cx="114" cy="116" rx="20" ry="14" fill="${C}"/>`,
    `<g fill="${N}"><rect x="30" y="66" width="116" height="9" rx="4"/><rect x="30" y="104" width="116" height="9" rx="4"/><rect x="30" y="142" width="116" height="9" rx="4"/></g><g fill="#BDAEFF"><rect x="40" y="42" width="22" height="24" rx="4"/><rect x="114" y="44" width="22" height="22" rx="4"/><rect x="42" y="118" width="22" height="24" rx="4"/><rect x="112" y="120" width="22" height="22" rx="4"/><rect x="42" y="82" width="20" height="22" rx="4"/><rect x="116" y="82" width="20" height="22" rx="4"/></g><rect x="72" y="76" width="32" height="28" rx="5" fill="${C}"/>`,
    `<path d="M54 56 H140 a10 10 0 0 1 10 10 V114 a10 10 0 0 1 -10 10 H54 L26 90 Z" fill="${VIOLET}"/><text x="98" y="112" text-anchor="middle" font-size="60" fill="#FFFFFF">€</text><path d="M30 132 L152 50" stroke="${C}" stroke-width="12" stroke-linecap="round"/>`,
    `<text x="90" y="116" text-anchor="middle" font-size="70" fill="${C}">9,99</text>`,
    `<rect x="40" y="32" width="96" height="118" rx="10" fill="none" stroke="${N}" stroke-width="6" stroke-dasharray="12 9" opacity=".55"/><rect x="60" y="62" width="56" height="88" rx="8" fill="${VIOLET}"/><rect x="60" y="92" width="56" height="24" fill="${LIME}"/>`,
    `<rect x="82" y="40" width="12" height="104" fill="${N}"/><rect x="56" y="140" width="64" height="12" rx="6" fill="${N}"/><g fill="#7A5CFF"><rect x="40" y="70" width="96" height="8" rx="4"/><rect x="40" y="104" width="96" height="8" rx="4"/><rect x="40" y="136" width="96" height="8" rx="4"/></g><g fill="${C}"><rect x="46" y="52" width="22" height="18" rx="4"/><rect x="108" y="52" width="22" height="18" rx="4"/><rect x="46" y="86" width="22" height="18" rx="4"/><rect x="108" y="86" width="22" height="18" rx="4"/><rect x="46" y="118" width="22" height="18" rx="4"/><rect x="108" y="118" width="22" height="18" rx="4"/></g>`,
    `<rect x="26" y="50" width="124" height="88" rx="12" fill="#FFFFFF" stroke="${N}" stroke-width="7"/><circle cx="52" cy="80" r="13" fill="${C}"/><circle cx="88" cy="80" r="13" fill="${C}"/><g fill="none" stroke="${N}" stroke-width="5" opacity=".5"><circle cx="124" cy="80" r="11"/><circle cx="52" cy="114" r="11"/><circle cx="88" cy="114" r="11"/><circle cx="124" cy="114" r="11"/></g>`,
    `<rect x="26" y="52" width="124" height="82" rx="12" fill="${N}"/><rect x="40" y="70" width="28" height="22" rx="5" fill="${LIME}"/><rect x="40" y="108" width="62" height="8" rx="4" fill="#FFFFFF" opacity=".7"/>`,
  ];
  const vig = i => svg(176, 176, 176, `<rect x="4" y="4" width="168" height="168" rx="34" fill="#FFFFFF" stroke="${VIOLET}" stroke-width="8"/>${ICONE[i]}<circle cx="28" cy="28" r="25" fill="${C}"/><text x="28" y="41" text-anchor="middle" font-size="36" fill="#FFFFFF">${i + 1}</text>`);
  const vide = i => svg(176, 176, 176, `<rect x="6" y="6" width="164" height="164" rx="34" fill="rgba(255,255,255,.22)" stroke="${VIOLET}" stroke-width="7" stroke-dasharray="20 14" opacity=".55"/>`);
  const VX = i => 160 + i * 200, VY = 218;
  // la rangée : les vignettes déjà vues restent, les nouvelles [n°, mot, décalage] entrent sur leur mot
  const rang = (vues, news = [], an = () => ({})) => [
    ...[...Array(9)].map((_, i) => i >= vues ? E(VX(i), VY, vide(i), { a: 'none', cut: false }) : ''),
    ...[...Array(vues)].map((_, i) => E(VX(i), VY, vig(i), { a: 'none', ...an(i) })),
    ...news.map(([i, w, d = 0]) => E(VX(i), VY, vig(i), { a: 'stamp', w, d, sfx: 'pop' })),
  ].join('');
  const XG = 420, XD = 1500;
  const dit = (x, l1, l2, w, d = 0, s1 = 110, s2 = 110, c1 = 'var(--ink)', c2 = 'var(--a1)') => T(x, l2 ? 540 : 600, l1, s1, c1, { a: x < 960 ? 'left' : 'right', w, d, dist: 500 }) + (l2 ? T(x, 668, l2, s2, c2, { a: 'up', w, d: d + .12, dist: 160 }) : '');
  const toi = k => P(960, 520, { ...HERO, k });

  /* « On récapitule. » */
  S(1487, SC, 'cream', [
    sol('cream'),
    rang(0),
    toi([{ d: 0, p: 'debout' }, { d: .3, p: 'leve', o: { bc: .9, bo: .4 }, act: 'hoche' }]),
    T(XG, 600, 'ON', 150, N, { a: 'left', d: .05, dist: 500 }),
    T(XD, 600, 'RÉCAPITULE', 140, C, { a: 'stamp', w: 1488, sfx: 'stamp' }),
  ]);
  /* « Le chariot trop grand. La musique lente. » */
  S(1489, SC, 'yellow', [
    sol('yellow'),
    rang(0, [[0, 1490, -.05], [1, 1494, -.05]]),
    toi([{ d: 0, p: 'montreG', o: { gy: -6 } }, { w: 1492, p: 'pencheG', o: { sl: 8 } }, { w: 1494, d: -.1, p: 'montre', o: { gy: -6 } }]),
    dit(XG, 'LE CHARIOT', 'TROP GRAND', 1490), dit(XD, 'LA MUSIQUE', 'LENTE', 1494, -.05),
  ]);
  /* « L'étagère bien placée. Le prix barré. » */
  S(1496, SC, 'green', [
    sol('green'),
    rang(2, [[2, 1496, .1], [3, 1500, -.05]]),
    toi([{ d: 0, p: 'montreG', o: { gy: -6 } }, { w: 1498, p: 'pense', o: { gx: -6 } }, { w: 1500, d: -.1, p: 'montre', o: { gy: -6 } }]),
    dit(XG, "L'ÉTAGÈRE", 'BIEN PLACÉE', 1496, .1), dit(XD, 'LE PRIX', 'BARRÉ', 1500, -.05),
  ]);
  /* « Le 9,99. Le paquet qui rétrécit. » */
  S(1502, SC, 'cream', [
    sol('cream'),
    rang(4, [[4, 1503, -.05], [5, 1505, -.05]]),
    toi([{ d: 0, p: 'montreG', o: { gy: -6 } }, { w: 1504, p: 'hausse' }, { w: 1505, d: -.1, p: 'montre', o: { gy: -6 } }, { w: 1507, p: 'montre', o: { gy: -6, sa: 5, bc: -.3 } }]),
    dit(XG, 'LE 9,99', '', 1503, -.05, 170), dit(XD, 'LE PAQUET', 'QUI RÉTRÉCIT', 1505, -.05),
  ]);
  /* « Les rayons de la caisse. Les tampons offerts. » */
  S(1508, SC, 'yellow', [
    sol('yellow'),
    rang(6, [[6, 1509, -.05], [7, 1514, -.05]]),
    toi([{ d: 0, p: 'montreG', o: { gy: -6 } }, { w: 1512, p: 'croise' }, { w: 1514, d: -.1, p: 'montre', o: { gy: -6 } }]),
    dit(XG, 'LES RAYONS', 'DE LA CAISSE', 1509, -.05), dit(XD, 'LES TAMPONS', 'OFFERTS', 1514, -.05),
  ]);
  /* « Et la carte qui ne fait pas mal. » : les neuf sont là */
  S(1516, SC, 'green', [
    sol('green'),
    rang(8, [[8, 1518, -.05]]),
    toi([{ d: 0, p: 'pense', o: { gx: 6 } }, { w: 1518, d: -.1, p: 'montre', o: { gy: -6 } }, { w: 1521, p: 'joie', o: { bo: .4 } }]),
    dit(XG, 'ET LA CARTE', '', 1517, 0, 120), dit(XD, 'QUI NE FAIT', 'PAS MAL', 1519, 0, 100, 130),
  ]);
  /* « Aucun de ces pièges ne te force la main. » : il montre ses deux mains, libres */
  S(1524, SC, 'cream', [
    sol('cream'),
    rang(9),
    toi([{ d: 0, p: 'hausse', o: { gy: -4 } }, { w: 1528, p: 'joie', o: { bc: .3, bo: 0, sl: 4 } }, { w: 1531, p: 'hausse', o: { bc: .6 } }]),
    dit(XG, 'AUCUN PIÈGE', '', 1524, .08, 120, 110, N), dit(XD, 'NE TE FORCE', 'LA MAIN', 1528, 0, 100, 130),
  ]);
  /* « Ils comptent sur une seule chose : que tu ne les voies pas. » : les vignettes s'effacent, il a les mains sur les yeux */
  S(1533, SC, 'yellow', [
    sol('yellow'),
    rang(9, [], i => ({ m: [{ w: 1539, d: i * .04, o: .18, s: .9, dur: .4 }] })),
    toi([{ d: 0, p: 'pense', o: { gy: -6 } }, { w: 1536, p: 'leve', o: { bc: .2 } }, { w: 1539, d: -.05, p: 'debout', main: [34, -512], mainG: [-34, -512], o: { bc: -.2 } }]),
    dit(XG, 'UNE SEULE', 'CHOSE', 1536, -.2, 110, 140), dit(XD, 'QUE TU NE', 'LES VOIES PAS', 1539, 0, 100, 110),
  ]);
  /* « Maintenant, tu les vois. » : il ouvre grand les yeux, les neuf vignettes se rallument */
  S(1545, SC, 'green', [
    sol('green'),
    rang(9, [], i => ({ m: [{ d: .12 + i * .05, s: 1.14, dur: .16 }, { d: .3 + i * .05, s: 1, dur: .25 }] })),
    toi([{ d: 0, p: 'surpris', o: { eo: 1.7 } }, { d: .45, p: 'joie', o: { eo: 1.3 }, act: 'saut' }]),
    T(XG, 600, 'MAINTENANT', 120, '#FFFFFF', { a: 'left', d: .02, dist: 500 }),
    T(XD, 600, 'TU LES VOIS', 140, LIME, { a: 'stamp', d: .1, sfx: 'ding' }),
  ]);
  /* « Abonne-toi pour ne rater aucun piège. » : il appuie sur le bouton (dessin générique, sans logo) ; le cadre de droite reste libre */
  S(1549, SC, 'cream', [
    sol('cream'),
    E(500, 530, `<svg width="560" height="150" viewBox="0 0 560 150"><rect width="560" height="150" rx="75" fill="${C}"/><text x="280" y="106" text-anchor="middle" font-size="96" fill="#FFFFFF">S'ABONNER</text></svg>`, { a: 'pop', d: .05, sfx: 'pop', hw: 1549, hd: 1.08, m: [{ d: .98, s: .93, dur: .1 }] }),
    E(500, 530, `<svg width="560" height="150" viewBox="0 0 560 150"><rect width="560" height="150" rx="75" fill="${LIME}" stroke="${N}" stroke-width="8"/><text x="250" y="106" text-anchor="middle" font-size="96" fill="${N}">ABONNÉ</text><path d="M420 78 l22 24 l44 -52" fill="none" stroke="${N}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/></svg>`, { a: 'pop', d: 1.08, sfx: 'ding' }),
    P(1000, 600, { ...HERO, k: [{ d: 0, p: 'regardeG', o: { sl: 8 } }, { d: .8, p: 'regardeG', mainG: vers(1000, 600, 800, 532), act: 'tap' }, { d: 1.4, p: 'debout', o: { bc: 1, bo: .4 }, mainG: [-150, -470] }, { w: 1553, p: 'debout', o: { bc: .9 }, mainG: [-150, -470], act: 'hoche' }] }),
    T(500, 250, 'ABONNE-TOI', 170, C, { a: 'stamp', d: .02, sfx: 'stamp' }),
    T(500, 760, 'NE RATE AUCUN PIÈGE', 90, N, { a: 'up', w: 1551, dist: 160 }),
  ]);
  /* « Et si tu veux continuer, la vidéo suivante est juste là. » : il montre du doigt le cadre vide, à droite */
  S(1555, SC, 'yellow', [
    sol('yellow'),
    E(1480, 430, `<svg width="680" height="410" viewBox="0 0 680 410"><rect x="6" y="6" width="668" height="398" rx="26" fill="none" stroke="${C}" stroke-width="10" stroke-dasharray="34 22"/></svg>`, { a: 'none', cut: false }),
    P(760, 640, { ...HERO, k: [{ d: 0, p: 'debout', o: { bc: .8 } }, { w: 1558, p: 'pense', o: { gx: 6 } }, { w: 1560, p: 'montre', o: { gx: 8, gy: -4, bc: .9 } }, { w: 1564, p: 'montre', o: { gx: 0, gy: 0, bc: 1, bo: .4 }, act: 'hoche' }] }),
    E(1040, 400, O.arrow({ w: 150, fill: C }), { a: 'left', w: 1560, d: .1, dist: 300, sfx: 'whoosh', loop: 'float', amp: 0 }),
    T(540, 180, 'TU VEUX CONTINUER ?', 96, N, { a: 'down', d: .05, dist: 160, hw: 1560 }),
    T(540, 180, 'LA VIDÉO SUIVANTE', 104, N, { a: 'down', w: 1560, dist: 160 }),
    T(1480, 740, 'JUSTE LÀ', 150, C, { a: 'stamp', w: 1564, sfx: 'pop' }),
  ]);
}

})();
