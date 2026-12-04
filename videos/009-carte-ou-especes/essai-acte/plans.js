/* Vidéo 009 — « Carte ou espèces »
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
  V.keywords = [1, 6, 9, 15, 23, 29, 34, 39, 43, 48, 55, 61, 65, 67, 69, 70, 76, 79, 80];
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
    A(380, 930, { ...ET1, h: 620, tient: '-:billet', k: [{ d: 0, p: 'tendG' }, { w: 76, d: .1, p: 'regarde', o: { gy: -8, sl: 9, bo: .4 } }, { w: 78, p: 'surpris', act: 'sursaut' }, { w: 79, d: .3, p: 'decu' }] }),
    A(700, 930, { ...HERO, h: 620, tient: 'carte', k: [{ d: 0, p: 'debout' }, { w: 74, p: 'tend' }, { w: 77, p: 'joie', act: 'saut', n: 3 }] }),
    E(540, 330, Tx('RÉSULTAT', 170, P.navy), { a: 'stamp', sfx: 'stamp', hw: 76 }),
    E(540, 330, Tx('PLUS DU DOUBLE', 130, P.coral), { a: 'stamp', w: 77, sfx: 'stamp' }),
    E(540, 1285, Tx('ESPÈCES · CARTE', 90, P.navy), { a: 'up', d: .4, dist: 160 }),
  ]);
  /* 14 — « Pourquoi ? » : ils se regardent, puis te regardent */
  S(80, 3, 'green', [
    sol(1210, 'green'),
    A(300, 930, { ...ET1, h: 640, k: [{ d: 0, p: 'hausse', o: { gx: 8 } }, { d: .55, p: 'hausse' }] }),
    A(780, 930, { ...HERO, h: 640, tient: 'carte', k: [{ d: .08, p: 'hausse', o: { gx: -8 } }, { d: .6, p: 'hausse' }] }),
    E(540, 420, Tx('POURQUOI ?', 190, 'var(--a1)'), { a: 'stamp', sfx: 'stamp' }),
  ]);
})();
