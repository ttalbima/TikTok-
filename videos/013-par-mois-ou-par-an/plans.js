/* Vidéo 013 — « 4,99 € par mois ou 60 € par an » — version JOUÉE PAR DES PERSONNAGES (05/12/2026 ; plans précédents : plans-v5.js)
   Plans calés sur les indices de mots de mots.json. Le fond suit le cycle de la palette. */
(function () {
  const { E, Tx, shot, PAL: P, TINT: T } = V;
  const cnt = o => `<span data-count='${JSON.stringify(o)}'></span>`;
  const svg = (w, vw, vh, inner) => `<svg width="${w}" height="${(w * vh) / vw}" viewBox="0 0 ${vw} ${vh}" style="overflow:visible">${inner}</svg>`;

  /* ----- objets propres à cette vidéo ----- */
  // calculatrice
  O.calc = (o = {}) => {
    const { w = 480, fill = P.navy, key = P.cream, scr = P.green, ink = P.cream } = o;
    let k = '';
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) k += `<rect x="${44 + c * 82}" y="${196 + r * 82}" width="62" height="62" rx="12" fill="${c === 3 ? P.coral : key}"/>`;
    return svg(w, 400, 540, `<rect width="400" height="540" rx="36" fill="${fill}"/><rect x="36" y="36" width="328" height="120" rx="14" fill="${scr}"/>
      <text x="340" y="126" text-anchor="end" font-size="90" fill="${ink}">× 12</text>${k}`);
  };
  // gobelet de café
  O.cup = (o = {}) => {
    const { w = 420, fill = P.cream, band = P.coral, lid = P.navy } = o;
    return svg(w, 400, 520, `<g fill="none" stroke="${fill}" stroke-width="14" stroke-linecap="round" opacity=".8"><path d="M150,10 q-24,34 0,68"/><path d="M250,0 q-24,40 0,80"/></g>
      <path d="M60,150 H340 L300,520 H100 Z" fill="${fill}"/><path d="M76,290 H324 L308,420 H92 Z" fill="${band}"/>
      <rect x="36" y="104" width="328" height="56" rx="20" fill="${lid}"/>`);
  };
  // croissant
  O.croissant = (o = {}) => {
    const { w = 400, fill = T.yellow2, ink = P.cream } = o;
    return svg(w, 420, 300, `<path d="M20,240 C10,90 130,10 210,10 C290,10 410,90 400,240 C390,290 330,290 320,240 C315,170 270,130 210,130 C150,130 105,170 100,240 C90,290 30,290 20,240 Z" fill="${fill}"/>
      <g stroke="${ink}" stroke-width="12" stroke-linecap="round" opacity=".7"><path d="M120,70 L150,140 M210,24 V120 M300,70 L270,140"/></g>`);
  };
  // sac de courses plein
  O.bag = (o = {}) => {
    const { w = 460, fill = P.cream } = o;
    return svg(w, 460, 540, `<rect x="250" y="0" width="60" height="260" rx="30" fill="${T.yellow2}" transform="rotate(14 280 130)"/>
      <rect x="120" y="60" width="110" height="200" rx="18" fill="${T.green2}"/><circle cx="330" cy="170" r="62" fill="${P.coral}"/>
      <path d="M40,200 H420 L390,540 H70 Z" fill="${fill}"/><path d="M150,200 q0,-70 80,-70 t80,70" fill="none" stroke="${fill}" stroke-width="18"/>
      <rect x="40" y="200" width="380" height="40" fill="rgba(0,0,0,.14)"/>`);
  };
  // téléphone générique
  O.phone = (o = {}) => {
    const { w = 420, fill = P.navy, screen = P.cream } = o;
    return svg(w, 420, 760, `<rect width="420" height="760" rx="56" fill="${fill}"/><rect x="26" y="26" width="368" height="708" rx="34" fill="${screen}"/>
      <rect x="150" y="44" width="120" height="22" rx="11" fill="${fill}"/>
      <g>${[0, 1, 2].map(i => `<rect x="60" y="${120 + i * 196}" width="300" height="160" rx="22" fill="${[P.coral, T.green2, P.yellow][i]}"/>`).join('')}</g>`);
  };

  // bloc-notes du chercheur (planche de couleur, lisible sur fond clair)
  O.bloc = (o = {}) => {
    const { w = 420, fill = P.navy, page = P.cream, clip = P.coral } = o;
    return svg(w, 200, 260, `<rect width="200" height="260" rx="16" fill="${fill}"/><rect x="18" y="34" width="164" height="208" rx="6" fill="${page}"/>
      <rect x="62" y="-12" width="76" height="46" rx="10" fill="${clip}"/>
      <g stroke="${fill}" stroke-width="9" stroke-linecap="round" opacity=".7"><path d="M40,90 H160 M40,130 H160 M40,170 H120"/></g>`);
  };


  /* ----- objets ajoutés pour la version jouée ----- */
  // petite calculatrice posée sur le comptoir
  const calcu = (w = 220) => { let k = ''; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) k += `<rect x="${34 + c * 82}" y="${150 + r * 78}" width="64" height="56" rx="12" fill="${c === 2 ? P.coral : P.cream}"/>`;
    return svg(w, 300, 400, `<rect width="300" height="400" rx="30" fill="#5B3BF5"/><rect x="30" y="30" width="240" height="90" rx="14" fill="#1B1260"/><rect x="170" y="62" width="80" height="26" rx="8" fill="${P.yellow}"/>${k}`); };
  // l'écran de la calculatrice en gros plan (le texte est posé par-dessus)
  const ecran = () => `<svg width="820" height="290" viewBox="0 0 820 290"><rect width="820" height="290" rx="44" fill="#5B3BF5"/><rect x="34" y="34" width="752" height="222" rx="26" fill="#1B1260"/></svg>`;
  // téléphone à écran sombre (les lignes sont posées par-dessus)
  const tel = (w = 360) => svg(w, 420, 760, `<rect width="420" height="760" rx="56" fill="${P.navy}"/><rect x="26" y="26" width="368" height="708" rx="34" fill="#1B1260"/><rect x="150" y="44" width="120" height="22" rx="11" fill="${P.navy}"/>`);
  // tableau blanc sur pieds
  const tableau = () => `<svg width="600" height="640" viewBox="0 0 600 640" style="overflow:visible"><path d="M90 400 L50 640 M510 400 L550 640" stroke="${P.navy}" stroke-width="16" stroke-linecap="round"/><rect width="600" height="420" rx="24" fill="${P.navy}"/><rect x="16" y="16" width="568" height="388" rx="14" fill="#FFFFFF"/></svg>`;
  // terminal de paiement générique
  const terminal = (w = 170) => svg(w, 400, 640, `<rect width="400" height="640" rx="44" fill="#1B1260"/><rect x="40" y="46" width="320" height="210" rx="18" fill="${T.green2}"/><g fill="${P.cream}">${[0, 1, 2, 3].map(r => [0, 1, 2].map(c => `<rect x="${56 + c * 104}" y="${300 + r * 78}" width="80" height="54" rx="12"/>`).join('')).join('')}</g>`);
  const loupe = (w = 260) => `<div style="transform:scaleX(-1)">${O.magnifier({ w, ring: P.navy })}</div>`;
  const FOIS = `<span style="font-size:1.5em;line-height:.6;vertical-align:-.06em">×</span>`;
  const piece = (w = 120) => O.coin('€', { w, small: '' });
  const bloc = (x, y, w, h, fill = P.navy) => E(x, y, O.rect(w, h, fill, 26), { a: 'none' });

  /* ----- aides ----- */
  V.style = 2;        // charte validée le 26/11/2026
  const S = (w, scene, bg, html) => shot({ w, bg, scene, html });
  // personnage posé sur la ligne de sol `sol`, centré en xc (o.h = taille)
  const A = (xc, sol, o, an = {}) => E(xc, sol - o.h * .477, o.html ? o.html(o) : O.acteur(o), { a: 'none', cut: false, ...an });
  // point de l'écran (X, Y) → coordonnées du personnage, pour main: / mainG: / trace:
  const vers = (xc, sol, h, X, Y, xl = 0) => { const s = h / 700; return [Math.round((X - xc) / s - xl), Math.round((Y - (sol - 24 * s)) / s)]; };
  const sol = (y, bg) => E(540, y, O.rect(1300, 14, bg === 'green' ? 'rgba(255,255,255,.28)' : 'rgba(42,30,140,.16)', 7), { a: 'none', cut: false });

  /* ----- les personnages (toujours les mêmes d'un plan à l'autre) ----- */
  const HERO = { peau: '#FFCFB8', haut: P.coral, bas: P.navy, cheveux: '#2A1E8C', coiffure: 'court' };            // « toi »
  const coiffe = (tete, vis = '') => o => O.acteur(o).replace('<g class="vis">', tete + '<g class="vis">' + vis);
  const LUNETTES = `<g fill="none" stroke="#1B1260" stroke-width="7"><circle cx="-36" cy="-512" r="27"/><circle cx="36" cy="-512" r="27"/><path d="M-9 -512 H9"/></g>`;
  const CHER = { peau: '#C68B6A', haut: '#5B3BF5', bas: P.navy, cheveux: '#1B1260', coiffure: 'boucle', blouse: true, html: coiffe('', LUNETTES) };   // le chercheur de 1998
  const VISIERE = `<path d="M-94 -566 Q0 -660 94 -566 Z" fill="${P.yellow}"/><rect x="-112" y="-574" width="224" height="18" rx="9" fill="#9BD12C"/>`;
  const BAR = { peau: '#8D5A44', haut: '#5B3BF5', bas: '#1B1260', cheveux: '#1B1260', coiffure: 'court', html: coiffe(VISIERE) };                 // le serveur du café
  const NV = { fill: T.green2, ink: P.navy };          // billet turquoise, encre indigo
  const NC = { fill: P.cream, ink: P.navy };           // billet blanc
  const NN = { fill: P.navy, ink: P.cream };           // billet indigo
  const tagMois = (x, y, w, an = {}) => E(x, y, O.tag('4,99 €', { w, sub: 'PAR MOIS', fs: 130 }), an);
  const tagAn = (x, y, w, an = {}) => E(x, y, O.tag('60 €', { w, sub: 'PAR AN', fs: 130, fill: P.yellow }), an);

  V.keywords = [6, 7, 11, 16, 24, 29, 32, 33, 35, 40, 45, 47, 49, 56, 61, 67, 72, 75, 79, 87, 93, 97, 106, 110, 113, 121, 124, 133, 139, 147, 154, 158, 166, 179, 186, 190, 199, 202, 206, 216];

  /* ===== SCÈNE 1 — ACCROCHE ET ANNONCE ===== */
  /* 1 — « Tu crois choisir l'abonnement le moins cher. » : il arrive devant les deux offres, hésite, puis montre la première, sûr de lui */
  S(0, 1, 'yellow', [
    sol(1150, 'yellow'),
    tagMois(735, 420, 450, { a: 'none', org: '8% 50%', loop: 'swing', amp: 3, per: 1.2, sfx: 'swish', m: [{ w: 5, s: 1.1, dur: .2 }, { w: 5, d: .3, s: 1, dur: .25 }] }),
    tagAn(735, 690, 450, { a: 'none', org: '8% 50%', loop: 'swing', amp: 3, per: 1.4 }),
    A(280, 1150, { ...HERO, h: 700, x: -430, dir: 1, k: [
      { d: 0, x: 0, dur: .5, dir: .6 }, { d: .52, p: 'regarde', o: { gy: -7 } }, { w: 3, p: 'pense', o: { gx: 7, gy: 2 } },
      { w: 5, p: 'montre', o: { bc: 1, bo: .5, gy: -6 }, act: 'hoche' }] }),
    E(540, 1270, Tx('LE MOINS CHER', 140, 'var(--a1)'), { a: 'up', w: 4, sfx: 'stamp' }),
  ]);
  /* 2 — « 4,99 euros par mois, » : gros plan, il tend la main vers la petite étiquette, ravi */
  S(7, 1, 'green', [
    sol(1320, 'green'),
    E(775, 590, O.tag('4,99 €', { w: 430 }), { a: 'right', loop: 'float', amp: 8, per: 1.3, m: [{ d: .05, s: 1.08, dur: .3, sfx: 'rise' }] }),
    A(350, 1320, { ...HERO, h: 900, k: [{ d: 0, p: 'regarde', o: { gy: -6, bc: .8 } }, { w: 8, main: vers(350, 1320, 900, 610, 720), o: { gx: 7, gy: -5, bc: 1, bo: .5, sl: 6 } }, { w: 9, d: .1, p: 'fier', act: 'hoche' }] }),
    E(700, 310, Tx('PAR MOIS', 150, 'var(--a1)'), { a: 'down', w: 8, dist: 200 }),
  ]);
  /* 3 — « ou 60 euros par an ? » : la grosse étiquette tombe, il sursaute puis se gratte la tête */
  S(10, 1, 'cream', [
    sol(1150, 'cream'),
    tagAn(745, 560, 500, { a: 'drop', w: 11, d: -.2, rot: 4, sfx: 'thud' }),
    A(290, 1150, { ...HERO, h: 700, k: [{ d: 0, p: 'regarde', o: { gy: -7 } }, { w: 11, d: .1, p: 'surpris', act: 'sursaut', o: { gx: 8 } }, { w: 13, p: 'pense', o: { gx: 7, gy: -3 } }] }),
    E(540, 1270, Tx('OU PAR AN ?', 150, 'var(--a1)'), { a: 'up', w: 12, sfx: 'rise' }),
  ]);
  /* 4 — « Fais le calcul avec moi. » : il te fait signe, puis tape sur la calculatrice */
  S(14, 2, 'yellow', [
    sol(1230, 'yellow'),
    bloc(850, 1078, 320, 300),
    E(850, 780, calcu(220), { a: 'pop', sfx: 'pop', m: [{ w: 16, d: .2, r: -4, dur: .12 }, { w: 16, d: .34, r: 0, dur: .2 }, { w: 17, d: .5, r: 4, dur: .12 }, { w: 17, d: .64, r: 0, dur: .2 }] }),
    A(530, 1230, { ...HERO, h: 760, k: [{ d: 0, p: 'leveG', o: { bc: 1, bo: .5 } }, { w: 16, d: -.05, main: vers(530, 1230, 760, 765, 830), act: 'tap', o: { gx: 7, gy: 3, pen: 5, bc: .7 }, dir: .5 }, { w: 17, d: .25, main: vers(530, 1230, 760, 775, 860), act: 'tap', o: { gx: 7, gy: 3, pen: 6, bc: .7 }, dir: .5 }] }),
    E(540, 330, Tx('FAIS LE CALCUL', 140, 'var(--a1)'), { a: 'up', d: .2, dist: 200 }),
  ]);

  /* ===== SCÈNE 2 — POURQUOI LE PREMIER PARAÎT LÉGER ===== */
  /* 5 — « Le premier te paraît plus léger. » : il porte l'étiquette du bout du doigt, elle s'envole presque */
  S(19, 2, 'green', [
    sol(1150, 'green'),
    tagMois(690, 470, 440, { a: 'up', dist: 700, sfx: 'rise', loop: 'float', amp: 9, per: 1.2, m: [{ w: 23, dy: -70, dur: .4 }] }),
    A(400, 1150, { ...HERO, h: 700, k: [{ d: 0, p: 'regarde', o: { gy: -7 } }, { w: 20, d: .1, main: vers(400, 1150, 700, 565, 590), o: { gx: 6, gy: -7, bc: .9, bo: .4 } }, { w: 23, main: vers(400, 1150, 700, 565, 545), o: { gx: 6, gy: -8, bc: 1, bo: .6, sl: 8 }, act: 'sursaut' }, { w: 24, d: .3, p: 'joie' }] }),
    E(540, 1270, Tx('PLUS LÉGER', 150, 'var(--a1)'), { a: 'stamp', w: 23, sfx: 'stamp' }),
  ]);
  /* 6 — « Normal : cinq euros, c'est presque rien. » : il montre son billet, hausse les épaules */
  S(25, 2, 'cream', [
    sol(1150, 'cream'),
    E(760, 560, O.note('5 €', { w: 440, fs: 130 }), { a: 'spin', w: 26, d: -.15, sfx: 'pop', m: [{ w: 28, s: .5, dy: 120, dur: .45, e: 'inOut', sfx: 'fall' }] }),
    A(310, 1150, { ...HERO, h: 700, tient: 'billet', k: [{ d: 0, p: 'tend', o: { gy: 3, bc: .6 } }, { w: 26, p: 'montre', o: { bc: .9, bo: .4 }, act: 'hoche' }, { w: 27, d: .1, p: 'hausse', o: { bc: .7 } }, { w: 29, p: 'tend', o: { bc: .9, gx: 0, tete: -5, eo: .8 } }] }),
    E(360, 320, Tx('NORMAL', 150), { a: 'down', d: .1, dist: 200 }),
    E(540, 1270, Tx('PRESQUE RIEN', 150, 'var(--a1)'), { a: 'up', w: 28 }),
  ]);

  /* ===== SCÈNE 3 — LE CALCUL ===== */
  /* 7 — « 4,99 fois 12 : » : l'écran en gros plan en haut, lui qui tape en bas */
  S(30, 3, 'yellow', [
    sol(1230, 'yellow'),
    E(540, 440, ecran(), { a: 'down', dist: 300, sfx: 'whoosh' }),
    E(350, 445, Tx('4,99', 170, P.cream), { a: 'pop', d: .15, sfx: 'stamp' }),
    E(690, 445, Tx(FOIS + ' 12', 160, P.yellow), { a: 'pop', w: 31, sfx: 'stamp' }),
    bloc(850, 1105, 300, 250),
    E(850, 878, calcu(160), { a: 'none', m: [{ d: .3, r: -4, dur: .1 }, { d: .42, r: 0, dur: .2 }, { w: 31, d: .15, r: 4, dur: .1 }, { w: 31, d: .27, r: 0, dur: .2 }, { w: 32, d: .15, r: -4, dur: .1 }, { w: 32, d: .27, r: 0, dur: .2 }] }),
    A(600, 1230, { ...HERO, h: 620, dir: .5, k: [{ d: 0, main: vers(600, 1230, 620, 780, 900), act: 'tap', o: { gx: 7, gy: 4, pen: 5 } }, { w: 31, d: -.1, main: vers(600, 1230, 620, 790, 915), act: 'tap', o: { gx: 7, gy: 4, pen: 6 } }, { w: 32, d: -.1, main: vers(600, 1230, 620, 780, 900), act: 'tap', o: { gx: 7, gy: 4, pen: 5 } }, { w: 32, d: .4, p: 'regarde', o: { gy: -9, sl: 8 } }] }),
  ]);
  /* 8 — « 59 euros 88. » : gros plan, le total défile, il écarquille les yeux */
  S(33, 3, 'green', [
    sol(1320, 'green'),
    E(730, 350, Tx('4,99 ' + FOIS + ' 12 =', 86), { a: 'none' }),
    E(730, 520, Tx(cnt({ from: 0, to: 59.88, dec: 2, dur: .8, suf: ' €', sfx: 'tick' }), 140, 'var(--a1)'), { a: 'pop', d: .05, m: [{ d: .9, s: 1.1, dur: .18 }, { d: 1.12, s: 1, dur: .2 }] }),
    E(770, 690, Tx('PAR AN', 110), { a: 'stamp', d: .9, sfx: 'stamp' }),
    A(320, 1320, { ...HERO, h: 900, k: [{ d: 0, p: 'penche', o: { gy: -6, pen: 6 } }, { d: .9, p: 'surpris', act: 'sursaut', o: { gx: 8, gy: -5, aG: 20, fG: 30, aD: 20, fD: 30 } }, { d: 1.45, p: 'pense', o: { gx: 7, gy: -5 } }] }),
  ]);
  /* 9 — « 12 centimes d'écart. C'est le même prix. » : il regarde l'un, puis l'autre, et comprend */
  S(34, 3, 'cream', [
    sol(1150, 'cream'),
    E(250, 430, O.note('59,88 €', { w: 400, fs: 100, ...NV }), { a: 'left', sfx: 'swish' }),
    E(835, 430, O.tag('60 €', { w: 400, fill: P.yellow }), { a: 'right', d: .1 }),
    E(540, 425, Tx('=', 190, P.coral), { a: 'pop', w: 37, sfx: 'pop' }),
    A(540, 1150, { ...HERO, h: 640, k: [{ d: 0, p: 'regardeG', o: { gy: -8 } }, { w: 35, d: .1, p: 'regarde', o: { gy: -8 } }, { w: 36, d: .2, p: 'pense' }, { w: 37, d: .1, p: 'hausse', o: { gy: -5 } }, { w: 39, d: .1, p: 'surpris', act: 'sursaut' }] }),
    E(540, 1270, Tx('12 CENTIMES', 140, P.navy), { a: 'up', d: .2, sfx: 'coin', hw: 37 }),
    E(540, 1270, Tx('LE MÊME PRIX', 140, 'var(--a1)'), { a: 'stamp', w: 37, d: .05, sfx: 'stamp' }),
  ]);
  /* 10 — « Pourtant, l'un te fait hésiter. » : il avance la main vers l'offre à l'année, puis la retire */
  S(41, 3, 'yellow', [
    sol(1150, 'yellow'),
    tagAn(760, 560, 480, { a: 'drop', d: .05, rot: 4, sfx: 'thud', loop: 'swing', amp: 2.5, per: 1.3 }),
    A(320, 1150, { ...HERO, h: 700, k: [{ d: 0, p: 'regarde', o: { gy: -6 } }, { w: 42, d: -.25, main: vers(320, 1150, 700, 540, 670), o: { gx: 7, gy: -4, sa: 4, bc: -.1, pen: 4 } }, { w: 44, d: .1, p: 'cache', o: { gx: 7, gy: -3, sa: 6, bc: -.4, pen: -5 }, act: 'sursaut' }, { w: 45, d: .25, p: 'pense', o: { gx: 6 }, act: 'non' }] }),
    E(880, 860, Tx('?', 260, P.navy), { a: 'pop', w: 44, rot: 8, loop: 'swing', amp: 7, per: .7, sfx: 'pop' }),
    E(540, 1270, Tx('TU HÉSITES', 150, 'var(--a1)'), { a: 'up', w: 44, d: .1 }),
  ]);
  /* 11 — « L'autre passe. » : un tapotement sur l'écran, c'est payé */
  S(46, 3, 'green', [
    sol(1150, 'green'),
    E(790, 700, tel(340), { a: 'none', m: [{ d: .3, dx: 8, r: 2, dur: .1 }, { d: .42, dx: 0, r: 0, dur: .2 }] }),
    E(790, 560, O.tag('4,99 €', { w: 250, fs: 150 }), { a: 'none' }),
    E(790, 800, O.check({ w: 170, col: P.yellow, sw: 54, draw: { d: .34, sfx: 'ding' } }), { a: 'none' }),
    A(440, 1150, { ...HERO, h: 700, dir: .5, k: [{ d: 0, main: vers(440, 1150, 700, 640, 700), act: 'tap', o: { gx: 7, bc: .9, eo: .8 } }, { d: .55, p: 'fier', dir: 0 }] }),
    E(540, 1270, Tx('ÇA PASSE', 150, 'var(--a1)'), { a: 'up', d: .12, sfx: 'whoosh' }),
  ]);

  /* ===== SCÈNE 4 — L'ÉTUDE DE 1998 ===== */
  /* 12 — « En 1998, un chercheur étudie » : le chercheur entre, carnet à la main, et observe le client */
  S(48, 4, 'yellow', [
    sol(1230, 'yellow'),
    E(540, 410, Tx(cnt({ from: 1980, to: 1998, d: .15, dur: .5, sfx: 'tick' }), 300, P.navy), { a: 'pop', m: [{ d: .7, s: 1.07, dur: .2 }, { d: .95, s: 1, dur: .2 }] }),
    A(300, 1230, { ...CHER, h: 660, tient: 'stylo:feuille', x: -520, dir: 1, k: [{ d: .35, x: 0, dur: .9, dir: .6 }, { w: 50, d: -.2, p: 'regarde', o: { gx: 8 } }, { w: 51, p: 'ecrit', trace: [-60, -330, 10, -330, 1] }, { w: 52, d: .25, p: 'regarde', act: 'hoche', o: { aD: 34, fD: -112, aG: 30, fG: -80 } }] }),
    A(790, 1230, { ...HERO, h: 660, k: [{ d: 0, p: 'pense' }, { w: 50, p: 'regardeG', o: { sl: 9, bo: .3, bc: 0 } }, { w: 51, d: .2, p: 'hausse', o: { gx: -7 } }, { w: 53, p: 'leve', o: { gx: -6, bc: .9 } }] }),
  ]);
  /* 13 — « ce tour de passe-passe. » : gros plan sur le chercheur, les deux prix échangent leur place */
  S(54, 4, 'green', [
    sol(1320, 'green'),
    E(760, 510, O.tag('4,99 €', { w: 330 }), { a: 'pop', m: [{ w: 56, d: -.2, dy: 300, dur: .45, e: 'inOut', sfx: 'swish' }] }),
    E(760, 810, O.tag('60 €', { w: 330, fill: P.yellow }), { a: 'pop', d: .08, m: [{ w: 56, d: -.2, dy: -300, dur: .45, e: 'inOut' }] }),
    A(310, 1320, { ...CHER, h: 900, k: [{ d: 0, p: 'pense', o: { gx: 8, gy: -4 } }, { w: 56, d: -.15, o: { gx: 8, gy: 5, sl: 9 } }, { w: 56, d: .3, p: 'surpris', o: { gx: 8, aG: 20, fG: 30, aD: 20, fD: 30, eo: 1.3, bo: .5 } }] }),
    E(690, 300, Tx('PASSE-PASSE', 100, 'var(--a1)'), { a: 'down', d: .1, dist: 200 }),
  ]);
  /* 14 — « Il présente la même dépense de deux façons : » : il montre le billet, qui se dédouble quand il écarte les bras */
  S(57, 4, 'yellow', [
    sol(1150, 'yellow'),
    E(540, 390, O.note('€', { w: 300, fs: 130, ...NN }), { a: 'drop', sfx: 'thud', m: [{ w: 62, dx: -290, r: -5, dur: .4, e: 'inOut', sfx: 'swish' }] }),
    E(540, 390, O.note('€', { w: 300, fs: 130, ...NN }), { a: 'none', w: 62, m: [{ w: 62, dx: 290, r: 5, dur: .4, e: 'inOut' }] }),
    A(540, 1150, { ...CHER, h: 700, k: [{ d: 0, p: 'leve', o: { gy: -8, bc: .7 } }, { w: 59, d: .1, p: 'montre', o: { gx: 0, gy: 0, bc: .8, bo: .4 }, act: 'hoche' }, { w: 62, d: -.1, p: 'joie', o: { aG: 128, aD: 128, fG: 26, fD: 26, bo: .4 } }, { w: 64, p: 'joie', o: { aG: 128, aD: 128, fG: 26, fD: 26, bo: 0, bc: .8, gx: -7 } }] }),
    E(540, 1270, Tx('MÊME DÉPENSE', 140, P.navy), { a: 'up', d: .1, hw: 62 }),
    E(540, 1270, Tx('2 FAÇONS', 150, 'var(--a1)'), { a: 'stamp', w: 62, sfx: 'stamp' }),
  ]);
  /* 15 — « un gros montant par an, » : le chercheur dévoile le gros billet, le client recule */
  S(65, 4, 'green', [
    sol(1200, 'green'),
    E(540, 400, O.note('€€€', { w: 560, fs: 130, ...NN }), { a: 'drop', d: .05, sfx: 'thud' }),
    A(230, 1200, { ...CHER, h: 640, k: [{ d: 0, p: 'montre', o: { gx: 7, gy: -4, bc: .8 } }, { w: 68, p: 'regarde', o: { gx: 8 }, act: 'hoche' }] }),
    A(830, 1200, { ...HERO, h: 640, k: [{ d: 0, p: 'regardeG', o: { gy: -7 } }, { d: .4, p: 'surpris', act: 'sursaut', o: { gx: -8, gy: -6, pen: 7 } }, { w: 68, p: 'decu', o: { gx: -6 }, act: 'non' }] }),
    E(540, 1285, Tx('UN GROS MONTANT', 104), { a: 'up', w: 66, dist: 200 }),
  ]);
  /* 16 — « ou quelques pièces par jour. » : gros plan, les pièces tombent une à une dans sa main */
  S(70, 4, 'cream', [
    sol(1320, 'cream'),
    E(650, 768, piece(120), { a: 'drop', w: 71, d: -.3, dur: .4, sfx: 'coin' }),
    E(740, 772, piece(120), { a: 'drop', w: 72, d: -.1, dur: .4, sfx: 'coin' }),
    E(694, 706, piece(120), { a: 'drop', w: 73, d: 0, dur: .4, sfx: 'coin' }),
    A(370, 1320, { ...HERO, h: 900, k: [{ d: 0, main: vers(370, 1320, 900, 690, 846), o: { gx: 7, gy: 5, bc: .5 } }, { w: 72, main: vers(370, 1320, 900, 690, 852), o: { gx: 7, gy: 5, bc: .9, bo: .4, sl: 6 } }, { w: 74, main: vers(370, 1320, 900, 690, 846), o: { gx: 0, gy: 0, bc: 1, bo: .5 }, act: 'hoche' }] }),
    E(560, 300, Tx('QUELQUES PIÈCES', 110, P.navy), { a: 'down', d: .1, dist: 200 }),
    E(790, 500, Tx('PAR JOUR', 130, 'var(--a1)'), { a: 'stamp', w: 73, sfx: 'stamp', rot: -4 }),
  ]);
  /* 17 — « Découpée, elle est mieux acceptée. » : le chercheur tranche la somme, le client dit oui */
  const PX = i => 290 + i * 100;
  S(75, 4, 'yellow', [
    sol(1200, 'yellow'),
    ...[0, 1, 2, 3, 4, 5].map(i => E(PX(i), 410, O.rect(96, 170, P.navy, 10), { a: 'none', m: [{ d: .25 + i * .04, dx: (i - 2.5) * 26, dy: (i % 2 ? 26 : -26), r: (i - 2.5) * 4, dur: .35, sfx: i ? undefined : 'swish' }] })),
    A(240, 1200, { ...CHER, h: 640, k: [{ d: 0, p: 'leve', o: { gy: -7 } }, { d: .2, main: vers(240, 1200, 640, 380, 640), act: 'tap', o: { gx: 6, gy: -3, pen: 6 } }, { w: 77, p: 'montre', o: { gx: 8, bc: .8 } }, { w: 79, p: 'fier', o: { gx: 7 } }] }),
    A(830, 1200, { ...HERO, h: 640, k: [{ d: 0, p: 'regardeG', o: { gy: -8, sa: 4 } }, { w: 76, p: 'regardeG', o: { gy: -8, bc: .8, sl: 8 } }, { w: 78, p: 'leveG', o: { bc: 1, bo: .5 }, act: 'hoche' }, { w: 79, d: .15, p: 'joie', act: 'saut' }] }),
    E(540, 800, O.check({ w: 190, col: T.green2, sw: 56, draw: { w: 78, sfx: 'pop' } }), { a: 'none' }),
    E(540, 1285, Tx('MIEUX ACCEPTÉE', 110, 'var(--a1)'), { a: 'up', w: 78, dist: 200 }),
  ]);
  /* 18 — « Il appelle ça la stratégie des quelques centimes par jour. » : il l'écrit au tableau */
  S(80, 4, 'green', [
    sol(1150, 'green'),
    E(690, 830, tableau(), { a: 'right', sfx: 'whoosh' }),
    E(690, 650, Tx('QUELQUES CENTIMES', 68, P.navy), { a: 'pop', w: 86 }),
    E(690, 790, Tx('PAR JOUR', 130, P.coral), { a: 'stamp', w: 88, sfx: 'stamp' }),
    A(230, 1150, { ...CHER, h: 700, tient: 'stylo', k: [{ d: 0, p: 'montre', o: { gx: 0, gy: 0, bc: .8, bo: .4 } }, { w: 84, d: -.1, p: 'ecrit', trace: [...vers(230, 1150, 700, 410, 650), ...vers(230, 1150, 700, 470, 700), 3], dir: .5 }, { w: 88, d: .25, p: 'fier', dir: 0, act: 'hoche' }] }),
    E(540, 1270, Tx('SA STRATÉGIE', 140, 'var(--a1)'), { a: 'up', w: 82, sfx: 'pop' }),
  ]);

  /* ===== SCÈNE 5 — L'EXPLICATION ===== */
  /* 19 — « Son explication : » : il lève le doigt, l'idée s'allume */
  S(90, 5, 'yellow', [
    sol(1230, 'yellow'),
    E(780, 700, O.burst({ w: 520, n: 12, col: P.coral }), { a: 'pop', d: .2, loop: 'spin', per: 6, cut: false }),
    E(780, 700, O.bulb({ w: 190 }), { a: 'pop', d: .2, sfx: 'pop' }),
    A(350, 1230, { ...CHER, h: 760, k: [{ d: 0, p: 'pense' }, { d: .22, p: 'leve', o: { gx: 6, gy: -4, bc: 1, bo: .5 }, act: 'sursaut' }] }),
    E(540, 310, Tx('SON EXPLICATION', 120, 'var(--a1)'), { a: 'down', d: .08, dist: 200 }),
  ]);
  /* 20 — « ton cerveau cherche à quoi comparer. » : gros plan, ses yeux cherchent à gauche, à droite */
  S(92, 5, 'cream', [
    sol(1320, 'cream'),
    E(770, 600, O.brain({ w: 300, fill: P.navy, fold: P.cream }), { a: 'pop', sfx: 'pop', loop: 'float', per: 1.4 }),
    E(830, 760, O.magnifier({ w: 240, ring: P.coral }), { a: 'right', w: 94, sfx: 'whoosh', loop: 'float', amp: 14, per: 1 }),
    A(340, 1320, { ...HERO, h: 900, k: [{ d: 0, p: 'pense' }, { w: 94, o: { gx: -9, gy: 0 } }, { w: 95, o: { gx: 9, gy: 0 } }, { w: 96, d: .1, o: { gx: -9, gy: -3 } }, { w: 97, d: .1, p: 'hausse', o: { gx: 6, gy: -5 } }] }),
    E(540, 300, Tx('À QUOI COMPARER ?', 100, 'var(--a1)'), { a: 'down', w: 95, d: -.2, dist: 200 }),
  ]);
  /* 21 — « 60 euros, tu les compares à un plein de courses. » : il lève les yeux vers le prix, le sac tombe dessous */
  S(98, 5, 'green', [
    sol(1150, 'green'),
    E(770, 400, O.tag('60 €', { w: 420, fill: P.yellow }), { a: 'drop', sfx: 'thud' }),
    E(770, 600, Tx('=', 150), { a: 'pop', w: 102 }),
    E(770, 925, O.bag({ w: 360 }), { a: 'drop', w: 103, d: -.1, sfx: 'thud' }),
    A(290, 1150, { ...HERO, h: 700, k: [{ d: 0, p: 'regarde', o: { gy: -8 } }, { d: .85, p: 'pense', o: { gx: 7, gy: -6 } }, { w: 103, d: .15, p: 'surpris', act: 'sursaut', o: { gx: 8, gy: 4, aG: 20, fG: 30, aD: 20, fD: 30 } }, { w: 105, p: 'tend', o: { gy: 5, bc: 0, sl: 7 } }] }),
    E(540, 1270, Tx('UN PLEIN DE COURSES', 104, 'var(--a1)'), { a: 'up', w: 104, d: -.1 }),
  ]);
  /* 22 — « 4,99, à un café et un croissant. » : au comptoir, le serveur pose le café, puis le croissant */
  S(107, 5, 'yellow', [
    sol(1150, 'yellow'),
    A(860, 1150, { ...BAR, h: 640, k: [{ d: 0, p: 'debout', o: { gx: -6 } }, { w: 110, d: -.2, p: 'tendG', o: { gy: 5 } }, { w: 112, p: 'regardeG', o: { bc: .8 } }, { w: 113, d: -.2, p: 'tendG', o: { gy: 6, gx: -4, aG: 50 } }, { w: 113, d: .3, p: 'regardeG', o: { bc: .9 } }] }),
    bloc(770, 1035, 440, 250),
    E(630, 826, O.cup({ w: 130, fill: '#FFFFFF', band: P.coral, lid: P.navy }), { a: 'pop', w: 110, sfx: 'pop' }),
    E(745, 856, O.croissant({ w: 160, fill: T.yellow2, ink: '#FFFFFF' }), { a: 'pop', w: 113, sfx: 'pop' }),
    E(590, 350, O.tag('4,99 €', { w: 420 }), { a: 'spin', sfx: 'pop' }),
    A(290, 1150, { ...HERO, h: 700, dir: .4, k: [{ d: 0, p: 'regarde', o: { gy: -8, gx: 0 } }, { w: 108, p: 'regarde', o: { gy: 2 } }, { w: 110, p: 'penche', o: { bc: .9, bo: .5, sl: 8 } }, { w: 113, d: .1, p: 'fier', o: { bc: 1, bo: .5 }, act: 'hoche', dir: 0 }] }),
    E(540, 1270, Tx('CAFÉ + CROISSANT', 120, 'var(--a1)'), { a: 'up', w: 110, d: .1 }),
  ]);
  /* 23 — « Et un café, ça ne se discute pas. » : gros plan, il regarde le gobelet, fait non de la tête en souriant */
  S(114, 5, 'cream', [
    sol(1320, 'cream'),
    E(770, 700, O.cup({ w: 300, fill: P.navy, band: P.coral, lid: T.navy2 }), { a: 'pop', sfx: 'pop', m: [{ w: 116, s: 1.08, dur: .15 }, { w: 116, d: .25, s: 1, dur: .2 }] }),
    E(790, 1010, O.check({ w: 170, col: P.green, sw: 56, draw: { w: 120, sfx: 'pop' } }), { a: 'none' }),
    A(330, 1320, { ...HERO, h: 900, k: [{ d: 0, p: 'regarde', o: { gy: -2, bc: .8 } }, { w: 116, p: 'penche', o: { gy: -2, bc: 1, bo: .4, pen: 6 } }, { w: 118, p: 'croise', act: 'non', o: { bc: .9, eo: .8 } }, { w: 121, p: 'fier', o: { bc: 1 } }] }),
    E(540, 300, Tx('ÇA NE SE DISCUTE PAS', 96, 'var(--a1)'), { a: 'down', w: 117, dist: 200 }),
  ]);
  /* 24 — « Tu dis oui sans y penser. » : il paie les yeux fermés, en sifflotant */
  S(122, 5, 'green', [
    sol(1160, 'green'),
    bloc(860, 995, 300, 330),
    E(860, 710, terminal(170), { a: 'none', m: [{ w: 123, d: .22, dx: 10, r: 3, dur: .1 }, { w: 123, d: .34, dx: 0, r: 0, dur: .25, sfx: 'ding' }] }),
    A(500, 1160, { ...HERO, h: 760, tient: 'carte', dir: .5, k: [{ d: 0, p: 'tend', o: { eo: .15, bc: .9, tete: -7, gx: -4 } }, { w: 123, main: vers(500, 1160, 760, 758, 700), act: 'tap', o: { eo: .15, bc: .9, tete: -7, gx: -4 } }, { w: 125, p: 'fier', o: { eo: .15, bc: 1, tete: -8 }, dir: 0 }] }),
    E(790, 400, O.stamp('OUI', { w: 380, col: P.yellow, fs: 170, h: 250 }), { a: 'stamp', w: 124, d: -.1, rot: 8, sfx: 'stamp' }),
    E(540, 1280, Tx('SANS Y PENSER', 140, 'var(--a1)'), { a: 'up', w: 125, d: -.1 }),
  ]);
  /* 25 — « Tu ne juges plus le prix. » : il tourne le dos à l'étiquette */
  S(128, 5, 'yellow', [
    sol(1150, 'yellow'),
    E(770, 660, O.tag('PRIX', { w: 440, ...NN }), { a: 'right', d: .05 }),
    E(790, 660, O.cross({ w: 300, sw: 40, col: P.coral, draw: { w: 130, d: .1, sfx: 'buzz' } }), { a: 'none' }),
    A(310, 1150, { ...HERO, h: 700, k: [{ d: 0, p: 'regarde', o: { gy: -3 } }, { w: 130, p: 'croise', act: 'non', dir: -.5, o: { gx: -6, eo: .7 } }, { w: 133, p: 'hausse', dir: -.3, o: { gx: -6 } }] }),
    E(540, 320, Tx('TU NE JUGES PLUS', 110, 'var(--a1)'), { a: 'down', d: .08, dist: 200 }),
  ]);
  /* 26 — « Tu juges la taille du morceau. » : loupe en main, il examine un tout petit morceau */
  S(134, 5, 'cream', [
    sol(1150, 'cream'),
    bloc(830, 975, 220, 350, T.navy2),
    E(830, 765, O.rect(120, 70, P.coral, 12), { a: 'pop', sfx: 'pop', loop: 'pulse', amp: .08, per: .6, lw: 137 }),
    E(805, 745, loupe(250), { a: 'left', dist: 300, w: 136, d: -.25 }),
    A(500, 1150, { ...HERO, h: 700, dir: .5, k: [{ d: 0, p: 'regarde', o: { gy: 2 } }, { w: 136, d: -.25, main: vers(500, 1150, 700, 690, 858), o: { gx: 8, gy: 1, pen: 8, sl: 8, bo: .3 } }, { w: 138, main: vers(500, 1150, 700, 690, 858), o: { gx: 8, gy: 1, pen: 12, sl: 9, bc: .8, bo: .4 }, act: 'hoche' }] }),
    E(540, 310, Tx('LA TAILLE DU MORCEAU', 100, 'var(--a1)'), { a: 'down', w: 136, dist: 200, sfx: 'stamp' }),
  ]);

  /* ===== SCÈNE 6 — LA LIMITE ===== */
  /* 27 — « Cinq ans plus tard, il ajoute une limite. » : le chercheur revient et lève la main : stop */
  S(140, 6, 'green', [
    sol(1230, 'green'),
    E(770, 690, O.calendar('+ 5 ANS', { w: 340, fs: 104 }), { a: 'spin', sfx: 'swish', loop: 'swing', amp: 3, per: 1.3 }),
    A(330, 1230, { ...CHER, h: 680, x: -480, dir: 1, k: [{ d: 0, x: 0, dur: .6, dir: .6 }, { d: .64, p: 'montre', o: { gx: 7, gy: -3 }, dir: 0 }, { w: 145, p: 'leve', o: { bc: 0, bo: .3, sl: 7, gx: 0 }, act: 'sursaut' }, { w: 147, d: .2, p: 'croise', act: 'non' }] }),
    E(540, 320, Tx('UNE LIMITE', 150, 'var(--a1)'), { a: 'stamp', w: 146, d: -.1, sfx: 'stamp' }),
  ]);
  /* 28 — « Quand la somme est grosse, l'effet s'inverse. » : la pile monte plus haut que lui, son sourire tombe */
  S(148, 6, 'cream', [
    sol(1150, 'cream'),
    ...[0, 1, 2, 3, 4].map(i => E(770 + (i % 2 ? 22 : -22), 1060 - i * 118, O.note('€', { w: 360, ...NV }), { a: 'drop', d: i * .13, dur: .38, rot: i % 2 ? 4 : -4, sfx: i % 2 ? undefined : 'thud' })),
    A(290, 1150, { ...HERO, h: 660, k: [{ d: 0, p: 'regarde', o: { bc: .9, gy: 3 } }, { d: .35, p: 'regarde', o: { gy: -9, sl: 10, bo: .4, bc: 0 } }, { w: 152, p: 'surpris', o: { gx: 8, gy: -8 }, act: 'sursaut' }, { w: 154, p: 'croise', act: 'non', dir: -.4, o: { bc: -.5, sa: 6 } }] }),
    E(350, 330, Tx('GROSSE SOMME', 104, P.navy), { a: 'down', d: .15, dist: 200, hw: 153 }),
    E(350, 330, Tx("S'INVERSE", 150, 'var(--a1)'), { a: 'stamp', w: 153, d: .08, sfx: 'whoosh' }),
  ]);
  /* 29 — « Dans son exemple, 11 dollars 50 par jour » : le chercheur lit sa feuille, puis affiche le montant */
  S(155, 6, 'yellow', [
    sol(1150, 'yellow'),
    E(740, 520, O.note('11,50 $', { w: 430, fs: 116, ...NV }), { a: 'right', w: 158, d: -.15, sfx: 'thud' }),
    E(740, 760, Tx('PAR JOUR', 140, 'var(--a1)'), { a: 'stamp', w: 160, sfx: 'stamp' }),
    A(285, 1150, { ...CHER, h: 700, tient: '-:feuille', k: [{ d: 0, p: 'debout', o: { aG: 30, fG: -95, gx: -5, gy: 7, tete: -6 } }, { w: 157, p: 'debout', o: { aG: 30, fG: -95, bc: .8, bo: .4 }, act: 'hoche' }, { w: 158, d: -.1, p: 'montre', o: { gx: 8, gy: -4, aG: 20, fG: 40 } }, { w: 161, p: 'regarde', o: { aG: 20, fG: 40, gy: -3 }, act: 'hoche' }] }),
    E(540, 1270, Tx('SON EXEMPLE', 140, P.navy), { a: 'up', d: .1, sfx: 'pop' }),
  ]);
  /* 30 — « passe moins bien que 4 200 dollars par an. » : il refuse le premier, puis désigne le second */
  S(162, 6, 'green', [
    sol(1200, 'green'),
    E(270, 430, O.note('11,50 $', { w: 320, fs: 104, ...NC }), { a: 'none' }),
    E(270, 570, Tx('PAR JOUR', 76), { a: 'none' }),
    E(270, 690, O.cross({ w: 130, sw: 34, col: P.coral, draw: { w: 163, sfx: 'buzz' } }), { a: 'none' }),
    E(795, 430, O.note('4 200 $', { w: 320, fs: 104, ...NC }), { a: 'right', w: 166, d: -.2, sfx: 'thud' }),
    E(795, 570, Tx('PAR AN', 76), { a: 'pop', w: 168 }),
    E(900, 700, O.check({ w: 130, col: P.yellow, sw: 56, draw: { w: 168, d: .1, sfx: 'pop' } }), { a: 'none' }),
    A(540, 1200, { ...HERO, h: 640, k: [{ d: 0, p: 'regardeG', o: { gy: -8, sa: 5, bc: -.3 } }, { w: 163, p: 'croise', act: 'non', o: { gx: -7, bc: -.5, sa: 6 } }, { w: 166, p: 'regarde', o: { gy: -8, sl: 8 } }, { w: 167, d: .1, p: 'montre', o: { gy: -7, bc: .9 }, act: 'hoche' }] }),
    E(540, 1285, Tx('PASSE MOINS BIEN', 110, 'var(--a1)'), { a: 'up', w: 163, d: -.1, dist: 200 }),
  ]);
  /* 31 — « Parce que là, ça ne ressemble plus à un café. » : gros plan, il cherche le café, n'en trouve plus */
  S(170, 6, 'cream', [
    sol(1320, 'cream'),
    E(760, 520, O.note('11,50 $', { w: 400, fs: 110, ...NN }), { a: 'spin', sfx: 'pop', m: [{ w: 172, s: 1.08, dur: .15 }, { w: 172, d: .2, s: 1, dur: .2 }] }),
    E(770, 850, O.cup({ w: 210, fill: P.navy, band: P.coral, lid: T.navy2 }), { a: 'pop', w: 173, d: -.1 }),
    E(770, 870, O.cross({ w: 300, sw: 44, col: P.coral, draw: { w: 176, sfx: 'buzz' } }), { a: 'none' }),
    A(320, 1320, { ...HERO, h: 900, k: [{ d: 0, p: 'regarde', o: { gy: -6, sa: 5, bc: -.3 } }, { w: 172, p: 'pense', o: { gx: 8, gy: -4 } }, { w: 174, p: 'regarde', o: { gy: 4, sa: 5, bc: -.3 } }, { w: 176, p: 'croise', act: 'non', o: { bc: -.5, sa: 6 } }, { w: 179, p: 'hausse' }] }),
    E(620, 300, Tx('PLUS UN CAFÉ', 110, 'var(--a1)'), { a: 'down', w: 175, dist: 200 }),
  ]);
  /* 32 — « Le découpage marche sur les petites sommes. » : gros plan sur le chercheur, les petits morceaux tombent, il valide */
  S(180, 6, 'yellow', [
    sol(1320, 'yellow'),
    ...[0, 1, 2, 3, 4, 5].map(i => E(660 + (i % 2) * 150, 490 + Math.floor(i / 2) * 120, O.rect(126, 92, P.navy, 12), { a: 'drop', d: i * .09, dur: .4, rot: (i % 2 ? 4 : -4), sfx: i % 3 ? undefined : 'thud' })),
    E(735, 960, O.check({ w: 210, col: P.green, sw: 58, draw: { w: 182, sfx: 'pop' } }), { a: 'none' }),
    A(310, 1320, { ...CHER, h: 900, k: [{ d: 0, p: 'regarde', o: { gy: -6 } }, { w: 182, p: 'montre', o: { gx: 7, gy: -4, bc: .9, bo: .4 }, act: 'hoche' }, { w: 185, d: .1, p: 'fier' }] }),
    E(590, 300, Tx('PETITES SOMMES', 110, 'var(--a1)'), { a: 'down', w: 184, dist: 200, sfx: 'stamp' }),
  ]);
  /* 33 — « Exactement celles des abonnements. » : il montre son téléphone, les « par mois » s'empilent, il réalise */
  S(187, 6, 'green', [
    sol(1150, 'green'),
    E(780, 700, tel(350), { a: 'up', sfx: 'pop' }),
    E(790, 530, O.tag('/ MOIS', { w: 250, fs: 110 }), { a: 'pop', d: .3, sfx: 'pop' }),
    E(790, 700, O.tag('/ MOIS', { w: 250, fs: 110, fill: P.yellow }), { a: 'pop', d: .55 }),
    E(790, 870, O.tag('/ MOIS', { w: 250, fs: 110 }), { a: 'pop', d: .8 }),
    A(300, 1150, { ...HERO, h: 700, k: [{ d: 0, p: 'regarde', o: { gy: -3 } }, { d: .55, p: 'montre', o: { gx: 8, gy: -2 } }, { w: 189, p: 'surpris', act: 'sursaut', o: { gx: 8 } }] }),
    E(540, 1270, Tx('ABONNEMENTS', 150, 'var(--a1)'), { a: 'up', w: 188 }),
  ]);

  /* ===== SCÈNE 7 — LE GESTE, PUIS LA BOUCLE ===== */
  /* 34 — « Alors quand tu lis « par mois », » : il arrive, se penche sur le panneau et le lit */
  S(191, 7, 'cream', [
    sol(1150, 'cream'),
    E(740, 560, O.tag('PAR MOIS', { w: 540, fs: 120, ...NN }), { a: 'drop', w: 194, d: -.25, sfx: 'thud', rot: -3 }),
    A(300, 1150, { ...HERO, h: 700, x: -420, dir: 1, k: [{ d: 0, x: 0, dur: .5, dir: .6 }, { w: 194, d: .1, p: 'penche', o: { gy: -5, gx: 4 } }, { w: 195, d: .1, p: 'penche', o: { gy: -5, gx: 10 } }, { w: 196, d: .1, p: 'pense', o: { gx: 7, gy: -4 } }] }),
    E(540, 1270, Tx('TU LIS…', 150, 'var(--a1)'), { a: 'up', w: 193 }),
  ]);
  /* 35 — « multiplie par douze. » : il dégaine la calculatrice */
  S(197, 7, 'yellow', [
    sol(1230, 'yellow'),
    E(540, 440, ecran(), { a: 'none' }),
    E(540, 445, Tx(FOIS + ' 12', 180, P.yellow), { a: 'stamp', w: 198, d: -.2, sfx: 'stamp' }),
    bloc(250, 1105, 300, 250),
    E(250, 878, calcu(160), { a: 'none', m: [{ d: .25, r: 4, dur: .1 }, { d: .37, r: 0, dur: .2 }, { w: 199, d: .1, r: -4, dur: .1 }, { w: 199, d: .22, r: 0, dur: .2 }] }),
    A(500, 1230, { ...HERO, h: 620, dir: -.5, k: [{ d: 0, mainG: vers(500, 1230, 620, 320, 900), o: { gx: -7, gy: 4, pen: -5, bc: .7 } }, { w: 199, d: -.1, mainG: vers(500, 1230, 620, 310, 915), o: { gx: -7, gy: 4, pen: -7, bc: .8 } }, { w: 199, d: .3, p: 'leve', o: { bc: 1, bo: .5 }, dir: 0 }] }),
  ]);
  /* 36 — « Le vrai prix, c'est celui de l'année. » : il brandit l'étiquette à l'année au-dessus de sa tête */
  S(200, 7, 'green', [
    sol(1150, 'green'),
    tagAn(555, 472, 420, { a: 'down', dist: 300, d: .05, sfx: 'pop', m: [{ w: 206, s: 1.06, dur: .15 }, { w: 206, d: .2, s: 1, dur: .2 }] }),
    A(540, 1150, { ...HERO, h: 640, k: [{ d: 0, p: 'joie', o: { aG: 165, aD: 165, fG: 8, fD: 8, bo: 0, bc: .6, eo: 1, sl: 3, gy: -6 } }, { w: 203, p: 'joie', o: { aG: 165, aD: 165, fG: 8, fD: 8, bo: .6, bc: 1, eo: 1, sl: 6 }, act: 'hoche' }, { w: 206, p: 'joie', o: { aG: 168, aD: 168, fG: 4, fD: 4, bo: .3, bc: 1, eo: .8, sl: 3, tete: 5 } }] }),
    E(540, 300, Tx('LE VRAI PRIX', 110), { a: 'down', d: .05, dist: 200 }),
    E(540, 1270, Tx("CELUI DE L'ANNÉE", 120, 'var(--a1)'), { a: 'up', w: 204, d: -.1, sfx: 'stamp' }),
  ]);
  /* 37 — BOUCLE : « Parce que devant deux prix découpés en tout petits morceaux… » : même décor que le premier plan,
     il revient devant les deux offres, on les découpe sous ses yeux, il se tourne vers toi */
  const coupe = (w, an) => `<svg width="${w}" height="${(w * 260) / 620}" viewBox="0 0 620 260" style="overflow:visible">${[200, 330, 460].map((x, j) => `<path d="M${x} -14 V274" stroke="#5B3BF5" stroke-width="10" stroke-dasharray="20 14" data-draw='${JSON.stringify({ ...an, d: (an.d || 0) + j * .1, dur: .25 })}'/>`).join('')}</svg>`;
  S(207, 7, 'yellow', [
    sol(1150, 'yellow'),
    tagMois(735, 420, 450, { a: 'none', org: '8% 50%', loop: 'swing', amp: 3, per: 1.2, sfx: 'swish' }),
    tagAn(735, 690, 450, { a: 'none', org: '8% 50%', loop: 'swing', amp: 3, per: 1.4 }),
    E(735, 420, coupe(450, { w: 212, sfx: 'swish' }), { a: 'none', cut: false }),
    E(735, 690, coupe(450, { w: 212, d: .3 }), { a: 'none', cut: false }),
    A(280, 1150, { ...HERO, h: 700, x: -430, dir: 1, k: [
      { d: 0, x: 0, dur: .5, dir: .6 }, { d: .52, p: 'regarde', o: { gy: -7 } }, { w: 210, d: .1, p: 'regarde', o: { gy: 1 } }, { w: 212, d: .1, p: 'penche', o: { gy: -4, sl: 9, bo: .3 } },
      { w: 214, p: 'pense', o: { gx: 7, gy: -2 } }, { w: 216, d: .1, p: 'pense', o: { gx: 0, gy: 0, aG: 9, fG: 7, sl: 7 }, dir: 0 }] }),
    E(540, 1270, Tx('EN PETITS MORCEAUX…', 104, 'var(--a1)'), { a: 'up', w: 213 }),
  ]);
})();
