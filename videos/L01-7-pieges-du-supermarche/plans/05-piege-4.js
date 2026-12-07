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
