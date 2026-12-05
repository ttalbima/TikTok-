/* Vidéo 009 — « Carte ou espèces » — version jouée par des personnages (04/12/2026 ; plans précédents : plans-v7.js)
   Plans calés sur les indices de mots de mots.json. Le fond suit le cycle de la palette. */
(function () {
  const { E, Tx, shot, PAL: P, TINT: T } = V;
  const cnt = o => `<span data-count='${JSON.stringify(o)}'></span>`;
  const svg = (w, vw, vh, inner) => `<svg width="${w}" height="${(w * vh) / vw}" viewBox="0 0 ${vw} ${vh}" style="overflow:visible">${inner}</svg>`;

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
  V.keywords = [1, 6, 9, 15, 23, 29, 34, 39, 43, 48, 55, 61, 65, 67, 69, 70, 76, 79, 80, 84, 90, 98, 100, 106, 110, 116, 118, 126, 129, 133, 140, 145, 148, 154, 160, 164, 168, 173, 175, 177, 183, 185, 189, 195, 197, 200, 205, 208, 214, 220, 225, 233, 236];
  const S = (w, scene, bg, html) => shot({ w, bg, scene, html });
  const A = (x, y, o) => E(x, y, O.acteur(o), { a: 'none', cut: false });
  // les personnages (toujours les mêmes d'un plan à l'autre)
  const HERO = { peau: '#FFCFB8', haut: P.coral, bas: P.navy, cheveux: '#2A1E8C', coiffure: 'court' };
  const CH1 = { peau: '#C68B6A', haut: '#5B3BF5', bas: P.navy, cheveux: '#1B1260', coiffure: 'chignon', blouse: true };
  const CH2 = { peau: '#FFCFB8', haut: P.coral, bas: P.navy, cheveux: '#7A5CFF', coiffure: 'court', blouse: true };
  const ET1 = { peau: '#8D5A44', haut: '#5B3BF5', bas: '#1B1260', cheveux: '#1B1260', coiffure: 'boucle' };
  const ET2 = { peau: '#FFCFB8', haut: P.coral, bas: '#1B1260', cheveux: '#2A1E8C', coiffure: 'long' };
  const ET3 = { peau: '#C68B6A', haut: '#7A5CFF', bas: '#1B1260', cheveux: '#1B1260', coiffure: 'court' };
  const sol = (y, bg) => E(540, y, O.rect(1300, 14, bg === 'green' ? 'rgba(255,255,255,.28)' : 'rgba(42,30,140,.16)', 7), { a: 'none', cut: false });

  // la feuille d'offre en gros plan : les lignes s'écrivent au passage du stylo
  const feuille = () => `<svg width="560" height="330" viewBox="0 0 560 330" style="overflow:visible"><rect width="560" height="330" rx="22" fill="#FFFFFF"/><rect width="560" height="78" rx="22" fill="${P.navy}"/><rect y="50" width="560" height="28" fill="${P.navy}"/>
    <text x="280" y="58" text-anchor="middle" font-size="50" fill="#FFFFFF">MON OFFRE</text>
    <path d="M70 160 q20 -34 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="${P.navy}" stroke-width="9" stroke-linecap="round" data-draw='{"d":0.4,"dur":0.5}'/>
    <path d="M70 224 q20 -34 40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="${P.navy}" stroke-width="9" stroke-linecap="round" data-draw='{"d":1.04,"dur":0.42}'/>
    <text x="470" y="290" text-anchor="middle" font-size="64" fill="${P.coral}">€</text></svg>`;
  // la main qui tient le stylo (gros plan)
  const stylo = () => `<svg width="220" height="240" viewBox="0 0 220 240" style="overflow:visible"><g transform="rotate(-32 40 30)"><rect x="30" y="20" width="22" height="150" rx="11" fill="${P.navy}"/><path d="M30 26 L41 0 L52 26 Z" fill="${P.coral}"/></g><circle cx="128" cy="118" r="46" fill="#FFCFB8"/><path d="M150 150 L230 250" stroke="${P.coral}" stroke-width="74" stroke-linecap="round"/></svg>`;
  // la table des étudiants, avec une copie devant chacun
  const table = () => `<svg width="1040" height="250" viewBox="0 0 1040 250" style="overflow:visible"><rect y="0" width="1040" height="250" rx="20" fill="#7A5CFF"/><rect y="0" width="1040" height="40" rx="18" fill="#BDAEFF"/>
    ${[195, 520, 845].map(x => `<path d="M${x - 62} 4 h124 l-12 30 h-124 Z" fill="#FFFFFF"/><path d="M${x - 44} 15 h70 M${x - 50} 25 h54" stroke="${P.navy}" stroke-width="4" stroke-linecap="round" opacity=".6"/>`).join('')}</svg>`;

  /* 1 — « Par carte, tu acceptes de payer plus. » : il arrive à la caisse, pose sa carte, le prix grimpe, il sursaute */
  S(0, 1, 'yellow', [
    sol(1150, 'yellow'),
    E(850, 985, O.rect(300, 330, P.navy, 28), { a: 'none' }),
    E(850, 700, O.terminal({ w: 170 }), { a: 'none', m: [{ d: .98, dx: 10, r: 3, dur: .1 }, { d: 1.08, dx: 0, r: 0, dur: .25, sfx: 'pop' }] }),
    A(400, 790, { ...HERO, h: 780, tient: 'carte', x: -300, dir: 1, k: [
      { d: 0, x: 90, dur: .72, dir: .6 }, { d: .74, main: [222, -400], act: 'tap', o: { pen: 7, gx: 7, bc: .7 } },
      { w: 3, d: .1, p: 'penche', o: { gy: -7, sl: 9, aD: 40, fD: 40 } }, { w: 5, p: 'surpris', act: 'sursaut', dir: 0 }] }),
    E(820, 400, Tx(cnt({ from: 10, to: 19, w: 4, dur: .55, suf: ' €', sfx: 'tick' }), 170, P.coral), { a: 'pop', w: 3 }),
    E(540, 1270, Tx('TU PAIES PLUS', 140, P.navy), { a: 'up', w: 4, sfx: 'stamp' }),
  ]);
  /* 2 — « Parfois le double. » : gros plan, il encaisse le coup et secoue la tête */
  S(7, 1, 'green', [
    A(360, 1010, { ...HERO, h: 1150, tient: 'carte', k: [{ d: 0, p: 'surpris' }, { w: 8, d: .25, p: 'regarde', o: { gy: -7, sl: 10, bo: .5, bc: -.2 } }, { w: 9, d: .3, p: 'decu', act: 'non' }] }),
    E(800, 520, Tx('×2', 380, 'var(--a1)'), { a: 'stamp', w: 8, sfx: 'stamp', rot: 6 }),
    E(800, 300, Tx('PARFOIS', 110), { a: 'down', d: .1, dist: 200 }),
  ]);
  /* 3 — « Et ça n'a rien à voir avec ton compte. » : il hausse les épaules, fait non, puis cherche */
  S(10, 2, 'cream', [
    sol(1150, 'cream'),
    A(330, 790, { ...HERO, h: 780, tient: 'carte', k: [{ d: 0, p: 'hausse' }, { w: 13, p: 'croise', act: 'non' }, { w: 16, d: .1, p: 'pense' }] }),
    E(790, 560, O.box('COMPTE', { w: 420, fs: 54 }), { a: 'right', sfx: 'pop', w: 12 }),
    E(790, 560, O.cross({ w: 440, sw: 30, draw: { w: 15, sfx: 'buzz' } }), { a: 'none', w: 15 }),
    E(540, 1270, Tx('RIEN À VOIR', 140, 'var(--a1)'), { a: 'up', w: 13 }),
  ]);
  /* 4 — « C'est une histoire de douleur. » : il avance la carte, l'éclair tombe, il se plie */
  S(19, 2, 'yellow', [
    sol(1150, 'yellow'),
    A(540, 800, { ...HERO, h: 800, tient: 'carte', x: -120, dir: .6, k: [{ d: 0, x: 0, dur: .45, p: 'tend' }, { w: 22, d: .12, p: 'douleur', act: 'sursaut', dir: 0 }] }),
    E(800, 440, O.bolt({ w: 210, fill: P.coral }), { a: 'drop', w: 22, sfx: 'thud', rot: 14, loop: 'shake', amp: 6, ld: .3, ldur: .5 }),
    E(540, 1270, Tx('DOULEUR', 170, P.coral), { a: 'stamp', w: 23, sfx: 'stamp' }),
  ]);
  /* 5 — « Regarde d'où ça vient. » : il se tourne vers toi et montre la suite */
  S(24, 2, 'cream', [
    sol(1200, 'cream'),
    A(380, 850, { ...HERO, h: 760, k: [{ d: 0, p: 'penche', o: { gx: 0, pen: 8 } }, { w: 25, p: 'montre', act: 'hoche' }] }),
    E(600, 360, Tx("D'OÙ ÇA VIENT ?", 130, 'var(--a1)'), { a: 'up', d: .12, sfx: 'pop' }),
  ]);

  /* 6 — « En 2001, » : les deux chercheurs entrent, l'une salue */
  S(28, 3, 'green', [
    sol(1230, 'green'),
    E(540, 470, Tx(cnt({ from: 1985, to: 2001, d: .1, dur: .5, sfx: 'tick' }), 400), { a: 'pop' }),
    A(330, 920, { ...CH1, h: 640, x: -420, k: [{ d: 0, x: 0, dur: .62 }, { d: .64, p: 'leveG', dir: 0 }] }),
    A(750, 920, { ...CH2, h: 640, x: 420, k: [{ d: .08, x: 0, dur: .62 }, { d: .72, p: 'fier', dir: 0 }] }),
  ]);
  /* 7 — « deux chercheurs organisent une enchère dans une école de commerce. » : le marteau se lève et frappe */
  S(30, 3, 'yellow', [
    sol(1230, 'yellow'),
    A(310, 920, { ...CH1, h: 640, tient: '-:feuille', k: [{ d: 0, p: 'montreG' }, { w: 33, p: 'regarde', act: 'hoche' }, { w: 36, p: 'montreG', o: { gx: 0, tete: 0 } }] }),
    A(770, 920, { ...CH2, h: 640, tient: 'marteau', k: [{ d: 0, p: 'debout' }, { w: 32, d: .15, p: 'leve' }, { w: 34, d: -.1, main: [150, -300], act: 'tap', o: { pen: 8, hy: 12, bc: .8, bo: .4 } }, { w: 36, p: 'fier' }] }),
    E(540, 400, O.stamp('ENCHÈRE', { w: 760, fs: 160, h: 260, col: P.coral }), { a: 'stamp', w: 34, rot: -4, sfx: 'stamp' }),
    E(540, 1285, Tx('ÉCOLE DE COMMERCE', 104, P.navy), { a: 'up', w: 37, dist: 200 }),
  ]);
  /* 8 — « À gagner : deux places pour un match de basket. » : elle brandit les places, un étudiant saute de joie */
  S(40, 3, 'green', [
    sol(1230, 'green'),
    A(330, 920, { ...CH1, h: 640, tient: 'ticket', x: -160, k: [{ d: 0, x: 0, dur: .5 }, { w: 42, p: 'leve', dir: 0 }, { w: 46, p: 'leve', o: { tete: 6, gx: 7 } }] }),
    A(780, 950, { ...ET1, h: 600, k: [{ d: 0, p: 'regardeG' }, { w: 42, d: .15, p: 'pencheG', o: { eo: 1.3, bo: .6 } }, { w: 46, p: 'joie', act: 'saut', n: 3 }] }),
    E(800, 500, O.ball({ w: 190 }), { a: 'drop', w: 46, sfx: 'thud', loop: 'float', amp: 22, per: .64 }),
    E(540, 330, Tx('2 PLACES À GAGNER', 104, 'var(--a1)'), { a: 'down', w: 41, dist: 200 }),
    E(540, 1285, Tx('MATCH DE BASKET', 110), { a: 'up', w: 46, dist: 200 }),
  ]);
  /* 9 — « Les étudiants écrivent leur offre en secret. » : en haut, la feuille en gros plan et le stylo qui écrit ;
     en bas, les trois étudiants à leur table, le bras qui court sur la feuille ; puis chacun cache sa copie */
  S(49, 3, 'cream', [
    E(540, 470, feuille(), { a: 'down', dist: 300, sfx: 'whoosh', m: [{ w: 54, r: -5, s: .92, dur: .3 }] }),
    E(330, 500, stylo(), { a: 'none', cut: false, d: .3, hw: 54, m: [{ d: .4, dx: 330, dur: .5, e: 'lin' }, { d: .92, dx: 0, dy: 62, dur: .1 }, { d: 1.04, dx: 250, dy: 62, dur: .42, e: 'lin' }] }),
    E(540, 470, O.stamp('SECRET', { w: 520, fs: 130, h: 220, col: P.coral }), { a: 'stamp', w: 54, d: .12, rot: -8, sfx: 'stamp' }),
    A(215, 960, { ...ET1, h: 560, tient: 'stylo', k: [{ d: 0, p: 'ecrit', trace: [-10, -236, 80, -236, 1] }, { w: 53, p: 'regarde', o: { aD: 34, fD: -112, aG: 30, fG: -80 } }, { w: 54, d: .1, p: 'cache', o: { gx: 7, tete: -7, pen: -7 } }] }),
    A(540, 960, { ...ET2, h: 560, tient: 'stylo', k: [{ d: .1, p: 'ecrit', trace: [-10, -236, 80, -236, 1] }, { w: 54, p: 'cache', act: 'sursaut' }] }),
    A(865, 960, { ...ET3, h: 560, tient: 'stylo', k: [{ d: .2, p: 'ecrit', trace: [-10, -236, 80, -236, 1] }, { w: 54, d: .2, p: 'cache' }] }),
    E(540, 1128, table(), { a: 'none' }),
  ]);
  /* 10 — « Une moitié devra payer en espèces. » : deux étudiants arrivent, billets à la main */
  S(56, 3, 'yellow', [
    sol(1210, 'yellow'),
    A(340, 930, { ...ET1, h: 640, tient: 'billet', x: -420, k: [{ d: 0, x: 0, dur: .7 }, { w: 59, p: 'leve', dir: 0 }] }),
    A(740, 930, { ...ET2, h: 640, tient: 'billet', x: -520, k: [{ d: .1, x: 0, dur: .8 }, { w: 60, p: 'tend', dir: 0 }, { w: 61, d: .2, p: 'fier', tient: null }] }),
    E(540, 380, Tx('UNE MOITIÉ', 120, P.navy), { a: 'down', dist: 200 }),
    E(540, 1285, Tx('EN ESPÈCES', 150, P.coral), { a: 'up', w: 60, sfx: 'stamp' }),
  ]);
  /* 11 — « L'autre moitié, par carte. » : les deux autres arrivent en face, carte levée */
  S(62, 3, 'green', [
    sol(1210, 'green'),
    A(340, 930, { ...ET3, h: 640, tient: '-:carte', ctient: '#C8F560', x: 520, k: [{ d: 0, x: 0, dur: .8 }, { w: 64, d: .1, p: 'leveG', dir: 0 }] }),
    A(740, 930, { ...HERO, h: 640, tient: 'carte', x: 420, k: [{ d: .1, x: 0, dur: .68 }, { w: 64, p: 'leve', act: 'saut', dir: 0 }] }),
    E(540, 380, Tx("L'AUTRE MOITIÉ", 120), { a: 'down', dist: 200 }),
    E(540, 1285, Tx('PAR CARTE', 150, 'var(--a1)'), { a: 'up', w: 64, sfx: 'stamp' }),
  ]);
  /* 12 — « Même match. Mêmes places. » : face à face, ils se jaugent, les places au milieu */
  S(66, 3, 'cream', [
    sol(1210, 'cream'),
    A(250, 930, { ...ET1, h: 640, tient: 'billet', dir: .6, k: [{ d: 0, p: 'croise', o: { gx: 8 } }, { w: 68, p: 'montre', o: { gy: -6 } }] }),
    A(830, 930, { ...HERO, h: 640, tient: '-:carte', dir: -.6, k: [{ d: .08, p: 'croise', o: { gx: -8 } }, { w: 68, d: .1, p: 'montreG', o: { gy: -6 } }] }),
    E(540, 560, O.ticket({ w: 300, fill: P.yellow }), { a: 'pop', rot: -6, sfx: 'pop', loop: 'float', amp: 10, per: 1.4 }),
    E(540, 330, Tx('MÊME MATCH', 140, P.navy), { a: 'down', dist: 200 }),
    E(540, 1285, Tx('MÊMES PLACES', 130, 'var(--a1)'), { a: 'up', w: 68, sfx: 'stamp' }),
  ]);
  /* 13 — « Résultat : ceux qui paient par carte proposent plus du double. » : la barre de la carte s'envole */
  S(70, 3, 'yellow', [
    sol(1210, 'yellow'),
    E(160, 1210 - 110, O.bar(220, { w: 150, fill: P.coral, grow: { d: .5 } }), { a: 'none' }),
    E(920, 1210 - 330, O.bar(660, { w: 150, fill: '#5B3BF5', grow: { w: 76, dur: .7, sfx: 'rise' } }), { a: 'none' }),
    A(380, 930, { ...ET1, h: 620, tient: '-:billet', k: [{ d: 0, p: 'tendG' }, { w: 76, d: .1, p: 'regarde', o: { gy: -8, sl: 9, bo: .4 } }, { w: 78, p: 'surpris', act: 'sursaut' }, { w: 79, d: .3, p: 'decu' }, { w: 80, p: 'hausse', o: { gx: 8 } }] }),
    A(700, 930, { ...HERO, h: 620, tient: 'carte', k: [{ d: 0, p: 'debout' }, { w: 74, p: 'tend' }, { w: 77, p: 'joie', act: 'saut', n: 2 }, { w: 80, d: .08, p: 'hausse', o: { gx: -8 } }] }),
    E(540, 330, Tx('RÉSULTAT', 170, P.navy), { a: 'stamp', sfx: 'stamp', hw: 76 }),
    E(540, 330, Tx('PLUS DU DOUBLE', 130, P.coral), { a: 'stamp', w: 77, sfx: 'stamp', hw: 80 }),
    E(540, 330, Tx('POURQUOI ?', 170, P.navy), { a: 'stamp', w: 80, sfx: 'stamp' }),
    E(540, 1285, Tx('ESPÈCES · CARTE', 90, P.navy), { a: 'up', d: .4, dist: 160 }),
  ]);

  const CH3 = { peau: '#8D5A44', haut: '#00A88A', bas: P.navy, cheveux: '#1B1260', coiffure: 'court', blouse: true };
  const BOUL = { peau: '#C68B6A', haut: '#00A88A', bas: '#1B1260', cheveux: '#1B1260', coiffure: 'chignon' };
  const bill = (bg, o = {}, txt = '') => O.note(txt, bg === 'green' ? { fill: P.cream, ink: P.green, ...o } : o);
  const comptoir = (x, y, w = 300, h = 330) => E(x, y, O.rect(w, h, P.navy, 28), { a: 'none' });

  /* ===== SCÈNE 4 — LA DOULEUR DE PAYER ===== */
  /* « Quelques années plus tôt, » : le calendrier recule, un chercheur arrive */
  S(81, 4, 'yellow', [
    sol(1230, 'yellow'),
    E(700, 520, O.calendar('AVANT', { w: 380, fs: 100 }), { a: 'drop', sfx: 'thud', rot: 5, loop: 'swing', amp: 4, per: 1.2 }),
    A(330, 920, { ...CH3, h: 640, x: -420, k: [{ d: 0, x: 0, dur: .62 }, { w: 83, p: 'montre', o: { gy: -6 }, dir: 0 }] }),
    E(540, 1285, Tx('PLUS TÔT', 150, P.coral), { a: 'up', w: 83, sfx: 'stamp' }),
  ]);
  /* « d'autres chercheurs avaient donné un nom à ce qu'on ressent en payant : » : il observe, elle note, le client grimace */
  S(85, 4, 'green', [
    sol(1230, 'green'),
    A(210, 930, { ...CH3, h: 600, tient: 'stylo:feuille', k: [{ d: 0, p: 'regarde' }, { w: 87, p: 'ecrit', trace: [-60, -330, 10, -330, 1] }, { w: 94, p: 'regarde', act: 'hoche' }] }),
    A(500, 930, { ...CH1, h: 600, k: [{ d: 0, p: 'pense', o: { gx: 7 } }, { w: 90, p: 'montre', o: { gx: 7 } }] }),
    A(830, 930, { ...HERO, h: 600, tient: 'billet', dir: -.5, k: [{ d: 0, p: 'debout' }, { w: 92, p: 'tendG', tient: '-:billet' }, { w: 94, d: .1, p: 'douleur', act: 'sursaut', dir: 0 }] }),
    E(540, 350, Tx('UN NOM', 190, 'var(--a1)'), { a: 'stamp', w: 89, sfx: 'stamp' }),
    E(540, 1285, Tx('EN PAYANT', 130), { a: 'up', w: 95, dist: 200 }),
  ]);
  /* « la douleur de payer. » */
  S(97, 4, 'cream', [
    sol(1160, 'cream'),
    A(540, 800, { ...HERO, h: 820, tient: 'billet', k: [{ d: 0, p: 'tend' }, { w: 98, p: 'douleur', act: 'sursaut' }] }),
    E(830, 470, O.bolt({ w: 200, fill: P.coral }), { a: 'drop', w: 98, sfx: 'thud', rot: 14, loop: 'shake', amp: 6, ld: .3, ldur: .5 }),
    E(540, 300, Tx('LA DOULEUR', 150, P.navy), { a: 'down', dist: 200, sfx: 'pop' }),
    E(540, 1280, Tx('DE PAYER', 150, P.coral), { a: 'stamp', w: 99, sfx: 'stamp' }),
  ]);

  /* ===== SCÈNE 5 — LE BILLET, PUIS LA CARTE ===== */
  /* « Avec un billet, tu la sens. » : il tend le billet au comptoir et se crispe */
  S(101, 5, 'yellow', [
    sol(1150, 'yellow'),
    comptoir(880, 985),
    A(400, 790, { ...HERO, h: 780, tient: 'billet', x: -300, dir: 1, k: [{ d: 0, x: 60, dur: .7, dir: .6 }, { w: 103, d: -.1, p: 'tend' }, { w: 105, p: 'douleur', act: 'sursaut', dir: 0 }] }),
    E(820, 500, O.bolt({ w: 150, fill: P.coral }), { a: 'drop', w: 105, sfx: 'thud', rot: 14 }),
    E(540, 330, Tx('AVEC UN BILLET', 120, P.navy), { a: 'down', dist: 200 }),
    E(540, 1270, Tx('TU LA SENS', 150, P.coral), { a: 'up', w: 104, sfx: 'stamp' }),
  ]);
  /* « Tu ouvres ton portefeuille, » : gros plan, il regarde dedans */
  S(107, 5, 'green', [
    A(330, 1030, { ...HERO, h: 1100, k: [{ d: 0, p: 'penche', o: { gy: 6, aD: 60, fD: 50, sl: 2, bc: -.1 } }, { w: 109, d: .2, p: 'penche', o: { gy: 7, aD: 66, fD: 44, sa: 6, bc: -.4 } }] }),
    E(800, 830, O.wallet({ w: 360 }), { a: 'right', sfx: 'whoosh', loop: 'float', amp: 8, per: 1.5, m: [{ w: 109, s: 1.12, r: -6, dur: .3, sfx: 'pop' }] }),
    E(700, 350, Tx('TU OUVRES', 150), { a: 'down', w: 108, dist: 200 }),
  ]);
  /* « tu comptes, tu vois l'argent partir. » : il compte, tend le billet, le billet s'envole, il le suit des yeux */
  S(111, 5, 'cream', [
    sol(1160, 'cream'),
    A(380, 800, { ...HERO, h: 800, tient: 'billet', k: [{ d: 0, p: 'montre', o: { gx: 6, gy: -2, sa: 4, bc: -.1 }, act: 'hoche' }, { w: 113, p: 'tend', tient: null }, { w: 115, p: 'regarde', o: { sa: 8, bc: -.6, gy: -5, aD: 50, fD: 20 } }, { w: 116, d: .2, p: 'decu' }] }),
    E(700, 640, bill('cream', { w: 240 }), { a: 'none', w: 113, d: .12, rot: -8, m: [{ w: 113, d: .2, dx: 150, dy: -120, r: 16, dur: .5, sfx: 'whoosh' }, { w: 115, dx: 520, dy: -420, r: 60, o: 0, dur: .7 }] }),
    E(540, 330, Tx(cnt({ from: 1, to: 3, d: .1, dur: .6, sfx: 'tick' }), 220, P.navy), { a: 'pop', hw: 113 }),
    E(540, 330, Tx("L'ARGENT PART", 130, P.coral), { a: 'stamp', w: 114, sfx: 'stamp' }),
    E(540, 1270, Tx('TU LE VOIS', 150, P.navy), { a: 'up', w: 113, dist: 200 }),
  ]);
  /* « Dix euros de moins dans ta poche, ça se remarque. » : il tâte sa poche */
  S(117, 5, 'yellow', [
    sol(1160, 'yellow'),
    A(400, 800, { ...HERO, h: 800, k: [{ d: 0, main: [96, -216], act: 'tap', o: { gy: 7, tete: -6, sa: 5, bc: -.3 } }, { w: 121, main: [96, -216], act: 'tap', o: { gy: 7, tete: -8, sa: 7, bc: -.5 } }, { w: 124, p: 'surpris', act: 'sursaut' }, { w: 126, p: 'decu' }] }),
    E(770, 520, Tx('−10 €', 230, P.coral), { a: 'stamp', sfx: 'stamp', rot: 5 }),
    E(540, 1270, Tx('ÇA SE REMARQUE', 124, P.navy), { a: 'up', w: 124, sfx: 'pop' }),
  ]);
  /* « Avec une carte, tu poses, ça bipe, c'est fini. » : il pose la carte, BIP, il repart léger */
  S(127, 5, 'green', [
    sol(1150, 'green'),
    comptoir(850, 985),
    E(850, 700, O.terminal({ w: 170, fill: '#1B1260' }), { a: 'none', m: [{ w: 131, d: .12, dx: 10, r: 3, dur: .1 }, { w: 131, d: .24, dx: 0, r: 0, dur: .25 }] }),
    A(400, 790, { ...HERO, h: 780, tient: 'carte', x: -300, dir: 1, k: [{ d: 0, x: 90, dur: .7, dir: .6 }, { w: 131, d: -.12, main: [222, -400], act: 'tap', o: { pen: 7, gx: 7, bc: .8 } }, { w: 133, d: .1, p: 'fier', dir: 0 }, { w: 134, d: .1, x: -360, dur: .8, p: 'debout' }] }),
    E(830, 440, Tx('BIP', 210, 'var(--a1)'), { a: 'stamp', w: 133, sfx: 'ding', rot: -6 }),
    E(540, 1270, Tx("C'EST FINI", 150), { a: 'up', w: 134, sfx: 'stamp' }),
  ]);
  /* « Rien ne quitte ta main. » : gros plan, la carte est toujours là */
  S(136, 5, 'cream', [
    A(380, 1030, { ...HERO, h: 1100, tient: 'carte', k: [{ d: 0, p: 'montre', o: { gx: 6, gy: -3 } }, { w: 138, p: 'montre', o: { gx: 0, gy: 0, bc: .9, bo: .4 }, act: 'hoche' }] }),
    E(660, 300, Tx('RIEN NE QUITTE', 96, P.navy), { a: 'down', dist: 200 }),
    E(700, 420, Tx('TA MAIN', 150, P.coral), { a: 'stamp', w: 139, sfx: 'stamp' }),
  ]);
  /* « La douleur arrive plus tard, sur ton relevé. » : il sifflote, le relevé tombe, il sursaute */
  S(141, 5, 'yellow', [
    sol(1160, 'yellow'),
    A(360, 800, { ...HERO, h: 800, k: [{ d: 0, p: 'fier' }, { w: 146, p: 'penche', o: { gy: -4 } }, { w: 148, p: 'surpris', act: 'sursaut' }, { w: 148, d: .5, p: 'douleur' }] }),
    E(770, 640, O.receipt({ w: 300 }), { a: 'drop', w: 146, sfx: 'thud', rot: 4, loop: 'swing', amp: 3, per: 1.3 }),
    E(880, 420, O.bolt({ w: 130, fill: P.coral }), { a: 'drop', w: 148, sfx: 'buzz', rot: 14 }),
    E(540, 320, Tx('PLUS TARD', 150, P.navy), { a: 'down', w: 144, dist: 200 }),
    E(540, 1270, Tx('TON RELEVÉ', 150, P.coral), { a: 'up', w: 147, sfx: 'stamp' }),
  ]);
  /* « Et souvent, tu ne te souviens même plus de ce que c'était. » : il se gratte la tête devant la ligne du relevé */
  S(149, 5, 'green', [
    sol(1160, 'green'),
    A(380, 800, { ...HERO, h: 800, tient: '-:feuille', k: [{ d: 0, p: 'penche', o: { pen: -8, gx: -7, gy: 4, aG: 60, fG: 60 } }, { w: 152, main: [78, -548], o: { aG: 60, fG: 60, tete: 9, sl: 7, sa: 4, bc: -.2, gy: -6 }, act: 'non' }, { w: 158, p: 'hausse' }] }),
    E(760, 480, Tx('?', 300, 'var(--a1)'), { a: 'pop', w: 154, sfx: 'pop', rot: 10, loop: 'swing', amp: 6, per: 1.1 }),
    E(880, 700, Tx('?', 170), { a: 'pop', w: 156, rot: -12 }),
    E(540, 1270, Tx("C'ÉTAIT QUOI ?", 140), { a: 'up', w: 158, sfx: 'stamp' }),
  ]);

  /* ===== SCÈNE 6 — BOULANGERIE ET CAFÉ ===== */
  /* « Alors à la boulangerie, le croissant en plus passe tout seul. » */
  S(161, 6, 'cream', [
    sol(1160, 'cream'),
    A(820, 850, { ...BOUL, h: 700, k: [{ d: 0, p: 'debout' }, { w: 165, p: 'montreG', o: { gx: -6 } }, { w: 169, p: 'fier' }] }),
    E(820, 1030, O.rect(420, 260, '#7A5CFF', 26), { a: 'none' }),
    E(690, 850, O.terminal({ w: 110 }), { a: 'none', m: [{ w: 169, d: .12, dx: 8, r: 3, dur: .1 }, { w: 169, d: .24, dx: 0, r: 0, dur: .25, sfx: 'ding' }] }),
    E(880, 850, O.croissant({ w: 210 }), { a: 'pop', w: 166, sfx: 'pop', m: [{ w: 168, dy: -40, s: 1.15, dur: .3 }] }),
    A(300, 800, { ...HERO, h: 780, tient: 'carte', x: -260, dir: 1, k: [{ d: 0, x: 0, dur: .6, dir: .5 }, { w: 166, p: 'penche', o: { sl: 9, bo: .5, bc: .6 } }, { w: 169, d: -.12, main: [226, -330], act: 'tap', o: { bc: .9, gx: 7 } }, { w: 170, d: .2, p: 'joie', dir: 0 }] }),
    E(480, 300, Tx('À LA BOULANGERIE', 104, P.navy), { a: 'down', w: 162, dist: 200 }),
    E(540, 1275, Tx('ÇA PASSE TOUT SEUL', 104, P.coral), { a: 'up', w: 169, sfx: 'stamp' }),
  ]);
  /* « Au café, le deuxième aussi. » */
  S(172, 6, 'yellow', [
    sol(1160, 'yellow'),
    E(760, 1030, O.rect(480, 260, P.navy, 26), { a: 'none' }),
    E(660, 800, O.cup({ w: 190, fill: '#FFFFFF', ink: P.coral }), { a: 'none' }),
    E(880, 800, O.cup({ w: 190, fill: '#FFFFFF', ink: P.coral }), { a: 'drop', w: 174, sfx: 'thud' }),
    A(300, 800, { ...HERO, h: 780, tient: 'carte', dir: .5, k: [{ d: 0, p: 'tend', o: { bc: .8 } }, { w: 174, p: 'leveG', o: { bc: .9, bo: .5 } }, { w: 176, p: 'tend', act: 'tap', o: { bc: .9 } }] }),
    E(540, 320, Tx('AU CAFÉ', 170, P.navy), { a: 'down', dist: 200 }),
    E(540, 1275, Tx('LE DEUXIÈME AUSSI', 110, P.coral), { a: 'up', w: 175, sfx: 'stamp' }),
  ]);

  /* ===== SCÈNE 7 — LA NUANCE ===== */
  /* « Attention : l'écart n'est pas toujours aussi énorme. » : la chercheuse lève la main, les deux barres se rapprochent */
  S(177, 7, 'green', [
    sol(1230, 'green'),
    A(300, 920, { ...CH1, h: 640, x: -380, k: [{ d: 0, x: 0, dur: .55 }, { d: .58, p: 'leve', o: { bc: 0, bo: .3, sl: 6 }, dir: 0 }, { w: 179, p: 'croise', act: 'non' }, { w: 182, p: 'montre', o: { gx: 7 } }] }),
    E(660, 1230 - 140, O.bar(280, { w: 130, fill: P.coral, grow: { w: 178 } }), { a: 'none' }),
    E(840, 1230 - 190, O.bar(380, { w: 130, fill: '#C8F560', grow: { w: 178, d: .15, sfx: 'rise' } }), { a: 'none' }),
    E(540, 330, Tx('ATTENTION', 170, 'var(--a1)'), { a: 'stamp', sfx: 'stamp' }),
    E(540, 1290, Tx('PAS TOUJOURS ÉNORME', 96), { a: 'up', w: 181, dist: 160 }),
  ]);
  /* « En 2024, une analyse de 71 études » : il épluche la pile d'études */
  S(184, 7, 'yellow', [
    sol(1230, 'yellow'),
    E(540, 420, Tx(cnt({ from: 2001, to: 2024, d: .1, dur: .5, sfx: 'tick' }), 300, P.navy), { a: 'pop' }),
    A(280, 920, { ...CH3, h: 640, tient: 'stylo:feuille', k: [{ d: 0, p: 'ecrit', trace: [-60, -330, 10, -330, 1] }, { w: 189, p: 'regarde', o: { gy: -6, sl: 8 } }, { w: 190, d: .2, p: 'ecrit', trace: [-60, -330, 10, -330, 1] }] }),
    A(800, 920, { ...CH2, h: 640, tient: '-:feuille', k: [{ d: .1, p: 'pencheG', o: { gy: 5 } }, { w: 187, p: 'montreG', o: { gy: -5 } }, { w: 190, p: 'fier' }] }),
    E(540, 1285, Tx('71 ÉTUDES', 150, P.navy), { a: 'up', w: 189, d: .3, sfx: 'stamp' }),
  ]);
  /* « conclut que l'effet est réel, mais petit. » */
  S(191, 7, 'green', [
    sol(1230, 'green'),
    A(330, 920, { ...CH1, h: 640, k: [{ d: 0, p: 'montre', o: { gx: 6 } }, { w: 195, p: 'leve', act: 'hoche' }, { w: 196, d: .1, main: [120, -470], o: { bc: .2, sl: 4, gx: 5, gy: -4, tete: 5 } }] }),
    E(720, 620, O.check({ w: 300, col: '#C8F560', sw: 54, draw: { w: 194, sfx: 'pop' } }), { a: 'none', w: 194, hw: 196 }),
    E(720, 380, Tx('RÉEL', 230, 'var(--a1)'), { a: 'stamp', w: 195, sfx: 'stamp', hw: 196 }),
    E(720, 520, Tx('MAIS PETIT', 150), { a: 'stamp', w: 196, d: .1, sfx: 'stamp' }),
    E(720, 800, O.coin('€', { w: 150, small: '' }), { a: 'pop', w: 197, sfx: 'pop' }),
  ]);
  /* « Petit. Mais répété à chaque passage en caisse. » : il passe de caisse en caisse, la carte bipe à chaque fois */
  S(198, 7, 'yellow', [
    sol(1190, 'yellow'),
    ...[330, 590, 850].map((x, j) => E(x, 1010, O.rect(120, 340, P.navy, 22), { a: 'none' })),
    ...[330, 590, 850].map((x, j) => E(x, 770, O.terminal({ w: 110 }), { a: 'none', m: [{ w: [199, 201, 204][j], d: .2, dy: -10, dur: .1 }, { w: [199, 201, 204][j], d: .3, dy: 0, dur: .2, sfx: 'ding' }] })),
    ...[330, 590, 850].map((x, j) => E(x, 560, O.coin('€', { w: 110, small: '' }), { a: 'up', w: [199, 201, 204][j], d: .25, dist: 160 })),
    A(540, 850, { ...HERO, h: 640, tient: 'carte', x: -520, dir: 1, k: [
      { d: 0, x: -390, dur: .5 }, { w: 199, main: [150, -300], act: 'tap' }, { w: 200, x: -105, dur: .5 }, { w: 201, main: [150, -300], act: 'tap' },
      { w: 202, d: .1, x: 180, dur: .5 }, { w: 204, main: [150, -300], act: 'tap' }, { w: 205, d: .1, p: 'fier', dir: 0 }] }),
    E(540, 340, Tx('RÉPÉTÉ', 190, P.coral), { a: 'stamp', w: 200, sfx: 'stamp' }),
    E(540, 1280, Tx('À CHAQUE CAISSE', 110, P.navy), { a: 'up', w: 202, dist: 160 }),
  ]);
  /* « Moins tu vois l'argent partir, moins tu le sens. » : il se cache les yeux, puis sourit */
  S(206, 7, 'cream', [
    sol(1160, 'cream'),
    A(400, 800, { ...HERO, h: 800, k: [{ d: 0, p: 'regarde', o: { gy: -5 } }, { w: 207, main: [34, -512], mainG: [-34, -512], o: { bc: .1 } }, { w: 211, p: 'fier', o: { bc: 1, eo: .7 } }, { w: 213, p: 'hausse', o: { bc: .8 } }] }),
    E(800, 560, bill('cream', { w: 230 }), { a: 'none', rot: -8, m: [{ d: .3, dx: 80, dy: -60, r: 14, dur: .6 }, { w: 208, dx: 420, dy: -380, r: 50, o: 0, dur: .8, sfx: 'whoosh' }] }),
    E(540, 310, Tx('MOINS TU VOIS', 130, P.navy), { a: 'down', dist: 200 }),
    E(540, 1270, Tx('MOINS TU SENS', 130, P.coral), { a: 'up', w: 211, sfx: 'stamp' }),
  ]);
  /* « Et ce que tu ne sens pas, tu ne le comptes pas. » : il avance léger, l'addition monte derrière lui */
  S(215, 7, 'green', [
    sol(1190, 'green'),
    E(300, 560, O.tag('+4 €', { w: 230, fs: 110 }), { a: 'pop', d: .3, rot: -8, sfx: 'pop' }),
    E(230, 760, O.tag('+9 €', { w: 230, fs: 110 }), { a: 'pop', w: 218, rot: 6, sfx: 'pop' }),
    E(340, 950, O.tag('+3 €', { w: 230, fs: 110 }), { a: 'pop', w: 221, rot: -4, sfx: 'pop' }),
    A(540, 850, { ...HERO, h: 660, tient: 'carte', x: -60, dir: 1, k: [{ d: 0, x: 200, dur: 1.3, p: 'fier', dir: 1 }, { w: 222, p: 'hausse', dir: 0 }, { w: 225, p: 'fier', act: 'non' }] }),
    E(600, 330, Tx(cnt({ from: 0, to: 47, d: .3, dur: 1.6, suf: ' €', sfx: 'tick' }), 190, 'var(--a1)'), { a: 'pop', d: .2 }),
    E(540, 1280, Tx('TU NE COMPTES PAS', 112), { a: 'up', w: 224, sfx: 'stamp' }),
  ]);

  /* ===== SCÈNE 8 — BOUCLE : on revient à la caisse du premier plan ===== */
  /* « Alors la prochaine fois que ça bipe, » */
  S(227, 8, 'cream', [
    sol(1150, 'cream'),
    comptoir(850, 985),
    E(850, 700, O.terminal({ w: 170 }), { a: 'none', m: [{ w: 232, d: .1, dx: 10, r: 3, dur: .1 }, { w: 232, d: .22, dx: 0, r: 0, dur: .25 }] }),
    A(400, 790, { ...HERO, h: 780, tient: 'carte', x: -300, dir: 1, k: [{ d: 0, x: 90, dur: .7, dir: .6 }, { w: 231, d: -.05, main: [222, -400], act: 'tap', o: { pen: 7, gx: 7, bc: .7 } }, { w: 233, d: .15, p: 'surpris', o: { aD: 60, fD: 30, eo: 1.2, bo: .3 }, dir: .3 }] }),
    E(820, 420, Tx('BIP', 210, P.coral), { a: 'stamp', w: 233, sfx: 'ding', rot: -6 }),
    E(540, 1270, Tx('LA PROCHAINE FOIS', 112, P.navy), { a: 'up', w: 229, dist: 200 }),
  ]);
  /* « souviens-toi d'une chose… » : même décor que le premier plan, il s'arrête, la carte en l'air, et te regarde */
  S(234, 8, 'yellow', [
    sol(1150, 'yellow'),
    comptoir(850, 985),
    E(850, 700, O.terminal({ w: 170 }), { a: 'none' }),
    A(400, 790, { ...HERO, h: 780, tient: 'carte', x: 90, dir: .6, k: [{ d: 0, p: 'tend' }, { d: .3, p: 'montre', o: { gx: 0, gy: 0, sl: 6, bc: .2 }, dir: 0 }, { w: 235, d: .1, p: 'pense', o: { gx: 0, gy: 0, aG: 9, fG: 7 } }] }),
    E(540, 1270, Tx('SOUVIENS-TOI…', 140, P.navy), { a: 'up', d: .1 }),
  ]);
})();
