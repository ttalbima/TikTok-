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
