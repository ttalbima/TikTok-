/* ===== FIN — LE RÉCAPITULATIF (scène 12, mots 1487 à 1565, 519,76 à 549,6 s) =====
   Les 4 dernières secondes : le cadre de droite (620 × 350, centré en 1480, 430) reste VIDE, YouTube y affiche la vidéo suggérée. */
{
  V.keywords.push(1488, 1490, 1494, 1496, 1500, 1503, 1505, 1509, 1514, 1518, 1532, 1544, 1548, 1549, 1565);
  const SC = 12;
  const T = (x, y, txt, size, col, an = {}) => E(x, y, Tx(txt, size, col), an);
  const vers = (X, h, sx, sy, xl = 0, s0 = SOL) => [Math.round(((sx - X) * 700) / h - xl), Math.round(((sy - s0) * 700) / h)];
  const N = PAL.navy, C = PAL.coral;
  /* ----- les neuf vignettes : un piège, un objet (dessins génériques dans un carré de 176) ----- */
  const ICONE = [
    `<path d="M26 50 H50 L68 114 H134 L148 68 H56" fill="none" stroke="${N}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><circle cx="78" cy="138" r="11" fill="${N}"/><circle cx="126" cy="138" r="11" fill="${N}"/><rect x="74" y="74" width="26" height="34" rx="5" fill="${C}"/><rect x="104" y="80" width="24" height="28" rx="5" fill="${VIOLET}"/>`,
    `<path d="M70 128 V54 L130 40 V114" fill="none" stroke="${N}" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="54" cy="130" rx="20" ry="14" fill="${C}"/><ellipse cx="114" cy="116" rx="20" ry="14" fill="${C}"/>`,
    `<g fill="${N}"><rect x="30" y="66" width="116" height="9" rx="4"/><rect x="30" y="104" width="116" height="9" rx="4"/><rect x="30" y="142" width="116" height="9" rx="4"/></g><g fill="#BDAEFF"><rect x="40" y="42" width="22" height="24" rx="4"/><rect x="114" y="44" width="22" height="22" rx="4"/><rect x="42" y="118" width="22" height="24" rx="4"/><rect x="112" y="120" width="22" height="22" rx="4"/><rect x="42" y="82" width="20" height="22" rx="4"/><rect x="116" y="82" width="20" height="22" rx="4"/></g><rect x="72" y="76" width="32" height="28" rx="5" fill="${C}"/>`,
    `<path d="M54 56 H140 a10 10 0 0 1 10 10 V114 a10 10 0 0 1 -10 10 H54 L26 90 Z" fill="${VIOLET}"/><text x="98" y="112" text-anchor="middle" font-size="60" fill="#FFFFFF">€</text><path d="M30 132 L152 50" stroke="${C}" stroke-width="12" stroke-linecap="round"/>`,
    `<text x="90" y="116" text-anchor="middle" font-size="70" fill="${C}">9,99</text>`,
    `<rect x="40" y="32" width="96" height="118" rx="10" fill="none" stroke="${N}" stroke-width="6" stroke-dasharray="12 9" opacity=".55"/><rect x="60" y="62" width="56" height="88" rx="8" fill="${VIOLET}"/><rect x="60" y="92" width="56" height="24" fill="${LIME}"/>`,
    `<rect x="82" y="40" width="12" height="104" fill="${N}"/><rect x="56" y="140" width="64" height="12" rx="6" fill="${N}"/><g fill="#7A5CFF"><rect x="40" y="70" width="96" height="8" rx="4"/><rect x="40" y="104" width="96" height="8" rx="4"/><rect x="40" y="136" width="96" height="8" rx="4"/></g><g fill="${C}"><rect x="46" y="52" width="22" height="18" rx="4"/><rect x="108" y="52" width="22" height="18" rx="4"/><rect x="46" y="86" width="22" height="18" rx="4"/><rect x="108" y="86" width="22" height="18" rx="4"/><rect x="46" y="118" width="22" height="18" rx="4"/><rect x="108" y="118" width="22" height="18" rx="4"/></g>`,
    `<rect x="26" y="50" width="124" height="88" rx="12" fill="#FFFFFF" stroke="${N}" stroke-width="7"/><circle cx="52" cy="80" r="13" fill="${C}"/><circle cx="88" cy="80" r="13" fill="${C}"/><g fill="none" stroke="${N}" stroke-width="5" opacity=".5"><circle cx="124" cy="80" r="11"/><circle cx="52" cy="114" r="11"/><circle cx="88" cy="114" r="11"/><circle cx="124" cy="114" r="11"/></g>`,
    `<rect x="26" y="52" width="124" height="82" rx="12" fill="${N}"/><rect x="40" y="70" width="28" height="22" rx="5" fill="${LIME}"/><rect x="40" y="108" width="62" height="8" rx="4" fill="#FFFFFF" opacity=".7"/>`,
  ];
  const vig = i => svg(176, 176, 176, `<rect x="4" y="4" width="168" height="168" rx="34" fill="#FFFFFF" stroke="${VIOLET}" stroke-width="8"/>${ICONE[i]}<circle cx="28" cy="28" r="25" fill="${C}"/><text x="28" y="41" text-anchor="middle" font-size="36" fill="#FFFFFF">${i + 1}</text>`);
  const vide = i => svg(176, 176, 176, `<rect x="6" y="6" width="164" height="164" rx="34" fill="rgba(255,255,255,.22)" stroke="${VIOLET}" stroke-width="7" stroke-dasharray="20 14" opacity=".55"/>`);
  const VX = i => 160 + i * 200, VY = 218;
  // la rangée : les vignettes déjà vues restent, les nouvelles [n°, mot, décalage] entrent sur leur mot
  const rang = (vues, news = [], an = () => ({})) => [
    ...[...Array(9)].map((_, i) => i >= vues ? E(VX(i), VY, vide(i), { a: 'none', cut: false }) : ''),
    ...[...Array(vues)].map((_, i) => E(VX(i), VY, vig(i), { a: 'none', ...an(i) })),
    ...news.map(([i, w, d = 0]) => E(VX(i), VY, vig(i), { a: 'stamp', w, d, sfx: 'pop' })),
  ].join('');
  const XG = 420, XD = 1500;
  const dit = (x, l1, l2, w, d = 0, s1 = 110, s2 = 110, c1 = 'var(--ink)', c2 = 'var(--a1)') => T(x, l2 ? 540 : 600, l1, s1, c1, { a: x < 960 ? 'left' : 'right', w, d, dist: 500 }) + (l2 ? T(x, 668, l2, s2, c2, { a: 'up', w, d: d + .12, dist: 160 }) : '');
  const toi = k => P(960, 520, { ...HERO, k });

  /* « On récapitule. » */
  S(1487, SC, 'cream', [
    sol('cream'),
    rang(0),
    toi([{ d: 0, p: 'debout' }, { d: .3, p: 'leve', o: { bc: .9, bo: .4 }, act: 'hoche' }]),
    T(XG, 600, 'ON', 150, N, { a: 'left', d: .05, dist: 500 }),
    T(XD, 600, 'RÉCAPITULE', 140, C, { a: 'stamp', w: 1488, sfx: 'stamp' }),
  ]);
  /* « Le chariot trop grand. La musique lente. » */
  S(1489, SC, 'yellow', [
    sol('yellow'),
    rang(0, [[0, 1490, -.05], [1, 1494, -.05]]),
    toi([{ d: 0, p: 'montreG', o: { gy: -6 } }, { w: 1492, p: 'pencheG', o: { sl: 8 } }, { w: 1494, d: -.1, p: 'montre', o: { gy: -6 } }]),
    dit(XG, 'LE CHARIOT', 'TROP GRAND', 1490), dit(XD, 'LA MUSIQUE', 'LENTE', 1494, -.05),
  ]);
  /* « L'étagère bien placée. Le prix barré. » */
  S(1496, SC, 'green', [
    sol('green'),
    rang(2, [[2, 1496, .1], [3, 1500, -.05]]),
    toi([{ d: 0, p: 'montreG', o: { gy: -6 } }, { w: 1498, p: 'pense', o: { gx: -6 } }, { w: 1500, d: -.1, p: 'montre', o: { gy: -6 } }]),
    dit(XG, "L'ÉTAGÈRE", 'BIEN PLACÉE', 1496, .1), dit(XD, 'LE PRIX', 'BARRÉ', 1500, -.05),
  ]);
  /* « Le 9,99. Le paquet qui rétrécit. » */
  S(1502, SC, 'cream', [
    sol('cream'),
    rang(4, [[4, 1503, -.05], [5, 1505, -.05]]),
    toi([{ d: 0, p: 'montreG', o: { gy: -6 } }, { w: 1504, p: 'hausse' }, { w: 1505, d: -.1, p: 'montre', o: { gy: -6 } }, { w: 1507, p: 'montre', o: { gy: -6, sa: 5, bc: -.3 } }]),
    dit(XG, 'LE 9,99', '', 1503, -.05, 170), dit(XD, 'LE PAQUET', 'QUI RÉTRÉCIT', 1505, -.05),
  ]);
  /* « Les rayons de la caisse. Les tampons offerts. » */
  S(1508, SC, 'yellow', [
    sol('yellow'),
    rang(6, [[6, 1509, -.05], [7, 1514, -.05]]),
    toi([{ d: 0, p: 'montreG', o: { gy: -6 } }, { w: 1512, p: 'croise' }, { w: 1514, d: -.1, p: 'montre', o: { gy: -6 } }]),
    dit(XG, 'LES RAYONS', 'DE LA CAISSE', 1509, -.05), dit(XD, 'LES TAMPONS', 'OFFERTS', 1514, -.05),
  ]);
  /* « Et la carte qui ne fait pas mal. » : les neuf sont là */
  S(1516, SC, 'green', [
    sol('green'),
    rang(8, [[8, 1518, -.05]]),
    toi([{ d: 0, p: 'pense', o: { gx: 6 } }, { w: 1518, d: -.1, p: 'montre', o: { gy: -6 } }, { w: 1521, p: 'joie', o: { bo: .4 } }]),
    dit(XG, 'ET LA CARTE', '', 1517, 0, 120), dit(XD, 'QUI NE FAIT', 'PAS MAL', 1519, 0, 100, 130),
  ]);
  /* « Aucun de ces pièges ne te force la main. » : il montre ses deux mains, libres */
  S(1524, SC, 'cream', [
    sol('cream'),
    rang(9),
    toi([{ d: 0, p: 'hausse', o: { gy: -4 } }, { w: 1528, p: 'joie', o: { bc: .3, bo: 0, sl: 4 } }, { w: 1531, p: 'hausse', o: { bc: .6 } }]),
    dit(XG, 'AUCUN PIÈGE', '', 1524, .08, 120, 110, N), dit(XD, 'NE TE FORCE', 'LA MAIN', 1528, 0, 100, 130),
  ]);
  /* « Ils comptent sur une seule chose : que tu ne les voies pas. » : les vignettes s'effacent, il a les mains sur les yeux */
  S(1533, SC, 'yellow', [
    sol('yellow'),
    rang(9, [], i => ({ m: [{ w: 1539, d: i * .04, o: .18, s: .9, dur: .4 }] })),
    toi([{ d: 0, p: 'pense', o: { gy: -6 } }, { w: 1536, p: 'leve', o: { bc: .2 } }, { w: 1539, d: -.05, p: 'debout', main: [34, -512], mainG: [-34, -512], o: { bc: -.2 } }]),
    dit(XG, 'UNE SEULE', 'CHOSE', 1536, -.2, 110, 140), dit(XD, 'QUE TU NE', 'LES VOIES PAS', 1539, 0, 100, 110),
  ]);
  /* « Maintenant, tu les vois. » : il ouvre grand les yeux, les neuf vignettes se rallument */
  S(1545, SC, 'green', [
    sol('green'),
    rang(9, [], i => ({ m: [{ d: .12 + i * .05, s: 1.14, dur: .16 }, { d: .3 + i * .05, s: 1, dur: .25 }] })),
    toi([{ d: 0, p: 'surpris', o: { eo: 1.7 } }, { d: .45, p: 'joie', o: { eo: 1.3 }, act: 'saut' }]),
    T(XG, 600, 'MAINTENANT', 120, '#FFFFFF', { a: 'left', d: .02, dist: 500 }),
    T(XD, 600, 'TU LES VOIS', 140, LIME, { a: 'stamp', d: .1, sfx: 'ding' }),
  ]);
  /* « Abonne-toi pour ne rater aucun piège. » : il appuie sur le bouton (dessin générique, sans logo) ; le cadre de droite reste libre */
  S(1549, SC, 'cream', [
    sol('cream'),
    E(500, 530, `<svg width="560" height="150" viewBox="0 0 560 150"><rect width="560" height="150" rx="75" fill="${C}"/><text x="280" y="106" text-anchor="middle" font-size="96" fill="#FFFFFF">S'ABONNER</text></svg>`, { a: 'pop', d: .05, sfx: 'pop', hw: 1549, hd: 1.08, m: [{ d: .98, s: .93, dur: .1 }] }),
    E(500, 530, `<svg width="560" height="150" viewBox="0 0 560 150"><rect width="560" height="150" rx="75" fill="${LIME}" stroke="${N}" stroke-width="8"/><text x="250" y="106" text-anchor="middle" font-size="96" fill="${N}">ABONNÉ</text><path d="M420 78 l22 24 l44 -52" fill="none" stroke="${N}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/></svg>`, { a: 'pop', d: 1.08, sfx: 'ding' }),
    P(1000, 600, { ...HERO, k: [{ d: 0, p: 'regardeG', o: { sl: 8 } }, { d: .8, p: 'regardeG', mainG: vers(1000, 600, 800, 532), act: 'tap' }, { d: 1.4, p: 'debout', o: { bc: 1, bo: .4 }, mainG: [-150, -470] }, { w: 1553, p: 'debout', o: { bc: .9 }, mainG: [-150, -470], act: 'hoche' }] }),
    T(500, 250, 'ABONNE-TOI', 170, C, { a: 'stamp', d: .02, sfx: 'stamp' }),
    T(500, 760, 'NE RATE AUCUN PIÈGE', 90, N, { a: 'up', w: 1551, dist: 160 }),
  ]);
  /* « Et si tu veux continuer, la vidéo suivante est juste là. » : il montre du doigt le cadre vide, à droite */
  S(1555, SC, 'yellow', [
    sol('yellow'),
    E(1480, 430, `<svg width="680" height="410" viewBox="0 0 680 410"><rect x="6" y="6" width="668" height="398" rx="26" fill="none" stroke="${C}" stroke-width="10" stroke-dasharray="34 22"/></svg>`, { a: 'none', cut: false }),
    P(760, 640, { ...HERO, k: [{ d: 0, p: 'debout', o: { bc: .8 } }, { w: 1558, p: 'pense', o: { gx: 6 } }, { w: 1560, p: 'montre', o: { gx: 8, gy: -4, bc: .9 } }, { w: 1564, p: 'montre', o: { gx: 0, gy: 0, bc: 1, bo: .4 }, act: 'hoche' }] }),
    E(1040, 400, O.arrow({ w: 150, fill: C }), { a: 'left', w: 1560, d: .1, dist: 300, sfx: 'whoosh', loop: 'float', amp: 0 }),
    T(540, 180, 'TU VEUX CONTINUER ?', 96, N, { a: 'down', d: .05, dist: 160, hw: 1560 }),
    T(540, 180, 'LA VIDÉO SUIVANTE', 104, N, { a: 'down', w: 1560, dist: 160 }),
    T(1480, 740, 'JUSTE LÀ', 150, C, { a: 'stamp', w: 1564, sfx: 'pop' }),
  ]);
}
