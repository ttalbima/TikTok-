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
