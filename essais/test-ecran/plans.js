/* ESSAI « test à l'écran » (05/12/2026) — début de la 003 « Le menu du milieu », voix existante.
   Le spectateur joue : la carte du restaurant devient un écran de jeu (cas 1 sur 2, cas 2 sur 2), un compte à rebours
   tourne pendant la question, et c'est SA main (vue à la première personne) qui hésite entre les lignes. */
(function () {
  const { E, Tx, shot, PAL: P } = V;
  V.style = 2;
  V.keywords = [2, 9, 12, 22, 24, 32, 36, 40, 46, 48, 50, 54, 62, 66, 71, 78, 82, 88, 94, 97];
  const cnt = o => `<span data-count='${JSON.stringify(o)}'></span>`;
  const draw = o => `data-draw='${JSON.stringify(o)}'`;
  const S = (w, scene, bg, html) => shot({ w, bg, scene, html });
  const PEAU = '#FFCFB8', NUIT = '#1B1260', VIOLET = '#5B3BF5', LIME = '#C8F560';

  /* ----- la main du spectateur : index tendu, pouce écarté, trois doigts repliés (le bout de l'index est au centre de l'élément) ----- */
  const doigt = () => `<svg width="460" height="1900" viewBox="-230 -950 460 1900" style="overflow:visible"><g transform="rotate(-16)">
    <path d="M-30 480 L-50 1040 L210 1040 L196 480 Z" fill="${P.coral}"/><rect x="-46" y="446" width="256" height="72" rx="28" fill="#FF86A4"/>
    <ellipse cx="-74" cy="318" rx="44" ry="100" transform="rotate(-38 -74 318)" fill="${PEAU}"/>
    <rect x="-40" y="214" width="240" height="270" rx="72" fill="${PEAU}"/>
    <rect x="-38" y="0" width="76" height="320" rx="38" fill="${PEAU}"/>
    <rect x="-25" y="12" width="50" height="42" rx="19" fill="#FFE8DD"/>
    <rect x="42" y="196" width="60" height="150" rx="30" fill="${PEAU}"/><rect x="100" y="206" width="56" height="140" rx="28" fill="${PEAU}"/><rect x="152" y="226" width="48" height="122" rx="24" fill="${PEAU}"/>
    <path d="M44 316 q28 22 56 2 M102 320 q26 20 52 2 M154 326 q22 16 44 2" stroke="rgba(20,10,60,.17)" stroke-width="7" stroke-linecap="round" fill="none"/>
    <path d="M40 236 v70 M100 240 v66 M152 250 v56" stroke="rgba(20,10,60,.10)" stroke-width="5" stroke-linecap="round"/></g></svg>`;
  const main = (x, y, an) => E(x, y, doigt(), { a: 'up', dist: 800, cut: true, ...an });

  /* ----- la carte du restaurant, ligne par ligne : nom, prix, et le rond à cocher tout à droite (là où va ton doigt) ----- */
  const LARG = 860, HUD = 232, TETE = 400, Y = [600, 830, 1060], XD = 540 - LARG / 2 + (LARG - 86), BAS = 1262;
  const entete = (txt = 'LA CARTE') => E(540, TETE, `<svg width="${LARG}" height="130" viewBox="0 0 ${LARG} 130"><rect width="${LARG}" height="130" rx="34" fill="${P.navy}"/><text x="${LARG / 2}" y="92" text-anchor="middle" font-size="84" fill="#FFFFFF">${txt}</text></svg>`, { a: 'down', dist: 260 });
  const ligne = (prix, etat = 'neutre', o = {}) => {
    const c = { neutre: ['#FFFFFF', P.navy, '#CFC6F2'], cher: ['#FFE1E9', '#D92C5F', P.coral], choix: [LIME, P.navy, P.navy], pale: ['#EFEAFF', '#A49CD0', '#DCD6F5'] }[etat];
    return `<svg width="${LARG}" height="196" viewBox="0 0 ${LARG} 196" style="overflow:visible"><rect width="${LARG}" height="196" rx="44" fill="${c[0]}"/>
      <text x="48" y="130" font-size="88" fill="${c[1]}">${o.nom || 'MENU'}</text>
      <text x="${LARG - 170}" y="140" text-anchor="end" font-size="124" fill="${c[1]}">${prix}</text>
      <circle cx="${LARG - 86}" cy="98" r="44" fill="${etat === 'choix' ? '#FFFFFF' : 'none'}" stroke="${c[2]}" stroke-width="11"/>${etat === 'choix' ? `<path d="M${LARG - 110} 98 l18 20 l32 -40" fill="none" stroke="${P.navy}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>` : ''}</svg>`;
  };
  const L = (i, prix, etat, an = {}, o) => E(540, Y[i], ligne(prix, etat, o), { a: 'none', ...an });
  const badge = (txt, fill, ink = '#FFFFFF') => `<svg width="${44 + txt.length * 38}" height="98" viewBox="0 0 ${44 + txt.length * 38} 98"><rect width="${44 + txt.length * 38}" height="98" rx="49" fill="${fill}"/><text x="${22 + txt.length * 19}" y="70" text-anchor="middle" font-size="66" fill="${ink}">${txt}</text></svg>`;
  const bandeau = (n, an = {}) => E(326, HUD, `<svg width="440" height="104" viewBox="0 0 440 104"><rect width="440" height="104" rx="52" fill="${VIOLET}"/><text x="42" y="74" font-size="64" fill="#FFFFFF">CAS ${n} / 2</text>
    <circle cx="330" cy="52" r="18" fill="${LIME}"/><circle cx="386" cy="52" r="18" fill="${n === 2 ? LIME : 'rgba(255,255,255,.3)'}"/></svg>`, { a: 'left', dist: 500, ...an });
  const chrono = (w, d, dur, an = {}) => E(820, HUD, `<svg width="176" height="176" viewBox="-88 -88 176 176" style="overflow:visible"><circle r="80" fill="#FFFFFF"/><circle r="64" fill="none" stroke="#E2D9FF" stroke-width="17"/>
    <path d="M0 -64 A64 64 0 1 1 -0.01 -64" fill="none" stroke="${P.coral}" stroke-width="17" stroke-linecap="round" ${draw({ w, d, dur })}/>
    <text y="31" text-anchor="middle" font-size="88" fill="${P.navy}"><tspan data-count='${JSON.stringify({ from: 3, to: 1, w, d, dur: dur * .9, sfx: 'tick' })}'></tspan></text></svg>`, { a: 'pop', w, d: d - .1, sfx: 'pop', ...an });
  const question = (w, col = P.navy) => E(500, BAS, Tx('TU PRENDS LEQUEL ?', 112, col), { a: 'up', w, dist: 200, sfx: 'stamp' });
  // le doigt se pose juste sous le rond de la ligne i ; d : décalage par rapport à la ligne de départ
  const sur = (i, i0, o = {}) => ({ dx: o.x || 0, dy: Y[i] - Y[i0] + (o.y || 0), dur: .28, ...o });

  /* ===== 1 — ACCROCHE : « Tu crois choisir ton menu. » — ta main parcourt la carte ===== */
  S(0, 1, 'yellow', [
    entete(),
    L(0, '?', 'neutre', { a: 'left', dist: 900, d: .05 }), L(1, '?', 'neutre', { a: 'right', dist: 900, d: .12 }), L(2, '?', 'neutre', { a: 'left', dist: 900, d: .19 }),
    main(XD, Y[0] + 26, { d: .22, sfx: 'whoosh', m: [{ w: 1, ...sur(2, 0), dur: .32 }, { w: 2, ...sur(1, 0), dur: .3 }, { w: 3, ...sur(0, 0), dur: .3 }, { w: 4, ...sur(1, 0), dur: .3 }] }),
    E(500, BAS, Tx('TU CROIS CHOISIR', 122, P.navy), { a: 'up', w: 1, dist: 200 }),
  ]);
  /* 2 — « On a choisi pour toi. » — la ligne du milieu se coche toute seule avant que tu la touches */
  S(5, 1, 'green', [
    entete(),
    L(0, '?', 'pale'), L(2, '?', 'pale'),
    L(1, '?', 'neutre', { hw: 7 }), L(1, '?', 'choix', { a: 'pop', w: 7, sfx: 'ding' }),
    main(XD, Y[1] + 26, { a: 'none', m: [{ d: .12, dx: 40, dy: -200, dur: .35 }, { w: 7, dx: 60, dy: 150, r: 6, dur: .25, e: 'outExpo' }, { w: 8, d: .1, dx: 60, dy: 170, r: 6, dur: .5 }] }),
    E(500, BAS, Tx('ON A CHOISI POUR TOI', 100), { a: 'up', w: 6, dist: 200, sfx: 'stamp' }),
  ]);

  /* ===== 3 — « Fais le test. Le plus cher n'est même pas là pour être vendu. » — tu veux le toucher, il se dérobe ===== */
  S(10, 2, 'cream', [
    E(540, 420, O.burst({ w: 700, col: LIME }), { a: 'spin', cut: false, loop: 'spin', per: 9, hw: 13 }),
    E(540, 420, Tx('FAIS LE TEST', 190, P.coral), { a: 'stamp', sfx: 'stamp', rot: -4, m: [{ w: 13, dy: -150, s: .62, r: 0, dur: .35 }] }),
    E(540, 640, ligne('29 €', 'cher'), { a: 'up', w: 13, dist: 800, sfx: 'whoosh', m: [{ w: 19, d: .12, dx: -170, r: -4, dur: .18, e: 'outExpo', sfx: 'swish' }, { w: 21, d: .1, dx: 150, r: 4, dur: .18, e: 'outExpo', sfx: 'swish' }] }),
    E(300, 520, badge('LE PLUS CHER', P.coral), { a: 'pop', w: 14, rot: -6, sfx: 'pop', hw: 19 }),
    main(XD, 668, { w: 17, m: [{ w: 19, dx: 0, dy: 0, dur: .2 }, { w: 20, dx: -200, dy: 6, dur: .25 }, { w: 22, dx: -60, dy: 120, r: 8, dur: .35 }] }),
    E(500, 1010, Tx('PAS LÀ POUR', 120, P.navy), { a: 'up', w: 18, dist: 200 }),
    E(500, 1160, Tx('ÊTRE VENDU', 150, P.coral), { a: 'stamp', w: 21, sfx: 'stamp' }),
  ]);

  /* ===== 4 — CAS 1 : « Premier cas. Deux menus sur la carte. » ===== */
  S(23, 3, 'yellow', [
    bandeau(1, { sfx: 'whoosh' }),
    entete(),
    L(0, '?', 'neutre', { a: 'left', dist: 900, d: .15, sfx: 'pop' }), L(1, '?', 'neutre', { a: 'right', dist: 900, d: .28, sfx: 'pop' }),
    E(540, Y[2] + 10, Tx('PREMIER CAS', 150, P.coral), { a: 'stamp', d: .1, sfx: 'stamp', rot: -3, hw: 25 }),
    E(540, Y[2] + 10, Tx('2 MENUS', 210, P.navy), { a: 'stamp', w: 25, d: .1, sfx: 'stamp' }),
    main(XD, Y[0] + 26, { w: 26, m: [{ w: 28, ...sur(1, 0), dur: .3 }] }),
  ]);
  /* 5 — « Un à 14 euros. Un à 19 euros. » — les prix tombent sur les lignes, ton doigt les suit */
  S(30, 3, 'green', [
    bandeau(1, { a: 'none' }),
    entete(),
    L(0, '?', 'neutre', { hw: 32 }), L(0, '14 €', 'neutre', { a: 'stamp', w: 32, sfx: 'stamp' }),
    L(1, '?', 'neutre', { hw: 36 }), L(1, '19 €', 'neutre', { a: 'stamp', w: 36, sfx: 'stamp' }),
    main(XD, Y[0] + 26, { d: .1, m: [{ w: 34, ...sur(1, 0), dur: .32 }] }),
  ]);
  /* 6 — « Tu prends lequel ? Là, le 19 te paraît cher. Tu hésites. » — le chrono tourne, ta main va et vient */
  S(38, 3, 'cream', [
    bandeau(1, { a: 'none' }), chrono(40, .05, 1.5),
    entete(),
    L(0, '14 €', 'neutre'),
    L(1, '19 €', 'neutre', { hw: 43 }), L(1, '19 €', 'cher', { a: 'none', w: 43, loop: 'shake', amp: 7, lw: 43, ldur: .45, sfx: 'buzz' }),
    E(560, Y[1] - 122, badge('CHER', P.coral), { a: 'stamp', w: 46, rot: -8, sfx: 'stamp' }),
    question(38),
    main(XD, Y[1] + 26, { d: .1, m: [
      { w: 40, d: .1, ...sur(0, 1) }, { w: 41, d: .25, ...sur(1, 1) }, { w: 43, d: .2, ...sur(1, 1, { x: 30, y: 60 }), dur: .2 },
      { w: 47, ...sur(0, 1), dur: .2 }, { w: 48, ...sur(1, 1), dur: .2 }, { w: 48, d: .24, ...sur(0, 1), dur: .2 }, { w: 48, d: .48, ...sur(1, 1, { y: -110, x: 20 }), dur: .25 }] }),
  ]);

  /* ===== 7 — CAS 2 : « Deuxième cas. Même carte, même cuisine. » ===== */
  S(49, 4, 'yellow', [
    bandeau(2, { sfx: 'whoosh' }),
    entete(),
    L(0, '14 €', 'neutre', { a: 'left', dist: 900, d: .15, sfx: 'pop' }), L(1, '19 €', 'neutre', { a: 'right', dist: 900, d: .28, sfx: 'pop' }),
    E(540, Y[2] + 10, Tx('DEUXIÈME CAS', 140, P.coral), { a: 'stamp', d: .1, sfx: 'stamp', rot: -3, hw: 51 }),
    E(330, Y[2] - 20, badge('MÊME CARTE', VIOLET), { a: 'pop', w: 51, d: .1, rot: -5, sfx: 'pop' }),
    E(640, Y[2] + 110, badge('MÊME CUISINE', P.navy), { a: 'pop', w: 53, rot: 4, sfx: 'pop' }),
    main(XD, Y[0] + 26, { w: 51, d: .1, m: [{ w: 53, ...sur(1, 0), dur: .3 }] }),
  ]);
  /* 8 — « Et on ajoute une ligne tout en bas. Un menu à 29 euros. » — la troisième ligne se glisse dessous */
  S(55, 4, 'green', [
    bandeau(2, { a: 'none' }),
    entete(),
    L(0, '14 €', 'neutre'), L(1, '19 €', 'neutre'),
    L(2, '?', 'cher', { a: 'up', dist: 800, w: 58, sfx: 'whoosh', hw: 66 }), L(2, '29 €', 'cher', { a: 'stamp', w: 66, sfx: 'stamp' }),
    E(500, Y[2] - 122, badge('+ 1 LIGNE', LIME, P.navy), { a: 'pop', w: 59, rot: -6, sfx: 'pop' }),
    main(XD, Y[1] + 26, { d: .1, m: [{ w: 60, ...sur(2, 1), dur: .35 }] }),
  ]);
  /* 9 — « Maintenant, tu prends lequel ? Le menu à 19 n'a pas changé. » — même question, le chrono repart */
  S(68, 4, 'cream', [
    bandeau(2, { a: 'none' }), chrono(71, -.25, 1.3),
    entete(),
    L(0, '14 €', 'neutre'), L(2, '29 €', 'cher'),
    L(1, '19 €', 'neutre', { m: [{ w: 75, s: 1.05, dur: .25, sfx: 'pop' }] }),
    E(500, Y[1] - 122, badge('PAS CHANGÉ', VIOLET), { a: 'stamp', w: 77, rot: -6, sfx: 'stamp' }),
    question(69),
    main(XD, Y[2] + 26, { d: .1, m: [{ w: 69, ...sur(0, 2) }, { w: 70, d: .2, ...sur(2, 2) }, { w: 72, ...sur(1, 2) }] }),
  ]);
  /* ===== 10 — LA BASCULE : « Même plat, même prix. Mais il n'est plus le cher. » — l'étiquette CHER change de ligne ===== */
  S(79, 5, 'yellow', [
    bandeau(2, { a: 'none' }),
    entete(),
    L(0, '14 €', 'pale'), L(1, '19 €', 'neutre'), L(2, '29 €', 'cher'),
    E(560, Y[1] - 122, badge('CHER', P.coral), { a: 'none', rot: -8, m: [{ w: 84, dy: -36, s: 1.2, r: 6, dur: .2 }, { w: 86, dy: Y[2] - Y[1], s: 1, r: -8, dur: .45, e: 'outBounce', sfx: 'thud' }] }),
    E(250, Y[1] - 122, badge('MÊME PRIX', VIOLET), { a: 'pop', w: 81, rot: 4, sfx: 'pop' }),
    E(500, BAS, Tx('PLUS LE PLUS CHER', 108, P.coral), { a: 'up', w: 86, dist: 200 }),
  ]);
  /* 11 — « Il est devenu celui du milieu. Le choix raisonnable. » — ton doigt coche la ligne du milieu */
  S(89, 5, 'green', [
    bandeau(2, { a: 'none' }),
    entete(),
    L(0, '14 €', 'pale'), L(2, '29 €', 'pale'),
    L(1, '19 €', 'neutre', { hw: 94 }), L(1, '19 €', 'choix', { a: 'pop', w: 94, sfx: 'ding' }),
    E(XD, Y[1], O.burst({ w: 420, col: '#FFFFFF' }), { a: 'pop', w: 94, cut: false }),
    main(XD, Y[2] + 150, { d: .1, m: [{ w: 92, ...sur(1, 2, { y: -124 }), dur: .3 }, { w: 94, d: -.1, ...sur(1, 2, { y: -150 }), dur: .1 }, { w: 94, d: .05, ...sur(1, 2, { y: -124 }), dur: .2 }, { w: 96, dx: 60, dy: -20, r: 8, dur: .4 }] }),
    E(500, Y[1] - 122, badge('AU MILIEU', P.navy), { a: 'stamp', w: 93, rot: -6, sfx: 'stamp' }),
    E(500, BAS, Tx('LE CHOIX RAISONNABLE', 96), { a: 'up', w: 96, dist: 200, sfx: 'stamp' }),
  ]);
})();
