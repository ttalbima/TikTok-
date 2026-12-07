/* ===== PIÈGE 7 — LA CAISSE (scène 9, mots 992 à 1171, 351,44 à 405 s) ===== */
{
  V.keywords.push(993, 1001, 1009, 1013, 1018, 1024, 1026, 1028, 1033, 1041, 1050, 1061, 1071, 1072, 1085, 1099, 1117, 1133, 1159, 1171);
  const SC = 9, H = hud(7);
  const T = (x, y, txt, size, col, an = {}) => E(x, y, Tx(txt, size, col), an);
  // point de l'écran → coordonnées du personnage posé en X (hauteur h, décalage xl), pour main: / mainG:
  const vers = (X, h, sx, sy, xl = 0, s0 = SOL) => [Math.round(((sx - X) * 700) / h - xl), Math.round(((sy - s0) * 700) / h)];
  const EMP = { peau: '#FFCFB8', haut: VIOLET, bas: NUIT, cheveux: '#7A5CFF', coiffure: 'long' };   // l'employé du magasin

  /* ----- les produits de la caisse (génériques, sans marque) ----- */
  const ITEM = {
    gum: (x, y) => `<rect x="${x}" y="${y - 44}" width="56" height="44" rx="8" fill="${LIME}"/><rect x="${x}" y="${y - 31}" width="56" height="14" fill="${NUIT}"/>`,
    barre: (x, y) => `<rect x="${x - 4}" y="${y - 32}" width="64" height="32" rx="8" fill="${PAL.coral}"/><rect x="${x + 16}" y="${y - 32}" width="20" height="32" fill="${NUIT}"/>`,
    bonbon: (x, y) => `<path d="M${x} ${y - 38} l16 16 l-16 16 Z M${x + 56} ${y - 38} l-16 16 l16 16 Z" fill="${PAL.coral}"/><circle cx="${x + 28}" cy="${y - 22}" r="19" fill="${PAL.coral}"/><circle cx="${x + 22}" cy="${y - 28}" r="5" fill="#FFFFFF" opacity=".75"/>`,
    chips: (x, y) => `<path d="M${x + 4} ${y - 64} h48 l4 64 h-56 Z" fill="${VIOLET}"/><circle cx="${x + 28}" cy="${y - 28}" r="13" fill="${LIME}"/>`,
  };
  // présentoir de caisse : 4 tablettes de 3 produits ; n = nombre de produits encore en place (ils partent par le haut)
  const rack = (kind, n = 12) => {
    let s = `<rect x="40" y="456" width="160" height="24" rx="10" fill="${NUIT}"/><rect x="108" y="40" width="24" height="424" fill="${NUIT}"/>
      <rect x="24" y="0" width="192" height="62" rx="18" fill="${NUIT}"/><rect x="50" y="22" width="140" height="18" rx="9" fill="#FFFFFF" opacity=".5"/>`;
    for (let r = 0; r < 4; r++) {
      const y = 152 + r * 92;
      s += `<rect x="6" y="${y}" width="228" height="16" rx="8" fill="#7A5CFF"/>`;
      for (let c = 0; c < 3; c++) if (r * 3 + c >= 12 - n) s += ITEM[kind](22 + c * 70, y);
    }
    return svg(264, 240, 480, s);
  };
  const RY = SOL - 264, RG = 612, RD = 1308;                                   // les deux présentoirs de la file, vus de face
  const rackE = (x, kind, n, an = {}) => E(x, RY, rack(kind, n), { a: 'none', ...an });
  // un présentoir qui se vide par étapes : [[n], [n, mot, décalage], …]
  const etapes = (x, kind, st) => st.map(([n, w, d = 0], i) => E(x, RY, rack(kind, n), { a: 'none', ...(w != null ? { w, d } : {}), ...(st[i + 1] ? { hw: st[i + 1][1], hd: st[i + 1][2] || 0 } : {}) })).join('');
  const gum = w => svg(w, 300, 200, `<rect width="300" height="200" rx="30" fill="${LIME}"/><rect y="62" width="300" height="70" fill="${NUIT}"/><rect x="36" y="84" width="228" height="26" rx="13" fill="#FFFFFF" opacity=".85"/>`);
  const barre = w => svg(w, 300, 110, `<rect width="300" height="110" rx="22" fill="${PAL.coral}"/><rect x="86" width="92" height="110" fill="${NUIT}"/><rect x="100" y="42" width="64" height="26" rx="13" fill="#FFFFFF" opacity=".85"/>`);

  /* ----- le chariot vu de profil (coordonnées du personnage : origine à ses pieds, poignée vers (114, -304)) ----- */
  const CX0 = 150, CTOP = -292;
  const COURSES = [[8, 60, 96, VIOLET], [74, 52, 120, '#FF9DB5'], [132, 70, 84, LIME], [208, 56, 110, '#7A5CFF'], [30, 64, 70, PAL.coral, 100], [112, 84, 62, NUIT, 124], [200, 60, 76, VIOLET, 112], [60, 70, 50, LIME, 174]];
  const chariot = (items = COURSES) => {
    const W = 330, Hh = 190, x1 = CX0 + W, yb = CTOP + Hh;
    let fils = '';
    for (let i = 1; i < 6; i++) { const f = i / 6; fils += `<path d="M${CX0 + W * f} ${CTOP} L${CX0 + 22 + (W - 50) * f} ${yb}"/>`; }
    for (let j = 1; j < 3; j++) { const f = j / 3; fils += `<path d="M${CX0 + 22 * f} ${CTOP + Hh * f} H${x1 - 28 * f}"/>`; }
    const dedans = items.map(([fx, w, h, col, lift = 0]) => `<rect x="${CX0 + 26 + fx}" y="${yb - 5 - h - lift}" width="${w}" height="${h}" rx="9" fill="${col}"/><rect x="${CX0 + 26 + fx}" y="${yb - 5 - h * .62 - lift}" width="${w}" height="${h * .22}" fill="#FFFFFF" opacity=".55"/>`).join('');
    const panier = `M${CX0} ${CTOP} H${x1} L${x1 - 28} ${yb} H${CX0 + 22} Z`;
    return `<g>${dedans}<path d="${panier}" fill="rgba(255,255,255,.28)"/>
      <g stroke="${NUIT}" stroke-width="5" opacity=".42" fill="none">${fils}</g>
      <path d="${panier}" fill="none" stroke="${NUIT}" stroke-width="11" stroke-linejoin="round"/>
      <path d="M${CX0 + 22} ${yb} L${CX0 + 16} -58 H${x1 - 44}" fill="none" stroke="${NUIT}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M132 -302 L${CX0} ${CTOP}" stroke="${NUIT}" stroke-width="11" stroke-linecap="round"/>
      <path d="M94 -302 H134" stroke="${VIOLET}" stroke-width="18" stroke-linecap="round"/>
      <circle cx="${CX0 + 36}" cy="-28" r="26" fill="${NUIT}"/><circle cx="${CX0 + 36}" cy="-28" r="9" fill="#FFFFFF"/>
      <circle cx="${x1 - 62}" cy="-28" r="26" fill="${NUIT}"/><circle cx="${x1 - 62}" cy="-28" r="9" fill="#FFFFFF"/></g>`;
  };
  const brasFixe = (sx, sy, tx, ty, cote, man, peau) => {
    const B1 = 92, B2 = 88, dx = tx - sx, dy = ty - sy, d = Math.min(Math.hypot(dx, dy), B1 + B2 - 1);
    const a = Math.acos((B1 * B1 + d * d - B2 * B2) / (2 * B1 * d)), th1 = Math.atan2(dx, dy) - a * cote;
    const ex = sx + B1 * Math.sin(th1), ey = sy + B1 * Math.cos(th1), th2 = Math.atan2(tx - ex, ty - ey);
    const q = l => `${(ex + l * Math.sin(th2)).toFixed(1)} ${(ey + l * Math.cos(th2)).toFixed(1)}`, m = q(B2 + 12).split(' ');
    return `<path d="M${sx} ${sy} L${ex.toFixed(1)} ${ey.toFixed(1)} L${q(B2 - 22)}" stroke="${man}" stroke-width="40" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M${q(B2 - 20)} L${q(B2)}" stroke="${peau}" stroke-width="34" stroke-linecap="round" fill="none"/><circle cx="${m[0]}" cy="${m[1]}" r="23" fill="${peau}"/>`;
  };
  // POUSSE : il pousse le chariot, les deux mains sur la poignée (bras fixes) ; AVEC : le chariot est devant lui, bras libres
  const POUSSE = (o, items) => O.acteur(o)
    .replace(/(<path class="[bp][GD]" d="")/g, '$1 style="display:none"')
    .replace(/<g class="m([GD])">/g, '<g class="m$1" style="display:none">')
    .replace('<g class="tout">', '<g class="tout">' + chariot(items) + brasFixe(-56, -386, 96, -310, -1, o.haut, o.peau))
    .replace(/<\/g>\s*<\/g>\s*<\/svg>\s*$/, '</g>' + brasFixe(56, -386, 116, -310, 1, o.haut, o.peau) + '</g></svg>');
  const AVEC = (o, items) => O.acteur(o).replace('<g class="tout">', '<g class="tout">' + chariot(items));
  const PX = (x, h, html) => E(x, SOL - h * 0.443, html, { a: 'none', cut: false });

  /* ----- le chariot vu de face : le héros est derrière, les mains sur la barre ----- */
  const chariotFace = () => svg(400, 360, 300, `
    <rect x="130" y="-34" width="50" height="90" rx="8" fill="${VIOLET}"/><rect x="184" y="-58" width="48" height="110" rx="8" fill="${LIME}"/>
    <path d="M24 40 H336 L304 220 H56 Z" fill="#FFFFFF" opacity=".82"/>
    <rect x="62" y="96" width="70" height="118" rx="8" fill="#7A5CFF"/><rect x="138" y="70" width="64" height="144" rx="8" fill="${PAL.coral}" opacity=".9"/><rect x="208" y="110" width="84" height="104" rx="8" fill="${LIME}"/><rect x="208" y="140" width="84" height="22" fill="${NUIT}" opacity=".6"/>
    <g stroke="${NUIT}" stroke-width="5" opacity=".4" fill="none"><path d="M76 40 L98 220 M128 40 L139 220 M180 40 V220 M232 40 L221 220 M284 40 L262 220 M35 100 H325 M45 160 H315"/></g>
    <path d="M24 40 H336 L304 220 H56 Z" fill="none" stroke="${NUIT}" stroke-width="11" stroke-linejoin="round"/>
    <path d="M86 220 L80 262 M274 220 L280 262" stroke="${NUIT}" stroke-width="11" stroke-linecap="round"/>
    <circle cx="80" cy="276" r="22" fill="${NUIT}"/><circle cx="80" cy="276" r="8" fill="#FFFFFF"/><circle cx="280" cy="276" r="22" fill="${NUIT}"/><circle cx="280" cy="276" r="8" fill="#FFFFFF"/>
    <rect x="8" y="10" width="344" height="24" rx="12" fill="${VIOLET}"/>`);
  const cartF = (an = {}) => E(960, 684, chariotFace(), { a: 'none', ...an });
  const HC = { main: [103, -330], mainG: [-103, -330] };                         // les deux mains sur la barre
  const GA = [-218, -239], DR = [218, -239];                                   // la main vers le présentoir de gauche, de droite
  const hero = k => P(960, 680, { ...HERO, k });

  /* ----- décors ----- */
  // le tapis de caisse, de profil (haut du tapis à y = 650 quand il est posé en y = 750)
  const tapis = (w, label = '') => `<svg width="${w}" height="200" viewBox="0 0 ${w} 200" style="overflow:visible"><rect y="18" width="${w}" height="182" rx="22" fill="${PAL.navy}"/><rect width="${w}" height="42" rx="16" fill="#7A5CFF"/>
    <g fill="#FFFFFF" opacity=".28">${[...Array(Math.floor(w / 90))].map((_, i) => `<rect x="${30 + i * 90}" y="12" width="46" height="18" rx="9"/>`).join('')}</g>
    ${label ? `<text x="${w / 2}" y="140" text-anchor="middle" font-size="70" fill="#FFFFFF" opacity=".9">${label}</text>` : ''}</svg>`;
  const liste = () => `<svg width="420" height="500" viewBox="0 0 420 500" style="overflow:visible"><rect width="420" height="500" rx="24" fill="#FFFFFF"/><rect width="420" height="96" rx="24" fill="${PAL.navy}"/><rect y="60" width="420" height="36" fill="${PAL.navy}"/>
    <text x="210" y="70" text-anchor="middle" font-size="62" fill="#FFFFFF">MA LISTE</text>
    ${[0, 1, 2, 3].map(i => `<rect x="44" y="${136 + i * 86}" width="52" height="52" rx="12" fill="none" stroke="${PAL.navy}" stroke-width="8" opacity=".5"/><rect x="124" y="${152 + i * 86}" width="${[230, 180, 250, 150][i]}" height="20" rx="10" fill="${PAL.navy}" opacity=".35"/>
      <path d="M50 ${160 + i * 86} l18 20 l34 -42" fill="none" stroke="${PAL.coral}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" ${draw({ w: 1003, d: i * .16, dur: .25 })}/>`).join('')}</svg>`;
  const lien = w => svg(w, 420, 220, `<rect x="20" y="40" width="220" height="140" rx="70" fill="none" stroke="${LIME}" stroke-width="36"/><rect x="180" y="40" width="220" height="140" rx="70" fill="none" stroke="#FFFFFF" stroke-width="36"/><path d="M180 110 a70 70 0 0 1 28 -56" fill="none" stroke="${LIME}" stroke-width="36"/>`);
  const balance = w => svg(w, 560, 480, `<rect x="190" y="446" width="180" height="34" rx="14" fill="${PAL.navy}"/><rect x="268" y="100" width="24" height="356" fill="${PAL.navy}"/><rect x="40" y="94" width="480" height="24" rx="12" fill="${PAL.navy}"/><circle cx="280" cy="106" r="28" fill="${PAL.coral}"/>
    <g stroke="${PAL.navy}" stroke-width="7" fill="none"><path d="M70 112 L14 300 M70 112 L126 300 M490 112 L434 300 M490 112 L546 300"/></g>
    <path d="M0 300 H140 Q70 362 0 300 Z M420 300 H560 Q490 362 420 300 Z" fill="${VIOLET}"/>
    <rect x="40" y="258" width="60" height="42" rx="8" fill="${LIME}"/><rect x="40" y="272" width="60" height="13" fill="${NUIT}"/>`);

  carton(992, SC, 7, 'LA CAISSE', 'yellow');

  /* « Tu as fini. Tu es dans la file, » : il arrive en poussant son chariot plein, derrière un autre client */
  S(994, SC, 'cream', [
    H, sol('cream'),
    P(1660, 560, { ...CAISSIERE, dir: -.5, k: [{ d: 0, p: 'tendG', o: { bc: .7 } }, { d: .8, p: 'debout', dir: -.5 }, { w: 999, p: 'regardeG', act: 'hoche' }] }),
    E(1560, 750, tapis(620, 'CAISSE'), { a: 'none' }),
    P(1130, 560, { ...CL1, dir: 1, k: [{ d: 0, p: 'tend', o: { gx: 7 } }, { d: .8, p: 'debout', dir: 1 }, { w: 999, d: .2, p: 'regardeG', dir: 0 }] }),
    PX(400, 560, POUSSE({ ...HERO, h: 560, x: -760, dir: 1, k: [{ d: 0, x: 0, dur: 1.25 }, { w: 999, p: 'debout', o: { bc: .9, sl: 4 }, dir: 1 }] })),
    T(700, 205, 'DANS LA FILE', 150, PAL.navy, { a: 'down', w: 997, dist: 200, sfx: 'pop' }),
  ]);
  /* « ta liste est bouclée, tu as bien résisté. » : il relit sa liste, toute cochée, et il est fier de lui */
  S(1002, SC, 'green', [
    H, sol('green'),
    P(520, 640, { ...HERO, tient: '-:feuille', k: [{ d: 0, p: 'pencheG', o: { pen: -6, gx: -7, gy: 4, aG: 62, fG: 62 } }, { w: 1005, p: 'fier', act: 'hoche' }, { w: 1008, p: 'joie', act: 'saut' }] }),
    E(1300, 570, liste(), { a: 'right', dist: 700, sfx: 'whoosh', rot: 3 }),
    E(1330, 640, O.stamp('BOUCLÉE', { w: 430, fs: 140, h: 230, col: PAL.coral }), { a: 'stamp', w: 1005, rot: -9, sfx: 'stamp' }),
    T(1300, 215, 'BIEN RÉSISTÉ', 130, '#FFFFFF', { a: 'down', w: 1008, dist: 200, sfx: 'pop' }),
  ]);
  /* « À gauche, des chewing-gums. » : vu de face, derrière son chariot ; le présentoir glisse à sa gauche */
  S(1010, SC, 'yellow', [
    H, sol('yellow'),
    rackE(RG, 'gum', 12, { a: 'left', d: .1, dist: 800, sfx: 'whoosh' }),
    hero([{ d: 0, p: 'debout', ...HC }, { w: 1011, p: 'regardeG', ...HC, o: { sl: 9, bo: .3 } }]),
    cartF(),
    T(290, 190, 'À GAUCHE', 140, PAL.navy, { a: 'down', d: .05, dist: 200 }),
    T(290, 305, 'CHEWING-GUMS', 70, PAL.coral, { a: 'up', w: 1012, dist: 160 }),
  ]);
  /* « À droite, des barres chocolatées. » : l'autre présentoir arrive à sa droite, il tourne la tête */
  S(1014, SC, 'cream', [
    H, sol('cream'),
    rackE(RG, 'gum', 12), rackE(RD, 'barre', 12, { a: 'right', d: .1, dist: 800, sfx: 'whoosh' }),
    hero([{ d: 0, p: 'regardeG', ...HC }, { w: 1015, p: 'regarde', ...HC, o: { sl: 9 } }, { w: 1017, p: 'regarde', ...HC, o: { sl: 10, bo: .5, bc: .8, eo: 1.2 } }]),
    cartF(),
    T(1640, 190, 'À DROITE', 140, PAL.navy, { a: 'down', d: .05, dist: 200 }),
    T(1640, 305, 'BARRES CHOCOLATÉES', 52, PAL.coral, { a: 'up', w: 1016, dist: 160 }),
  ]);
  /* « Pile à hauteur de ta main. » : ses deux mains quittent la barre et arrivent pile sur les produits */
  S(1019, SC, 'green', [
    H, sol('green'),
    rackE(RG, 'gum', 12), rackE(RD, 'barre', 12),
    E(960, 610, O.line('M10,10 H1110', { w: 1120, vw: 1120, vh: 20, col: LIME, sw: 10, draw: { d: .2, dur: .5 } }), { a: 'none', cut: false }),
    hero([{ d: 0, p: 'debout', ...HC }, { d: .25, p: 'debout', mainG: GA, main: DR, o: { eo: 1.25, sl: 9, bo: .4 } }]),
    cartF(),
    T(960, 185, 'À HAUTEUR DE TA MAIN', 110, '#FFFFFF', { a: 'down', d: .05, dist: 200, sfx: 'pop' }),
  ]);
  /* « 1 euro, 2 euros. » : les deux petits prix tombent, il regarde l'un, puis l'autre, tenté */
  S(1025, SC, 'yellow', [
    H, sol('yellow'),
    rackE(RG, 'gum', 12), rackE(RD, 'barre', 12),
    hero([{ d: 0, p: 'regardeG', ...HC, o: { sl: 8 } }, { w: 1027, p: 'regarde', ...HC, o: { sl: 8 } }, { w: 1028, d: .25, p: 'pense', o: { bc: .6 } }]),
    cartF(),
    E(360, 300, O.tag('1 €', { w: 380, fs: 170 }), { a: 'pop', d: .1, rot: -7, sfx: 'pop' }),
    E(1570, 300, O.tag('2 €', { w: 380, fs: 170 }), { a: 'pop', w: 1027, rot: 6, sfx: 'pop' }),
  ]);
  /* « À côté de tes 80 euros de courses, ça ne pèse rien. » : la barre dans la main, le chariot plein devant lui : il hausse les épaules */
  S(1029, SC, 'cream', [
    H, sol('cream'),
    PX(500, 620, AVEC({ ...HERO, h: 620, dir: .6, k: [{ d: 0, main: [150, -440], mainG: [100, -306], o: { gx: 6, gy: -5, sl: 6 } }, { w: 1033, main: [150, -440], mainG: [100, -306], o: { gx: 8, gy: 7, sl: 2 } }, { w: 1037, d: .1, p: 'hausse', o: { gx: 0 }, dir: 0 }, { w: 1039, d: .1, p: 'hausse', o: { gx: 0, bc: .7 }, act: 'hoche' }] })),
    E(645, 438, barre(110), { a: 'none', rot: -24, m: [{ w: 1037, dx: 150, dy: 150, r: 50, dur: .35, e: 'inOut', sfx: 'thud' }] }),
    E(1420, 520, O.tag('80 €', { w: 460, fs: 150, sub: 'DE COURSES' }), { a: 'right', w: 1033, dist: 700, rot: 4, sfx: 'pop' }),
    T(1250, 215, 'ÇA NE PÈSE RIEN', 130, PAL.coral, { a: 'down', w: 1037, dist: 200, sfx: 'stamp' }),
  ]);
  /* « Hop, sur le tapis. » : il pose la barre sur le tapis, elle part avec le reste */
  S(1041, SC, 'green', [
    H, sol('green'),
    E(1330, 750, tapis(1180), { a: 'none' }),
    E(1560, 596, O.rect(120, 110, VIOLET, 12), { a: 'none', m: [{ d: .8, dx: 260, dur: .62, e: 'lin' }] }),
    E(1700, 606, O.rect(96, 90, LIME, 12), { a: 'none', m: [{ d: .8, dx: 260, dur: .62, e: 'lin' }] }),
    P(430, 640, { ...HERO, dir: .6, k: [{ d: 0, main: [170, -335], o: { bc: .8, gx: 7 } }, { d: .3, main: [236, -262], o: { bc: .8, gx: 8, gy: 4, pen: 9 } }, { d: .75, p: 'fier', dir: 0 }] }),
    E(598, 520, barre(120), { a: 'none', rot: -10, m: [{ d: .3, dx: 322, dy: 113, r: 10, dur: .3, e: 'inOut', sfx: 'thud', so: .26 }, { d: .8, dx: 582, dy: 113, r: 10, dur: .62, e: 'lin' }] }),
    T(1300, 300, 'HOP', 280, LIME, { a: 'stamp', d: .28, rot: -6, sfx: 'pop' }),
    T(1300, 500, 'SUR LE TAPIS', 110, '#FFFFFF', { a: 'up', w: 1042, dist: 200 }),
  ]);
  /* « Et quand on retire tout ça ? » : les deux présentoirs s'en vont, il reste seul avec son chariot */
  S(1045, SC, 'yellow', [
    H, sol('yellow'),
    rackE(RG, 'gum', 12, { m: [{ w: 1048, dx: -1000, r: -8, dur: .5, e: 'inOut', sfx: 'whoosh' }] }), rackE(RD, 'barre', 12, { m: [{ w: 1048, d: .08, dx: 1000, r: 8, dur: .5, e: 'inOut' }] }),
    hero([{ d: 0, p: 'pense', o: { gx: -6 } }, { w: 1048, d: .1, p: 'surpris', act: 'sursaut' }, { w: 1050, p: 'hausse', o: { gx: 0 } }]),
    cartF(),
    T(960, 185, 'ON RETIRE TOUT ÇA ?', 110, PAL.navy, { a: 'down', d: .05, dist: 200, sfx: 'pop' }),
  ]);
  /* « Des supermarchés britanniques ont enlevé bonbons et chips de leurs caisses. » : l'employé vide les deux présentoirs */
  S(1051, SC, 'cream', [
    H, sol('cream'),
    etapes(560, 'bonbon', [[12], [6, 1055, .2], [0, 1056, .25]]),
    etapes(1140, 'chips', [[12], [6, 1058, .2], [0, 1059, .35]]),
    E(1660, 750, tapis(420, 'CAISSE'), { a: 'none' }),
    P(850, 600, { ...EMP, k: [{ d: 0, p: 'debout' }, { d: .5, p: 'regardeG', o: { sl: 6 } }, { w: 1055, mainG: [-230, -330], act: 'tap', dir: -.5 }, { w: 1056, d: .05, mainG: [-230, -250], dir: -.5 }, { w: 1058, p: 'debout', main: [230, -330], dir: .5 }, { w: 1059, d: .15, main: [230, -250], dir: .5 }, { w: 1060, d: .35, p: 'fier', dir: 0 }] }),
    T(960, 200, 'SUPERMARCHÉS BRITANNIQUES', 96, PAL.navy, { a: 'down', d: .05, dist: 200, hw: 1055 }),
    T(560, 250, 'BONBONS', 110, PAL.coral, { a: 'pop', w: 1055, d: .1, sfx: 'swish' }),
    T(1140, 250, 'CHIPS', 110, PAL.coral, { a: 'pop', w: 1058, sfx: 'swish' }),
  ]);
  /* « Des chercheurs ont suivi les achats. » : elle note, il épluche le ticket */
  S(1062, SC, 'green', [
    H, sol('green'),
    P(400, 600, { ...CH1, tient: 'stylo:feuille', k: [{ d: 0, p: 'regarde' }, { w: 1064, p: 'ecrit', trace: [-60, -330, 10, -330, 1] }] }),
    P(830, 600, { ...CH3, dir: .5, k: [{ d: 0, p: 'penche', o: { gy: -3 } }, { w: 1065, p: 'montre', o: { gx: 7 } }, { w: 1067, p: 'montre', o: { gx: 7 }, act: 'hoche' }] }),
    E(1300, 560, O.receipt({ w: 330 }), { a: 'down', d: .1, dist: 700, rot: 3, sfx: 'whoosh', loop: 'float', amp: 8, per: 1.6 }),
    T(1210, 215, 'ONT SUIVI LES ACHATS', 110, '#FFFFFF', { a: 'down', w: 1064, dist: 200 }),
  ]);
  /* « Résultat, publié en 2018 : » */
  S(1068, SC, 'yellow', [
    H, sol('yellow'),
    T(960, 185, 'RÉSULTAT', 100, PAL.coral, { a: 'down', d: .05, dist: 160, sfx: 'pop' }),
    E(960, 440, Tx(cnt({ from: 2000, to: 2018, w: 1069, d: .05, dur: .5, sfx: 'tick' }), 340, PAL.navy), { a: 'pop', w: 1069 }),
    P(330, 600, { ...CH1, x: -460, k: [{ d: 0, x: 0, dur: .6 }, { w: 1069, p: 'montre', o: { gy: -5 }, dir: 0 }, { w: 1071, p: 'leve', dir: 0 }] }),
    P(1590, 600, { ...CH3, x: 460, k: [{ d: .08, x: 0, dur: .6 }, { w: 1070, p: 'montreG', o: { gy: -5 }, dir: 0 }, { w: 1071, d: .2, p: 'fier', act: 'hoche' }] }),
  ]);
  /* « 17 % d'achats en moins pour ces produits, tout de suite. » : un client passe devant le présentoir vide, sans rien prendre */
  S(1072, SC, 'cream', [
    H, sol('cream'),
    rackE(250, 'bonbon', 0), rackE(980, 'chips', 0),
    PX(480, 560, POUSSE({ ...CL1, h: 560, x: -520, dir: 1, k: [{ d: 0, x: -50, dur: 1.1 }, { d: 1.2, p: 'regarde', o: { gy: -4, sl: 8 }, dir: 1 }, { w: 1077, p: 'hausse', dir: 1 }, { w: 1080, x: 330, dur: .9 }] }, COURSES.slice(0, 4))),
    E(1500, 320, Tx(cnt({ from: 0, to: 17, d: .1, dur: .55, pre: '−', suf: ' %', sfx: 'tick' }), 290, PAL.coral), { a: 'pop', d: .05 }),
    T(1500, 520, "D'ACHATS EN MOINS", 90, PAL.navy, { a: 'up', w: 1074, dist: 200 }),
    E(1500, 700, O.stamp('TOUT DE SUITE', { w: 600, fs: 104, h: 190, col: PAL.navy }), { a: 'stamp', w: 1080, rot: -4, sfx: 'stamp' }),
  ]);
  /* « Et encore 15 % un an plus tard. » */
  S(1083, SC, 'green', [
    H, sol('green'),
    P(360, 620, { ...CH3, k: [{ d: 0, p: 'montre', o: { gx: 7 } }, { w: 1087, p: 'leve', o: { gx: 7 } }, { w: 1089, p: 'fier', act: 'hoche' }] }),
    E(1000, 330, Tx(cnt({ from: 17, to: 15, w: 1085, d: -.2, dur: .4, pre: '−', suf: ' %', sfx: 'tick' }), 290, '#FFFFFF'), { a: 'pop', d: .05 }),
    E(1600, 430, O.calendar('+1 AN', { w: 320, fs: 120 }), { a: 'drop', w: 1087, rot: 5, sfx: 'thud' }),
    T(1080, 690, 'UN AN PLUS TARD', 120, LIME, { a: 'up', w: 1087, d: .12, dist: 200 }),
  ]);
  /* « C'est une étude d'observation : » : elle observe à la loupe, sans rien toucher */
  S(1091, SC, 'yellow', [
    H, sol('yellow'),
    E(1150, 560, O.receipt({ w: 290 }), { a: 'none', rot: 4 }),
    P(700, 640, { ...CH1, dir: .5, k: [{ d: 0, p: 'penche', main: [223, -289], o: { gx: 9, gy: 2, eo: 1.2, sl: 8 } }, { w: 1093, p: 'penche', main: [245, -300], o: { gx: 9, gy: 3, eo: .8, sl: -2 } }] }),
    E(1040, 470, `<div style="transform:scaleX(-1)">${O.magnifier({ w: 300, ring: PAL.navy })}</div>`, { a: 'pop', d: .08, sfx: 'pop', m: [{ w: 1093, dx: 24, dy: -12, dur: .4 }] }),
    T(960, 205, "ÉTUDE D'OBSERVATION", 120, PAL.navy, { a: 'down', d: .05, dist: 200 }),
  ]);
  /* « un lien, pas une preuve absolue. » */
  S(1095, SC, 'green', [
    H, sol('green'),
    P(440, 620, { ...CH1, k: [{ d: 0, p: 'montre', o: { gx: 6 } }, { w: 1097, p: 'croise', act: 'non' }, { w: 1099, d: .2, p: 'hausse' }] }),
    E(1220, 440, lien(430), { a: 'pop', d: .08, sfx: 'pop', loop: 'swing', amp: 3, per: 1.4 }),
    T(1220, 225, 'UN LIEN', 150, '#FFFFFF', { a: 'down', d: .05, dist: 200 }),
    E(1240, 690, O.stamp('PAS UNE PREUVE', { w: 700, fs: 100, h: 180, col: PAL.coral }), { a: 'stamp', w: 1097, rot: -5, sfx: 'stamp' }),
  ]);
  /* « Mais l'idée tient : ce que tu achètes à la caisse dépend de ce qu'on y a posé. » : il prend ce qui est là ; l'employé regarnit l'autre côté */
  S(1101, SC, 'cream', [
    H, sol('cream'),
    etapes(RG, 'gum', [[0], [6, 1113, .3], [12, 1116, 0]]),
    etapes(RD, 'barre', [[12], [11, 1107, .22]]),
    P(330, 560, { ...EMP, x: -640, dir: 1, k: [{ w: 1111, d: -.25, x: 0, dur: .6 }, { w: 1113, d: .1, main: vers(330, 560, 492, 520), act: 'tap', dir: .6 }, { w: 1116, d: -.15, main: vers(330, 560, 492, 640), act: 'tap', dir: .6 }, { w: 1117, d: .15, p: 'fier', dir: 0 }] }),
    hero([{ d: 0, p: 'debout', ...HC, o: { bc: .7 }, act: 'hoche' }, { w: 1104, p: 'regarde', ...HC, o: { sl: 7 } }, { w: 1107, p: 'regarde', mainG: HC.mainG, main: DR, o: { bc: .8 } }, { w: 1108, d: .15, p: 'debout', ...HC, o: { bc: .9 } }, { w: 1113, p: 'regardeG', ...HC, o: { sl: 10, bo: .3 } }]),
    cartF(),
    E(1178, 600, barre(90), { a: 'none', w: 1107, d: .22, m: [{ w: 1108, d: .15, dx: -150, dy: -70, r: -12, dur: .35 }] }),
    T(960, 185, "L'IDÉE TIENT", 120, PAL.navy, { a: 'stamp', d: .02, sfx: 'stamp', hw: 1104 }),
    T(960, 185, 'CE QUE TU ACHÈTES', 110, PAL.navy, { a: 'down', w: 1104, dist: 200, hw: 1113 }),
    T(960, 185, "CE QU'ON Y A POSÉ", 110, PAL.coral, { a: 'up', w: 1113, dist: 200, sfx: 'pop' }),
  ]);
  /* « Et ce n'est pas un hasard si ces produits sont si petits et si peu chers. » : gros plan, il examine le petit paquet au bout de ses doigts */
  S(1118, SC, 'yellow', [
    H,
    P(470, 1100, { ...HERO, k: [{ d: 0, main: [150, -470], o: { gx: 5, gy: -5, sl: 6 } }, { w: 1123, main: [150, -470], o: { gx: 6, gy: -5, eo: .65, sl: -3, sa: 4, pen: 5, tete: 5 } }, { w: 1128, main: [150, -470], o: { gx: 6, gy: -5, eo: 1.2, sl: 9, bo: .3 } }, { w: 1131, main: [150, -470], o: { gx: 0, gy: 0, bc: .8, sl: 5 }, act: 'hoche' }] }, 1200),
    E(716, 420, gum(96), { a: 'none', rot: -10 }),
    T(1320, 210, 'PAS UN HASARD', 120, PAL.navy, { a: 'down', w: 1121, dist: 200 }),
    E(1250, 440, gum(320), { a: 'pop', d: .12, rot: -5, sfx: 'pop', m: [{ w: 1128, s: .42, r: 4, dur: .4, sfx: 'swish' }] }),
    T(1320, 640, 'SI PETITS', 150, PAL.coral, { a: 'stamp', w: 1128, d: .1, sfx: 'stamp' }),
    E(1560, 440, O.coin('€', { w: 130, small: '' }), { a: 'drop', w: 1131, sfx: 'thud' }),
    T(1320, 790, 'SI PEU CHERS', 130, PAL.navy, { a: 'up', w: 1131, d: .1, dist: 200 }),
  ]);
  /* « Une explication avancée : » */
  S(1134, SC, 'green', [
    H, sol('green'),
    P(520, 640, { ...CH2, k: [{ d: 0, p: 'pense' }, { d: .35, p: 'leve', o: { bc: .4, bo: .3 }, dir: 0 }] }),
    E(1200, 520, O.bulb({ w: 230 }), { a: 'pop', d: .35, sfx: 'pop', loop: 'pulse', amp: .05, per: .9 }),
    T(1200, 215, 'UNE EXPLICATION', 120, '#FFFFFF', { a: 'down', d: .05, dist: 200 }),
  ]);
  /* « un petit achat, tu ne le pèses pas vraiment. » : la balance est là, il regarde ailleurs */
  S(1137, SC, 'cream', [
    H, sol('cream'),
    P(500, 620, { ...HERO, k: [{ d: 0, p: 'regarde', o: { bc: .5 } }, { w: 1140, p: 'regardeG', o: { bc: .6, eo: .7 } }, { w: 1143, p: 'hausse', o: { gx: -6 }, act: 'non' }] }),
    E(1280, 550, balance(480), { a: 'up', d: .08, dist: 300, sfx: 'pop' }),
    E(1280, 520, O.cross({ w: 360, sw: 40, draw: { w: 1143, sfx: 'buzz' } }), { a: 'none', w: 1143 }),
    T(1280, 215, 'UN PETIT ACHAT', 120, PAL.coral, { a: 'down', d: .05, dist: 200 }),
    T(1280, 812, 'TU NE LE PÈSES PAS', 96, PAL.navy, { a: 'up', w: 1140, dist: 160 }),
  ]);
  /* « Tu ne te demandes pas si tu en as besoin. Tu tends la main. » : la question se barre toute seule, la main part vers le présentoir */
  S(1146, SC, 'yellow', [
    H, sol('yellow'),
    rackE(RG, 'gum', 12), rackE(RD, 'barre', 12),
    hero([{ d: 0, p: 'debout', ...HC, o: { gx: 5, gy: -5, sl: 6 } }, { w: 1150, p: 'debout', ...HC, act: 'non' }, { w: 1156, p: 'regardeG', main: HC.main, mainG: GA, o: { bo: .35, sl: 9, bc: .8 } }]),
    cartF(),
    E(1560, 250, `<div style="transform:scaleX(-1)">${O.bubble({ w: 380, fill: '#FFFFFF' })}</div>`, { a: 'pop', d: .1, sfx: 'pop' }),
    T(1560, 222, 'BESOIN ?', 84, PAL.navy, { a: 'pop', d: .22 }),
    E(1560, 222, O.cross({ w: 190, sw: 30, draw: { w: 1150, sfx: 'buzz' } }), { a: 'none', w: 1150, cut: false }),
    T(410, 190, 'TU TENDS LA MAIN', 90, PAL.coral, { a: 'down', w: 1156, dist: 200, sfx: 'pop' }),
  ]);
  /* « Le repère : dans la file, garde les deux mains sur le chariot. » : ses mains reviennent sur la barre et n'en bougent plus */
  S(1160, SC, 'green', [
    H, sol('green'),
    rackE(RG, 'gum', 12), rackE(RD, 'barre', 12),
    hero([{ d: 0, p: 'debout', mainG: GA, main: DR, o: { sl: 8, eo: 1.2 } }, { w: 1165, p: 'debout', ...HC, o: { bc: .4, sa: -3 } }, { w: 1168, p: 'debout', ...HC, o: { bc: 1, bo: .4 }, act: 'hoche' }]),
    cartF({ m: [{ w: 1165, d: .12, s: 1.07, dur: .14, sfx: 'click' }, { w: 1165, d: .26, s: 1, dur: .22 }] }),
    T(960, 185, 'LE REPÈRE', 120, LIME, { a: 'stamp', d: .02, sfx: 'stamp', hw: 1163 }),
    T(960, 185, 'DANS LA FILE', 120, '#FFFFFF', { a: 'down', w: 1163, dist: 200 }),
    repere('LES DEUX MAINS SUR LE CHARIOT', { w: 1165 }),
  ]);
}
