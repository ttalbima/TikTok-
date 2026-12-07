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
