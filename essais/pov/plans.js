/* ESSAI « point de vue toi » (05/12/2026) — passage de la 009 (« Avec un billet… Avec une carte… »), voix existante.
   Toute la scène est vue par les yeux du spectateur : ce sont SES mains qui tiennent le billet, le portefeuille, la carte. */
(function () {
  const { E, Tx, shot, PAL: P, TINT: T } = V;
  const svg = (w, vw, vh, inner) => `<svg width="${w}" height="${(w * vh) / vw}" viewBox="0 0 ${vw} ${vh}" style="overflow:visible">${inner}</svg>`;
  const cnt = o => `<span data-count='${JSON.stringify(o)}'></span>`;
  const draw = o => `data-draw='${JSON.stringify(o)}'`;
  /* ----- objets propres à cette vidéo (génériques, sans logo) ----- */
  O.card = (o = {}) => {
    const { w = 560, fill = P.navy, ink = P.cream } = o;
    return svg(w, 560, 350,
      `<rect width="560" height="350" rx="34" fill="${fill}"/>
       <rect x="50" y="110" width="96" height="74" rx="12" fill="${P.yellow}"/><path d="M50,147 H146 M98,110 V184" stroke="${T.yellow2}" stroke-width="6"/>
       <g fill="${ink}" opacity=".85">${[0, 1, 2, 3].map(g => [0, 1, 2, 3].map(i => `<circle cx="${62 + g * 118 + i * 24}" cy="250" r="8"/>`).join('')).join('')}</g>
       <rect x="50" y="290" width="200" height="16" rx="8" fill="${ink}" opacity=".5"/>`);
  };
  O.wallet = (o = {}) => {
    const { w = 600, fill = T.coral2, ink = P.cream } = o;
    return svg(w, 600, 420,
      `<rect width="600" height="420" rx="40" fill="${fill}"/><rect x="0" y="0" width="600" height="150" rx="40" fill="rgba(0,0,0,.22)"/>
       <rect x="400" y="170" width="200" height="110" rx="26" fill="rgba(0,0,0,.28)"/><circle cx="452" cy="225" r="24" fill="${ink}"/>
       <path d="M40,330 H360" stroke="${ink}" stroke-width="10" stroke-dasharray="26 18" opacity=".5"/>`);
  };
  O.terminal = (o = {}) => {
    const { w = 400, fill = P.navy } = o;
    return svg(w, 400, 640,
      `<rect width="400" height="640" rx="44" fill="${fill}"/><rect x="40" y="46" width="320" height="210" rx="18" fill="${T.green2}"/>
       <g fill="${P.cream}">${[0, 1, 2, 3].map(r => [0, 1, 2].map(c => `<rect x="${56 + c * 104}" y="${300 + r * 78}" width="80" height="54" rx="12"/>`).join('')).join('')}</g>`);
  };
  O.croissant = (o = {}) => {
    const { w = 520 } = o;
    return svg(w, 520, 320,
      `<path d="M10,290 Q0,40 260,20 Q520,40 510,290 Q430,210 260,215 Q90,210 10,290 Z" fill="${T.yellow2}"/>
       <g stroke="${P.cream}" stroke-width="14" stroke-linecap="round" opacity=".8"><path d="M130,70 L160,205 M260,36 V210 M390,70 L360,205"/></g>`);
  };
  O.cup = (o = {}) => {
    const { w = 420, fill = P.cream, ink = P.navy } = o;
    return svg(w, 420, 440,
      `<g fill="none" stroke="${fill}" stroke-width="16" stroke-linecap="round" opacity=".7"><path d="M130,90 q-30,-40 0,-80 M210,90 q-30,-40 0,-80"/></g>
       <path d="M300,190 h50 a60,60 0 0 1 0,130 h-60" fill="none" stroke="${fill}" stroke-width="34"/>
       <path d="M30,140 H310 V300 a110,110 0 0 1 -110,110 h-60 a110,110 0 0 1 -110,-110 Z" fill="${fill}"/>
       <rect x="60" y="170" width="220" height="36" rx="18" fill="${ink}" opacity=".85"/>`);
  };
  O.ball = (o = {}) => {
    const { w = 420 } = o;
    return svg(w, 420, 420,
      `<circle cx="210" cy="210" r="205" fill="${P.coral}"/>
       <g fill="none" stroke="${P.navy}" stroke-width="14"><path d="M5,210 H415 M210,5 V415"/><path d="M60,70 Q210,210 60,350 M360,70 Q210,210 360,350"/></g>`);
  };
  O.ticket = (o = {}) => {
    const { w = 520, fill = P.cream, ink = P.navy } = o;
    return svg(w, 520, 240,
      `<path d="M0,0 H520 V80 a40,40 0 0 0 0,80 V240 H0 V160 a40,40 0 0 0 0,-80 Z" fill="${fill}"/>
       <path d="M370,20 V220" stroke="${ink}" stroke-width="8" stroke-dasharray="18 14" opacity=".6"/>
       <text x="205" y="150" text-anchor="middle" font-size="96" fill="${ink}">PLACE</text>`);
  };
  O.bolt = (o = {}) => {
    const { w = 300, fill = P.yellow } = o;
    return svg(w, 300, 460, `<path d="M190,0 L20,260 H140 L100,460 L290,180 H160 Z" fill="${fill}"/>`);
  };
  O.envelope = (o = {}) => {
    const { w = 560, fill = P.cream, ink = P.navy } = o;
    return svg(w, 560, 380,
      `<rect width="560" height="380" rx="20" fill="${fill}"/><path d="M0,20 L280,220 L560,20" fill="none" stroke="${ink}" stroke-width="14" opacity=".55"/>
       <circle cx="280" cy="250" r="46" fill="${P.coral}"/>`);
  };


  V.style = 2;
  V.keywords = [2, 5, 9, 11, 15, 17, 22, 25, 28, 30, 32, 34, 39];
  const S = (w, scene, bg, html) => shot({ w, bg, scene, html });
  const PEAU = '#FFCFB8', PEAU2 = '#C68B6A', VIOLET = '#5B3BF5', LIME = '#C8F560', MANCHE = P.coral;

  /* ----- tes mains, vues à la première personne (elles montent du bas de l'écran) ----- */
  // main droite qui tient un objet entre le pouce et les doigts ; le point de prise est au centre de l'élément
  const tient = (objet, o = {}) => `<svg width="700" height="2000" viewBox="-350 -1000 700 2000" style="overflow:visible"><g transform="rotate(${o.rot == null ? -8 : o.rot})">
    <path d="M-104 330 L-130 1100 L150 1100 L112 330 Z" fill="${MANCHE}"/><rect x="-120" y="296" width="250" height="78" rx="30" fill="#FF86A4"/>
    <rect x="-112" y="40" width="232" height="300" rx="84" fill="${PEAU}"/>
    <g transform="translate(${o.ox || 0} ${o.oy || -40}) rotate(${o.orot || 0})">${objet}</g>
    <ellipse cx="-50" cy="106" rx="56" ry="118" transform="rotate(34 -50 106)" fill="rgba(20,10,60,.16)"/>
    <ellipse cx="-58" cy="96" rx="52" ry="116" transform="rotate(34 -58 96)" fill="${PEAU}"/><ellipse cx="-20" cy="18" rx="28" ry="23" transform="rotate(34 -20 18)" fill="#FFE8DD"/>
    <path d="M-4 250 q34 22 70 2 M-20 300 q40 22 84 0" stroke="rgba(20,10,60,.13)" stroke-width="8" stroke-linecap="round" fill="none"/>
    ${[40, 86, 128].map((x, k) => `<rect x="${x - 22}" y="${-10 + k * 16}" width="44" height="86" rx="22" fill="${PEAU}"/><path d="M${x - 12} ${52 + k * 16} q12 10 24 0" stroke="rgba(20,10,60,.15)" stroke-width="6" stroke-linecap="round" fill="none"/>`).join('')}</g></svg>`;
  // objet centré sur son bord bas (il dépasse de la main vers le haut)
  const auDessus = (html, w, h, dy = 0) => `<g transform="translate(${-w / 2} ${-h + dy})">${html}</g>`;
  const billet = (w = 380) => auDessus(O.note('10 €', { w, fs: 120 }), w, (w * 250) / 520, 50);
  const carte = (w = 400) => auDessus(O.card({ w, fill: VIOLET, ink: '#FFFFFF' }), w, (w * 350) / 560, 60);
  // les deux pouces qui tiennent le portefeuille par le bas
  const pouces = () => `<svg width="1080" height="900" viewBox="0 0 1080 900" style="overflow:visible">
    ${[[190, 34], [890, -34]].map(([x, r]) => `<g transform="translate(${x} 0) rotate(${r})"><path d="M-110 190 L-150 1000 L170 1000 L120 190 Z" fill="${MANCHE}"/><rect x="-124" y="160" width="258" height="76" rx="30" fill="#FF86A4"/><rect x="-108" y="-40" width="224" height="250" rx="84" fill="${PEAU}"/><ellipse cx="${r > 0 ? 40 : -40}" cy="-70" rx="50" ry="104" transform="rotate(${r > 0 ? 26 : -26})" fill="${PEAU}"/><ellipse cx="${r > 0 ? 62 : -62}" cy="-128" rx="26" ry="22" fill="#FFE8DD"/></g>`).join('')}</svg>`;
  // la main de la caissière, paume ouverte, qui descend du haut de l'écran
  const paume = () => `<svg width="520" height="1800" viewBox="-260 -900 520 1800" style="overflow:visible"><g transform="rotate(8)">
    <path d="M-110 -330 L-140 -1100 L150 -1100 L116 -330 Z" fill="${T.green2 === undefined ? '#00A88A' : '#00A88A'}"/><rect x="-124" y="-372" width="256" height="76" rx="30" fill="#35D6B6"/>
    <rect x="-118" y="-330" width="240" height="270" rx="80" fill="${PEAU2}"/>
    ${[-92, -30, 32, 92].map((x, k) => `<rect x="${x - 27}" y="${-110}" width="54" height="${[150, 180, 172, 140][k]}" rx="27" fill="${PEAU2}"/>`).join('')}
    <ellipse cx="150" cy="-180" rx="40" ry="92" transform="rotate(-36 150 -180)" fill="${PEAU2}"/>
    <path d="M-70 -230 q70 50 150 6" stroke="rgba(20,10,60,.16)" stroke-width="8" stroke-linecap="round" fill="none"/></g></svg>`;
  const M = (x, y, html, an) => E(x, y, html, { a: 'up', dist: 900, ...an });

  /* ===== 1 — « Avec un billet, tu la sens. » — tu tends ton billet à la caissière… et ta main hésite ===== */
  S(0, 1, 'yellow', [
    E(400, 800, O.acteur({ peau: PEAU2, haut: '#00A88A', bas: '#1B1260', cheveux: '#1B1260', coiffure: 'chignon', h: 1000, k: [{ d: 0, p: 'debout' }, { w: 1, p: 'tend', o: { aD: 58, fD: 34, gx: 6, gy: 5, bc: .9, bo: .3 } }, { w: 4, p: 'regarde', o: { gx: 6, gy: 5, sl: 8, aD: 58, fD: 34, bc: .1 } }] }), { a: 'none', cut: false }),
    E(540, 1250, O.rect(1200, 500, P.navy, 0), { a: 'none' }), E(540, 1010, O.rect(1200, 44, '#7A5CFF', 0), { a: 'none', cut: false }),
    M(760, 1300, tient(billet()), { d: .1, sfx: 'whoosh', m: [{ w: 2, dx: -40, dy: -210, r: -5, dur: .4 }, { w: 3, d: .1, dx: 20, dy: -100, r: 4, dur: .3 }, { w: 5, dx: 0, dy: -140, r: -2, dur: .5 }], loop: 'shake', amp: 5, lw: 4, ldur: .9 }),
    E(900, 700, O.bolt({ w: 150, fill: P.coral }), { a: 'drop', w: 5, sfx: 'thud', rot: -14 }),
    E(500, 270, Tx('AVEC UN BILLET', 118, P.navy), { a: 'down', dist: 200, hw: 4 }),
    E(500, 270, Tx('TU LA SENS', 150, P.coral), { a: 'stamp', w: 4, sfx: 'stamp' }),
  ]);
  /* 2 — « Tu ouvres ton portefeuille, » — tu baisses les yeux, le portefeuille s'ouvre, les billets apparaissent */
  S(6, 1, 'green', [
    E(430, 640, O.note('10 €', { w: 430, fill: '#F7F5FF', ink: P.navy, fs: 120 }), { a: 'none', rot: -5, cut: false, m: [{ w: 7, d: .12, dy: -150, dur: .4 }] }),
    E(650, 660, O.note('10 €', { w: 430, fill: '#E2D9FF', ink: P.navy, fs: 120 }), { a: 'none', rot: 6, cut: false, m: [{ w: 7, d: .2, dy: -130, dur: .4 }] }),
    E(540, 800, O.wallet({ w: 800, fill: P.coral }), { a: 'up', dist: 700, sfx: 'whoosh' }),
    E(540, 660, O.rect(800, 190, '#D92C5F', 40), { a: 'up', dist: 700, org: '50% 100%', m: [{ w: 7, dy: 150, s: .96, o: 0, dur: .3, sfx: 'pop' }] }),
    E(540, 1330, pouces(), { a: 'up', dist: 700, cut: true }),
    E(500, 250, Tx('TU OUVRES', 150), { a: 'down', w: 7, dist: 200 }),
  ]);
  /* 3 — « tu comptes, tu vois l'argent partir. » — un, deux, trois… puis le billet quitte ta main */
  S(10, 1, 'cream', [
    M(540, 420, paume(), { a: 'down', dist: 900, w: 12, d: -.1, sfx: 'whoosh', m: [{ w: 15, dy: -900, dur: .5 }] }),
    M(660, 1240, tient(billet(360), { rot: -4 }), { d: .05, m: [{ w: 12, d: .1, dy: -150, dur: .35 }, { w: 14, dy: 40, dur: .4 }] }),
    E(420, 1030, O.note('10 €', { w: 330, fs: 120 }), { a: 'up', w: 10, d: .2, dist: 400, rot: -16, sfx: 'pop', m: [{ w: 12, d: .1, dy: -150, dur: .35 }, { w: 14, dx: 110, dy: -560, r: -6, s: .8, dur: .45, sfx: 'whoosh' }, { w: 15, dx: 110, dy: -1500, dur: .5 }] }),
    E(830, 1010, O.note('10 €', { w: 330, fs: 120 }), { a: 'up', w: 11, d: .15, dist: 400, rot: 14, sfx: 'pop', m: [{ w: 12, d: .1, dy: -150, dur: .35 }, { w: 14, dy: 40, dur: .4 }] }),
    E(250, 560, Tx(cnt({ from: 1, to: 3, d: .25, dur: .75, sfx: 'tick' }), 300, P.navy), { a: 'pop', d: .2, hw: 13 }),
    E(330, 600, Tx("L'ARGENT", 124, P.coral), { a: 'left', w: 14, dist: 500 }),
    E(330, 740, Tx('PART', 190, P.coral), { a: 'stamp', w: 15, sfx: 'stamp' }),
  ]);
  /* 4 — « Dix euros de moins dans ta poche, ça se remarque. » — tu regardes le vide dans ton portefeuille */
  S(16, 1, 'yellow', [
    E(360, 470, O.note('10 €', { w: 430, fill: '#F7F5FF', ink: P.navy, fs: 120 }), { a: 'none', rot: -5, cut: false }),
    E(720, 480, `<svg width="430" height="208" viewBox="0 0 430 208"><rect x="6" y="6" width="418" height="196" rx="18" fill="none" stroke="${P.coral}" stroke-width="10" stroke-dasharray="26 18"/></svg>`, { a: 'pop', rot: 6, cut: false, d: .1, loop: 'pulse', amp: .05, per: .8 }),
    E(540, 800, O.wallet({ w: 800, fill: P.coral }), { a: 'none', loop: 'shake', amp: 5, lw: 23, ldur: .6 }),
    E(540, 1330, pouces(), { a: 'none', cut: true }),
    E(500, 250, Tx('−10 €', 190, P.coral), { a: 'stamp', w: 16, d: .1, sfx: 'stamp', rot: -4 }),
    E(540, 1060, Tx('ÇA SE REMARQUE', 108, '#FFFFFF'), { a: 'up', w: 23, dist: 200, sfx: 'pop' }),
  ]);
  /* ===== 5 — « Avec une carte, tu poses, ça bipe, c'est fini. » — ta main pose la carte, BIP, elle repart ===== */
  S(26, 2, 'green', [
    E(540, 1010, O.rect(120, 500, '#1B1260', 30), { a: 'none' }),
    E(540, 560, O.terminal({ w: 400, fill: '#1B1260' }), { a: 'down', dist: 900, sfx: 'thud', m: [{ w: 30, d: .12, dy: -16, dur: .1 }, { w: 30, d: .22, dy: 0, dur: .25 }] }),
    E(540, 392, `<svg width="300" height="190" viewBox="0 0 300 190"><rect width="300" height="190" rx="14" fill="${LIME}"/><path d="M96 98 l40 40 l72 -86" fill="none" stroke="${P.navy}" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" ${draw({ w: 32, d: .05, dur: .25 })}/></svg>`, { a: 'pop', w: 32, cut: false, sfx: 'ding' }),
    E(540, 400, `<svg width="900" height="900" viewBox="-450 -450 900 900">${[250, 340, 430].map((r, k) => `<circle r="${r}" fill="none" stroke="#FFFFFF" stroke-width="${16 - k * 3}" opacity="${.8 - k * .2}" ${draw({ w: 32, d: k * .08, dur: .3 })}/>`).join('')}</svg>`, { a: 'none', w: 32, cut: false, hw: 34 }),
    M(640, 1420, tient(carte()), { w: 27, sfx: 'whoosh', m: [{ w: 30, d: -.1, dx: -70, dy: -330, r: 5, dur: .22, e: 'outExpo' }, { w: 30, d: .2, dx: -60, dy: -290, r: 4, dur: .3 }, { w: 33, d: .1, dx: 60, dy: 900, r: -6, dur: .4, e: 'inOut', sfx: 'swish' }] }),
    E(200, 250, Tx('BIP', 180, LIME), { a: 'stamp', w: 32, sfx: 'stamp', rot: -8 }),
    E(500, 1215, Tx("C'EST FINI", 170), { a: 'stamp', w: 34, sfx: 'stamp' }),
  ]);
  /* 6 — « Rien ne quitte ta main. » — la carte est toujours là, entre tes doigts */
  S(35, 2, 'cream', [
    E(540, 800, O.burst({ w: 900, col: LIME }), { a: 'spin', cut: false, loop: 'spin', per: 10 }),
    M(540, 1090, tient(carte(520), { rot: -5, oy: -50 }), { d: 0, dist: 500, loop: 'float', amp: 10, per: 1.3, m: [{ w: 38, s: 1.08, r: 3, dur: .3 }] }),
    E(500, 300, Tx('RIEN NE QUITTE', 124, P.navy), { a: 'down', dist: 200 }),
    E(500, 450, Tx('TA MAIN', 190, P.coral), { a: 'stamp', w: 38, sfx: 'stamp' }),
  ]);
})();
