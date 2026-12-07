/* ===== PIÈGE 6 — LE PAQUET (scène 8, mots 829 à 991) =====
   Le paquet qui rétrécit (300 g puis 270 g, même prix 2,49 €, 8,30 € puis 9,22 € au kilo, + 11 %), la « réduflation »,
   les dix ans d'achats de glace, juillet 2024 et l'affichage en rayon, le test sur le paquet de biscuits. Repère : « lis le prix au kilo ». */
{
  V.keywords.push(830, 834, 836, 842, 846, 852, 861, 865, 867, 880, 888, 892, 903, 915, 918, 933, 936, 951, 970, 982);
  const sc = 8;
  const vers = (x, h, X, Y, s0 = SOL) => [Math.round(((X - x) * 700) / h), Math.round(((Y - s0) * 700) / h)];
  const pill = (txt, fill, ink = '#FFFFFF', fs = 60) => { const w = Math.round(70 + txt.length * fs * .5); return `<svg width="${w}" height="${fs * 1.5}" viewBox="0 0 ${w} ${fs * 1.5}"><rect width="${w}" height="${fs * 1.5}" rx="${fs * .75}" fill="${fill}"/><text x="${w / 2}" y="${fs * 1.12}" text-anchor="middle" font-size="${fs}" fill="${ink}">${txt}</text></svg>`; };
  const bisc = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#DCD6F5"/><circle cx="${cx}" cy="${cy}" r="${r * .82}" fill="#FFFFFF"/>
    <g fill="${PAL.navy}"><circle cx="${cx - r * .3}" cy="${cy - r * .3}" r="${r * .11}"/><circle cx="${cx + r * .28}" cy="${cy - r * .16}" r="${r * .11}"/><circle cx="${cx - r * .04}" cy="${cy + r * .32}" r="${r * .11}"/><circle cx="${cx + r * .4}" cy="${cy + r * .3}" r="${r * .09}"/><circle cx="${cx - r * .42}" cy="${cy + r * .16}" r="${r * .09}"/></g>`;
  // paquet de biscuits générique (400 × 520) ; g : poids écrit en bas
  const paquet = (o = {}) => {
    const { w = 360, fill = VIOLET, g = '' } = o;
    return svg(w, 400, 520, `<rect y="30" width="400" height="490" rx="26" fill="${fill}"/><rect width="400" height="70" rx="20" fill="${fill}"/><rect width="400" height="70" rx="20" fill="rgba(0,0,0,.2)"/>
      ${bisc(200, 215, 92)}<rect x="40" y="340" width="320" height="86" rx="12" fill="#FFFFFF"/><text x="200" y="402" text-anchor="middle" font-size="62" fill="${PAL.navy}">BISCUITS</text>
      ${g ? `<text x="200" y="490" text-anchor="middle" font-size="52" fill="#FFFFFF">${g}</text>` : ''}`);
  };
  // le dos du paquet : des lignes, et le poids
  const dos = (o = {}) => {
    const { w = 360, fill = VIOLET } = o;
    return svg(w, 400, 520, `<rect y="30" width="400" height="490" rx="26" fill="${fill}"/><rect width="400" height="70" rx="20" fill="${fill}"/><rect width="400" height="70" rx="20" fill="rgba(0,0,0,.2)"/>
      <g stroke="#FFFFFF" stroke-width="12" stroke-linecap="round" opacity=".6"><path d="M50,130 H350 M50,175 H350 M50,220 H280 M50,265 H330"/></g>
      <rect x="40" y="330" width="320" height="130" rx="14" fill="#FFFFFF"/><text x="200" y="376" text-anchor="middle" font-size="40" fill="${PAL.navy}" opacity=".7">POIDS NET</text><text x="200" y="444" text-anchor="middle" font-size="70" fill="${PAL.navy}">270 g</text>`);
  };
  // étiquette de rayon (640 × 380) : gros prix, et en dessous, en petit, le prix au kilo ; hl : cadre tracé autour du prix au kilo
  const rayon = (prix, kg, o = {}) => {
    const { w = 640, hl = null, fs = 176 } = o;
    return svg(w, 640, 380, `<rect x="5" y="5" width="630" height="370" rx="22" fill="#FFFFFF" stroke="${PAL.navy}" stroke-width="10"/><rect x="5" y="5" width="630" height="54" rx="22" fill="${PAL.navy}"/><rect x="5" y="34" width="630" height="26" fill="${PAL.navy}"/>
      <text x="320" y="240" text-anchor="middle" font-size="${fs}" fill="${PAL.navy}">${prix}</text>
      ${kg ? `<text x="320" y="334" text-anchor="middle" font-size="56" fill="${PAL.navy}" opacity=".85">${kg}</text>` : ''}
      ${hl ? `<rect x="120" y="276" width="400" height="80" rx="14" fill="none" stroke="${PAL.coral}" stroke-width="12" ${draw(hl)}/>` : ''}`);
  };
  const planche = (x, w, y = 800) => E(x, y + 12, O.rect(w, 24, PAL.navy, 12), { a: 'none', cut: false });
  const pot = w => svg(w, 200, 220, `<path d="M20,70 H180 L160,220 H40 Z" fill="#FFFFFF"/><rect x="8" y="48" width="184" height="34" rx="12" fill="${VIOLET}"/><circle cx="70" cy="34" r="34" fill="${PAL.coral}"/><circle cx="128" cy="30" r="36" fill="#35D6B6"/><rect x="60" y="120" width="80" height="50" rx="10" fill="${PAL.coral}" opacity=".85"/>`);
  const maison = w => svg(w, 260, 280, `<path d="M130,0 L260,120 H0 Z" fill="${PAL.coral}"/><rect x="24" y="110" width="212" height="170" fill="#FFFFFF"/><rect x="100" y="170" width="60" height="110" rx="6" fill="${PAL.navy}"/>`);
  const etageres = w => { const cols = [PAL.coral, LIME, '#35D6B6', '#FFFFFF', PAL.coral, '#DCD6F5']; let s = '';
    for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) s += `<rect x="${50 + c * 112}" y="${40 + r * 190 + (c % 2) * 14}" width="84" height="${128 - (c % 2) * 14}" rx="8" fill="${cols[(r * 2 + c) % 6]}"/>`;
    return svg(w, 760, 610, `<rect width="760" height="610" rx="18" fill="${PAL.navy}"/><rect x="20" y="20" width="720" height="570" rx="8" fill="#7A5CFF"/>${s}<g fill="#FFFFFF"><rect x="20" y="168" width="720" height="22"/><rect x="20" y="358" width="720" height="22"/><rect x="20" y="548" width="720" height="22"/></g>`); };
  const affichette = w => svg(w, 620, 320, `<rect width="620" height="320" rx="22" fill="#FFFFFF"/><rect x="16" y="16" width="588" height="288" rx="12" fill="none" stroke="${PAL.navy}" stroke-width="10"/>
    <text x="310" y="140" text-anchor="middle" font-size="96" fill="${PAL.navy}">QUANTITÉ</text><text x="310" y="252" text-anchor="middle" font-size="96" fill="${PAL.coral}">EN BAISSE</text>`);

  // loupe au verre transparent : ce qu'elle montre reste lisible
  const loupe = w => svg(w, 420, 420, `<path d="M270,270 L400,400" stroke="${NUIT}" stroke-width="46" stroke-linecap="round"/><circle cx="170" cy="170" r="150" fill="rgba(255,255,255,.14)" stroke="${NUIT}" stroke-width="30"/>`);

  carton(829, sc, 6, 'LE PAQUET', 'yellow');

  /* « Sixième piège : le paquet qui rétrécit. » — il tend la main vers le paquet, qui rétrécit sous ses yeux */
  S(829, sc, 'cream', [
    sol('cream'), hud(6),
    planche(1200, 700),
    E(1200, 553, paquet({ w: 380 }), { a: 'drop', d: .1, sfx: 'thud', org: '50% 100%', m: [{ w: 833, d: .15, s: .78, dur: .55, e: 'inOut', sfx: 'swish' }] }),
    E(1180, 195, Tx('LE PAQUET QUI RÉTRÉCIT', 100, PAL.navy), { a: 'down', w: 831, dist: 200 }),
    P(480, 640, { ...HERO, dir: .5, k: [{ d: 0, p: 'regarde' }, { d: .9, p: 'tend', o: { bc: .8 } }, { w: 831, p: 'montre', o: { bc: .9, bo: .4 } }, { w: 833, d: .3, p: 'surpris', act: 'sursaut', o: { gx: 8 } }, { w: 834, d: .7, p: 'penche', o: { sl: 9 } }] }),
  ]);
  /* « Hier : 300 grammes, 2 euros 49. » */
  const hier = (bg, auj) => [
    planche(840, 560, 774),
    auj ? E(840, 540, `<svg width="368" height="476" viewBox="0 0 368 476"><rect x="4" y="4" width="360" height="468" rx="26" fill="none" stroke="${PAL.navy}" stroke-width="7" stroke-dasharray="20 16" opacity=".55"/></svg>`, { a: 'none', cut: false }) : '',
  ].join('');
  S(835, sc, 'green', [
    sol('green'), hud(6),
    hier('green'),
    E(840, 540, paquet({ w: 360 }), { a: 'pop', sfx: 'pop' }),
    E(310, 190, Tx('HIER', 100, LIME), { a: 'down', dist: 200 }),
    E(840, 205, Tx('300 g', 140, '#FFFFFF'), { a: 'pop', w: 836, sfx: 'pop' }),
    E(1440, 540, rayon('2,49 €', ''), { a: 'right', w: 838, d: -.1, dist: 600, sfx: 'stamp' }),
    P(310, 600, { ...HERO, dir: .5, k: [{ d: 0, p: 'regarde' }, { w: 836, p: 'montre', o: { bc: .8 } }, { w: 838, p: 'regarde', o: { gx: 10 } }, { w: 840, p: 'fier', o: { gx: 6 }, act: 'hoche' }] }),
  ]);
  /* « Aujourd'hui : 270 grammes, 2 euros 49. » — même décor : le paquet est plus petit, le prix n'a pas bougé */
  S(841, sc, 'yellow', [
    sol('yellow'), hud(6),
    hier('yellow', true),
    E(840, 563, paquet({ w: 324 }), { a: 'pop', sfx: 'pop' }),
    E(330, 192, Tx("AUJOURD'HUI", 84, PAL.coral), { a: 'down', dist: 200 }),
    E(840, 205, Tx('270 g', 140, PAL.navy), { a: 'pop', w: 843, d: -.7, sfx: 'pop' }),
    E(1440, 540, rayon('2,49 €', ''), { a: 'none', m: [{ w: 844, s: 1.1, dur: .2, sfx: 'stamp' }, { w: 844, d: .45, s: 1, dur: .3 }] }),
    P(310, 600, { ...HERO, dir: .5, k: [{ d: 0, p: 'regarde' }, { w: 843, d: -.6, p: 'penche', o: { sl: 8 } }, { w: 844, p: 'regarde', o: { gx: 10 } }, { w: 846, p: 'pense', o: { gx: 6 } }] }),
  ]);
  /* « Même boîte, ou presque. Même étiquette. » — les deux paquets côte à côte */
  S(847, sc, 'cream', [
    sol('cream'), hud(6),
    planche(1020, 860, 760),
    E(820, 539, paquet({ w: 340 }), { a: 'left', dist: 500 }),
    E(1220, 561, paquet({ w: 306 }), { a: 'right', d: .1, dist: 500 }),
    E(1020, 318, O.line('M10,10 H770', { w: 780, vw: 780, vh: 20, col: PAL.coral, sw: 10, draw: { w: 849, dur: .5, sfx: 'swish' } }), { a: 'none', cut: false }),
    E(1040, 190, Tx('MÊME BOÎTE, OU PRESQUE', 100, PAL.navy), { a: 'down', d: .1, dist: 200 }),
    E(1610, 600, rayon('2,49 €', '', { w: 380 }), { a: 'pop', w: 851, sfx: 'pop' }),
    E(1610, 420, Tx('MÊME ÉTIQUETTE', 60, PAL.coral), { a: 'up', w: 851, d: .1, dist: 150 }),
    P(300, 600, { ...HERO, dir: .5, k: [{ d: 0, p: 'regarde' }, { w: 849, p: 'penche', o: { eo: .6, sl: -2 } }, { w: 851, p: 'regarde', o: { gx: 10 } }, { w: 852, d: .3, p: 'hausse', o: { gx: 6 } }] }),
  ]);
  /* « Sauf qu'au kilo, tu passes de 8 euros 30 à 9 euros 22. » — l'étiquette de rayon en grand : la petite ligne grimpe */
  S(853, sc, 'green', [
    sol('green'), hud(6),
    E(1180, 530, rayon('2,49 €', '', { w: 840, hl: { w: 855, dur: .5, sfx: 'swish' } }), { a: 'up', dist: 500 }),
    E(1180, 687, Tx(cnt({ from: 8.3, to: 9.22, dec: 2, w: 863, dur: .6, suf: ' € / KG', sfx: 'rise' }), 76, PAL.coral), { a: 'pop', w: 859, d: -.1, sfx: 'pop' }),
    E(1180, 195, Tx('AU KILO', 120, LIME), { a: 'down', w: 854, dist: 200 }),
    P(340, 620, { ...HERO, dir: .5, k: [{ d: 0, p: 'regarde' }, { w: 855, p: 'penche', o: { gy: 5 } }, { w: 859, p: 'montre', o: { gy: 5, aD: 84, fD: 20 } }, { w: 863, d: .3, p: 'surpris', act: 'sursaut', o: { gx: 8, gy: 4 } }] }),
  ]);
  /* « 11 % de hausse, sans toucher au prix. » */
  S(866, sc, 'yellow', [
    sol('yellow'), hud(6),
    E(840, 400, Tx(cnt({ from: 0, to: 11, dur: .6, pre: '+ ', suf: ' %', sfx: 'rise' }), 300, PAL.coral), { a: 'pop' }),
    E(840, 660, Tx('DE HAUSSE', 130, PAL.navy), { a: 'up', w: 868, dist: 200 }),
    E(1610, 430, O.tag('2,49 €', { w: 400 }), { a: 'right', w: 870, d: -.2, rot: 3 }),
    E(1500, 660, Tx('SANS TOUCHER AU PRIX', 62, VIOLET), { a: 'up', w: 870, dist: 200, sfx: 'pop' }),
    P(300, 620, { ...HERO, dir: .5, k: [{ d: 0, p: 'surpris', act: 'sursaut', o: { gx: 8 } }, { w: 868, p: 'douleur' }, { w: 870, p: 'regarde', o: { gx: 10, gy: -3 } }, { w: 872, p: 'hausse', o: { gx: 6, bc: -.4 } }] }),
  ]);
  /* « Cette pratique a un nom : la réduflation. » */
  S(874, sc, 'cream', [
    sol('cream'), hud(6),
    planche(1250, 520, 800),
    E(1250, 632, paquet({ w: 260 }), { a: 'pop', org: '50% 100%', loop: 'pulse', amp: .06, per: 1.1 }),
    E(1010, 640, O.arrow({ w: 150, fill: PAL.coral }), { a: 'left', d: .15, dist: 300, cut: false, loop: 'pulse', amp: .1, per: 1.1 }),
    E(1490, 640, `<div style="transform:scaleX(-1)">${O.arrow({ w: 150, fill: PAL.coral })}</div>`, { a: 'right', d: .15, dist: 300, cut: false, loop: 'pulse', amp: .1, per: 1.1 }),
    E(1250, 270, Tx('RÉDUFLATION', 190, PAL.navy), { a: 'stamp', w: 879, d: .1, sfx: 'stamp' }),
    P(400, 640, { ...HERO, dir: .5, k: [{ d: 0, p: 'pense', o: { gx: 7 } }, { w: 877, p: 'regarde', o: { gy: -3 } }, { w: 879, d: .3, p: 'montre', o: { gy: -8, bc: .5 }, act: 'hoche' }] }),
  ]);
  /* « Pourquoi ça passe ? » */
  S(881, sc, 'green', [
    sol('green'), hud(6),
    E(1320, 360, Tx('POURQUOI', 190, '#FFFFFF'), { a: 'right', dist: 500, sfx: 'pop' }),
    E(1320, 590, Tx('ÇA PASSE ?', 150, LIME), { a: 'right', d: .15, dist: 500 }),
    P(560, 660, { ...HERO, k: [{ d: 0, p: 'hausse' }, { d: .7, p: 'pense' }] }),
  ]);
  /* « Des chercheurs ont étudié dix ans d'achats de glace, dans des foyers américains. » */
  S(884, sc, 'yellow', [
    sol('yellow'), hud(6),
    E(1090, 300, Tx('DIX ANS', 200, PAL.navy), { a: 'pop', w: 888, sfx: 'stamp' }),
    E(1090, 480, Tx("D'ACHATS DE GLACE", 80, PAL.coral), { a: 'up', w: 890, dist: 150 }),
    ...[0, 1, 2].map(i => E(910 + i * 180, 760, pot(150), { a: 'drop', w: 890 + i, d: .1, sfx: i ? undefined : 'thud' })),
    E(1640, 707, maison(260), { a: 'pop', w: 894, sfx: 'pop' }),
    P(280, 600, { ...CH1, tient: 'stylo:feuille', dir: .5, k: [{ d: 0, p: 'ecrit' }, { w: 888, p: 'montre', o: { bc: .8 } }, { w: 891, p: 'ecrit' }, { w: 894, p: 'regarde', o: { gx: 10 } }] }),
    P(570, 600, { ...CH2, dir: .5, k: [{ d: 0, p: 'pense', o: { gx: 6 } }, { w: 889, p: 'regarde' }, { w: 892, p: 'penche', o: { gy: 5 } }, { w: 895, p: 'montre' }] }),
  ]);
  /* « Résultat : on réagit à peu près quatre fois plus à une hausse de prix » — la colonne du prix monte, il sursaute */
  S(897, sc, 'green', [
    sol('green'), hud(6),
    E(1120, SOL - 260, O.bar(520, { w: 240, fill: PAL.coral, grow: { w: 903, dur: .6, sfx: 'rise' } }), { a: 'none', cut: false }),
    E(1120, 270, Tx('HAUSSE DE PRIX', 60, '#FFFFFF'), { a: 'up', w: 907, dist: 150 }),
    E(760, 330, Tx('× 4', 200, LIME), { a: 'stamp', w: 903, d: .2, sfx: 'stamp' }),
    E(760, 190, Tx('RÉSULTAT', 90, '#FFFFFF'), { a: 'down', dist: 200 }),
    P(400, 640, { ...HERO, dir: .5, k: [{ d: 0, p: 'regarde' }, { w: 899, p: 'penche' }, { w: 903, d: .1, p: 'surpris', act: 'saut', o: { gx: 8 } }, { w: 908, p: 'douleur' }] }),
  ]);
  /* « qu'à une baisse de quantité. » — même graphique : la petite colonne arrive, il hausse à peine les épaules */
  S(911, sc, 'cream', [
    sol('cream'), hud(6),
    E(1120, SOL - 260, O.bar(520, { w: 240, fill: PAL.coral, grow: { dur: .01 } }), { a: 'none', cut: false }),
    E(1120, 270, Tx('HAUSSE DE PRIX', 60, PAL.navy), { a: 'none' }),
    E(760, 330, Tx('× 4', 200, VIOLET), { a: 'none' }),
    E(1500, SOL - 65, O.bar(130, { w: 240, fill: VIOLET, grow: { d: .15, dur: .4, sfx: 'pop' } }), { a: 'none', cut: false }),
    E(1500, 660, Tx('BAISSE DE QUANTITÉ', 60, PAL.navy), { a: 'up', d: .3, dist: 150 }),
    P(400, 640, { ...HERO, dir: .5, k: [{ d: 0, p: 'douleur' }, { d: .35, p: 'regarde', o: { gx: 10, gy: 4 } }, { w: 914, p: 'hausse', o: { gx: 6, bc: .2 } }] }),
  ]);
  /* « Depuis juillet 2024, en France, les grandes surfaces doivent le signaler en rayon. » */
  S(916, sc, 'yellow', [
    sol('yellow'), hud(6),
    E(330, 500, O.calendar(`<tspan data-count='{"from":2020,"to":2024,"w":918,"dur":0.4,"sfx":"tick"}'></tspan>`, { w: 380, fs: 170 }), { a: 'drop', sfx: 'thud' }),
    E(330, 361, Tx('JUILLET', 64, '#FFFFFF'), { a: 'fade', d: .5, cut: false }),
    E(1400, 543, etageres(640), { a: 'right', w: 921, dist: 900, sfx: 'whoosh' }),
    E(1400, 330, affichette(400), { a: 'stamp', w: 926, sfx: 'stamp', rot: -3 }),
    P(860, 580, { ...HERO, k: [{ d: 0, p: 'regardeG', o: { gy: -3 } }, { w: 918, p: 'montreG', o: { bc: .7 } }, { w: 921, d: .2, p: 'regarde', dir: .5 }, { w: 926, d: .1, p: 'surpris', o: { gx: 8, gy: -6 } }, { w: 927, d: .3, p: 'montre', o: { gy: -6 }, dir: .5 }] }),
  ]);
  /* « Mais seulement pendant deux mois. » — même rayon : l'affichette tombe */
  S(929, sc, 'cream', [
    sol('cream'), hud(6),
    E(1400, 543, etageres(640), { a: 'none' }),
    E(1400, 330, affichette(400), { a: 'none', rot: -3, m: [{ w: 932, dx: 120, dy: 900, r: 40, dur: .55, e: 'inOut', sfx: 'swish' }] }),
    E(380, 250, Tx('SEULEMENT', 130, PAL.navy), { a: 'left', dist: 400 }),
    E(380, 420, Tx('DEUX MOIS', 150, PAL.coral), { a: 'left', d: .25, dist: 400, sfx: 'stamp' }),
    P(900, 580, { ...HERO, dir: .5, k: [{ d: 0, p: 'montre', o: { gy: -6 } }, { w: 932, d: .2, p: 'surpris', o: { gx: 8, gy: 4 } }, { w: 933, d: .2, p: 'decu' }] }),
  ]);
  /* « Fais le test sur ton prochain paquet de biscuits. » — il attrape un paquet */
  S(934, sc, 'green', [
    sol('green'), hud(6),
    E(1380, 300, O.burst({ w: 620, col: 'rgba(255,255,255,.35)' }), { a: 'spin', cut: false, loop: 'spin', per: 9 }),
    E(1380, 300, Tx('FAIS LE TEST', 150, LIME), { a: 'stamp', sfx: 'stamp', rot: -4 }),
    E(930, 600, paquet({ w: 270 }), { a: 'drop', w: 938, sfx: 'thud', m: [{ w: 941, dx: -30, dy: -70, r: -8, dur: .3 }] }),
    P(580, 660, { ...HERO, dir: .5, k: [{ d: 0, p: 'leve', o: { bc: .9 } }, { w: 938, p: 'regarde', o: { gy: 4 } }, { w: 940, main: vers(580, 660, 770, 560), o: { gx: 8, gy: 3, bc: .8 } }, { w: 942, act: 'hoche' }] }),
  ]);
  /* « Cherche le poids. Puis cherche le prix au kilo, écrit tout petit sous le prix. » — il retourne le paquet ; la loupe va du poids au prix au kilo */
  S(943, sc, 'yellow', [
    sol('yellow'), hud(6),
    planche(780, 520, 760),
    E(780, 539, dos({ w: 340 }), { a: 'spin', sfx: 'swish' }),
    E(1400, 540, rayon('2,49 €', '9,22 € / KG', { w: 620, hl: { w: 952, dur: .5, sfx: 'swish' } }), { a: 'right', w: 946, d: -.2, dist: 700 }),
    E(780, 200, Tx('LE POIDS', 120, PAL.navy), { a: 'down', d: .1, dist: 200, hw: 947 }),
    E(1400, 205, Tx('LE PRIX AU KILO', 110, PAL.coral), { a: 'down', w: 948, dist: 200, sfx: 'pop' }),
    E(900, 690, loupe(290), { a: 'pop', d: .45, sfx: 'pop', m: [{ w: 947, dx: 670, dy: 0, dur: .7, e: 'inOut', sfx: 'whoosh' }, { w: 953, s: 1.15, dur: .25 }] }),
    P(290, 600, { ...HERO, dir: .5, k: [{ d: 0, p: 'tend', o: { gy: 4 } }, { d: .5, p: 'penche', o: { gy: 5 } }, { w: 947, p: 'regarde', o: { gx: 10, gy: 3 } }, { w: 952, p: 'penche', o: { eo: .6, gx: 9, gy: 4 } }, { w: 955, p: 'montre', o: { gy: 4 }, act: 'hoche' }] }),
  ]);
  /* « Compare deux marques : c'est parfois là que la bonne affaire change de camp. » */
  S(958, sc, 'cream', [
    sol('cream'), hud(6),
    E(380, 440, paquet({ w: 240 }), { a: 'left', dist: 500 }),
    E(1540, 440, paquet({ w: 240, fill: PAL.green }), { a: 'right', dist: 500 }),
    E(380, 730, rayon('€', '€ € € / KG', { w: 360, fs: 150 }), { a: 'up', d: .15, dist: 300 }),
    E(1540, 730, rayon('€ €', '€ / KG', { w: 360, fs: 150, hl: { w: 968, dur: .4 } }), { a: 'up', d: .22, dist: 300 }),
    E(380, 215, pill('BONNE AFFAIRE', LIME, PAL.navy, 64), { a: 'pop', w: 963, sfx: 'pop', m: [{ w: 968, dx: 1160, dur: .45, e: 'inOut', sfx: 'swish' }] }),
    P(960, 600, { ...HERO, k: [{ d: 0, p: 'regardeG', o: { gy: 2 } }, { w: 959, d: .15, p: 'regarde', o: { gy: 2 } }, { w: 961, p: 'pense' }, { w: 964, p: 'montreG', o: { bc: .8 } }, { w: 968, d: .15, p: 'surpris', act: 'sursaut', o: { gx: 9 } }] }),
  ]);
  /* « Le vrai repère reste sur l'étiquette, » */
  S(971, sc, 'green', [
    sol('green'), hud(6),
    E(1220, 540, rayon('2,49 €', '9,22 € / KG', { w: 800 }), { a: 'up', dist: 500, sfx: 'whoosh' }),
    E(1220, 195, Tx('LE VRAI REPÈRE', 110, LIME), { a: 'down', w: 972, dist: 200 }),
    P(380, 640, { ...HERO, dir: .5, k: [{ d: 0, p: 'regarde' }, { w: 974, p: 'montre', o: { bc: .8 } }, { w: 976, act: 'hoche' }] }),
  ]);
  /* « en petit : le prix au kilo. » — même étiquette : la loupe se pose sur la petite ligne */
  S(977, sc, 'yellow', [
    sol('yellow'), hud(6),
    E(1220, 540, rayon('2,49 €', '9,22 € / KG', { w: 800, hl: { w: 979, dur: .4, sfx: 'swish' } }), { a: 'none' }),
    E(1500, 730, loupe(330), { a: 'right', d: .1, dist: 500, sfx: 'pop' }),
    E(1220, 195, Tx('LE PRIX AU KILO', 120, PAL.coral), { a: 'down', w: 979, dist: 200, sfx: 'stamp' }),
    P(380, 640, { ...HERO, dir: .5, k: [{ d: 0, p: 'penche', o: { gy: 5, eo: .7 } }, { w: 979, p: 'montre', o: { gy: 5, aD: 84, fD: 20, bc: .8 } }, { w: 982, act: 'hoche' }] }),
  ]);
  /* « Ne lis pas le gros chiffre. Lis le petit. » — il barre le gros prix et montre la petite ligne */
  S(983, sc, 'cream', [
    sol('cream'), hud(6),
    E(1100, 400, rayon('2,49 €', '9,22 € / KG', { w: 640, hl: { w: 989, dur: .4, sfx: 'pop' } }), { a: 'none' }),
    E(1100, 385, O.cross({ w: 230, col: PAL.coral, sw: 40, draw: { w: 985, dur: .25, sfx: 'swish' } }), { a: 'none', cut: false }),
    E(1570, 525, `<div style="transform:scaleX(-1)">${O.arrow({ w: 230, fill: VIOLET })}</div>`, { a: 'right', w: 989, dist: 300, cut: false }),
    P(300, 600, { ...HERO, dir: .5, k: [{ d: 0, p: 'croise', act: 'non', o: { gx: 6 } }, { w: 986, p: 'regarde', o: { gy: 2 } }, { w: 989, d: -.3, p: 'montre', o: { gy: 3, bc: 1, bo: .4 }, act: 'hoche' }] }),
    repere('LIS LE PRIX AU KILO', { d: .15 }),
  ]);
}
