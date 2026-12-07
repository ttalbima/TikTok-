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
