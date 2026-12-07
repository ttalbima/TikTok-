/* Vidéo 005 — « Avec un grand chariot, tu achètes plus. » — version jouée par des personnages (07/12/2026 ; plans précédents : plans-v5.js)
   Univers supermarché · structure « parcours d'un client » · fin en boucle.
   Plans calés sur les indices de mots de mots.json. Le fond suit le cycle de la palette. */
(function () {
  const { E, Tx, shot, PAL: P, TINT: T } = V;
  const svg = (w, vw, vh, inner) => `<svg width="${w}" height="${(w * vh) / vw}" viewBox="0 0 ${vw} ${vh}" style="overflow:visible">${inner}</svg>`;
  const cnt = o => `<span data-count='${JSON.stringify(o)}'></span>`;

  /* ----- objets propres à cette vidéo ----- */
  // chariot de supermarché générique
  O.cart = (o = {}) => {
    const { w = 600, fill = P.cream, ink = P.yellow } = o;
    let grid = '';
    for (let i = 1; i < 7; i++) grid += `<path d="M${90 + i * 67},70 L${150 + i * 50},330" stroke="${ink}" stroke-width="7" opacity=".45"/>`;
    grid += `<path d="M105,150 H542 M125,240 H520" stroke="${ink}" stroke-width="7" opacity=".45"/>`;
    return svg(w, 600, 520,
      `<path d="M10,30 H70 L92,74" fill="none" stroke="${ink}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
       <path d="M90,70 H560 L500,330 H150 Z" fill="${fill}"/>${grid}
       <path d="M150,330 L130,420 H480" fill="none" stroke="${ink}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>
       <circle cx="170" cy="470" r="40" fill="${ink}"/><circle cx="450" cy="470" r="40" fill="${ink}"/>
       <circle cx="170" cy="470" r="14" fill="${fill}"/><circle cx="450" cy="470" r="14" fill="${fill}"/>`);
  };
  O.milk = (o = {}) => {
    const { w = 160, fill = '#7A5CFF', ink = '#FFFFFF' } = o;
    return svg(w, 160, 270, `<path d="M0,70 L40,0 H120 L160,70 V270 H0 Z" fill="${fill}"/><path d="M0,70 H160" stroke="rgba(0,0,0,.2)" stroke-width="8"/>
      <rect x="0" y="130" width="160" height="80" fill="${ink}"/><circle cx="80" cy="170" r="24" fill="${fill}"/>`);
  };
  O.pasta = (o = {}) => {
    const { w = 220, fill = P.coral } = o;
    return svg(w, 220, 300, `<rect width="220" height="300" rx="16" fill="${fill}"/><rect x="0" y="0" width="220" height="56" rx="16" fill="rgba(0,0,0,.2)"/>
      <ellipse cx="110" cy="180" rx="70" ry="80" fill="${P.cream}"/>
      <g stroke="${T.yellow2}" stroke-width="12" stroke-linecap="round"><path d="M80,130 V230 M110,120 V240 M140,130 V230"/></g>`);
  };
  O.pack = (o = {}) => {
    const { w = 200, fill = P.yellow, band = P.navy } = o;
    return svg(w, 200, 240, `<rect width="200" height="240" rx="14" fill="${fill}"/><rect x="0" y="80" width="200" height="70" fill="${band}"/><circle cx="100" cy="115" r="20" fill="${fill}"/>`);
  };
  O.plate = (o = {}) => {
    const { w = 500, fill = P.cream, rim = T.cream2 } = o;
    return svg(w, 500, 500, `<circle cx="250" cy="250" r="250" fill="${fill}"/><circle cx="250" cy="250" r="165" fill="none" stroke="${rim}" stroke-width="14"/>`);
  };
  O.store = (o = {}) => {
    const { w = 600, fill = P.cream, ink = P.navy } = o;
    let aw = '';
    for (let i = 0; i < 8; i++) aw += `<path d="M${i * 75},110 h75 v70 a37.5,30 0 0 1 -75,0 Z" fill="${i % 2 ? P.cream : P.coral}"/>`;
    return svg(w, 600, 520,
      `<rect x="150" y="0" width="300" height="86" rx="12" fill="${ink}"/><text x="300" y="64" text-anchor="middle" font-size="58" fill="${fill}">MAGASIN</text>
       <rect x="30" y="110" width="540" height="410" fill="${fill}"/>${aw}
       <rect x="240" y="290" width="120" height="230" rx="8" fill="${ink}"/>
       <rect x="70" y="290" width="130" height="130" rx="8" fill="${ink}" opacity=".85"/><rect x="400" y="290" width="130" height="130" rx="8" fill="${ink}" opacity=".85"/>`);
  };
  O.shelf = (o = {}) => {
    const { w = 700, fill = P.cream, ink = P.navy } = o;
    const cols = [P.coral, P.yellow, T.green2, ink, P.coral, P.yellow];
    let s = '';
    for (let r = 0; r < 3; r++) {
      for (let i = 0; i < 6; i++) s += `<rect x="${44 + i * 104}" y="${50 + r * 240 + (i % 2) * 24}" width="84" height="${150 - (i % 2) * 24}" rx="10" fill="${cols[(i + r * 2) % 6]}"/>`;
      s += `<rect x="20" y="${200 + r * 240}" width="660" height="26" rx="8" fill="${ink}"/>`;
    }
    return svg(w, 700, 760, `<rect width="700" height="760" rx="20" fill="${fill}"/>${s}`);
  };
  O.ticket = (o = {}) => {
    const { w = 380, h = 900, fill = P.cream } = o;
    let l = '', z = `M0,0 H380 V${h - 20}`;
    for (let x = 380; x > 0; x -= 38) z += ` l-19,20 l-19,-20`;
    for (let y = 70; y < h - 80; y += 62) l += `<path d="M40,${y} H${(y / 62) % 3 < 1 ? 250 : 340}" />`;
    return `<svg width="${w}" height="${h * w / 380}" viewBox="0 0 380 ${h}" style="overflow:visible"><path d="${z} Z" fill="${fill}"/><g stroke="${P.navy}" stroke-width="12" stroke-linecap="round" opacity=".5">${l}</g></svg>`;
  };
  O.warn = (o = {}) => {
    const { w = 340 } = o;
    return svg(w, 340, 300, `<path d="M170,0 L340,300 H0 Z" fill="${P.yellow}" stroke="${P.navy}" stroke-width="22" stroke-linejoin="round"/><rect x="152" y="96" width="36" height="110" rx="14" fill="${P.navy}"/><circle cx="170" cy="250" r="22" fill="${P.navy}"/>`);
  };

  O.terminal = (o = {}) => {
    const { w = 400, fill = P.navy } = o;
    return svg(w, 400, 640,
      `<rect width="400" height="640" rx="44" fill="${fill}"/><rect x="40" y="46" width="320" height="210" rx="18" fill="${T.green2}"/>
       <g fill="${P.cream}">${[0, 1, 2, 3].map(r => [0, 1, 2].map(c => `<rect x="${56 + c * 104}" y="${300 + r * 78}" width="80" height="54" rx="12"/>`).join('')).join('')}</g>`);
  };

  /* ----- aides (mêmes que les vidéos 001, 008 et 009) ----- */
  V.style = 2;        // charte validée le 26/11/2026
  V.keywords = [6, 6, 12, 14, 15, 21, 26, 41, 54, 68, 70, 91, 97, 101, 108, 112, 116, 127, 136, 141, 147, 149, 153, 158, 167, 173, 177, 183, 195, 196, 201, 224, 230];
  const NAVY = '#2A1E8C', VIO = '#7A5CFF', LILAS = '#BDAEFF', BLANC = '#FFFFFF';
  const S = (w, scene, bg, html) => shot({ w, bg, scene, html });
  // personnage posé sur la ligne de sol `sol`, centré en xc (o.h = taille)
  const A = (xc, sol, o, an = {}) => E(xc, sol - o.h * .477, o.html ? o.html(o) : O.acteur(o), { a: 'none', cut: false, ...an });
  // coordonnées du personnage (cx, cy) → point de l'écran, et l'inverse (pour main: / mainG:)
  const pt = (xc, sol, h, cx, cy, xl = 0) => [xc + ((cx + xl) * h) / 700, sol + ((cy - 24) * h) / 700];
  const vers = (xc, sol, h, X, Y, xl = 0) => { const s = h / 700; return [Math.round((X - xc) / s - xl), Math.round((Y - (sol - 24 * s)) / s)]; };
  const sol = (y, bg, an = {}) => E(540, y, O.rect(1300, 14, bg === 'green' ? 'rgba(255,255,255,.28)' : 'rgba(42,30,140,.16)', 7), { a: 'none', cut: false, ...an });

  /* ----- les personnages (toujours les mêmes d'un plan à l'autre) ----- */
  const HERO = { peau: '#FFCFB8', haut: P.coral, bas: P.navy, cheveux: '#2A1E8C', coiffure: 'court' };            // le client, « tu »
  const CH1 = { peau: '#C68B6A', haut: '#5B3BF5', bas: P.navy, cheveux: '#1B1260', coiffure: 'chignon', blouse: true };   // les chercheurs
  const CH2 = { peau: '#FFCFB8', haut: P.coral, bas: P.navy, cheveux: '#7A5CFF', coiffure: 'court', blouse: true };
  const ET1 = { peau: '#8D5A44', haut: '#5B3BF5', bas: '#1B1260', cheveux: '#1B1260', coiffure: 'boucle' };       // les clients de l'étude
  const ET2 = { peau: '#C68B6A', haut: '#7A5CFF', bas: '#1B1260', cheveux: '#1B1260', coiffure: 'long' };

  /* ----- le chariot, dessiné dans les coordonnées du personnage (origine = ses pieds, poignée en (94…134, -302)) ----- */
  const CX0 = 150, CTOP = -292;
  // articles : [largeur, hauteur, dessin] à l'échelle s
  const ART = {
    pain: (s = 1) => [110 * s, 71.7 * s, O.bread({ w: 110 * s })],
    lait: (s = 1) => [50 * s, 84.4 * s, O.milk({ w: 50 * s })],
    pates: (s = 1) => [62 * s, 84.5 * s, O.pasta({ w: 62 * s })],
    pack: (s = 1) => [66 * s, 79.2 * s, O.pack({ w: 66 * s, fill: P.yellow, band: P.coral })],
    pack2: (s = 1) => [66 * s, 79.2 * s, O.pack({ w: 66 * s, fill: P.green, band: BLANC })],
    pack3: (s = 1) => [66 * s, 79.2 * s, O.pack({ w: 66 * s, fill: VIO, band: P.yellow })],
  };
  const TROIS = [['pain', 6], ['lait', 128], ['pates', 190]];                       // tes trois articles, au fond
  const QUATRE = [...TROIS, ['pack', 248]];
  const CINQ = [...QUATRE, ['pack3', 30, 76]];
  const PLEIN = [...CINQ, ['pack2', 110, 86], ['pack', 186, 86], ['lait', 60, 160], ['pack3', 150, 168], ['pack2', 222, 166], ['pates', 236, 86]];
  const chariot = (c = {}) => {
    const { W = 330, H = 190, items = [], vide = false } = c, x1 = CX0 + W, yb = CTOP + H;
    let fils = '';
    const n = Math.round(W / 55);
    for (let i = 1; i < n; i++) { const f = i / n; fils += `<path d="M${CX0 + W * f} ${CTOP} L${CX0 + 22 + (W - 50) * f} ${yb}"/>`; }
    for (let j = 1; j < 3; j++) { const f = j / 3; fils += `<path d="M${CX0 + 22 * f} ${CTOP + H * f} H${x1 - 28 * f}"/>`; }
    const dedans = items.map(([kind, fx, lift = 0]) => { const [, h, html] = ART[kind](); return `<g transform="translate(${CX0 + 26 + fx} ${yb - 5 - h - lift})">${html}</g>`; }).join('');
    const panier = `M${CX0} ${CTOP} H${x1} L${x1 - 28} ${yb} H${CX0 + 22} Z`;
    return `<g><path d="${panier}" fill="rgba(42,30,140,.10)"/>${dedans}
      <g stroke="${NAVY}" stroke-width="5" opacity=".42" fill="none">${fils}</g>
      <path d="${panier}" fill="none" stroke="${NAVY}" stroke-width="11" stroke-linejoin="round"/>
      <path d="M${CX0 + 22} ${yb} L${CX0 + 16} -58 H${x1 - 44}" fill="none" stroke="${NAVY}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M132 -302 L${CX0} ${CTOP}" stroke="${NAVY}" stroke-width="11" stroke-linecap="round"/>
      <path d="M94 -302 H134" stroke="${P.coral}" stroke-width="18" stroke-linecap="round"/>
      <circle cx="${CX0 + 36}" cy="-28" r="26" fill="${NAVY}"/><circle cx="${CX0 + 36}" cy="-28" r="9" fill="${BLANC}"/>
      <circle cx="${x1 - 62}" cy="-28" r="26" fill="${NAVY}"/><circle cx="${x1 - 62}" cy="-28" r="9" fill="${BLANC}"/></g>`;
  };
  // un bras fixe, de l'épaule jusqu'à la poignée (pour le personnage qui pousse)
  const brasFixe = (sx, sy, tx, ty, cote, man, peau) => {
    const B1 = 92, B2 = 88, dx = tx - sx, dy = ty - sy, d = Math.min(Math.hypot(dx, dy), B1 + B2 - 1);
    const a = Math.acos((B1 * B1 + d * d - B2 * B2) / (2 * B1 * d)), th1 = Math.atan2(dx, dy) - a * cote;
    const ex = sx + B1 * Math.sin(th1), ey = sy + B1 * Math.cos(th1), th2 = Math.atan2(tx - ex, ty - ey);
    const q = l => `${(ex + l * Math.sin(th2)).toFixed(1)} ${(ey + l * Math.cos(th2)).toFixed(1)}`, m = q(B2 + 12).split(' ');
    return `<path d="M${sx} ${sy} L${ex.toFixed(1)} ${ey.toFixed(1)} L${q(B2 - 22)}" stroke="${man}" stroke-width="40" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M${q(B2 - 20)} L${q(B2)}" stroke="${peau}" stroke-width="34" stroke-linecap="round" fill="none"/><circle cx="${m[0]}" cy="${m[1]}" r="23" fill="${peau}"/>`;
  };
  // POUSSE : le personnage pousse le chariot, les deux mains sur la poignée ; le chariot est dans son groupe, il avance avec sa marche.
  // (les bras animés sont masqués : la marche les ferait se balancer et lâcher la poignée)
  const POUSSE = (c = {}) => o => O.acteur(o)
    .replace(/(<path class="[bp][GD]" d="")/g, '$1 style="display:none"')
    .replace(/<g class="m([GD])">/g, '<g class="m$1" style="display:none">')
    .replace('<g class="tout">', '<g class="tout">' + chariot(c) + brasFixe(-56, -386, 96, -310, -1, o.blouse ? '#F7F5FF' : o.haut, o.peau))
    .replace(/<\/g>\s*<\/g>\s*<\/svg>\s*$/, '</g>' + brasFixe(56, -386, 116, -310, 1, o.blouse ? '#F7F5FF' : o.haut, o.peau) + '</g></svg>');
  // AVEC : le chariot est devant lui, ses bras restent libres (main: [114, -304] pour tenir la poignée)
  const AVEC = (c = {}) => o => O.acteur(o).replace('<g class="tout">', '<g class="tout">' + chariot(c));
  const POIGNEE = [112, -306];
  // centre d'un article posé dans le panier du chariot d'un personnage (xc, sol, h), à fx du bord, soulevé de lift
  const auFond = (xc, sol, h, kind, fx, lift = 0, xl = 0, H = 190) => { const [w, hh] = ART[kind](1); return pt(xc, sol, h, CX0 + 26 + fx + w / 2, CTOP + H - 5 - lift - hh / 2, xl); };
  // chariot seul (sans personnage) : son origine « personnage » est posée à l'écran en (X0, sol), à l'échelle k
  const chariotSeul = (k, c = {}) => { const W = c.W || 330; return `<svg width="${(W + 100) * k}" height="${318 * k}" viewBox="84 -316 ${W + 100} 318" style="overflow:visible">${chariot(c)}</svg>`; };
  const cartE = (X0, sol, k, c = {}, an = {}) => E(X0 + (84 + ((c.W || 330) + 100) / 2) * k, sol + (-157 - 24) * k, chariotSeul(k, c), { a: 'none', ...an });
  const ptC = (X0, sol, k, cx, cy) => [X0 + cx * k, sol + (cy - 24) * k];

  /* ----- décors ----- */
  const comptoir = (x, y, w = 300) => E(x, y, O.rect(w, 330, P.navy, 28), { a: 'none' });
  const table = w => svg(w, w, 220, `<rect width="${w}" height="220" rx="18" fill="${VIO}"/><rect width="${w}" height="38" rx="16" fill="${LILAS}"/>`);
  // assiette vue de trois quarts, et sa portion
  const assiette = w => svg(w, 400, 110, `<ellipse cx="200" cy="62" rx="200" ry="48" fill="rgba(20,10,60,.16)"/><ellipse cx="200" cy="52" rx="200" ry="48" fill="${BLANC}"/><ellipse cx="200" cy="50" rx="132" ry="29" fill="none" stroke="#DCD6F5" stroke-width="7"/>`);
  const portion = w => svg(w, 200, 110, `<path d="M4 104 Q0 30 62 34 Q84 -4 124 22 Q196 22 196 104 Q100 124 4 104 Z" fill="${T.yellow2}"/><circle cx="70" cy="62" r="13" fill="${P.coral}"/><circle cx="128" cy="52" r="11" fill="${P.coral}"/><circle cx="104" cy="84" r="10" fill="${BLANC}" opacity=".8"/>`);
  // gondole de rayon : trois tablettes, boîtes sans marque
  const rayon = (w, cols, fond) => {
    let s = `<rect width="${w}" height="560" rx="18" fill="${fond}"/>`;
    for (let r = 0; r < 3; r++) {
      for (let i = 0; i * 92 + 30 < w - 70; i++) { const hh = 96 + ((i * 7 + r * 5) % 4) * 14; s += `<rect x="${30 + i * 92}" y="${(r + 1) * 180 - 26 - hh}" width="70" height="${hh}" rx="9" fill="${cols[(i + r * 2) % cols.length]}"/>`; }
      s += `<rect x="0" y="${(r + 1) * 180 - 26}" width="${w}" height="22" rx="8" fill="${NAVY}" opacity=".5"/>`;
    }
    return `<svg width="${w}" height="560" viewBox="0 0 ${w} 560" style="overflow:visible">${s}</svg>`;
  };
  const RAY_Y = ['#7A5CFF', P.green, BLANC, '#35D6B6'], RAY_G = ['#7A5CFF', LILAS, P.yellow, BLANC];
  const coeur = w => svg(w, 200, 180, `<path d="M100 176 C-30 90 0 0 56 0 C82 0 96 18 100 34 C104 18 118 0 144 0 C200 0 230 90 100 176 Z" fill="${P.coral}"/>`);
  // la place qui reste : zone en pointillés
  const zone = (w, h, col) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="overflow:visible"><rect x="5" y="5" width="${w - 10}" height="${h - 10}" rx="18" fill="${col}" fill-opacity=".22" stroke="${col}" stroke-width="10" stroke-dasharray="26 16" stroke-linecap="round"/></svg>`;
  // double flèche (la taille du chariot)
  const mesure = (w, col, draw) => svg(w, 700, 60, `<path d="M30 30 H670 M70 6 L26 30 L70 54 M630 6 L674 30 L630 54" fill="none" stroke="${col}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" data-draw='${JSON.stringify(draw)}'/>`);
  // tableau sur chevalet (le congrès)
  const tableau = w => svg(w, 520, 800,
    `<path d="M120 420 L60 800 M400 420 L460 800" stroke="${NAVY}" stroke-width="18" stroke-linecap="round"/>
     <rect width="520" height="440" rx="26" fill="${BLANC}"/><rect x="7" y="7" width="506" height="426" rx="21" fill="none" stroke="${NAVY}" stroke-width="14"/>
     <path d="M70 350 L180 270 L280 300 L440 110" fill="none" stroke="${P.coral}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" data-draw='{"w":156,"dur":0.5}'/>`);
  // pile d'études
  const pileE = n => svg(260, 260, 40 + n * 16, Array.from({ length: n }, (_, i) => `<g transform="translate(${(i * 37) % 22 - 8} ${(n - 1 - i) * 16})"><rect x="14" width="232" height="34" rx="6" fill="${i % 2 ? '#DCD6F5' : BLANC}"/><path d="M40 17 H190" stroke="${NAVY}" stroke-width="5" stroke-linecap="round" opacity=".45"/></g>`).join(''));
  const feuilleE = w => svg(w, 232, 34, `<rect width="232" height="34" rx="6" fill="${BLANC}"/><path d="M26 17 H176" stroke="${NAVY}" stroke-width="5" stroke-linecap="round" opacity=".45"/>`);
  const SOL = 1150;

  /* ===== SCÈNE 1 — ACCROCHE : « Avec un grand chariot, tu achètes plus. » =====
     Il est déjà là, les mains sur la poignée ; il pousse son grand chariot, les articles pleuvent dedans, il n'en revient pas. */
  S(0, 1, 'green', [
    sol(SOL, 'green', { sfx: 'whoosh' }),
    A(300, SOL, { ...HERO, h: 680, html: POUSSE(), x: -150, dir: 1, k: [
      { d: 0, x: 0, dur: .72, o: { pen: 2, bc: .7 } },
      { w: 4, d: .1, o: { eo: 1.4, sl: 12, bo: .8, bc: .1, gx: 8, gy: 6 } },
      { w: 6, d: .2, o: { eo: 1.25, sl: 10, bo: .4, bc: -.3, gx: 0, gy: 0 }, dir: 0 }] }),
    ...[['pack', 20, 0], ['pack3', 100, 0], ['lait', 185, 0], ['pack2', 234, 0], ['pates', 60, 84], ['pack', 150, 86]].map(([kind, fx, lift], i) => {
      const [x, y] = auFond(300, SOL, 680, kind, fx, lift);
      return E(x, y, ART[kind](680 / 700)[2], { a: 'drop', w: 4, d: i * .13, dur: .45, sfx: i % 2 ? undefined : 'thud' });
    }),
    E(540, 330, Tx('GRAND CHARIOT', 150), { a: 'stamp', w: 2, sfx: 'rise' }),
    E(540, 1270, Tx('TU ACHÈTES PLUS', 130, 'var(--a1)'), { a: 'up', w: 4, dist: 200, sfx: 'stamp' }),
  ]);

  /* ===== SCÈNE 2 — RETAINER ===== */
  /* « Même magasin, mêmes prix, mêmes envies. » : il montre le magasin, l'étiquette, puis la main sur le cœur */
  S(7, 2, 'yellow', [
    sol(SOL, 'yellow'),
    E(750, SOL - 235, O.store({ w: 540, fill: P.navy, ink: P.cream }), { a: 'pop', sfx: 'pop' }),
    E(760, 470, O.tag('PRIX', { w: 340, fs: 130, fill: P.coral, ink: BLANC }), { a: 'drop', w: 9, rot: -5, sfx: 'thud' }),
    A(250, SOL, { ...HERO, h: 640, k: [
      { d: 0, p: 'montre', o: { gy: 2 }, act: 'hoche' }, { w: 9, d: .1, p: 'montre', o: { aD: 128, fD: 20, gy: -6, gx: 7, sl: 8 } },
      { w: 11, d: .1, o: { aD: 30, fD: -128, aG: 12, fG: 8, eo: .55, bc: 1, bo: .3, tete: 6, gx: 0, gy: 0, sl: 4, pen: 0 }, dir: 0 }] }),
    E(250, 440, coeur(130), { a: 'pop', w: 11, d: .15, sfx: 'pop', loop: 'pulse', amp: .08, per: .5 }),
    E(540, 1270, Tx('MÊMES PRIX, MÊMES ENVIES', 84, 'var(--a1)'), { a: 'up', w: 9, dist: 200 }),
  ]);
  /* « Et ton assiette te fait exactement le même coup. Suis-moi. » : à table, la portion paraît petite, il se ressert ; puis il te fait signe */
  S(13, 2, 'green', [
    sol(SOL, 'green'),
    A(400, SOL, { ...HERO, h: 680, k: [
      { d: 0, p: 'penche', o: { gy: 7, gx: 6, bc: -.2 } }, { w: 15, d: .1, p: 'hausse', o: { gy: 6, gx: 6 } },
      { w: 17, d: .05, main: vers(400, SOL, 680, 585, 800), act: 'tap', o: { gy: 7, gx: 7, bc: .8, pen: 4, aG: 9, fG: 7, tete: 4, sl: 0, sa: 0, sh: 0 } },
      { w: 19, d: .1, p: 'surpris', o: { gy: 6, gx: 6 } }, { w: 22, p: 'montre', o: { bc: .9, bo: .4, aD: 110, fD: 40 }, act: 'hoche', dir: .8 }] }),
    E(540, 1040, table(820), { a: 'none' }),
    E(640, 912, assiette(460), { a: 'left', sfx: 'swish', m: [{ w: 15, s: 1.08, dur: .2 }, { w: 15, d: .22, s: 1, dur: .25 }] }),
    E(640, 884, portion(110), { a: 'left', org: '50% 100%', m: [{ w: 17, d: .3, s: 2.5, dur: .3, sfx: 'pop' }] }),
    E(540, 330, Tx('LE MÊME COUP', 150, 'var(--a1)'), { a: 'stamp', w: 19, sfx: 'stamp' }),
  ]);

  /* ===== SCÈNE 3 — L'ENTRÉE ===== */
  /* « Tu entres pour trois courses. » : il marche vers le magasin, sa liste à la main */
  S(23, 3, 'yellow', [
    sol(SOL, 'yellow', { sfx: 'whoosh' }),
    E(740, SOL - 250, O.store({ w: 580, fill: P.navy, ink: P.cream }), { a: 'none' }),
    A(300, SOL, { ...HERO, h: 640, tient: 'feuille', x: -360, dir: 1, k: [
      { d: 0, x: 0, dur: .75, dir: .6 }, { w: 26, d: -.1, o: { aD: 62, fD: -84, gx: 5, gy: 4, bc: .8, tete: 5 } }] }),
    E(540, 330, Tx('3 COURSES', 190, 'var(--a1)'), { a: 'stamp', w: 26, sfx: 'stamp' }),
  ]);
  /* « Du pain, du lait, des pâtes. » : gros plan, il lit sa liste ; chaque article apparaît quand il le dit */
  S(28, 3, 'green', [
    A(250, 1430, { ...HERO, h: 920, tient: 'feuille', k: [
      { d: 0, o: { aD: 34, fD: -116, gy: 7, gx: 4, bc: .4, tete: 5 } }, { w: 29, act: 'hoche' }, { w: 31, act: 'hoche' },
      { w: 33, d: -.25, o: { aD: 34, fD: -116, gy: 0, gx: 8, bc: .9, bo: .3, tete: 0, sl: 6 }, act: 'hoche' }] }),
    E(600, 420, O.bread({ w: 250 }), { a: 'pop', w: 29, d: -.12, sfx: 'pop' }),
    E(830, 420, Tx('PAIN', 104), { a: 'left', w: 29, dist: 200 }),
    E(600, 720, O.milk({ w: 124 }), { a: 'pop', w: 31, d: -.12, sfx: 'pop' }),
    E(830, 720, Tx('LAIT', 104), { a: 'left', w: 31, dist: 200 }),
    E(600, 1030, O.pasta({ w: 160 }), { a: 'pop', w: 33, d: -.33, sfx: 'pop' }),
    E(830, 1030, Tx('PÂTES', 96), { a: 'left', w: 33, d: -.25, dist: 200 }),
  ]);
  /* « À l'entrée, tu attrapes un chariot. Un grand. » : il va jusqu'à la file de chariots et prend la poignée à deux mains */
  S(34, 3, 'cream', [
    sol(SOL, 'cream'),
    cartE(250 + 150, SOL, 640 / 700), cartE(250 + 75, SOL, 640 / 700),
    cartE(250, SOL, 640 / 700, {}, { m: [{ w: 37, dx: -22, r: -3, dur: .14, sfx: 'click' }, { w: 37, d: .16, dx: 0, r: 0, dur: .22 }] }),
    A(250, SOL, { ...HERO, h: 640, x: -360, dir: 1, k: [
      { d: 0, x: 0, dur: .62, dir: .6 }, { w: 37, d: -.12, main: POIGNEE, mainG: [96, -306], o: { pen: 4, gx: 7, gy: 4, bc: .8 } },
      { w: 40, o: { eo: 1.35, sl: 11, bo: .5, bc: .3, gx: 8, gy: 2, pen: 0 } }, { w: 41, d: .25, o: { eo: 1.1, bo: 0, bc: .9, gx: 0, gy: 0 }, dir: 0, act: 'hoche' }] }),
    E(500, 760, mesure(330, P.coral, { w: 40, dur: .35 }), { a: 'none' }),
    E(540, 330, Tx("À L'ENTRÉE", 170), { a: 'down', d: .05 }),
    E(540, 1270, Tx('UN GRAND', 130, 'var(--a1)'), { a: 'stamp', w: 40, sfx: 'stamp' }),
  ]);
  /* « Tu ne le sais pas encore, » : gros plan, il hausse les épaules, sans se douter de rien */
  S(42, 3, 'yellow', [
    A(540, 1560, { ...HERO, h: 1080, k: [{ d: 0, p: 'hausse', o: { bc: .5, gx: 0 } }, { w: 45, p: 'hausse', o: { bc: .7, tete: -8, gx: 5, sl: 12 }, act: 'non' }] }),
    E(540, 330, Tx('TU NE LE SAIS PAS ENCORE', 84), { a: 'down', d: .08, sfx: 'pop' }),
  ]);
  /* « mais c'est là que tout se joue. » : il pousse le chariot dans le magasin ; la flèche tombe sur le chariot, il le regarde, puis te regarde */
  S(48, 3, 'green', [
    sol(SOL, 'green'),
    A(270, SOL, { ...HERO, h: 660, html: POUSSE(), x: -250, dir: 1, k: [
      { d: 0, x: 0, dur: .5, o: { pen: 2, bc: .7 } }, { w: 50, d: .1, o: { gx: 8, gy: 6, sl: 9, bc: .1, eo: 1.2 } },
      { w: 52, d: .15, o: { gx: 0, gy: 0, eo: 1.3, bc: -.2, bo: .3, sl: 10 }, dir: 0 }] }),
    E(570, 650, O.arrow({ w: 210, fill: P.coral }), { a: 'down', w: 50, rot: 90, sfx: 'pop', loop: 'float', amp: 14, per: .6 }),
    E(540, 330, Tx("C'EST LÀ", 200, 'var(--a1)'), { a: 'stamp', w: 50, d: -.1, sfx: 'stamp' }),
    E(540, 1270, Tx('TOUT SE JOUE', 130), { a: 'up', w: 52, dist: 200 }),
  ]);

  /* ===== SCÈNE 4 — LE CHARIOT VIDE ===== */
  /* « Tu poses tes trois articles au fond. » : un par un, de sa main jusqu'au fond du panier */
  S(55, 4, 'cream', (() => {
    const [X, H] = [250, 660], s = H / 700, main = pt(X, SOL, H, 226, -452);
    const pose = (kind, fx, w, d) => { const [x, y] = auFond(X, SOL, H, kind, fx); return E(main[0], main[1], ART[kind](s)[2], { a: 'pop', dur: .16, w, d: d - .16, m: [{ w, d: d + .06, dx: x - main[0], dy: y - main[1], dur: .26, e: 'inOut', sfx: 'thud', so: .24 }] }); };
    return [
      sol(SOL, 'cream', { sfx: 'whoosh' }),
      A(X, SOL, { ...HERO, h: H, html: AVEC(), dir: .6, k: [
        { d: 0, mainG: [96, -306], o: { gx: 7, gy: 5, bc: .6 } },
        { w: 56, d: -.16, main: [216, -404], act: 'tap', o: { gx: 7, gy: 5, bc: .7, pen: 5 } }, { w: 58, d: -.16, main: [216, -404], act: 'tap', o: { gy: 6 } },
        { w: 59, d: -.04, main: [216, -404], act: 'tap', o: { gy: 5 } }, { w: 60, d: .2, main: [150, -330], o: { gx: 0, gy: 0, bc: .9, pen: 0 }, dir: 0 }] }),
      pose('pain', 6, 56, 0), pose('lait', 128, 58, 0), pose('pates', 190, 59, .12),
      E(540, 330, Tx('3 ARTICLES', 170), { a: 'down', w: 57, sfx: 'pop' }),
      E(540, 1270, Tx('AU FOND', 130, 'var(--a1)'), { a: 'stamp', w: 60, sfx: 'stamp' }),
    ];
  })());
  /* « Et là, ton chariot a l'air vide. » : il se penche au-dessus du panier, immense, et cherche ses courses */
  S(62, 4, 'yellow', [
    sol(SOL, 'yellow'),
    cartE(290, SOL, 1.3, { items: TROIS }, { a: 'right', dist: 500, sfx: 'swish' }),
    A(190, SOL, { ...HERO, h: 640, dir: 1, k: [
      { d: 0, p: 'penche', o: { gy: 6, sl: 8 } }, { w: 64, d: .05, p: 'penche', o: { gy: 7, pen: 17, sl: 11, eo: 1.3, bo: .4, bc: -.2 } },
      { w: 66, d: .1, p: 'hausse', o: { gx: 6, gy: 6, bc: -.5 }, dir: .5 }] }),
    E(540, 1270, Tx("A L'AIR VIDE", 130, 'var(--a1)'), { a: 'stamp', w: 66, sfx: 'stamp' }),
  ]);
  /* « Presque triste. » : gros plan, sa mine tombe ; le chariot pique du nez */
  S(69, 4, 'cream', [
    A(310, 1540, { ...HERO, h: 1040, k: [{ d: 0, p: 'regarde', o: { gy: 6, bc: -.3, sl: 8 } }, { w: 70, p: 'decu', o: { gx: 5 } }] }),
    cartE(520, 1000, 1.0, { items: TROIS }, { a: 'right', dist: 300, org: '30% 100%', m: [{ w: 70, r: 9, dur: .45, e: 'outBounce', sfx: 'fall' }] }),
    E(540, 330, Tx('PRESQUE TRISTE', 130, 'var(--a1)'), { a: 'down', d: .05, sfx: 'stamp' }),
  ]);
  /* « Tu te dis que tu n'as presque rien pris. » : il réfléchit devant son chariot, hausse les épaules, fait non */
  S(71, 4, 'green', [
    sol(SOL, 'green'),
    A(250, SOL, { ...HERO, h: 660, html: AVEC({ items: TROIS }), dir: .5, k: [
      { d: 0, p: 'pense', o: { gx: 7, gy: 5 } }, { w: 76, p: 'hausse', o: { bc: .4, gx: 0 }, dir: 0 }, { w: 78, d: .1, p: 'croise', o: { bc: .7 }, act: 'non' }] }),
    E(700, 440, O.bubble({ w: 500, fill: BLANC }), { a: 'pop', w: 73, sfx: 'pop' }),
    E(700, 402, Tx('PRESQUE RIEN', 78, P.navy), { a: 'pop', w: 73, d: .08, cut: false }),
  ]);
  /* « Une explication avancée. » : la chercheuse lève le doigt, l'idée s'allume ; il écoute */
  S(80, 4, 'yellow', [
    sol(SOL, 'yellow'),
    A(260, SOL, { ...CH1, h: 620, dir: .4, k: [{ d: 0, p: 'pense', o: { gx: 4 } }, { w: 81, p: 'leve', o: { bc: 1, bo: .5, gx: 5 }, dir: .4 }] }),
    A(820, SOL, { ...HERO, h: 620, dir: -.5, k: [{ d: 0, p: 'croise', o: { gx: -6 } }, { w: 81, d: .25, p: 'surpris', o: { gx: -7, gy: -5, pen: 0 } }, { w: 82, d: .2, p: 'pense', o: { gx: -6, gy: -5, tete: -8 }, act: 'hoche' }] }),
    E(540, 470, O.bulb({ w: 190, ink: P.navy }), { a: 'pop', w: 81, sfx: 'pop', loop: 'pulse', amp: .05, per: .6 }),
    E(540, 1270, Tx('UNE EXPLICATION', 130, 'var(--a1)'), { a: 'up', d: .15, dist: 200 }),
  ]);
  /* « Tu ne comptes pas ce que tu as pris. » : bras croisés, il fait non ; ses trois articles sont barrés */
  S(83, 4, 'cream', (() => {
    const [X, H] = [250, 660], c = pt(X, SOL, H, 300, -150);
    return [
      sol(SOL, 'cream'),
      A(X, SOL, { ...HERO, h: H, html: AVEC({ items: TROIS }), dir: .5, k: [
        { d: 0, p: 'regarde', o: { gy: 6 } }, { w: 85, p: 'croise', o: { gx: 0, bc: -.1 }, dir: 0, act: 'non' }, { w: 89, d: .1, p: 'hausse', o: { bc: .3 } }] }),
      E(c[0], c[1], O.cross({ w: 250, sw: 46, draw: { w: 86, sfx: 'buzz' } }), { a: 'none', w: 85 }),
      E(540, 1270, Tx('TU NE COMPTES PAS', 112, 'var(--a1)'), { a: 'up', d: .1, dist: 200, sfx: 'pop' }),
    ];
  })());
  /* « Tu regardes la place qui reste. » : gros plan, ses yeux vont vers le vide du panier, qui s'allume */
  S(92, 4, 'green', [
    cartE(300, 1190, 1.3, { items: TROIS }, { a: 'right', dist: 500, sfx: 'swish' }),
    A(190, 1560, { ...HERO, h: 1040, dir: .8, k: [{ d: 0, p: 'regarde', o: { gy: 2 } }, { w: 93, p: 'penche', o: { gy: 3, sl: 10, eo: 1.3 } }, { w: 96, d: .15, p: 'regarde', o: { gy: 3, bc: .9, bo: .4, eo: 1.2 } }] }),
    E(712, 852, zone(400, 130, P.yellow), { a: 'pop', w: 94, sfx: 'pop', loop: 'pulse', amp: .05, per: .6 }),
    E(540, 330, Tx('LA PLACE QUI RESTE', 105, 'var(--a1)'), { a: 'stamp', w: 94, d: .1, sfx: 'stamp' }),
  ]);

  /* ===== SCÈNE 5 — LES RAYONS, LA CAISSE ===== */
  /* « Rayon suivant, une promo. » : il pousse, le rayon défile ; l'étiquette tombe, ses yeux s'allument */
  S(98, 5, 'yellow', [
    sol(SOL, 'yellow'),
    E(960, SOL - 290, rayon(1500, RAY_Y, 'rgba(255,255,255,.5)'), { a: 'none', sfx: 'whoosh', m: [{ d: 0, dx: -430, dur: .9, e: 'inOut' }] }),
    A(240, SOL, { ...HERO, h: 640, html: POUSSE({ items: TROIS }), x: -150, dir: 1, k: [
      { d: 0, x: 40, dur: .9, o: { pen: 2, bc: .6 } }, { w: 100, d: .05, o: { eo: 1.4, bc: 1, bo: .6, sl: 11, gx: 8, gy: -7, pen: 0 } }] }),
    E(770, 520, O.tag('PROMO', { w: 350, fs: 120, fill: P.coral, ink: BLANC }), { a: 'drop', w: 100, rot: -5, sfx: 'thud' }),
    E(480, 330, Tx('RAYON SUIVANT', 120), { a: 'down', d: .1 }),
  ]);
  /* « Il y a de la place. Hop ! » : le paquet en main, il regarde le vide du panier… et le lâche dedans */
  S(102, 5, 'cream', (() => {
    const [X, H] = [250, 660], s = H / 700, m0 = pt(X, SOL, H, 200, -520), cible = auFond(X, SOL, H, 'pack', 248), z = pt(X, SOL, H, 365, -205);
    return [
      sol(SOL, 'cream'),
      A(X, SOL, { ...HERO, h: H, html: AVEC({ items: TROIS }), dir: .6, k: [
        { d: 0, main: [196, -462], mainG: [96, -306], o: { gx: 7, gy: 6, bc: .2, sl: 6 } }, { w: 104, o: { gx: 7, gy: 6, bc: .9, eo: 1.2 }, act: 'hoche' },
        { w: 108, d: -.08, main: [222, -396], act: 'tap', o: { bc: 1, bo: .6, gy: 6 } }, { w: 108, d: .4, main: [150, -330], o: { gx: 0, gy: 0, bc: 1, bo: .5 }, dir: 0 }] }),
      E(z[0], z[1], zone(150 * s, 160 * s, P.coral), { a: 'pop', w: 103, loop: 'pulse', amp: .06, per: .5, hw: 108, hd: .2 }),
      E(m0[0], m0[1], ART.pack(s * 1.15)[2], { a: 'none', m: [{ w: 108, dx: cible[0] - m0[0], dy: cible[1] - m0[1], s: .87, r: 20, dur: .28, e: 'inOut', sfx: 'thud', so: .26 }, { w: 108, d: .3, r: 0, dur: .15 }] }),
      E(540, 1270, Tx('IL Y A DE LA PLACE', 105, 'var(--a1)'), { a: 'stamp', w: 104, sfx: 'stamp' }),
    ];
  })());
  /* « Encore un rayon. Hop ! » : il repart, un autre rayon défile ; un paquet saute de la tablette dans le chariot */
  S(109, 5, 'green', (() => {
    const [X, H] = [230, 740], s = H / 700, cible = auFond(X, SOL, H, 'pack3', 30, 76), p0 = [900, 688];
    return [
      sol(SOL, 'green'),
      E(1000, SOL - 290, rayon(1500, RAY_G, 'rgba(255,255,255,.22)'), { a: 'none', sfx: 'whoosh', m: [{ d: 0, dx: -400, dur: .9, e: 'inOut' }] }),
      A(X, SOL, { ...HERO, h: H, html: POUSSE({ items: QUATRE }), x: -170, dir: 1, k: [
        { d: 0, x: 0, dur: .9, o: { pen: 2, bc: .7 } }, { w: 111, d: .2, o: { gx: 8, gy: -4, eo: 1.3, bc: 1, sl: 9, pen: 0 } }, { w: 112, d: .12, o: { gx: 8, gy: 6, bc: 1, bo: .7, eo: 1.2 } }] }),
      E(p0[0], p0[1], ART.pack3(s * 1.3)[2], { a: 'none', m: [{ d: 0, dx: -400, dur: .9, e: 'inOut' }, { w: 112, dx: cible[0] - p0[0], dy: cible[1] - p0[1], s: .77, r: -360, dur: .34, e: 'inOut', sfx: 'thud', so: .3 }] }),
      E(540, 330, Tx('ENCORE UN RAYON', 120, 'var(--a1)'), { a: 'down', d: .1 }),
    ];
  })());
  /* « Arrivé à la caisse, » : il arrive avec son chariot plein devant le terminal */
  S(113, 5, 'yellow', [
    sol(SOL, 'yellow'),
    comptoir(900, 985, 260),
    E(900, 700, O.terminal({ w: 150 }), { a: 'none', m: [{ w: 116, r: 4, dur: .1, sfx: 'kaching' }, { w: 116, d: .12, r: 0, dur: .25 }] }),
    A(200, SOL, { ...HERO, h: 620, html: POUSSE({ items: PLEIN }), x: -330, dir: 1, k: [{ d: 0, x: 0, dur: .62, o: { pen: 2, bc: .6 } }, { d: .66, o: { gx: 8, gy: -3, bc: .2, sl: 6, pen: 0 } }] }),
    E(480, 330, Tx('LA CAISSE', 170, 'var(--a1)'), { a: 'down', d: .05, sfx: 'pop' }),
  ]);
  /* « tes trois courses sont devenues » : sur le tapis, la pile monte ; il ouvre de grands yeux */
  S(117, 5, 'cream', (() => {
    const pile = [['pack', 440, 900], ['lait', 545, 900], ['pates', 640, 900], ['pack2', 742, 900], ['pain', 868, 900],
      ['pain', 500, 782], ['pack3', 625, 774], ['lait', 720, 774], ['pates', 815, 774], ['pack2', 590, 656], ['pack', 700, 648], ['pack3', 760, 648], ['lait', 660, 530]];
    return [
      A(190, SOL, { ...HERO, h: 640, dir: .7, k: [{ d: 0, p: 'regarde', o: { gy: 2 } }, { d: .45, p: 'surpris', o: { gx: 8, gy: -4 }, act: 'sursaut' }] }),
      E(620, 1030, O.rect(1000, 260, P.navy, 24), { a: 'none' }), E(620, 918, O.rect(1000, 36, VIO, 16), { a: 'none' }),
      ...pile.map(([kind, x, yb], i) => { const [, h, html] = ART[kind](1.45); return E(x, yb - h / 2, html, { a: 'drop', d: .1 + i * .055, dur: .42, rot: (i * 47) % 14 - 7, sfx: i % 4 === 0 ? 'thud' : undefined }); }),
      E(540, 330, Tx('3 COURSES', 170), { a: 'pop', d: 0 }),
      E(540, 330, O.line('M20,20 H780', { w: 800, vw: 800, vh: 40, col: P.coral, sw: 30, draw: { d: .5, dur: .3, sfx: 'swish' } }), { a: 'none', cut: false }),
    ];
  })());
  /* « un ticket long comme le bras. Des chercheurs ont » : il paie, le ticket monte, monte… ; une chercheuse arrive et note */
  S(122, 5, 'green', [
    sol(SOL, 'green'),
    E(850, 372, O.ticket({ w: 150, h: 1010, fill: BLANC }), { a: 'up', w: 123, dist: 420, dur: .75, sfx: 'print' }),
    comptoir(850, 985),
    E(850, 700, O.terminal({ w: 160 }), { a: 'none', m: [{ d: .3, dx: 8, r: 3, dur: .1, sfx: 'ding' }, { d: .42, dx: 0, r: 0, dur: .25 }] }),
    A(520, SOL, { ...HERO, h: 660, tient: 'carte', dir: .6, k: [
      { d: .04, main: [226, -400], act: 'tap', o: { pen: 7, gx: 7, bc: .7 } }, { w: 123, d: .15, p: 'regarde', o: { gy: -8, sl: 10, tete: -5, bo: .4, aD: 40, fD: 30 } },
      { w: 124, d: .25, p: 'surpris', o: { gy: -8, gx: 8 }, act: 'sursaut' }, { w: 127, p: 'decu', o: { gx: 6, gy: -3 } }] }),
    A(180, SOL, { ...CH1, h: 600, tient: 'stylo:feuille', x: -450, dir: 1, k: [{ w: 128, d: -.15, x: 0, dur: .5, dir: .7, p: 'ecrit' }] }),
    E(540, 1270, Tx('LONG COMME LE BRAS', 100, 'var(--a1)'), { a: 'up', w: 124, dist: 200 }),
  ]);

  /* ===== SCÈNE 6 — L'ÉTUDE DE 2024 ===== */
  /* « testé ça en magasin, » : les deux chercheurs observent un client qui pousse son chariot */
  S(131, 6, 'yellow', [
    sol(SOL, 'yellow', { sfx: 'whoosh' }),
    A(120, SOL, { ...CH1, h: 520, tient: 'stylo:feuille', dir: .7, k: [{ d: 0, p: 'ecrit' }, { w: 133, p: 'regarde', o: { aD: 34, fD: -112, aG: 30, fG: -80 } }] }),
    A(330, SOL, { ...CH2, h: 520, dir: .7, k: [{ d: 0, p: 'montre', o: { bc: .8 } }, { w: 133, p: 'montre', o: { bc: 1, bo: .4 }, act: 'hoche' }] }),
    A(580, SOL, { ...ET1, h: 520, html: POUSSE({ items: QUATRE }), x: -110, dir: 1, k: [{ d: 0, x: 30, dur: 1.0, o: { pen: 2, bc: .5 } }] }),
    E(540, 330, Tx('TESTÉ EN MAGASIN', 115, 'var(--a1)'), { a: 'down', d: .1, sfx: 'pop' }),
  ]);
  /* « en 2024. » : le chercheur montre l'année */
  S(135, 6, 'green', [
    sol(SOL, 'green'),
    A(250, SOL, { ...CH2, h: 660, dir: .4, k: [{ d: 0, p: 'montre', o: { gy: -6, aD: 120, fD: 20 } }, { w: 136, d: .5, p: 'fier', dir: 0 }] }),
    E(680, 520, Tx(cnt({ from: 2010, to: 2024, w: 136, dur: .5, sfx: 'tick' }), 270), { a: 'pop', m: [{ w: 136, d: .55, s: 1.08, dur: .15 }, { w: 136, d: .72, s: 1, dur: .2 }] }),
    E(680, 690, O.line('M20,20 H500', { w: 520, vw: 520, vh: 40, col: P.yellow, sw: 24, draw: { w: 136, d: .45, dur: .3 } }), { a: 'none', cut: false }),
  ]);
  /* « Avec un chariot plus grand, » : deux clients, un petit chariot, un grand ; le premier regarde le second */
  S(137, 6, 'cream', [
    sol(SOL, 'cream'),
    A(110, SOL, { ...ET1, h: 600, html: AVEC({ W: 170, H: 120, items: [['pack', 20]] }), dir: .5, k: [
      { d: 0, main: POIGNEE, o: { bc: .5 } }, { w: 139, p: 'regarde', o: { aD: 20, fD: 40, sl: 9, eo: 1.3 } }, { w: 140, d: .2, p: 'montre', o: { eo: 1.35, bo: .6, sl: 10 } }] }),
    A(520, SOL, { ...ET2, h: 600, html: AVEC({ items: [['pack', 20]] }), dir: .5, k: [
      { d: 0, main: POIGNEE, o: { bc: .6 } }, { w: 140, d: .1, main: POIGNEE, o: { bc: 1, eo: .9, tete: -5 }, dir: .2, act: 'hoche' }] }),
    E(700, 400, Tx('PLUS GRAND', 110, 'var(--a1)'), { a: 'stamp', w: 140, sfx: 'stamp' }),
    E(730, 780, mesure(290, P.coral, { w: 140, d: .1, dur: .3 }), { a: 'none' }),
  ]);
  /* « les clients prennent plus de produits, dépensent plus » : elle remplit, encore, encore ; puis sort les billets */
  S(142, 6, 'yellow', (() => {
    const [X, H] = [250, 640], s = H / 700, m0 = pt(X, SOL, H, 300, -720);
    const lance = (kind, fx, lift, w, d) => { const [x, y] = auFond(X, SOL, H, kind, fx, lift); return E(x, y, ART[kind](s)[2], { a: 'drop', w, d, dur: .42, sfx: 'thud' }); };
    return [
      sol(SOL, 'yellow'),
      A(X, SOL, { ...ET2, h: H, html: AVEC({ items: [['pack', 20]] }), dir: .6, k: [
        { d: 0, main: POIGNEE, o: { gx: 7, gy: 4, bc: .6 } }, { w: 144, d: -.05, main: [216, -404], act: 'tap', o: { gx: 7, gy: 5, bc: .8, pen: 5 } },
        { w: 145, d: .1, main: [216, -404], act: 'tap', o: { gy: 6 } }, { w: 147, main: [216, -404], act: 'tap', o: { gy: 5, bc: 1 } },
        { w: 148, d: -.05, p: 'tend', tient: 'billet', o: { bc: -.5, sa: 6, gx: 5, sl: 4, aD: 84 }, dir: .2 }, { w: 149, d: .2, p: 'tend', o: { bc: -.7, sa: 8, gx: 6, aD: 96, eo: 1.2 } }] }),
      lance('pack3', 100, 0, 144, 0), lance('lait', 180, 0, 144, .14), lance('pack2', 234, 0, 145, .1), lance('pates', 60, 84, 145, .26), lance('pack', 150, 86, 147, 0), lance('pack3', 225, 86, 147, .14),
      E(540, 330, Tx('PLUS DE PRODUITS', 110), { a: 'stamp', w: 145, sfx: 'stamp' }),
      E(540, 1270, Tx('DÉPENSENT PLUS', 130, 'var(--a1)'), { a: 'up', w: 148, dist: 200, sfx: 'stamp' }),
    ];
  })());
  /* « restent plus longtemps. » : il pousse, lentement, l'horloge tourne, il bâille */
  S(151, 6, 'green', [
    sol(SOL, 'green'),
    A(250, SOL, { ...ET1, h: 640, html: POUSSE({ items: PLEIN }), x: -170, dir: 1, k: [{ d: 0, x: 30, dur: 1.2, o: { pen: 2, eo: .55, bo: .7, bc: -.3, sl: -2 } }] }),
    E(790, 500, O.clock({ w: 330, fill: BLANC, ink: P.navy }), { a: 'pop', sfx: 'pop' }),
    E(790, 500, O.hand({ w: 330, col: P.coral }), { a: 'none', loop: 'spin', per: .9, cut: false }),
    E(790, 500, O.hand({ w: 330, col: P.navy, len: .24, sw: 30 }), { a: 'none', loop: 'spin', per: 6, cut: false }),
    E(540, 1270, Tx('PLUS LONGTEMPS', 125, 'var(--a1)'), { a: 'up', d: .2, dist: 200, sfx: 'stamp' }),
  ]);
  /* « C'est un résultat de congrès, » : la chercheuse présente sa courbe au tableau */
  S(154, 6, 'yellow', [
    sol(SOL, 'yellow'),
    E(730, SOL - 330, tableau(430), { a: 'pop', sfx: 'pop' }),
    A(260, SOL, { ...CH1, h: 640, dir: .4, k: [{ d: 0, p: 'montre', o: { gy: -4, aD: 112, fD: 30 } }, { w: 156, d: .3, p: 'montre', o: { bc: 1, bo: .4, gx: 0, aD: 112, fD: 30 }, dir: 0, act: 'hoche' }] }),
    E(540, 1270, Tx('RÉSULTAT DE CONGRÈS', 100, 'var(--a1)'), { a: 'stamp', w: 156, sfx: 'stamp' }),
  ]);
  /* « pas encore confirmé dans une grande revue. » : il tend son étude à la revue ; le tampon tombe, il sursaute, puis s'affaisse */
  S(159, 6, 'green', [
    sol(SOL, 'green'),
    E(740, 700, O.book('REVUE', { w: 360, fs: 96 }), { a: 'pop', sfx: 'pop', m: [{ w: 164, r: -4, dur: .25 }, { w: 165, r: 0, dur: .25 }] }),
    A(250, SOL, { ...CH2, h: 640, tient: 'feuille', dir: .6, k: [
      { d: 0, p: 'tend', o: { bc: .9, aD: 86 } }, { w: 161, d: .12, p: 'surpris', o: { gx: 7 }, act: 'sursaut' }, { w: 164, p: 'decu', o: { gx: 6 } }] }),
    E(690, 830, O.stamp('PAS ENCORE CONFIRMÉ', { w: 540, fs: 72, h: 170, col: P.coral }), { a: 'stamp', w: 161, rot: -8, sfx: 'stamp' }),
    E(540, 1270, Tx('GRANDE REVUE', 130), { a: 'up', w: 164, dist: 200 }),
  ]);
  /* « Donc prudence. » : gros plan, il lève la main : doucement */
  S(166, 6, 'cream', [
    A(330, 1540, { ...HERO, h: 1040, k: [{ d: 0, p: 'pense', o: { gx: 0, gy: 0 } }, { w: 167, d: -.05, p: 'leve', o: { aD: 118, fD: 34, bc: -.1, bo: 0, sl: 2, sa: 5, eo: .9, tete: 5 }, act: 'non' }] }),
    E(790, 760, O.warn({ w: 280 }), { a: 'pop', d: .1, sfx: 'pop', loop: 'pulse', amp: .05, per: .6 }),
    E(540, 330, Tx('PRUDENCE', 180, 'var(--a1)'), { a: 'stamp', w: 167, sfx: 'stamp' }),
  ]);

  /* ===== SCÈNE 7 — LA SYNTHÈSE DE 72 ÉTUDES ===== */
  /* « Mais l'idée derrière, » : il écarte le chariot ; derrière, l'idée */
  S(168, 7, 'yellow', [
    sol(SOL, 'yellow', { sfx: 'whoosh' }),
    E(690, SOL - 185, O.bulb({ w: 230, ink: P.navy }), { a: 'none', loop: 'pulse', amp: .04, per: .6, lw: 170 }),
    cartE(250, SOL, 640 / 700, { items: TROIS }, { m: [{ w: 170, d: -.12, dx: 420, dur: .45, e: 'inOut', sfx: 'swish' }] }),
    A(250, SOL, { ...HERO, h: 640, dir: .6, k: [
      { d: 0, main: POIGNEE, mainG: [96, -306], o: { gx: 6, bc: .4 } }, { w: 170, d: -.14, p: 'tend', o: { aD: 96, fD: 0, pen: 9, gx: 7, bc: .7 } },
      { w: 170, d: .3, p: 'montre', o: { eo: 1.3, bc: 1, bo: .5, gy: 2 }, act: 'hoche' }] }),
    E(540, 1270, Tx("L'IDÉE DERRIÈRE", 120, 'var(--a1)'), { a: 'up', d: .1, dist: 200, sfx: 'pop' }),
  ]);
  /* « elle, est solide. » : il gonfle les bras à côté de l'idée, posée sur son socle */
  S(171, 7, 'green', [
    sol(SOL, 'green'),
    E(780, SOL - 110, O.rect(300, 220, P.navy, 22), { a: 'none' }), E(780, SOL - 204, O.rect(300, 34, VIO, 14), { a: 'none' }),
    E(780, SOL - 360, O.bulb({ w: 210, ink: BLANC }), { a: 'pop', sfx: 'pop' }),
    A(330, SOL, { ...HERO, h: 680, k: [
      { d: 0, p: 'regarde', o: { gy: -2 } }, { w: 172, p: 'fier', o: { aD: 96, fD: -108, aG: 96, fG: -108, bc: 1, bo: .5, sl: 5 }, dir: 0 },
      { w: 173, d: .1, p: 'fier', o: { aD: 104, fD: -118, aG: 104, fG: -118, bc: 1, bo: .7, sl: 7 }, act: 'saut' }] }),
    E(540, 330, Tx('SOLIDE', 220, 'var(--a1)'), { a: 'stamp', w: 173, sfx: 'stamp' }),
  ]);
  /* « Une synthèse de 72 études » : les deux chercheurs empilent les études, le compteur monte */
  S(174, 7, 'yellow', (() => {
    const yTop = SOL - 250;
    return [
      sol(SOL, 'yellow'),
      E(540, SOL - 60, table(330), { a: 'none' }),
      E(540, SOL - 170 - 50, pileE(7), { a: 'pop', sfx: 'pop' }),
      ...[0, 1, 2].map(i => E(540 + (i - 1) * 8, yTop - 26 - i * 16, feuilleE(232), { a: 'drop', d: .25 + i * .22, dur: .4, sfx: i === 1 ? 'thud' : undefined })),
      A(210, SOL, { ...CH1, h: 600, dir: .6, k: [
        { d: 0, main: vers(210, SOL, 600, 400, yTop - 40), act: 'tap', o: { gx: 7, gy: 4, bc: .7, pen: 5 } }, { w: 177, d: -.1, p: 'surpris', o: { gy: -8, gx: 5, bc: .8, bo: .6, pen: 0 } }, { w: 178, p: 'joie', o: { gy: -6 } }] }),
      A(870, SOL, { ...CH2, h: 600, dir: -.6, k: [
        { d: .22, mainG: vers(870, SOL, 600, 680, yTop - 50), o: { gx: -7, gy: 4, bc: .7, pen: -5 } }, { w: 177, p: 'regardeG', o: { gy: -8, sl: 10, bo: .4 } }, { w: 178, d: .1, p: 'fier', o: { gy: -5, gx: -4 } }] }),
      E(540, 400, Tx(cnt({ from: 1, to: 72, d: .25, dur: .9, sfx: 'tick' }), 300, 'var(--a1)'), { a: 'pop', d: .05 }),
      E(540, 630, Tx('ÉTUDES', 110), { a: 'stamp', w: 178, sfx: 'stamp' }),
    ];
  })());
  /* « arrive à la même conclusion. » : gros plan, le chercheur montre la coche et hoche la tête */
  S(179, 7, 'green', [
    A(310, 1500, { ...CH2, h: 980, dir: .3, k: [{ d: 0, p: 'montre', o: { bc: .9, gy: -3, aD: 104, fD: 50 }, act: 'hoche' }, { d: .6, p: 'montre', o: { bc: 1, bo: .5, gx: 0, gy: 0, aD: 104, fD: 50 }, dir: 0, act: 'hoche' }] }),
    E(790, 720, O.check({ w: 300, col: P.yellow, sw: 56, draw: { d: .2, dur: .35, sfx: 'pop' } }), { a: 'none' }),
    E(540, 330, Tx('MÊME CONCLUSION', 120, 'var(--a1)'), { a: 'stamp', d: .15, sfx: 'stamp' }),
  ]);
  /* « Assiette plus grande, paquet plus grand, » : à table, l'assiette grandit, puis le paquet ; il n'en revient pas */
  S(184, 7, 'yellow', [
    sol(SOL, 'yellow'),
    A(540, SOL, { ...HERO, h: 680, k: [
      { d: 0, p: 'regardeG', o: { gy: 7 } }, { w: 185, p: 'montreG', o: { eo: 1.4, bo: .6, gy: 6, sl: 10 } },
      { w: 187, p: 'regarde', o: { gy: 7 } }, { w: 188, p: 'montre', o: { eo: 1.4, bo: .6, gy: 6, sl: 10 } }, { w: 189, d: .15, p: 'surpris', o: { gy: 5 }, dir: 0 }] }),
    E(540, 1040, table(900), { a: 'none' }),
    E(270, 920, assiette(190), { a: 'pop', sfx: 'pop', org: '50% 70%', m: [{ w: 185, s: 1.75, dur: .4, sfx: 'rise' }] }),
    E(270, 900, portion(70), { a: 'pop', org: '50% 100%', m: [{ w: 185, s: 1.75, dur: .4 }] }),
    E(860, 866, O.pack({ w: 100, fill: P.green, band: BLANC }), { a: 'pop', w: 187, d: -.2, org: '50% 100%', sfx: 'pop', m: [{ w: 188, s: 1.6, dur: .4, sfx: 'rise' }] }),
    E(540, 330, Tx('PLUS GRAND', 170, 'var(--a1)'), { a: 'stamp', w: 185, sfx: 'stamp' }),
  ]);
  /* « portion plus grande, » : gros plan, la portion gonfle sous ses yeux, il s'en lèche les babines */
  S(190, 7, 'green', [
    A(280, 1540, { ...HERO, h: 1040, dir: .6, k: [{ d: 0, p: 'regarde', o: { gy: 5 } }, { w: 191, p: 'regarde', o: { gy: 5, eo: 1.4, bc: 1, bo: .7, sl: 11 } }] }),
    E(740, 1010, table(520), { a: 'none' }),
    E(740, 892, assiette(440), { a: 'none' }),
    E(740, 872, portion(130), { a: 'pop', org: '50% 100%', sfx: 'pop', m: [{ w: 191, s: 2.5, dur: .45, sfx: 'rise' }] }),
    E(540, 330, Tx('PORTION', 190, 'var(--a1)'), { a: 'down', d: .05 }),
  ]);
  /* « on consomme plus. » : il mange, bouchée après bouchée ; la portion fond */
  S(193, 7, 'yellow', [
    sol(SOL, 'yellow'),
    A(540, SOL, { ...HERO, h: 700, k: [
      { d: 0, o: { aD: 22, fD: -158, bo: .9, bc: .6, gy: 4, eo: .9 } }, { d: .3, o: { aD: 44, fD: -62, bo: 0, bc: 1, gy: 6 }, act: 'hoche' },
      { d: .62, o: { aD: 22, fD: -158, bo: .9, bc: .6, gy: 4 } }, { d: .92, o: { aD: 44, fD: -62, bo: 0, bc: 1, gy: 6, eo: .6 }, act: 'hoche' }] }),
    E(540, 1040, table(820), { a: 'none' }),
    E(600, 916, assiette(480), { a: 'none' }),
    E(600, 896, portion(330), { a: 'none', org: '50% 100%', m: [{ d: .3, s: .72, dur: .25 }, { d: .92, s: .45, dur: .25 }] }),
    E(540, 1270, Tx('ON CONSOMME PLUS', 115, 'var(--a1)'), { a: 'stamp', w: 195, sfx: 'stamp' }),
  ]);
  /* « Ton chariot, c'est une assiette géante sur roulettes. » : il pousse son chariot ; une assiette géante tombe dessus */
  S(196, 7, 'green', (() => {
    const [X, H] = [250, 660], c = pt(X, SOL, H, CX0 + 165, CTOP - 14);
    return [
      sol(SOL, 'green', { sfx: 'whoosh' }),
      A(X, SOL, { ...HERO, h: H, html: POUSSE(), x: -330, dir: 1, k: [
        { d: 0, x: 0, dur: .8, o: { pen: 2, bc: .7 } }, { w: 200, d: .15, o: { eo: 1.45, sl: 12, bo: .8, bc: .1, gx: 8, gy: 3, pen: -3 } },
        { w: 202, d: .1, o: { eo: 1.1, bo: .3, bc: 1, gx: 0, gy: 0, pen: 0 }, dir: 0, act: 'hoche' }] }),
      E(c[0], c[1], assiette(560), { a: 'drop', w: 200, dur: .5, sfx: 'thud', m: [{ w: 202, s: 1.06, dur: .15 }, { w: 202, d: .18, s: 1, dur: .25 }] }),
      E(540, 330, Tx('SUR ROULETTES', 130), { a: 'down', w: 202 }),
      E(540, 1270, Tx('ASSIETTE GÉANTE', 130, 'var(--a1)'), { a: 'up', w: 200, dist: 200, sfx: 'stamp' }),
    ];
  })());
  /* « Plus il est grand, plus il te paraît vide. » : le chariot grandit sous ses yeux ; il se penche, les trois articles sont perdus au fond */
  S(204, 7, 'cream', (() => {
    const [X0, k, f] = [330, 1.12, .62], dy0 = 104 * (1 - f) * k;
    const art = (kind, fx) => { const [w, h, html] = ART[kind](.9); return E(X0 + (CX0 + 30 + fx) * k + w / 2, SOL + (CTOP + 190 - 5 - 24) * k - h / 2, html, { a: 'none', m: [{ d: 0, dy: dy0, dur: .01 }, { d: .12, dy: 0, dur: .6, e: 'inOut' }] }); };
    return [
      sol(SOL, 'cream'),
      cartE(X0, SOL, k, {}, { org: '20.5% 67.3%', m: [{ d: 0, s: f, dy: dy0, dur: .01 }, { d: .12, s: 1, dy: 0, dur: .6, e: 'inOut', sfx: 'rise' }] }),
      art('pain', 0), art('lait', 100), art('pates', 150),
      A(190, SOL, { ...HERO, h: 640, dir: .6, k: [
        { d: 0, p: 'regarde', o: { gy: 3 } }, { d: .3, p: 'surpris', o: { gx: 8, gy: -2, pen: -8 } },
        { w: 208, d: -.1, p: 'penche', o: { gy: 6, pen: 16, sl: 10 }, dir: 1 }, { w: 211, d: .1, p: 'hausse', o: { bc: -.5, gx: 6, gy: 5 }, dir: .4 }] }),
      E(540, 330, Tx('PLUS IL EST GRAND', 110), { a: 'down', d: .1 }),
      E(540, 1270, Tx('PLUS IL TE PARAÎT VIDE', 88, 'var(--a1)'), { a: 'up', w: 208, dist: 200, sfx: 'stamp' }),
    ];
  })());
  /* « Et plus tu le remplis. » : il jette tout dedans, à deux mains */
  S(213, 7, 'green', (() => {
    const [X, H] = [250, 660], s = H / 700;
    const lance = (kind, fx, lift, d) => { const [x, y] = auFond(X, SOL, H, kind, fx, lift); return E(x, y, ART[kind](s)[2], { a: 'drop', d, dur: .4, sfx: d === .12 || d === .44 ? 'thud' : undefined }); };
    return [
      sol(SOL, 'green'),
      A(X, SOL, { ...HERO, h: H, html: AVEC({ items: TROIS }), dir: .6, k: [
        { d: 0, main: [216, -404], mainG: [150, -420], act: 'tap', o: { gx: 7, gy: 5, bc: 1, bo: .4, pen: 5 } }, { d: .3, main: [216, -404], mainG: [150, -420], act: 'tap', o: { bo: .7 } },
        { d: .6, main: [216, -404], mainG: [150, -420], act: 'tap', o: { bo: .4 } }, { d: .9, p: 'joie', o: { gx: 4 }, dir: .3 }] }),
      lance('pack', 248, 0, .12), lance('pack3', 30, 76, .2), lance('pack2', 110, 86, .28), lance('pack', 186, 86, .36), lance('pates', 236, 86, .44), lance('lait', 60, 160, .52), lance('pack3', 150, 168, .6), lance('pack2', 222, 166, .68),
      E(540, 1270, Tx('PLUS TU LE REMPLIS', 105, 'var(--a1)'), { a: 'up', w: 214, dist: 200, sfx: 'stamp' }),
    ];
  })());

  /* ===== SCÈNE 8 — BOUCLE ===== */
  /* « Alors à l'entrée, regarde bien sa taille. » : retour à la file de chariots ; il se penche et mesure le chariot */
  S(218, 8, 'yellow', [
    sol(SOL, 'yellow', { sfx: 'whoosh' }),
    cartE(300 + 150, SOL, 640 / 700), cartE(300 + 75, SOL, 640 / 700), cartE(300, SOL, 640 / 700),
    A(230, SOL, { ...HERO, h: 640, x: -330, dir: 1, k: [
      { d: 0, x: 0, dur: .6, dir: .6 }, { w: 221, d: -.1, p: 'penche', o: { gy: 5, sl: 9, pen: 15 }, dir: 1 },
      { w: 223, p: 'pense', o: { gx: 7, gy: 4, sl: 8 }, dir: .6 }, { w: 224, d: .2, p: 'montre', o: { bc: .9, gx: 0, aD: 104, fD: 46 }, dir: 0, act: 'hoche' }] }),
    E(588, 800, mesure(330, P.coral, { w: 222, dur: .4 }), { a: 'none' }),
    E(540, 330, Tx("À L'ENTRÉE", 170), { a: 'down', w: 219, sfx: 'pop' }),
    E(540, 1270, Tx('REGARDE BIEN SA TAILLE', 88, 'var(--a1)'), { a: 'up', w: 221, dist: 200 }),
  ]);
  /* « Parce que tu connais la suite… » : même image que le premier plan ; il arrive, les mains sur la poignée, et s'arrête là où tout recommence */
  S(225, 8, 'green', [
    sol(SOL, 'green', { sfx: 'whoosh' }),
    A(300, SOL, { ...HERO, h: 680, html: POUSSE(), x: -560, dir: 1, k: [
      { d: 0, x: -150, dur: .8 }, { w: 227, d: .25, o: { bc: .9, sl: 7, gx: 0 }, dir: 0 }, { w: 230, d: .15, o: { bc: .55, sl: 0, gx: 0 }, dir: 1 }] }),
    E(540, 1270, Tx('TU CONNAIS LA SUITE…', 100, 'var(--a1)'), { a: 'up', w: 227, dist: 200 }),
  ]);
})();
