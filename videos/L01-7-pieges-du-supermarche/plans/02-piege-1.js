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
