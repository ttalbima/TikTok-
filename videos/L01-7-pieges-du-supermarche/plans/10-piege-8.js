/* ===== PIÈGE 8 — LA CARTE DE FIDÉLITÉ (scène 10, mots 1172 à 1349, 407,64 à 466,4 s) ===== */
{
  V.keywords.push(1173, 1181, 1187, 1195, 1198, 1203, 1210, 1216, 1218, 1227, 1235, 1237, 1249, 1264, 1277, 1286, 1297, 1316, 1324, 1344);
  const SC = 10, H = hud(8);
  const T = (x, y, txt, size, col, an = {}) => E(x, y, Tx(txt, size, col), an);
  const vers = (X, h, sx, sy, xl = 0, s0 = SOL) => [Math.round(((sx - X) * 700) / h - xl), Math.round(((sy - s0) * 700) / h)];

  /* ----- la carte à tampons (générique) : n cases sur deux rangées, `filled` déjà tamponnées ----- */
  const pos = (n, i) => { const cols = n / 2; return [100 + (i % cols) * (600 / (cols - 1)), 240 + Math.floor(i / cols) * 150]; };
  const coche = (cx, cy, col = PAL.coral, ink = '#FFFFFF') => `<circle cx="${cx}" cy="${cy}" r="52" fill="${col}"/><path d="M${cx - 24} ${cy + 2} l17 17 l31 -36" fill="none" stroke="${ink}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`;
  const carteT = (n, filled, o = {}) => {
    const { w = 760, label = 'FIDÉLITÉ', vides = true } = o;
    let c = '';
    for (let i = 0; i < n; i++) { const [cx, cy] = pos(n, i); c += i < filled ? coche(cx, cy) : vides ? `<circle cx="${cx}" cy="${cy}" r="48" fill="rgba(42,30,140,.07)" stroke="${PAL.navy}" stroke-width="8" opacity=".45" stroke-dasharray="14 12"/>` : ''; }
    return svg(w, 800, 500, `<rect width="800" height="500" rx="40" fill="#FFFFFF" stroke="${VIOLET}" stroke-width="8"/><path d="M0 40 a40 40 0 0 1 40 -40 H760 a40 40 0 0 1 40 40 V130 H0 Z" fill="${PAL.navy}"/>
      <text x="400" y="98" text-anchor="middle" font-size="84" fill="#FFFFFF">${label}</text>${c}`);
  };
  // centre à l'écran de la case i d'une carte de largeur w posée en (X, Y)
  const cell = (n, i, X, Y, w) => { const [cx, cy] = pos(n, i), k = w / 800; return [X - w / 2 + cx * k, Y - w * .3125 + cy * k]; };
  // une marque posée sur la case i : tampon rose coché, ou pastille citron vert numérotée (un achat à faire)
  const marque = (w, txt) => svg((104 * w) / 800, 104, 104, txt == null ? coche(52, 52) : `<circle cx="52" cy="52" r="50" fill="${LIME}" stroke="${PAL.navy}" stroke-width="5"/><text x="52" y="78" text-anchor="middle" font-size="72" fill="${PAL.navy}">${txt}</text>`);
  const M = (n, i, X, Y, w, an = {}, txt) => E(...cell(n, i, X, Y, w), marque(w, txt), { a: 'stamp', cut: false, ...an });
  const tampon = w => svg(w, 260, 360, `<rect x="92" y="0" width="76" height="210" rx="38" fill="${NUIT}"/><rect x="60" y="190" width="140" height="70" rx="16" fill="${NUIT}"/><path d="M20,250 H240 L260,330 H0 Z" fill="${PAL.coral}"/><rect x="0" y="322" width="260" height="38" rx="10" fill="#D92C5F"/>`);
  const voiture = w => svg(w, 640, 320, `<path d="M40,240 V170 Q50,140 110,130 L190,40 Q205,20 240,20 H420 Q450,20 470,42 L540,130 Q610,140 610,180 V240 Z" fill="${PAL.coral}"/>
    <path d="M224,60 H310 V130 H164 Z M340,60 H410 L474,130 H340 Z" fill="#FFFFFF"/><circle cx="170" cy="250" r="62" fill="${NUIT}"/><circle cx="170" cy="250" r="24" fill="#FFFFFF"/><circle cx="480" cy="250" r="62" fill="${NUIT}"/><circle cx="480" cy="250" r="24" fill="#FFFFFF"/>`);
  // portique de lavage : deux montants, une poutre, des rouleaux et des jets
  const portique = w => svg(w, 680, 520, `<rect x="0" y="40" width="54" height="480" rx="14" fill="${VIOLET}"/><rect x="626" y="40" width="54" height="480" rx="14" fill="${VIOLET}"/><rect x="0" y="0" width="680" height="76" rx="22" fill="${NUIT}"/>
    <g fill="#BDAEFF">${[150, 250, 350, 450].map(y => `<ellipse cx="78" cy="${y}" rx="34" ry="46"/><ellipse cx="602" cy="${y}" rx="34" ry="46"/>`).join('')}</g>
    <g stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" opacity=".8"><path d="M200 96 v40 M280 110 v46 M360 96 v40 M440 110 v46 M520 96 v40 M240 180 v30 M400 176 v30 M480 200 v30"/></g>`);
  const drapeau = w => { let sq = ''; for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) sq += `<rect x="${40 + c * 60}" y="${10 + r * 50}" width="60" height="50" fill="${(r + c) % 2 ? NUIT : '#FFFFFF'}"/>`; return svg(w, 300, 520, `<rect x="16" y="0" width="24" height="520" rx="12" fill="${NUIT}"/>${sq}<rect x="40" y="10" width="240" height="200" fill="none" stroke="${NUIT}" stroke-width="6"/>`); };
  const cadeau = w => svg(w, 460, 460, `<path d="M230,110 C150,10 60,60 120,110 Z M230,110 C310,10 400,60 340,110 Z" fill="${LIME}"/><rect x="20" y="110" width="420" height="100" rx="14" fill="${PAL.coral}"/><rect x="50" y="210" width="360" height="250" rx="10" fill="${PAL.coral}"/>
    <rect x="50" y="210" width="360" height="26" fill="rgba(0,0,0,.18)"/><rect x="196" y="110" width="68" height="350" fill="${LIME}"/>`);
  const tasse = w => svg(w, 420, 420, `<g fill="none" stroke="#FFFFFF" stroke-width="16" stroke-linecap="round" opacity=".85"><path d="M130,90 q-26,-36 0,-72"/><path d="M210,100 q26,-40 0,-84"/><path d="M290,90 q-26,-36 0,-72"/></g>
    <path d="M330,190 h30 a56,56 0 0 1 0,112 h-36" fill="none" stroke="#FFFFFF" stroke-width="30"/><path d="M60,150 H350 V290 a110,110 0 0 1 -110,110 H170 a110,110 0 0 1 -110,-110 Z" fill="#FFFFFF"/><rect x="84" y="170" width="242" height="34" rx="17" fill="${NUIT}"/>`);
  const tapis = (w, label = '') => `<svg width="${w}" height="200" viewBox="0 0 ${w} 200" style="overflow:visible"><rect y="18" width="${w}" height="182" rx="22" fill="${PAL.navy}"/><rect width="${w}" height="42" rx="16" fill="#7A5CFF"/>
    ${label ? `<text x="${w / 2}" y="140" text-anchor="middle" font-size="70" fill="#FFFFFF" opacity=".9">${label}</text>` : ''}</svg>`;
  // bulle de parole (la queue part vers la droite, vers la caissière)
  const bulle = (txt, w, fs) => `<svg width="${w}" height="230" viewBox="0 0 ${w} 230" style="overflow:visible"><path d="M40 0 H${w - 40} a40 40 0 0 1 40 40 V130 a40 40 0 0 1 -40 40 H${w - 90} L${w - 30} 230 L${w - 190} 170 H40 a40 40 0 0 1 -40 -40 V40 a40 40 0 0 1 40 -40 Z" fill="#FFFFFF" stroke="${VIOLET}" stroke-width="8"/>
    <text x="${w / 2}" y="${85 + fs * .36}" text-anchor="middle" font-size="${fs}" fill="${PAL.navy}">${txt}</text></svg>`;
  const badge = (txt, fill, ink = '#FFFFFF') => `<svg width="${44 + txt.length * 38}" height="98" viewBox="0 0 ${44 + txt.length * 38} 98"><rect width="${44 + txt.length * 38}" height="98" rx="49" fill="${fill}"/><text x="${22 + txt.length * 19}" y="70" text-anchor="middle" font-size="66" fill="${ink}">${txt}</text></svg>`;
  const chrono = (x, y, w, d, dur, an = {}) => E(x, y, `<svg width="176" height="176" viewBox="-88 -88 176 176" style="overflow:visible"><circle r="80" fill="#FFFFFF"/><circle r="64" fill="none" stroke="#E2D9FF" stroke-width="17"/>
    <path d="M0 -64 A64 64 0 1 1 -0.01 -64" fill="none" stroke="${PAL.coral}" stroke-width="17" stroke-linecap="round" ${draw({ w, d, dur })}/>
    <text y="31" text-anchor="middle" font-size="88" fill="${PAL.navy}"><tspan data-count='${JSON.stringify({ from: 3, to: 1, w, d, dur: dur * .9, sfx: 'tick' })}'></tspan></text></svg>`, { a: 'pop', w, d: d - .1, sfx: 'pop', ...an });
  // barre de progression : fond + remplissage tracé
  const piste = (x, y, w) => E(x, y, O.rect(w, 90, 'rgba(42,30,140,.20)', 45), { a: 'none', cut: false });
  const plein = (x, y, w, pct, col, dr) => E(x, y, O.line(`M45,45 H${45 + (w - 90) * pct}`, { w, vw: w, vh: 90, col, sw: 90, draw: dr }), { a: 'none', cut: false });

  /* ----- l'écran du TEST : carte A à gauche, carte B à droite, le héros au milieu qui hésite ----- */
  const XA = 370, XB = 1550, YC = 480, WC = 600;
  const cA = (an = {}) => E(XA, YC, carteT(8, 0, { w: WC, label: 'CARTE A' }), { a: 'none', ...an });
  const cB = (filled, an = {}) => E(XB, YC, carteT(10, filled, { w: WC, label: 'CARTE B' }), { a: 'none', ...an });
  const bA = (an = {}) => E(XA, 215, badge('CARTE A', VIOLET), { a: 'none', ...an });
  const bB = (an = {}) => E(XB, 215, badge('CARTE B', PAL.coral), { a: 'none', ...an });
  const lA = (col, an = {}) => T(XA, 745, '8 CASES VIDES', 84, col, { a: 'none', ...an });
  const lB = (col, an = {}) => T(XB, 745, 'DONT 2 OFFERTES', 80, col, { a: 'none', ...an });
  const joueur = k => P(960, 600, { ...HERO, k });

  carton(1172, SC, 8, 'LA CARTE DE FIDÉLITÉ', 'yellow');

  /* « La caissière te demande : Vous avez la carte ? » */
  S(1174, SC, 'cream', [
    H, sol('cream'),
    P(1640, 600, { ...CAISSIERE, ctient: LIME, dir: -.5, k: [{ d: 0, p: 'debout', dir: -.5 }, { w: 1177, p: 'leveG', o: { bc: .8, bo: .5 }, dir: -.5 }, { w: 1178, p: 'tendG', tient: '-:carte', o: { bc: .9, bo: .5 }, dir: -.5 }, { w: 1181, p: 'tendG', o: { bc: .9 }, act: 'hoche', dir: -.5 }] }),
    E(1580, 750, tapis(560, 'CAISSE'), { a: 'none' }),
    P(700, 620, { ...HERO, x: -420, dir: 1, k: [{ d: 0, x: 0, dur: .7, dir: .6 }, { w: 1178, p: 'surpris', o: { eo: 1.2, bo: .4 }, dir: .6 }, { w: 1180, d: .2, p: 'hausse', dir: .4 }] }),
    E(1130, 280, bulle('VOUS AVEZ LA CARTE ?', 800, 78), { a: 'pop', w: 1178, d: -.1, sfx: 'pop' }),
  ]);
  /* « Une carte à tampons. Dix cases. » : la carte en grand, les dix cases s'allument une à une */
  S(1182, SC, 'green', [
    H, sol('green'),
    P(360, 640, { ...HERO, k: [{ d: 0, p: 'penche', o: { gx: 8, sl: 8 } }, { w: 1186, p: 'montre', o: { gx: 8, gy: -3 }, act: 'hoche' }] }),
    E(1180, 520, carteT(10, 0, { w: 880, vides: false }), { a: 'right', d: .05, dist: 900, sfx: 'whoosh' }),
    ...[...Array(10)].map((_, i) => E(...cell(10, i, 1180, 520, 880), svg(110, 104, 104, `<circle cx="52" cy="52" r="48" fill="rgba(42,30,140,.07)" stroke="${PAL.navy}" stroke-width="8" opacity=".5" stroke-dasharray="14 12"/>`), { a: 'pop', w: 1186, d: -.1 + i * .07, cut: false, ...(i ? {} : { sfx: 'tick' }) })),
    T(1180, 172, 'UNE CARTE À TAMPONS', 96, '#FFFFFF', { a: 'down', d: .1, dist: 160 }),
  ]);
  /* « Et bonne nouvelle : deux sont déjà tamponnées, offertes. » : le tampon tombe deux fois, il n'en revient pas */
  S(1188, SC, 'yellow', [
    H, sol('yellow'),
    P(1640, 600, { ...CAISSIERE, dir: -.5, k: [{ d: 0, p: 'leveG', o: { bc: .9, bo: .5 }, dir: -.5 }, { w: 1191, p: 'montreG', o: { bc: .9 }, dir: -.5 }, { w: 1195, p: 'joie', o: { bo: .5 }, dir: -.3 }] }),
    E(1620, 750, tapis(460), { a: 'none' }),
    P(1190, 600, { ...HERO, dir: -.5, k: [{ d: 0, p: 'regardeG', o: { sl: 8 }, dir: -.5 }, { w: 1191, d: .1, p: 'surpris', act: 'sursaut', dir: -.5 }, { w: 1194, d: .15, p: 'joie', act: 'saut', dir: -.3 }] }),
    E(600, 500, carteT(10, 0, { w: 780 }), { a: 'none' }),
    M(10, 0, 600, 500, 780, { w: 1191, d: -.02 }), M(10, 1, 600, 500, 780, { w: 1194, d: -.02 }),
    E(cell(10, 0, 600, 500, 780)[0], cell(10, 0, 600, 500, 780)[1] - 280, tampon(150), { a: 'down', d: .15, dist: 500, m: [
      { w: 1191, d: -.14, dy: 176, dur: .12, e: 'lin', sfx: 'stamp', so: .12 }, { w: 1191, d: .16, dy: 0, dur: .22 }, { w: 1192, d: .2, dx: 146, dur: .3 },
      { w: 1194, d: -.14, dx: 146, dy: 176, dur: .12, e: 'lin', sfx: 'stamp', so: .12 }, { w: 1194, d: .16, dx: 146, dy: 0, dur: .22 }, { w: 1195, dx: 420, dy: -320, o: 0, dur: .4 }] }),
    T(600, 180, 'BONNE NOUVELLE', 110, PAL.navy, { a: 'down', d: .05, dist: 200 }),
    T(600, 800, 'OFFERTES', 130, PAL.coral, { a: 'stamp', w: 1195, sfx: 'pop' }),
  ]);
  /* « Fais le test. » */
  S(1196, SC, 'cream', [
    H, sol('cream'),
    P(500, 640, { ...HERO, k: [{ d: 0, p: 'fier', o: { bc: .9 } }, { d: .45, p: 'leve', o: { bc: 1, bo: .5 }, act: 'hoche' }] }),
    E(1240, 500, O.burst({ w: 760, col: LIME }), { a: 'spin', cut: false, loop: 'spin', per: 9 }),
    T(1240, 500, 'FAIS LE TEST', 190, PAL.coral, { a: 'stamp', d: .05, rot: -4, sfx: 'stamp' }),
  ]);
  /* « Carte A : huit cases vides. » */
  S(1199, SC, 'green', [
    H, sol('green'),
    bA({ a: 'pop', d: .05, sfx: 'pop' }), cA({ a: 'left', d: .1, dist: 900, sfx: 'whoosh' }),
    E(XB, YC, svg(WC, 800, 500, `<rect x="6" y="6" width="788" height="488" rx="40" fill="rgba(255,255,255,.14)" stroke="#FFFFFF" stroke-width="10" stroke-dasharray="30 22" opacity=".7"/><text x="400" y="330" text-anchor="middle" font-size="240" fill="#FFFFFF" opacity=".7">?</text>`), { a: 'none', cut: false }),
    joueur([{ d: 0, p: 'regardeG', o: { sl: 8 } }, { w: 1201, p: 'montreG', o: { gy: -3 } }, { w: 1203, p: 'montreG', o: { gy: -3 }, act: 'hoche' }]),
    lA('#FFFFFF', { a: 'up', w: 1201, dist: 160 }),
  ]);
  /* « Carte B : dix cases, dont deux offertes. » */
  S(1204, SC, 'yellow', [
    H, sol('yellow'),
    bA(), cA(), lA(PAL.navy),
    bB({ a: 'pop', d: .05, sfx: 'pop' }), cB(0, { a: 'right', d: .1, dist: 900, sfx: 'whoosh' }),
    M(10, 0, XB, YC, WC, { w: 1209, sfx: 'stamp' }), M(10, 1, XB, YC, WC, { w: 1209, d: .16, sfx: 'stamp' }),
    joueur([{ d: 0, p: 'regarde', o: { sl: 8 } }, { w: 1206, p: 'montre', o: { gy: -3 } }, { w: 1209, d: .12, p: 'surpris', act: 'sursaut', o: { gx: 8 } }]),
    T(XB, 745, '10 CASES', 84, PAL.navy, { a: 'up', w: 1206, dist: 160, hw: 1208 }),
    lB(PAL.coral, { a: 'up', w: 1208, dist: 160 }),
  ]);
  /* « Laquelle tu finirais le plus vite ? Compte. » : le chrono tourne, il regarde l'une, puis l'autre */
  S(1211, SC, 'cream', [
    H, sol('cream'),
    bA(), cA({ m: [{ d: .55, s: 1.05, dur: .2 }, { w: 1214, s: 1, dur: .2 }] }), lA(PAL.navy),
    bB(), cB(2, { m: [{ w: 1214, s: 1.05, dur: .2 }, { w: 1216, s: 1, dur: .2 }] }), lB(PAL.coral),
    chrono(960, 215, 1211, .15, 1.4, { hw: 1217 }),
    joueur([{ d: 0, p: 'pense', o: { gx: -7 } }, { d: .55, p: 'montreG', o: { sl: 8 } }, { w: 1214, p: 'montre', o: { sl: 8 } }, { w: 1216, p: 'pense', o: { gx: 6, sa: 4 } }, { w: 1217, p: 'hausse', o: { gx: 0 } }]),
    T(960, 215, 'COMPTE', 150, PAL.coral, { a: 'stamp', w: 1217, sfx: 'stamp' }),
  ]);
  /* « Huit achats dans les deux cas. » : les achats à faire se numérotent sur les deux cartes, de 1 à 8 */
  S(1218, SC, 'green', [
    H, sol('green'),
    bA(), cA(), bB(), cB(2),
    ...[...Array(8)].map((_, i) => M(8, i, XA, YC, WC, { a: 'pop', d: .12 + i * .1, ...(i % 3 ? {} : { sfx: 'tick' }) }, i + 1)),
    ...[...Array(8)].map((_, i) => M(10, i + 2, XB, YC, WC, { a: 'pop', d: .17 + i * .1 }, i + 1)),
    joueur([{ d: 0, p: 'regardeG', o: { sl: 8 } }, { d: .6, p: 'regarde', o: { sl: 8 } }, { w: 1222, p: 'surpris', act: 'sursaut' }]),
    T(XA, 745, '8 ACHATS', 100, '#FFFFFF', { a: 'up', d: .9, dist: 160, sfx: 'pop' }),
    T(XB, 745, '8 ACHATS', 100, '#FFFFFF', { a: 'up', d: .95, dist: 160 }),
    T(960, 205, 'DANS LES DEUX CAS', 96, LIME, { a: 'down', w: 1220, dist: 200 }),
  ]);
  /* « Exactement le même effort. » */
  S(1224, SC, 'yellow', [
    H, sol('yellow'),
    bA(), cA(), bB(), cB(2),
    ...[...Array(8)].map((_, i) => M(8, i, XA, YC, WC, { a: 'none' }, i + 1)),
    ...[...Array(8)].map((_, i) => M(10, i + 2, XB, YC, WC, { a: 'none' }, i + 1)),
    joueur([{ d: 0, p: 'hausse' }, { w: 1226, p: 'croise', act: 'hoche' }]),
    T(XA, 745, '8 ACHATS', 100, PAL.navy, { a: 'none' }), T(XB, 745, '8 ACHATS', 100, PAL.navy, { a: 'none' }),
    T(960, 205, 'LE MÊME EFFORT', 120, PAL.coral, { a: 'stamp', d: .1, sfx: 'stamp' }),
  ]);
  /* « La seule différence, c'est l'impression d'avoir déjà commencé. » : gros plan, les deux tampons brillent, il se sent en avance */
  S(1228, SC, 'cream', [
    H,
    P(420, 1100, { ...HERO, k: [{ d: 0, p: 'regarde', o: { gx: 8, gy: 2, sl: 6 } }, { w: 1232, p: 'pense', o: { gx: 7, bc: .5 } }, { w: 1234, p: 'fier', o: { bc: 1, bo: .4, gx: 6 } }] }, 1200),
    E(...cell(10, 0, 1280, 540, 860).map((v, i) => v + (i ? 0 : 54)), O.burst({ w: 420, col: LIME }), { a: 'spin', w: 1232, cut: false, loop: 'spin', per: 7 }),
    E(1280, 540, carteT(10, 0, { w: 860, label: 'CARTE B' }), { a: 'none' }),
    M(10, 0, 1280, 540, 860, { a: 'none', loop: 'pulse', amp: .1, per: .8, lw: 1232 }), M(10, 1, 1280, 540, 860, { a: 'none', loop: 'pulse', amp: .1, per: .8, lw: 1232 }),
    T(1280, 185, 'LA SEULE DIFFÉRENCE', 100, PAL.navy, { a: 'down', d: .1, dist: 160, hw: 1232 }),
    T(1280, 185, 'DÉJÀ COMMENCÉ', 120, PAL.coral, { a: 'stamp', w: 1232, sfx: 'stamp' }),
  ]);
  /* « En 2006, deux chercheurs testent ça dans une station de lavage auto. » */
  S(1236, SC, 'green', [
    H, sol('green'),
    E(540, 250, Tx(cnt({ from: 1990, to: 2006, d: .1, dur: .55, sfx: 'tick' }), 240, '#FFFFFF'), { a: 'pop' }),
    P(340, 520, { ...CH1, x: -620, k: [{ d: 0, x: 0, dur: .7 }, { w: 1238, p: 'leveG', dir: 0 }, { w: 1242, p: 'montre', o: { gx: 7 } }] }),
    P(720, 520, { ...CH2, x: -620, k: [{ d: .12, x: 0, dur: .7 }, { w: 1240, p: 'fier', dir: 0 }, { w: 1244, p: 'regarde', act: 'hoche' }] }),
    E(1420, 720, voiture(500), { a: 'right', w: 1244, dist: 900, sfx: 'whoosh' }),
    E(1420, 590, portique(680), { a: 'down', w: 1242, dist: 700, sfx: 'thud' }),
    T(1420, 245, 'LAVAGE AUTO', 110, LIME, { a: 'down', w: 1244, d: .15, dist: 200 }),
  ]);
  /* « Trois cents cartes distribuées, la moitié de chaque sorte. » : elle tend une carte au client, les deux sortes s'affichent */
  S(1248, SC, 'yellow', [
    H, sol('yellow'),
    P(300, 560, { ...CH1, tient: 'carte', ctient: LIME, dir: .5, k: [{ d: 0, p: 'tend', o: { bc: .8 }, dir: .5 }, { w: 1251, tient: null, p: 'fier', dir: .3 }, { w: 1253, p: 'montre', o: { gx: 7 } }] }),
    P(680, 560, { ...CL1, ctient: LIME, dir: -.5, k: [{ d: 0, p: 'tendG', dir: -.5 }, { w: 1251, p: 'leveG', tient: '-:carte', o: { bc: .9, bo: .4 }, dir: 0 }, { w: 1253, p: 'regarde', o: { gy: -3 } }] }),
    E(960, 215, Tx(cnt({ from: 0, to: 300, d: .1, dur: .7, suf: ' CARTES', sfx: 'tick' }), 160, PAL.navy), { a: 'pop' }),
    E(1220, 560, carteT(8, 0, { w: 380, label: 'CARTE A' }), { a: 'right', w: 1252, dist: 900, sfx: 'pop' }),
    E(1640, 560, carteT(10, 2, { w: 380, label: 'CARTE B' }), { a: 'right', w: 1254, dist: 900, sfx: 'pop' }),
    T(1220, 745, 'LA MOITIÉ', 84, PAL.navy, { a: 'up', w: 1253, dist: 160 }),
    T(1640, 745, 'LA MOITIÉ', 84, PAL.coral, { a: 'up', w: 1255, dist: 160 }),
  ]);
  /* « La carte déjà tamponnée est terminée plus souvent. » : la carte B se remplit jusqu'au bout, la A reste en route */
  S(1257, SC, 'cream', [
    H, sol('cream'),
    E(400, 500, carteT(8, 3, { w: 560, label: 'CARTE A' }), { a: 'none' }),
    E(1520, 500, carteT(10, 2, { w: 560, label: 'CARTE B' }), { a: 'none', m: [{ w: 1262, s: 1.06, dur: .2 }, { w: 1262, d: .25, s: 1, dur: .25 }] }),
    ...[...Array(8)].map((_, i) => M(10, i + 2, 1520, 500, 560, { d: .25 + i * .13, ...(i % 2 ? {} : { sfx: 'stamp' }) })),
    P(960, 560, { ...CL2, k: [{ d: 0, p: 'regarde', o: { sl: 8 } }, { d: .9, p: 'montre', o: { gx: 7, bc: .8 } }, { w: 1262, p: 'joie', act: 'saut' }] }),
    E(1520, 520, O.stamp('TERMINÉE', { w: 520, fs: 150, h: 240, col: PAL.navy }), { a: 'stamp', w: 1262, rot: -8, sfx: 'ding' }),
    T(960, 185, 'LA CARTE DÉJÀ TAMPONNÉE', 90, PAL.navy, { a: 'down', d: .1, dist: 160 }),
    T(400, 760, 'PAS FINIE', 0, PAL.navy, { a: 'none' }),
  ]);
  /* « Et ses clients reviennent plus vite. » : la voiture file vers le portique, la cliente court derrière, sa carte à la main */
  S(1265, SC, 'green', [
    H, sol('green'),
    E(1480, 590, portique(680), { a: 'none' }),
    E(320, 720, voiture(460), { a: 'left', d: .0, dist: 700, m: [{ d: .45, dx: 1160, dur: .6, e: 'outExpo', sfx: 'whoosh' }] }),
    P(560, 560, { ...CL2, tient: 'carte', ctient: LIME, x: -900, dir: 1, k: [{ d: .3, x: 0, dur: .75, p: 'leve' }, { d: 1.1, p: 'leve', o: { bc: 1, bo: .5 }, dir: .5 }] }),
    T(640, 190, 'ILS REVIENNENT', 110, '#FFFFFF', { a: 'down', d: .05, dist: 200 }),
    T(640, 320, 'PLUS VITE', 150, LIME, { a: 'stamp', w: 1269, sfx: 'stamp' }),
  ]);
  /* « Ils appellent ça l'effet de progrès offert. » */
  S(1271, SC, 'yellow', [
    H, sol('yellow'),
    P(300, 600, { ...CH1, k: [{ d: 0, p: 'montre', o: { gx: 7 } }, { w: 1276, p: 'leve', o: { gx: 6 }, act: 'hoche' }] }),
    P(1620, 600, { ...CH2, k: [{ d: 0, p: 'fier' }, { w: 1274, p: 'montreG', o: { gx: -7 } }, { w: 1277, p: 'joie' }] }),
    T(960, 240, "L'EFFET DE", 110, PAL.navy, { a: 'down', w: 1274, d: -.3, dist: 200 }),
    T(960, 400, 'PROGRÈS OFFERT', 150, PAL.coral, { a: 'stamp', w: 1275, d: .15, sfx: 'stamp' }),
    piste(960, 610, 900), plein(960, 610, 900, .2, LIME, { d: .25, dur: .5, sfx: 'rise' }),
    E(645, 606, cadeau(110), { a: 'drop', d: .5, cut: false, sfx: 'pop' }),
  ]);
  /* « Une tâche entamée, on a envie de la finir. » : la barre est commencée, il la pousse jusqu'au bout */
  S(1278, SC, 'cream', [
    H, sol('cream'),
    P(400, 640, { ...HERO, dir: .5, k: [{ d: 0, p: 'penche', o: { gx: 8, sl: 8 }, dir: .5 }, { w: 1281, p: 'pense', o: { gx: 7 }, dir: .5 }, { w: 1283, p: 'tend', o: { bc: .8, sa: -3, pen: 9 }, dir: .6 }, { w: 1286, p: 'joie', act: 'saut', dir: 0 }] }),
    piste(1200, 520, 1000), plein(1200, 520, 1000, 1, PAL.coral, { w: 1283, dur: .7, sfx: 'rise' }), plein(1200, 520, 1000, .2, LIME, { d: .1, dur: .3 }),
    T(1200, 300, 'UNE TÂCHE ENTAMÉE', 110, PAL.navy, { a: 'down', d: .1, dist: 200 }),
    T(1200, 720, 'ENVIE DE LA FINIR', 120, PAL.coral, { a: 'up', w: 1283, dist: 200, sfx: 'pop' }),
  ]);
  /* « La même année, une autre équipe suit des cartes de café. » */
  S(1287, SC, 'green', [
    H, sol('green'),
    T(540, 240, '2006', 220, '#FFFFFF', { a: 'pop', d: .08, sfx: 'pop' }),
    P(360, 540, { ...CH3, tient: 'stylo:feuille', k: [{ d: 0, p: 'debout' }, { w: 1290, p: 'leve', dir: 0 }, { w: 1293, p: 'ecrit', trace: [-60, -330, 10, -330, 1] }] }),
    P(740, 540, { ...CH2, dir: .5, k: [{ d: 0, p: 'fier' }, { w: 1293, p: 'penche', o: { gx: 8 } }, { w: 1295, p: 'montre', o: { gx: 8 } }] }),
    E(1140, 620, tasse(280), { a: 'drop', w: 1290, sfx: 'thud' }),
    E(1570, 600, carteT(10, 4, { w: 500, label: 'CAFÉ' }), { a: 'right', w: 1294, dist: 900, sfx: 'whoosh' }),
    T(1400, 250, 'CARTES DE CAFÉ', 110, LIME, { a: 'down', w: 1295, dist: 200 }),
  ]);
  /* « Plus tu approches de la récompense, plus tu reviens vite. » : les tampons tombent de plus en plus vite, il finit en courant */
  S(1298, SC, 'yellow', [
    H, sol('yellow'),
    E(860, 330, svg(1440, 1440, 130, `<rect width="1440" height="130" rx="65" fill="#FFFFFF" stroke="${VIOLET}" stroke-width="8"/>${[...Array(10)].map((_, i) => `<circle cx="${70 + i * 140}" cy="65" r="44" fill="rgba(42,30,140,.07)" stroke="${PAL.navy}" stroke-width="7" opacity=".45" stroke-dasharray="12 10"/>`).join('')}`), { a: 'none' }),
    ...[.15, .5, .82, 1.08, 1.3, 1.5, 1.66, 1.8, 1.93, 2.05].map((d, i) => E(210 + i * 140, 330, marque(700), { a: 'stamp', d, cut: false, ...(i % 2 ? {} : { sfx: 'stamp' }) })),
    E(1730, 320, O.burst({ w: 330, col: PAL.coral }), { a: 'spin', d: 2.1, cut: false, loop: 'spin', per: 6 }),
    E(1730, 320, cadeau(170), { a: 'none', m: [{ d: 2.1, s: 1.25, dur: .25, sfx: 'ding' }, { d: 2.4, s: 1.1, dur: .3 }] }),
    P(960, 500, { ...HERO, x: -1000, dir: 1, k: [{ d: 0, x: -250, dur: 1.45 }, { d: 1.45, x: 800, dur: .78 }, { d: 2.26, p: 'joie', act: 'saut', dir: .5 }] }),
    T(960, 185, 'PLUS TU APPROCHES', 100, PAL.navy, { a: 'down', d: .05, dist: 160, hw: 1304 }),
    T(960, 185, 'PLUS TU REVIENS VITE', 100, PAL.coral, { a: 'down', w: 1304, dist: 160 }),
  ]);
  /* « Comme un coureur qui accélère en voyant la ligne. » */
  S(1308, SC, 'cream', [
    H, sol('cream'),
    E(1600, 800, O.rect(40, 100, PAL.coral, 8), { a: 'none', cut: false }),
    E(1620, 620, drapeau(270), { a: 'none', loop: 'swing', amp: 2, per: 1.2 }),
    P(960, 580, { ...CL1, x: -1150, dir: 1, k: [{ d: 0, x: -420, dur: .95 }, { w: 1312, x: 560, dur: .8 }, { w: 1315, d: .2, p: 'joie', act: 'saut', dir: .5 }] }),
    T(760, 205, 'COMME UN COUREUR', 110, PAL.navy, { a: 'down', d: .05, dist: 200, hw: 1312 }),
    T(760, 215, 'IL ACCÉLÈRE', 150, PAL.coral, { a: 'stamp', w: 1312, sfx: 'whoosh' }),
  ]);
  /* « Ces deux tampons ne sont pas un cadeau. » */
  S(1317, SC, 'green', [
    H, sol('green'),
    P(380, 640, { ...HERO, k: [{ d: 0, p: 'regarde', o: { sa: 6, bc: -.3, sl: -2 } }, { w: 1320, p: 'croise', act: 'non' }] }),
    E(980, 560, carteT(10, 0, { w: 560, label: 'CARTE B' }), { a: 'none' }),
    M(10, 0, 980, 560, 560, { a: 'none', loop: 'pulse', amp: .1, per: .7 }), M(10, 1, 980, 560, 560, { a: 'none', loop: 'pulse', amp: .1, per: .7 }),
    E(1570, 560, cadeau(300), { a: 'pop', d: .15, sfx: 'pop' }),
    E(1570, 560, O.cross({ w: 360, col: '#FFFFFF', sw: 44, draw: { w: 1321, sfx: 'buzz' } }), { a: 'none', w: 1321, cut: false }),
    T(1200, 215, 'PAS UN CADEAU', 140, '#FFFFFF', { a: 'down', w: 1320, dist: 200 }),
  ]);
  /* « C'est un élan qu'on te donne, pour que tu reviennes. » : elle le pousse, il part… et il revient vers la carte qu'elle agite */
  S(1325, SC, 'yellow', [
    H, sol('yellow'),
    E(1150, 470, svg(820, 820, 150, `<path d="M780,130 C600,-20 220,-20 40,130" fill="none" stroke="${PAL.coral}" stroke-width="20" stroke-linecap="round" ${draw({ w: 1332, d: .1, dur: .6 })}/><path d="M96,112 L40,130 L52,72" fill="none" stroke="${PAL.coral}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" ${draw({ w: 1332, d: .6, dur: .2 })}/>`), { a: 'none', cut: false }),
    P(360, 600, { ...CAISSIERE, tient: '-:carte', ctient: LIME, dir: .5, k: [{ d: 0, p: 'debout', dir: .5 }, { w: 1327, d: -.2, p: 'tend', o: { bc: .9, pen: 8 }, dir: .6 }, { w: 1329, p: 'fier', dir: .4 }, { w: 1332, p: 'leveG', o: { bc: 1, bo: .5 }, dir: .3 }] }),
    P(700, 600, { ...HERO, dir: -.5, k: [{ d: 0, p: 'debout', dir: -.5 }, { w: 1327, x: 760, dur: .75, dir: 1 }, { w: 1331, p: 'regardeG', o: { sl: 9 }, dir: -.5 }, { w: 1333, x: 110, dur: .7, dir: -1 }] }),
    T(1150, 215, 'UN ÉLAN', 170, PAL.coral, { a: 'stamp', w: 1327, d: -.3, sfx: 'whoosh', hw: 1331 }),
    T(1150, 215, 'POUR QUE TU REVIENNES', 100, PAL.navy, { a: 'down', w: 1331, dist: 200 }),
  ]);
  /* « Le repère : compte les achats qu'il te reste à faire. Pas les cases déjà remplies. » : il numérote les cases vides, de 1 à 8, et ne regarde plus les deux tampons */
  S(1335, SC, 'cream', [
    H, sol('cream'),
    P(230, 620, { ...HERO, k: [{ d: 0, p: 'regarde', o: { sl: 7 } }, { w: 1337, p: 'montre', o: { gx: 8, gy: -3 }, act: 'hoche' }, { w: 1342, p: 'leve', o: { gx: 6 } }, { w: 1345, p: 'croise', act: 'non' }, { w: 1348, p: 'fier', o: { bc: 1 } }] }),
    E(1010, 420, carteT(10, 2, { w: 760, label: 'CARTE B' }), { a: 'right', d: .05, dist: 900, sfx: 'whoosh' }),
    ...[...Array(8)].map((_, i) => M(10, i + 2, 1010, 420, 760, { a: 'pop', w: 1337, d: i * .16, ...(i % 2 ? {} : { sfx: 'tick' }) }, i + 1)),
    ...[0, 1].map(i => E(...cell(10, i, 1010, 420, 760), svg(110, 104, 104, `<circle cx="52" cy="52" r="54" fill="#FFFFFF" opacity=".78"/><path d="M22 22 L82 82 M82 22 L22 82" stroke="${PAL.navy}" stroke-width="12" stroke-linecap="round" opacity=".7"/>`), { a: 'pop', w: 1347, d: i * .12, cut: false, ...(i ? {} : { sfx: 'swish' }) })),
    E(1640, 360, Tx(cnt({ from: 0, to: 8, w: 1337, dur: 1.2 }), 320, PAL.coral), { a: 'pop', w: 1337 }),
    T(1640, 560, 'ACHATS', 100, PAL.navy, { a: 'up', w: 1339, dist: 160 }),
    repere("COMPTE LES ACHATS QU'IL RESTE", { w: 1338 }),
  ]);
}
