/* Vidéo 015 — « La carte sans le signe € » — version jouée par des personnages (07/12/2026 ; plans précédents : plans-v5.js)
   Plans calés sur les indices de mots de mots.json. Fonds : lilas (yellow), blanc froid (cream), turquoise (green). */
(function () {
  const { E, Tx, shot, PAL: P, TINT: T } = V;
  const cnt = o => `<span data-count='${JSON.stringify(o)}'></span>`;
  const svg = (w, vw, vh, inner) => `<svg width="${w}" height="${(w * vh) / vw}" viewBox="0 0 ${vw} ${vh}" style="overflow:visible">${inner}</svg>`;

  /* ----- objets propres à cette vidéo ----- */
  // une ligne de carte : libellé à gauche, prix écrit comme on veut à droite
  // draw: { d, dur } → le prix s'écrit de gauche à droite (masque balayé par un trait dessiné)
  let nLigne = 0;
  O.ligne = (p, o = {}) => {
    const { w = 860, fill = P.cream, ink = P.navy, label = 'PLAT DU JOUR', fs = 150, px = 816, draw = null } = o;
    const id = 'lg' + (nLigne++);
    return svg(w, 860, 300,
      `${draw ? `<defs><mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="860" height="300"><path d="M${Math.round(px - String(p).length * fs * .5 - 30)} 190 H860" stroke="#fff" stroke-width="260" fill="none" data-draw='${JSON.stringify(draw)}'/></mask></defs>` : ''}
       <rect width="860" height="300" rx="28" fill="${fill}"/>
       <text x="44" y="92" font-size="58" fill="${ink}" opacity=".7">${label}</text>
       <g fill="${ink}" opacity=".3">${Array.from({ length: 14 }, (_, i) => `<circle cx="${60 + i * 26}" cy="210" r="6"/>`).join('')}</g>
       <text x="${px}" y="${190 + fs * .36}" text-anchor="end" font-size="${fs}" fill="${ink}"${draw ? ` mask="url(#${id})"` : ''}>${p}</text>`);
  };
  // LA carte du restaurant (objet vedette) : trois lignes, des nombres seuls, le plat du jour à « 20 ».
  // part: 'carte' = la carte ; 'euro' = seulement le signe € à sa place, pour le faire tomber à part.
  O.menu = (o = {}) => {
    const { w = 640, fill = P.cream, ink = P.navy, hl = T.cream2, prix = P.coral, part = 'carte' } = o;
    if (part === 'euro') return svg(w, 620, 800, `<text x="512" y="545" font-size="150" fill="${prix}">€</text>`);
    const rows = [['ENTRÉE', '9'], ['PLAT DU JOUR', '20'], ['DESSERT', '7']];
    const body = rows.map(([l, p], i) => {
      const y = 200 + i * 190, big = i === 1;
      return `<text x="50" y="${y + 72}" font-size="46" fill="${ink}" opacity=".75">${l}</text>
        <g fill="${ink}" opacity=".3">${Array.from({ length: 9 }, (_, j) => `<circle cx="${62 + j * 28}" cy="${y + 132}" r="6"/>`).join('')}</g>
        <text x="500" y="${y + 155}" text-anchor="end" font-size="${big ? 170 : 120}" fill="${big ? prix : ink}"${big ? '' : ' opacity=".6"'}>${p}</text>`;
    }).join('');
    return svg(w, 620, 800,
      `<rect width="620" height="800" rx="30" fill="${fill}"/>
       <rect x="30" y="30" width="560" height="130" rx="18" fill="${ink}"/>
       <text x="310" y="130" text-anchor="middle" font-size="100" fill="${fill}">LA CARTE</text>
       <rect x="20" y="394" width="580" height="182" rx="20" fill="${hl}"/>${body}`);
  };
  // assiette et couverts (aliments : rose vif et violet, jamais citron)
  O.assiette = (o = {}) => {
    const { w = 560, fill = P.cream, ink = P.navy, food = P.coral, food2 = T.navy2, ring = T.cream2 } = o;
    return svg(w, 620, 420,
      `<rect x="20" y="60" width="22" height="300" rx="11" fill="${ink}"/><rect x="0" y="60" width="62" height="110" rx="20" fill="${ink}"/>
       <rect x="578" y="60" width="22" height="300" rx="11" fill="${ink}"/><path d="M578,60 q40,10 40,150 h-40 Z" fill="${ink}"/>
       <circle cx="310" cy="210" r="200" fill="${fill}"/><circle cx="310" cy="210" r="140" fill="none" stroke="${ring}" stroke-width="10"/>
       <circle cx="280" cy="200" r="70" fill="${food}"/><circle cx="360" cy="240" r="46" fill="${food2}"/>`);
  };
  // restaurant générique
  O.resto = (o = {}) => {
    const { w = 620, wall = P.cream, aw = P.coral, aw2 = null, ink = P.navy } = o;
    let st = '';
    for (let i = 0; i < 6; i++) st += `<path d="M${20 + i * 100},130 h100 v90 a50,50 0 0 1 -100,0 Z" fill="${i % 2 ? (aw2 || wall) : aw}"/>`;
    return svg(w, 640, 560,
      `<rect x="40" y="130" width="560" height="430" fill="${wall}"/>
       <rect x="180" y="20" width="280" height="90" rx="14" fill="${ink}"/><text x="320" y="84" text-anchor="middle" font-size="56" fill="${wall}">RESTAURANT</text>
       ${st}<rect x="20" y="118" width="600" height="24" rx="8" fill="${ink}"/>
       <rect x="90" y="320" width="200" height="150" rx="10" fill="${ink}"/><rect x="380" y="300" width="150" height="260" rx="10" fill="${ink}"/>
       <circle cx="500" cy="436" r="10" fill="${aw}"/>`);
  };
  // jeton rond portant un signe ou un nombre
  O.jeton = (txt, o = {}) => {
    const { w = 300, fill = P.cream, ink = P.navy, fs = 190 } = o;
    return svg(w, 300, 300, `<circle cx="150" cy="150" r="150" fill="${fill}"/><text x="150" y="${150 + fs * .36}" text-anchor="middle" font-size="${fs}" fill="${ink}">${txt}</text>`);
  };
  // billet (couleurs au choix, pour ne jamais se fondre dans le fond)
  O.billet = (o = {}) => {
    const { w = 420, fill = P.cream, ink = P.navy } = o;
    return svg(w, 420, 220,
      `<rect width="420" height="220" rx="20" fill="${fill}"/>
       <rect x="18" y="18" width="384" height="184" rx="10" fill="none" stroke="${ink}" stroke-width="6" opacity=".45"/>
       <circle cx="210" cy="110" r="62" fill="${ink}"/><text x="210" y="148" text-anchor="middle" font-size="100" fill="${fill}">€</text>`);
  };
  // part de dessert sur son assiette
  O.dessert = (o = {}) => {
    const { w = 520, plate = P.cream, cake = P.cream, cream = P.coral, ink = P.navy } = o;
    return svg(w, 520, 400,
      `<ellipse cx="260" cy="340" rx="260" ry="60" fill="${plate}"/><ellipse cx="260" cy="332" rx="190" ry="38" fill="${T.cream2}"/>
       <path d="M110,330 V170 L410,120 V330 Z" fill="${cake}" stroke="${ink}" stroke-width="10" stroke-linejoin="round"/>
       <path d="M110,236 L410,196 V236 L110,276 Z" fill="${cream}"/>
       <path d="M110,170 L410,120 L330,84 L150,120 Z" fill="${cream}" stroke="${ink}" stroke-width="10" stroke-linejoin="round"/>
       <circle cx="262" cy="74" r="40" fill="${ink}"/><path d="M262,40 q20,-40 54,-40" fill="none" stroke="${ink}" stroke-width="9" stroke-linecap="round"/>`);
  };
  // panneau d'avertissement
  O.warn = (o = {}) => {
    const { w = 560, fill = P.coral, ink = P.cream } = o;
    return svg(w, 560, 500,
      `<path d="M280,30 L530,460 H30 Z" fill="${fill}" stroke="${fill}" stroke-width="56" stroke-linejoin="round"/>
       <rect x="252" y="150" width="56" height="190" rx="28" fill="${ink}"/><circle cx="280" cy="400" r="34" fill="${ink}"/>`);
  };

  V.style = 2;        // charte validée le 26/11/2026
  V.keywords = [2, 6, 10, 13, 19, 23, 28, 34, 38, 44, 51, 57, 61, 63, 66, 74, 78, 80, 82, 90, 91, 94, 100, 101, 106, 110, 112, 115, 121, 125, 128, 135, 142, 144, 147, 151, 158, 160, 163, 169, 173, 177, 187, 191, 197, 200, 203, 206, 210, 215, 218, 226, 231, 235, 237];

  /* ----- aides ----- */
  const S = (w, scene, bg, html) => shot({ w, bg, scene, html });
  // personnage posé sur la ligne de sol `sol`, centré en xc (o.h = taille)
  const A = (xc, sol, o, an = {}) => E(xc, sol - o.h * .477, o.html ? o.html(o) : O.acteur(o), { a: 'none', cut: false, ...an });
  // point de l'écran (X, Y) → coordonnées du personnage, pour main: / mainG: / trace:
  const vers = (xc, sol, h, X, Y, xl = 0) => { const s = h / 700; return [Math.round((X - xc) / s - xl), Math.round((Y - (sol - 24 * s)) / s)]; };
  const sol = (y, bg) => E(540, y, O.rect(1300, 14, bg === 'green' ? 'rgba(255,255,255,.28)' : 'rgba(42,30,140,.16)', 7), { a: 'none', cut: false });
  const ink = bg => (bg === 'green' ? P.cream : P.navy);

  /* ----- les personnages (toujours les mêmes d'un plan à l'autre) ----- */
  const HERO = { peau: '#FFCFB8', haut: P.coral, bas: P.navy, cheveux: '#2A1E8C', coiffure: 'court' };            // « toi », le client
  // « toi » à la place du restaurateur : la même personne, avec une toque et un tablier (ajoutés au dessin du personnage)
  const TOQUE = `<g stroke="#2A1E8C" stroke-width="7" stroke-linejoin="round" fill="#FFFFFF"><circle cx="-52" cy="-664" r="44"/><circle cx="52" cy="-664" r="44"/><circle cx="0" cy="-686" r="52"/><rect x="-78" y="-650" width="156" height="78" rx="10"/></g><rect x="-72" y="-672" width="144" height="42" fill="#FFFFFF"/>`;
  const TABLIER = `<path d="M-38 -404 L-26 -434 M38 -404 L26 -434" stroke="#7A5CFF" stroke-width="10" stroke-linecap="round"/><path d="M-40 -404 H40 L52 -236 H-52 Z" fill="#7A5CFF"/><path d="M-68 -250 H68 L74 -128 Q0 -110 -74 -128 Z" fill="#7A5CFF"/><rect x="-24" y="-222" width="48" height="36" rx="8" fill="none" stroke="#BDAEFF" stroke-width="6"/>`;
  const enChef = o => O.acteur(o).replace('<g class="vis">', TOQUE + '<g class="vis">').replace('<g class="tete">', TABLIER + '<g class="tete">');
  const CHEF = { ...HERO, html: enChef };
  // la toque seule (pour la faire tomber sur la tête) : mêmes proportions que sur le personnage de taille h
  const toqueSeule = h => `<svg width="${(260 * h) / 700}" height="${(200 * h) / 700}" viewBox="-130 -750 260 200" style="overflow:visible">${TOQUE}</svg>`;
  const CH1 = { peau: '#C68B6A', haut: '#5B3BF5', bas: P.navy, cheveux: '#1B1260', coiffure: 'chignon', blouse: true };   // les chercheurs de l'étude
  const CH2 = { peau: '#FFCFB8', haut: P.coral, bas: P.navy, cheveux: '#7A5CFF', coiffure: 'court', blouse: true };
  const CL1 = { peau: '#8D5A44', haut: '#5B3BF5', bas: '#1B1260', cheveux: '#1B1260', coiffure: 'boucle' };       // les clients
  const CL2 = { peau: '#C68B6A', haut: P.yellow, bas: '#1B1260', cheveux: '#1B1260', coiffure: 'chignon' };
  const CL3 = { peau: '#FFCFB8', haut: P.coral, bas: '#1B1260', cheveux: '#7A5CFF', coiffure: 'long' };

  /* ----- décors ----- */
  const lg = (bg, p, o = {}) => O.ligne(p, bg === 'cream' ? { fill: P.navy, ink: P.cream, ...o } : o);
  const menu = (bg, o = {}) => O.menu(bg === 'cream' ? { fill: P.navy, ink: P.cream, hl: T.navy2, prix: P.yellow, ...o } : o);
  const resto = (bg, o = {}) => O.resto(bg === 'cream' ? { wall: P.navy, ink: P.coral, aw2: P.cream, ...o } : o);
  const bloc = (x, y, w, h, fill = P.navy) => E(x, y, O.rect(w, h, fill, 26), { a: 'none' });
  // table (les personnages assis sont derrière : elle cache leurs jambes) ; dessus à y = yTop
  const table = (yTop, w = 1000, x = 540, h = 250) => E(x, yTop + h / 2, `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" rx="20" fill="${P.navy}"/><rect width="${w}" height="40" rx="18" fill="#7A5CFF"/></svg>`, { a: 'none' });
  const assis = (yTop, h) => yTop + (280 * h) / 700;          // ligne de sol d'un personnage assis derrière une table
  // la carte posée sur son pied (accroche et boucle) : même place dans le premier et le dernier plan
  const MX = 760, MY = 640, MW = 400;
  const pied = () => [E(MX, 1020, O.rect(24, 260, P.navy, 0), { a: 'none' }), E(MX, 1140, O.rect(220, 22, P.navy, 11), { a: 'none' })];
  // assiette vue de côté, casserole, petite feuille posée
  const plat = (w = 240) => svg(w, 240, 130, `<ellipse cx="120" cy="108" rx="120" ry="20" fill="#FFFFFF" stroke="#DCD6F5" stroke-width="5"/><path d="M40 100 a80 74 0 0 1 160 0 Z" fill="${P.coral}"/><circle cx="152" cy="60" r="22" fill="#7A5CFF"/>`);
  const casserole = (w = 260) => svg(w, 260, 240, `<g fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" opacity=".8"><path d="M80 90 q-22 -34 0 -70 M140 90 q-22 -34 0 -70"/></g><rect x="20" y="120" width="180" height="120" rx="16" fill="${P.navy}"/><rect x="8" y="104" width="204" height="26" rx="13" fill="#7A5CFF"/><rect x="196" y="150" width="64" height="20" rx="10" fill="${P.navy}"/>`);
  const copie = () => svg(150, 150, 36, `<path d="M14 2 h130 l-12 32 h-130 Z" fill="#FFFFFF"/><path d="M34 13 h74 M28 24 h58" stroke="${P.navy}" stroke-width="4" stroke-linecap="round" opacity=".6"/>`);
  // la main qui tient le stylo (gros plan) ; la pointe est à (-85, -116) du centre
  const stylo = () => `<svg width="220" height="240" viewBox="0 0 220 240" style="overflow:visible"><g transform="rotate(-32 40 30)"><rect x="30" y="20" width="22" height="150" rx="11" fill="${P.navy}"/><path d="M30 26 L41 0 L52 26 Z" fill="#7A5CFF"/></g><circle cx="128" cy="118" r="46" fill="#FFCFB8"/><path d="M150 150 L230 250" stroke="${P.coral}" stroke-width="74" stroke-linecap="round"/></svg>`;
  // gros plan d'écriture : la ligne de carte (largeur w, centre x, y), le prix qui s'écrit, la main qui suit
  const ecriture = (bg, p, x, y, w, d, dur, o = {}) => {
    const s = w / 860, fs = o.fs || 150, L = String(p).length * fs * .47, x0 = x - w / 2 + (816 - L) * s, x1 = x - w / 2 + 816 * s, ty = y + 44 * s;
    return [
      E(x, y, lg(bg, p, { w, ...o, draw: { d, dur } }), { a: 'pop', sfx: 'pop' }),
      E(x0 + 85, ty + 116, stylo(), { a: 'none', cut: false, m: [{ d, dx: x1 - x0, dur, e: 'lin', sfx: 'swish' }] }),
    ];
  };

  /* ===== SCÈNE 1 — ACCROCHE : tu es le client, devant la carte ===== */
  /* « Pourquoi tu dépenses plus » : il lit la carte et sort déjà son billet */
  S(0, 1, 'yellow', [
    sol(1150, 'yellow'), ...pied(),
    E(MX, MY, menu('yellow', { w: MW }), { a: 'none' }),
    A(320, 1150, { ...HERO, h: 780, dir: .5, k: [{ d: 0, p: 'regarde', o: { gy: -4 } }, { w: 2, p: 'tend', tient: 'billet', o: { bc: .8, gx: 7 } }, { w: 3, d: .1, p: 'tend', act: 'hoche', o: { bc: 1, bo: .4, gx: 7 } }] }),
    E(540, 1270, Tx('TU DÉPENSES +', 130, P.coral), { a: 'up', d: .1, sfx: 'pop' }),
  ]);
  /* « sans le signe euro ? » : gros plan, le signe apparaît à côté du 20, puis tombe ; il le suit des yeux */
  S(4, 1, 'cream', [
    E(720, 740, menu('cream', { w: 420 }), { a: 'none' }),
    E(720, 740, O.menu({ w: 420, part: 'euro' }), { a: 'pop', d: .1, cut: false, sfx: 'pop', m: [{ w: 7, d: -.05, dy: 1500, r: 30, dur: .5, e: 'inOut', sfx: 'fall' }] }),
    A(310, 1600, { ...HERO, h: 1050, dir: .4, k: [{ d: 0, p: 'penche', o: { pen: 5, gy: -2, sl: 8 } }, { w: 6, p: 'montre', o: { gx: 7, gy: 0, sl: 8 } }, { w: 7, d: .1, p: 'surpris', act: 'sursaut', o: { gy: 8, gx: 6 } }] }),
    E(620, 320, Tx('SANS LE SIGNE', 110, P.navy), { a: 'down', d: .1, dist: 200 }),
  ]);

  /* ===== SCÈNE 2 — RETAINER ===== */
  /* « Un tout petit symbole en moins. » : il se penche pour le voir, le symbole tombe, il hausse les épaules */
  S(8, 2, 'green', [
    sol(1150, 'green'),
    E(700, 640, O.jeton('€', { w: 150, fill: P.cream, ink: P.navy, fs: 190 }), { a: 'pop', sfx: 'pop', m: [{ w: 12, dy: 1500, r: 40, dur: .5, e: 'inOut', sfx: 'fall' }] }),
    A(360, 1150, { ...HERO, h: 780, dir: .4, k: [{ d: 0, p: 'penche', o: { gy: -5, sl: 9 } }, { w: 10, main: vers(360, 1150, 780, 610, 660), o: { pen: 8, gx: 7, gy: -3, eo: .7, sl: -2 } }, { w: 12, d: .12, p: 'regarde', o: { gy: 9, sa: 6, bc: -.4 } }, { w: 13, d: .1, p: 'hausse', dir: 0 }] }),
    E(540, 330, Tx('TOUT PETIT', 170, 'var(--a1)'), { a: 'down', w: 9, d: -.05, dist: 200 }),
  ]);
  /* « Mets-toi à la place du » : la toque lui tombe sur la tête, le tablier arrive avec */
  const K4 = [{ d: 0, p: 'regarde', o: { gx: 0, tete: 0, pen: 0, gy: -8, sl: 9 } }, { d: .5, p: 'surpris', act: 'sursaut' }, { w: 17, p: 'fier', o: { bc: 1 } }];
  S(14, 2, 'yellow', [
    sol(1160, 'yellow'),
    A(540, 1160, { ...HERO, h: 800, k: K4 }, { hd: .42 }),
    E(540, 1160 - 674 * 8 / 7, toqueSeule(800), { a: 'drop', dur: .42, sfx: 'thud', hd: .42 }),
    A(540, 1160, { ...CHEF, h: 800, k: K4 }, { d: .42, sfx: 'pop' }),
    E(540, 1275, Tx('METS-TOI À LA PLACE', 92, P.navy), { a: 'up', d: .1, dist: 200 }),
  ]);
  /* « restaurateur. » : gros plan, le voilà patron */
  S(19, 2, 'cream', [
    A(350, 1640, { ...CHEF, h: 1050, k: [{ d: 0, p: 'croise' }, { d: .35, p: 'fier', act: 'hoche', o: { bc: 1, bo: .5 } }] }),
    E(610, 330, Tx('RESTAURATEUR', 118, P.coral), { a: 'stamp', d: .05, sfx: 'stamp' }),
  ]);

  /* ===== SCÈNE 3 — TROIS FAÇONS D'ÉCRIRE ===== */
  /* « Tu tiens le restaurant. » : il arrive devant sa façade et la montre */
  S(20, 3, 'green', [
    sol(1150, 'green'),
    E(660, 1150 - 262, resto('green', { w: 600 }), { a: 'drop', sfx: 'thud' }),
    A(200, 1150, { ...CHEF, h: 720, x: -420, dir: 1, k: [{ d: 0, x: 0, dur: .55, dir: .5 }, { d: .58, p: 'montre', dir: 0, act: 'hoche', o: { bc: .9, bo: .3 } }] }),
    E(540, 1275, Tx('LE RESTAURANT', 130, 'var(--a1)'), { a: 'up', d: .15, dist: 200 }),
  ]);
  /* « Tu dois imprimer ta carte. » : il appuie sur le bouton, la carte sort de l'imprimante */
  S(24, 3, 'yellow', [
    sol(1150, 'yellow'),
    E(720, 1000, menu('yellow', { w: 210 }), { a: 'down', dist: 330, w: 26, sfx: 'print' }),
    E(520, 980, O.rect(24, 340, P.navy, 0), { a: 'none' }), E(920, 980, O.rect(24, 340, P.navy, 0), { a: 'none' }),
    E(720, 800, O.rect(460, 34, P.navy, 12), { a: 'none' }),
    E(720, 622, O.press({ w: 460 }), { a: 'none', loop: 'shake', amp: 5, lw: 26, ldur: .8 }),
    A(290, 1150, { ...CHEF, h: 720, dir: .5, k: [{ d: 0, p: 'regarde', o: { gy: 2 } }, { w: 26, d: -.2, main: vers(290, 1150, 720, 515, 650), act: 'tap', o: { pen: 7, gx: 7, bc: .7 } }, { w: 27, d: .1, p: 'penche', o: { gy: 7, bc: .9, bo: .3 } }] }),
    E(540, 1275, Tx('TA CARTE', 130, P.coral), { a: 'up', w: 26, d: .1, dist: 200 }),
  ]);
  /* « Ton plat du jour coûte 20 euros. » : il pose l'assiette sur le passe, l'étiquette tombe */
  S(29, 3, 'cream', [
    sol(1160, 'cream'),
    bloc(720, 1040, 440, 240, '#7A5CFF'),
    E(720, 866, plat(280), { a: 'drop', dur: .45, sfx: 'thud' }),
    E(720, 520, O.tag('20 €', { w: 400, fill: P.navy, ink: P.cream }), { a: 'drop', w: 33, d: -.1, dur: .4, sfx: 'thud' }),
    A(270, 1160, { ...CHEF, h: 760, dir: .4, k: [{ d: 0, p: 'montre', o: { gx: 7, gy: 3, bc: .8 } }, { w: 33, p: 'regarde', o: { gy: -6, sl: 8 } }, { w: 34, d: .2, p: 'fier', act: 'hoche', dir: 0 }] }),
    E(540, 1275, Tx('PLAT DU JOUR', 120, P.coral), { a: 'up', d: .15, dist: 200 }),
  ]);
  /* « Tu as trois façons de l'écrire. » : stylo au menton, trois lignes vides arrivent */
  S(36, 3, 'green', [
    sol(1160, 'green'),
    E(710, 400, lg('green', '?', { w: 460 }), { a: 'right', d: .1, sfx: 'pop' }),
    E(710, 600, lg('green', '?', { w: 460 }), { a: 'right', d: .22 }),
    E(710, 800, lg('green', '?', { w: 460 }), { a: 'right', d: .34 }),
    A(250, 1160, { ...CHEF, h: 740, tient: 'stylo', k: [{ d: 0, p: 'pense', o: { gx: 7 } }, { w: 38, p: 'montre', act: 'hoche', o: { gy: -3, gx: 6 } }, { w: 40, d: .1, p: 'pense', o: { gx: 7, sa: 4 } }] }),
    E(540, 1275, Tx('TROIS FAÇONS', 130, 'var(--a1)'), { a: 'stamp', w: 38, d: -.05, sfx: 'stamp' }),
  ]);
  /* « Un : le prix » : assis à sa table, il écrit */
  S(42, 3, 'cream', [
    A(400, assis(946, 760), { ...CHEF, h: 760, tient: 'stylo', k: [{ d: 0, p: 'ecrit', trace: [-10, -236, 80, -236, 2] }] }),
    table(946, 900, 480, 340),
    E(440, 966, copie(), { a: 'none' }),
    E(810, 520, Tx('1', 420, P.coral), { a: 'stamp', sfx: 'stamp' }),
  ]);
  /* « avec le signe euro. » : gros plan, le prix s'écrit */
  S(45, 3, 'yellow', [
    ...ecriture('yellow', '20,00 €', 500, 520, 780, .15, .6),
    E(540, 1000, Tx('AVEC LE SIGNE', 135, P.navy), { a: 'up', d: .1 }),
  ]);
  /* « Deux : le prix » : debout, il prend une nouvelle feuille et recommence */
  S(49, 3, 'green', [
    sol(1160, 'green'),
    A(380, 1160, { ...CHEF, h: 780, tient: 'stylo:feuille', k: [{ d: 0, p: 'leveG', o: { bc: .8 } }, { w: 50, p: 'ecrit', trace: [-60, -330, 10, -330, 1] }] }),
    E(800, 560, Tx('2', 420, 'var(--a1)'), { a: 'stamp', sfx: 'stamp' }),
  ]);
  /* « en toutes lettres. » */
  S(52, 3, 'cream', [
    E(540, 340, Tx('EN TOUTES LETTRES', 104, P.coral), { a: 'down', d: .05, dist: 200 }),
    ...ecriture('cream', 'VINGT EUROS', 500, 660, 780, .15, .6, { fs: 112 }),
  ]);
  /* « Trois : le nombre tout seul. » : en haut la ligne qui s'écrit, en bas il écrit puis relève la tête, content */
  S(55, 3, 'yellow', [
    E(150, 420, Tx('3', 330, P.coral), { a: 'pop', sfx: 'stamp' }),
    E(610, 420, lg('yellow', '20', { w: 640, draw: { w: 57, d: -.15, dur: .35 } }), { a: 'right', d: .2 }),
    A(540, assis(1010, 640), { ...CHEF, h: 640, tient: 'stylo', k: [{ d: 0, p: 'ecrit', trace: [-10, -236, 80, -236, 2] }, { w: 58, p: 'fier', act: 'hoche', o: { bc: 1, bo: .4 } }] }),
    table(1010, 900, 540, 280),
    E(580, 1030, copie(), { a: 'none' }),
    E(540, 1150, Tx('TOUT SEUL', 120, '#FFFFFF'), { a: 'pop', w: 57, d: .1, sfx: 'pop' }),
  ]);
  /* « Même plat. Même prix. » : il montre l'assiette d'un côté, l'étiquette de l'autre */
  S(60, 3, 'green', [
    sol(1160, 'green'),
    E(210, 760, O.assiette({ w: 300 }), { a: 'pop', d: .05, sfx: 'pop' }),
    E(805, 730, O.tag('20 €', { w: 290 }), { a: 'right', w: 62, sfx: 'pop' }),
    A(520, 1160, { ...CHEF, h: 640, k: [{ d: 0, p: 'montreG', o: { gx: -6 } }, { w: 62, p: 'montre', o: { gx: 6 } }, { w: 63, d: .25, p: 'hausse' }] }),
    E(540, 330, Tx('MÊME PLAT', 150), { a: 'down', dist: 200 }),
    E(540, 1275, Tx('MÊME PRIX', 130, 'var(--a1)'), { a: 'stamp', w: 62, sfx: 'stamp' }),
  ]);
  /* « Tu imprimes laquelle ? » : il hésite devant ses trois versions */
  S(64, 3, 'cream', [
    sol(1160, 'cream'),
    E(710, 400, lg('cream', '20,00 €', { w: 460 }), { a: 'left', sfx: 'swish' }),
    E(710, 600, lg('cream', 'VINGT EUROS', { w: 460, fs: 112 }), { a: 'right', d: .08 }),
    E(710, 800, lg('cream', '20', { w: 460 }), { a: 'left', d: .16 }),
    A(250, 1160, { ...CHEF, h: 740, tient: 'stylo', k: [{ d: 0, p: 'pense', o: { gx: 8, gy: -4 } }, { d: .45, p: 'pense', act: 'non', o: { gx: 8, gy: 4, sa: 5 } }] }),
    E(540, 1275, Tx('LAQUELLE ?', 130, P.coral), { a: 'stamp', d: .2, sfx: 'stamp' }),
  ]);
  /* « Tu te dis que ça ne change rien. » : gros plan, il hausse les épaules puis balaie la question */
  S(67, 3, 'yellow', [
    E(710, 560, lg('yellow', '20,00 €', { w: 420 }), { a: 'right', d: .05, sfx: 'pop' }),
    E(710, 880, lg('yellow', '20', { w: 420 }), { a: 'right', d: .15 }),
    E(710, 708, Tx('=', 210, P.navy), { a: 'pop', d: .3 }),
    A(320, 1640, { ...CHEF, h: 1050, k: [{ d: 0, p: 'hausse' }, { w: 72, p: 'croise', act: 'non', o: { bc: .5 } }] }),
    E(600, 310, Tx('ÇA NE CHANGE RIEN', 86, P.coral), { a: 'down', d: .2, dist: 200 }),
  ]);
  /* « Les clients savent lire. » : trois clients attablés lisent leur carte */
  const lit = { pen: -6, gx: -7, gy: 5, aG: 60, fG: 60 };
  S(75, 3, 'green', [
    A(215, assis(1003, 560), { ...CL1, h: 560, tient: '-:feuille', k: [{ d: 0, p: 'penche', o: lit }, { w: 77, p: 'penche', act: 'hoche', o: { ...lit, bc: .8 } }] }),
    A(540, assis(1003, 560), { ...CL2, h: 560, tient: '-:feuille', k: [{ d: .1, p: 'penche', o: lit }, { w: 76, d: .1, p: 'regardeG', o: { aG: 60, fG: 60, bc: .7 } }, { w: 78, p: 'penche', o: lit }] }),
    A(865, assis(1003, 560), { ...CL3, h: 560, tient: '-:feuille', k: [{ d: .2, p: 'penche', o: lit }, { w: 77, d: .2, p: 'penche', act: 'hoche', o: { ...lit, bc: .9, bo: .3 } }] }),
    table(1003),
    E(540, 330, Tx('SAVENT LIRE', 150, 'var(--a1)'), { a: 'down', d: .15, dist: 200, sfx: 'pop' }),
  ]);

  /* ===== SCÈNE 4 — L'ÉTUDE ===== */
  /* « En 2009, des chercheurs ont fait le test » : ils entrent, l'un note */
  S(79, 4, 'yellow', [
    sol(1180, 'yellow'),
    E(540, 400, Tx(cnt({ from: 1995, to: 2009, d: .1, dur: .5, sfx: 'tick' }), 300, P.navy), { a: 'pop' }),
    A(320, 1180, { ...CH1, h: 640, x: -480, dir: 1, k: [{ d: .1, x: 0, dur: .6 }, { d: .75, p: 'leveG', dir: 0 }, { w: 84, p: 'montre', o: { gx: 6 } }] }),
    A(760, 1180, { ...CH2, h: 640, tient: 'stylo:feuille', x: 480, dir: -1, k: [{ d: .2, x: 0, dur: .6 }, { d: .85, p: 'fier', dir: 0 }, { w: 84, d: .1, p: 'ecrit', trace: [-60, -330, 10, -330, 1] }, { w: 86, p: 'regardeG', act: 'hoche', o: { aD: 34, fD: -112, aG: 30, fG: -80 } }] }),
    E(540, 1285, Tx('DES CHERCHEURS', 110, P.coral), { a: 'up', w: 82, d: -.1, dist: 200, sfx: 'pop' }),
  ]);
  /* « dans un vrai restaurant. » : la chercheuse montre la salle */
  S(87, 4, 'green', [
    sol(1160, 'green'),
    E(310, 1160 - 227, resto('green', { w: 520 }), { a: 'pop', sfx: 'pop' }),
    A(790, 1160, { ...CH1, h: 660, tient: 'feuille', k: [{ d: 0, p: 'montreG', o: { gx: -6 } }, { d: .5, p: 'montreG', act: 'hoche', o: { gx: 0, bc: .9 } }] }),
    E(540, 380, Tx('UN VRAI RESTAURANT', 98, 'var(--a1)'), { a: 'down', d: .1, dist: 200 }),
  ]);
  /* « 201 clients » : ils arrivent à la file */
  S(91, 4, 'cream', [
    sol(1180, 'cream'),
    E(540, 400, Tx(cnt({ from: 0, to: 201, dur: .6, sfx: 'tick' }), 380, P.coral), { a: 'pop' }),
    A(830, 1180, { ...CL1, h: 560, x: -1400, dir: 1, k: [{ d: 0, x: 0, dur: .7 }, { d: .75, p: 'joie', dir: 0 }] }),
    A(540, 1180, { ...CL2, h: 560, x: -1250, dir: 1, k: [{ d: .08, x: 0, dur: .7 }, { d: .85, p: 'leve', dir: 0 }] }),
    A(250, 1180, { ...CL3, h: 560, x: -1100, dir: 1, k: [{ d: .16, x: 0, dur: .7 }, { d: .95, p: 'fier', dir: 0 }] }),
    E(540, 1290, Tx('CLIENTS', 110, P.navy), { a: 'stamp', d: .4, sfx: 'stamp' }),
  ]);
  /* « au déjeuner. » : attablés, les assiettes arrivent */
  S(93, 4, 'yellow', [
    A(215, assis(1003, 560), { ...CL3, h: 560, k: [{ d: 0, p: 'debout' }, { d: .3, p: 'joie' }] }),
    A(540, assis(1003, 560), { ...CL2, h: 560, k: [{ d: 0, p: 'regardeG' }, { d: .4, p: 'penche', o: { pen: 0, gy: 8, eo: 1.3, bo: .6, bc: .6 } }] }),
    A(865, assis(1003, 560), { ...CL1, h: 560, k: [{ d: 0, p: 'croise' }, { d: .5, p: 'surpris', o: { gy: 6, bc: .8 } }] }),
    table(1003),
    ...[215, 540, 865].map((x, i) => E(x, 960, plat(190), { a: 'drop', d: .1 + i * .1, dur: .4, sfx: i ? undefined : 'thud' })),
    E(540, 330, Tx('AU DÉJEUNER', 150, P.coral), { a: 'down', d: .05, dist: 200 }),
  ]);
  /* « Chacun recevait l'une des trois cartes. » : une carte par client, chacun lit la sienne */
  const tientCarte = { aD: 34, fD: -100, aG: 34, fG: -100, gy: 8, tete: -4 };
  const donne = (x, d, p, fs) => E(540, 400, svg(250, 250, 110, `<rect width="250" height="110" rx="16" fill="#FFFFFF"/><text x="125" y="${55 + fs * .36}" text-anchor="middle" font-size="${fs}" fill="${P.navy}">${p}</text>`), { a: 'pop', d: d * .5, m: [{ w: 96, d, dx: x - 540, dy: 458, dur: .4, e: 'inOut', sfx: d ? undefined : 'swish' }] });
  S(95, 4, 'green', [
    sol(1180, 'green'),
    A(220, 1180, { ...CL1, h: 640, k: [{ d: 0, p: 'regarde', o: { gy: -7 } }, { w: 96, d: .3, p: 'debout', o: tientCarte }, { w: 99, p: 'debout', act: 'hoche', o: tientCarte }] }),
    A(530, 1180, { ...CL2, h: 640, k: [{ d: 0, p: 'debout', o: { gy: -8, sl: 8 } }, { w: 96, d: .4, p: 'debout', o: tientCarte }, { w: 99, d: .2, p: 'debout', o: { ...tientCarte, tete: 8, sa: 4 } }] }),
    A(840, 1180, { ...CL3, h: 640, k: [{ d: 0, p: 'regardeG', o: { gy: -7 } }, { w: 96, d: .5, p: 'debout', o: tientCarte }, { w: 98, d: .2, p: 'debout', o: { ...tientCarte, bc: .9, bo: .3 } }] }),
    donne(220, 0, '20,00 €', 72), donne(840, .2, '20', 90), donne(530, .1, 'VINGT EUROS', 50),
    E(540, 1290, Tx('TROIS CARTES', 120, 'var(--a1)'), { a: 'up', w: 98, d: -.1, dist: 200 }),
  ]);

  /* ===== SCÈNE 5 — LE RÉSULTAT ===== */
  /* « Résultat : » : gros plan, le chercheur brandit sa feuille */
  S(101, 5, 'yellow', [
    A(330, 1620, { ...CH2, h: 1000, tient: 'feuille', k: [{ d: 0, p: 'leve', o: { bc: .9, bo: .5 } }] }),
    E(640, 330, Tx('RÉSULTAT', 170, P.coral), { a: 'stamp', d: .1, sfx: 'stamp' }),
    E(770, 760, O.clipboard({ w: 250 }), { a: 'spin', d: .05, sfx: 'swish', rot: 6 }),
  ]);
  /* « avec le nombre tout seul, » : un client lit la carte au nombre seul */
  S(102, 5, 'green', [
    sol(1160, 'green'),
    E(700, 520, O.burst({ w: 700, n: 14, col: P.yellow }), { a: 'pop', d: .1, loop: 'spin', per: 7, cut: false }),
    E(700, 520, lg('green', '20', { w: 500 }), { a: 'pop', sfx: 'pop' }),
    A(320, 1160, { ...CL1, h: 720, tient: '-:feuille', k: [{ d: 0, p: 'penche', o: lit }, { w: 104, p: 'regarde', o: { gy: -5, sl: 8, aG: 30, fG: 100 } }, { w: 106, p: 'regarde', act: 'hoche', o: { gy: -5, bc: .9, aG: 30, fG: 100 } }] }),
    E(540, 1275, Tx('LE NOMBRE TOUT SEUL', 92, 'var(--a1)'), { a: 'up', d: .15, dist: 200 }),
  ]);
  /* « les clients ont dépensé environ » : le client tend son billet, « toi » restaurateur l'encaisse */
  S(107, 5, 'cream', [
    sol(1170, 'cream'),
    A(800, 1170, { ...CHEF, h: 660, k: [{ d: 0, p: 'debout', o: { gx: -6 } }, { w: 109, d: .1, mainG: vers(800, 1170, 660, 650, 860), o: { gx: -7, bc: .9 } }, { w: 110, d: .3, p: 'leveG', tient: '-:billet', o: { bc: 1, bo: .4 } }] }),
    bloc(790, 1035, 340, 270),
    A(330, 1170, { ...CL1, h: 660, tient: 'billet', x: -280, dir: 1, k: [{ d: 0, x: 0, dur: .5, dir: .6 }, { w: 109, d: -.1, main: vers(330, 1170, 660, 560, 850), o: { pen: 8, gx: 7, bc: .7 } }, { w: 110, d: .3, p: 'debout', tient: null, dir: .4 }] }),
    E(540, 340, Tx('DÉPENSÉ', 170, P.coral), { a: 'down', w: 109, d: -.2, dist: 200, sfx: 'pop' }),
  ]);
  /* « 8 % de plus. » : il n'en revient pas, puis saute de joie */
  S(112, 5, 'yellow', [
    A(300, 1500, { ...CHEF, h: 900, k: [{ d: 0, p: 'surpris', act: 'sursaut' }, { w: 114, p: 'joie', act: 'saut' }] }),
    E(720, 440, Tx('+8 %', 250, P.coral), { a: 'stamp', d: .05, sfx: 'stamp' }),
    E(720, 650, Tx('DE PLUS', 120, P.navy), { a: 'up', w: 113, d: .1, dist: 200 }),
  ]);
  /* « Même cuisine. Mêmes plats. » : derrière son passe, il montre la casserole, puis l'assiette */
  S(116, 5, 'green', [
    A(540, 1163, { ...CHEF, h: 680, k: [{ d: 0, p: 'montreG', o: { gx: -6, gy: 4 } }, { w: 118, p: 'montre', o: { gx: 6, gy: 4 } }, { w: 119, d: .3, p: 'hausse' }] }),
    bloc(540, 1070, 900, 260),
    E(215, 836, casserole(250), { a: 'pop', sfx: 'pop' }),
    E(840, 890, plat(250), { a: 'pop', w: 118, sfx: 'pop' }),
    E(540, 300, Tx('MÊME CUISINE', 130), { a: 'down', dist: 200 }),
    E(540, 1085, Tx('MÊMES PLATS', 120, 'var(--a1)'), { a: 'stamp', w: 118, sfx: 'stamp' }),
  ]);
  /* « Seule l'écriture du prix avait changé. » : il passe d'une version à l'autre, du bout du stylo */
  S(120, 5, 'cream', [
    sol(1160, 'cream'),
    E(700, 470, lg('cream', '20,00 €', { w: 480 }), { a: 'down', sfx: 'pop' }),
    E(700, 640, O.arrow({ w: 130, fill: P.coral }), { a: 'down', w: 123, d: -.1, rot: 90, dist: 160 }),
    E(700, 810, lg('cream', '20', { w: 480 }), { a: 'up', w: 123, d: -.05, sfx: 'swish' }),
    A(240, 1160, { ...CHEF, h: 720, tient: 'stylo', k: [{ d: 0, p: 'montre', o: { gx: 6, gy: -4 } }, { w: 123, d: .1, main: vers(240, 1160, 720, 455, 800), act: 'tap', o: { gx: 7, gy: 2, bc: .7 } }, { w: 125, p: 'hausse', o: { bc: .5 } }] }),
    E(540, 1275, Tx("SEULE L'ÉCRITURE", 110, P.coral), { a: 'up', d: .1, dist: 200 }),
  ]);

  /* ===== SCÈNE 6 — POURQUOI ===== */
  /* « Pourquoi ? Une explication avancée : » : il se gratte la tête, la chercheuse arrive avec une idée */
  S(126, 6, 'yellow', [
    sol(1180, 'yellow'),
    A(290, 1180, { ...CHEF, h: 660, k: [{ d: 0, p: 'pense', act: 'non' }, { w: 127, d: .2, p: 'regarde', o: { gx: 8 } }, { w: 128, d: .3, p: 'regarde', act: 'hoche', o: { gx: 8, gy: -5, sl: 9, bo: .3 } }] }),
    A(700, 1180, { ...CH1, h: 660, x: 620, dir: -1, k: [{ w: 127, d: -.3, x: 0, dur: .6 }, { w: 128, p: 'leve', dir: 0, o: { bc: .9, bo: .4 } }] }),
    E(820, 470, O.disc({ w: 220, fill: P.navy }), { a: 'pop', w: 128, d: .1 }),
    E(820, 470, O.bulb({ w: 120, ink: P.cream }), { a: 'down', w: 128, d: .16, dist: 200, sfx: 'ding' }),
    E(370, 330, Tx('POURQUOI ?', 130, P.coral), { a: 'stamp', sfx: 'stamp' }),
    E(540, 1290, Tx('UNE EXPLICATION', 110, P.navy), { a: 'up', w: 128, dist: 200 }),
  ]);
  /* « Le signe euro, c'est un rappel. » : redevenu client, la grosse pièce sonne à côté de lui, il sursaute */
  S(130, 6, 'green', [
    sol(1150, 'green'),
    E(770, 540, O.coin('€', { w: 330, small: '' }), { a: 'drop', sfx: 'thud', loop: 'swing', amp: 10, per: .5, lw: 135, m: [{ w: 135, s: 1.1, dur: .15, sfx: 'ding' }, { w: 135, d: .2, s: 1, dur: .2 }] }),
    A(330, 1150, { ...HERO, h: 780, k: [{ d: 0, p: 'debout' }, { d: .3, p: 'regarde', o: { gy: -6, sl: 9 } }, { w: 135, p: 'surpris', act: 'sursaut', o: { gx: 6 } }] }),
    E(540, 1275, Tx('UN RAPPEL', 130, 'var(--a1)'), { a: 'stamp', w: 133, sfx: 'stamp' }),
  ]);
  /* « Il te dit : ça, » : gros plan, il tend l'oreille vers la pièce */
  S(136, 6, 'cream', [
    E(760, 660, O.coin('€', { w: 320, small: '' }), { a: 'pop', sfx: 'pop', loop: 'pulse', amp: .07, per: .35 }),
    A(310, 1620, { ...HERO, h: 1050, dir: .4, k: [{ d: 0, p: 'regarde', o: { gy: -3, sl: 8 } }, { w: 138, d: .1, p: 'regarde', act: 'hoche', o: { gy: -3, sl: 10, bo: .4 } }] }),
    E(630, 320, Tx('IL TE DIT', 130, P.navy), { a: 'down', d: .1, dist: 200 }),
  ]);
  /* « c'est de l'argent. » : il sort son billet et le regarde */
  S(140, 6, 'yellow', [
    sol(1150, 'yellow'),
    E(770, 560, O.billet({ w: 360 }), { a: 'right', d: .05, rot: -6, sfx: 'swish', loop: 'float', amp: 10, per: 1.3 }),
    A(330, 1150, { ...HERO, h: 780, k: [{ d: 0, p: 'debout' }, { d: .15, p: 'montre', tient: 'billet', o: { gx: 5, gy: -3, sa: 3 } }, { w: 142, d: .2, p: 'montre', act: 'hoche', o: { gx: 0, gy: 0, bc: -.2, sa: 5 } }] }),
    E(540, 1275, Tx("C'EST DE L'ARGENT", 105, P.coral), { a: 'up', d: .1, dist: 200 }),
  ]);
  /* « Ton argent. » : gros plan, il serre son billet contre lui */
  S(143, 6, 'cream', [
    E(690, 760, O.burst({ w: 560, n: 12, col: P.coral }), { a: 'pop', d: .2, loop: 'spin', per: 7, cut: false }),
    A(330, 1620, { ...HERO, h: 1050, tient: 'billet', k: [{ d: 0, p: 'montre', o: { gx: 5 } }, { d: .2, p: 'cache', act: 'sursaut' }] }),
    E(640, 400, Tx('TON ARGENT', 140, P.coral), { a: 'stamp', d: .15, sfx: 'stamp' }),
  ]);
  /* « Sans lui, "20" » : sur la carte, le signe tombe ; il le regarde partir */
  S(145, 6, 'green', [
    sol(1160, 'green'),
    E(700, 620, lg('green', '20', { w: 520, px: 640 }), { a: 'pop', sfx: 'pop' }),
    E(886, 647, Tx('€', 96, P.coral), { a: 'pop', d: .1, cut: false, m: [{ w: 146, d: .1, dy: 1500, r: 35, dur: .5, e: 'inOut', sfx: 'fall' }] }),
    A(225, 1160, { ...HERO, h: 740, dir: .4, k: [{ d: 0, p: 'regarde', o: { gy: -3 } }, { w: 146, d: .2, p: 'regarde', o: { gy: 9, gx: 8, sl: 8 } }, { w: 147, p: 'hausse', o: { bc: .6 }, dir: 0 }] }),
    E(540, 340, Tx('SANS LUI', 170, 'var(--a1)'), { a: 'down', d: .1, dist: 200 }),
  ]);
  /* « n'est plus qu'un nombre. » : gros plan, soulagé */
  S(148, 6, 'yellow', [
    E(740, 660, O.jeton('20', { w: 300 }), { a: 'pop', sfx: 'pop', loop: 'float', amp: 14, per: 1.1 }),
    A(320, 1620, { ...HERO, h: 1050, k: [{ d: 0, p: 'hausse', o: { bc: .6 } }, { w: 150, p: 'fier', act: 'hoche', o: { bc: 1, eo: .8 } }] }),
    E(620, 320, Tx("QU'UN NOMBRE", 120, P.coral), { a: 'stamp', w: 149, sfx: 'stamp' }),
  ]);
  /* « Et un nombre, » : il fait sauter le 20 dans sa main */
  S(152, 6, 'cream', [
    sol(1160, 'cream'),
    E(560, 340, O.jeton('20', { w: 220, fill: P.navy, ink: P.cream }), { a: 'spin', sfx: 'pop', loop: 'float', amp: 26, per: .5 }),
    A(420, 1160, { ...HERO, h: 800, k: [{ d: 0, p: 'leve', o: { gy: -6, bc: .9, bo: .4 } }] }),
    E(540, 1275, Tx('UN NOMBRE', 130, P.coral), { a: 'up', d: .1, dist: 200 }),
  ]);
  /* « ça fait moins mal qu'une somme. » : le 20 reste léger ; la somme tombe lourdement, il grimace */
  S(155, 6, 'green', [
    sol(1160, 'green'),
    E(215, 430, O.jeton('20', { w: 220 }), { a: 'none', loop: 'float', amp: 18, per: 1 }),
    E(745, 470, O.tag('20,00 €', { w: 400, fs: 120, fill: P.navy, ink: P.cream }), { a: 'drop', d: .1, dur: .45, sfx: 'thud', m: [{ w: 159, s: 1.1, dur: .16 }, { w: 159, d: .22, s: 1, dur: .2 }] }),
    A(440, 1160, { ...HERO, h: 700, k: [{ d: 0, p: 'regardeG', o: { gy: -6, bc: .8 } }, { d: .35, p: 'regarde', o: { gy: -5, sa: 6, bc: -.4 } }, { w: 159, p: 'douleur', act: 'sursaut' }] }),
    E(540, 1275, Tx('MOINS MAL', 130, 'var(--a1)'), { a: 'stamp', w: 157, sfx: 'stamp' }),
  ]);
  /* « Alors le dessert en plus passe plus facilement. » : attablé, le dessert glisse devant lui, il dit oui */
  S(161, 6, 'yellow', [
    A(350, assis(1003, 700), { ...HERO, h: 700, k: [{ d: 0, p: 'debout' }, { w: 163, d: -.1, p: 'penche', o: { pen: 6, eo: 1.3, bo: .6, bc: .6, gy: 5 } }, { w: 165, p: 'joie', act: 'hoche' }, { w: 167, p: 'leve', o: { bc: 1, bo: .5, gx: 6 } }] }),
    table(1003, 920, 540, 310),
    E(740, 905, O.dessert({ w: 300 }), { a: 'right', w: 163, d: -.2, sfx: 'swish' }),
    E(790, 600, O.check({ w: 200, col: P.green, sw: 60, draw: { w: 165, dur: .3, sfx: 'ding' } }), { a: 'none', w: 165 }),
    E(540, 320, Tx('LE DESSERT EN PLUS', 100, P.coral), { a: 'down', d: .15, dist: 200 }),
  ]);

  /* ===== SCÈNE 7 — LA LIMITE ===== */
  /* « Attention : » : la chercheuse entre, main levée */
  S(169, 7, 'green', [
    sol(1170, 'green'),
    A(470, 1170, { ...CH1, h: 760, x: -300, dir: 1, k: [{ d: 0, x: 0, dur: .4 }, { d: .42, p: 'leve', dir: 0, o: { bc: 0, bo: .3, sl: 6 } }] }),
    E(810, 660, O.warn({ w: 230 }), { a: 'stamp', d: .1, sfx: 'stamp' }),
    E(540, 330, Tx('ATTENTION', 170), { a: 'down', d: .15, dist: 200 }),
  ]);
  /* « c'est un seul restaurant, » */
  S(170, 7, 'yellow', [
    sol(1160, 'yellow'),
    E(690, 1160 - 227, resto('yellow', { w: 520 }), { a: 'pop', sfx: 'pop' }),
    A(240, 1160, { ...CH2, h: 660, k: [{ d: 0, p: 'montre', o: { gx: 6 } }, { w: 172, p: 'montre', act: 'hoche', o: { gx: 0, bc: .2 } }] }),
    E(540, 380, Tx('UN SEUL RESTAURANT', 98, P.coral), { a: 'down', d: .1, dist: 200 }),
  ]);
  /* « et un seul service. » : le même chercheur, l'horloge fait un tour */
  S(174, 7, 'green', [
    sol(1160, 'green'),
    E(700, 690, O.clock({ w: 430 }), { a: 'spin', d: .08, sfx: 'pop' }),
    E(700, 690, O.hand({ w: 430, col: P.coral, len: .34 }), { a: 'pop', d: .08, cut: false, m: [{ w: 176, r: 120, dur: .6, e: 'inOut', sfx: 'tick' }] }),
    A(240, 1160, { ...CH2, h: 660, k: [{ d: 0, p: 'montre', o: { gx: 6, gy: -5 } }, { w: 176, d: .2, p: 'hausse', o: { gx: 6 } }] }),
    E(540, 1275, Tx('UN SEUL SERVICE', 118, 'var(--a1)'), { a: 'up', d: .1, dist: 200 }),
  ]);
  /* « Les auteurs le disent : » : les deux chercheurs, honnêtes, mains ouvertes */
  S(178, 7, 'yellow', [
    sol(1180, 'yellow'),
    E(500, 370, O.bubble({ w: 380 }), { a: 'pop', d: .12, sfx: 'pop' }),
    E(500, 300, Tx('…', 220, P.navy), { a: 'pop', d: .25, cut: false }),
    A(300, 1180, { ...CH1, h: 680, k: [{ d: 0, p: 'hausse' }, { w: 180, d: .2, p: 'montre', o: { gx: 0, bc: .1 } }] }),
    A(770, 1180, { ...CH2, h: 680, k: [{ d: .1, p: 'croise' }, { w: 180, p: 'hausse', act: 'hoche' }] }),
    E(540, 1290, Tx('LES AUTEURS', 120, P.coral), { a: 'up', d: .1, dist: 200 }),
  ]);
  /* « ça ne marche peut-être pas partout. » : « toi » restaurateur regarde les restaurants voisins, sans savoir */
  S(182, 7, 'cream', [
    sol(1160, 'cream'),
    E(170, 1160 - 114, resto('cream', { w: 260 }), { a: 'pop', sfx: 'pop' }),
    E(820, 1160 - 114, resto('cream', { w: 260 }), { a: 'pop', d: .08 }),
    E(170, 790, Tx('?', 200, P.coral), { a: 'pop', w: 184, cut: false, sfx: 'pop' }),
    E(820, 790, Tx('?', 200, P.coral), { a: 'pop', w: 184, d: .12, cut: false }),
    A(500, 1160, { ...CHEF, h: 660, k: [{ d: 0, p: 'regardeG', o: { gy: -3 } }, { w: 184, p: 'regarde', o: { gy: -3 } }, { w: 185, d: .2, p: 'hausse', o: { bc: -.2, sa: 4 } }] }),
    E(540, 330, Tx('PAS PARTOUT', 150, P.navy), { a: 'stamp', w: 185, d: .1, sfx: 'stamp' }),
  ]);

  /* ===== SCÈNE 8 — LA CHUTE ===== */
  /* « Mais maintenant, tu sais pourquoi » : le client a compris */
  S(188, 8, 'yellow', [
    sol(1160, 'yellow'),
    E(770, 480, O.disc({ w: 240, fill: P.navy }), { a: 'pop', w: 190 }),
    E(770, 480, O.bulb({ w: 130, ink: P.cream }), { a: 'down', w: 190, d: .06, dist: 200, sfx: 'ding' }),
    A(430, 1160, { ...HERO, h: 800, k: [{ d: 0, p: 'pense' }, { w: 190, p: 'leve', act: 'hoche', o: { bc: 1, bo: .5, eo: 1.1 } }] }),
    E(540, 1275, Tx('MAINTENANT TU SAIS', 98, P.coral), { a: 'up', d: .1, dist: 200 }),
  ]);
  /* « certaines cartes sont si légères. » : la carte s'envole, il tend le bras pour la retenir */
  S(193, 8, 'green', [
    sol(1160, 'green'),
    E(720, 640, menu('green', { w: 300 }), { a: 'up', sfx: 'pop', loop: 'float', amp: 20, per: 1.3, m: [{ w: 196, dy: -70, r: -5, dur: .5, e: 'inOut', sfx: 'rise' }] }),
    A(330, 1160, { ...HERO, h: 760, k: [{ d: 0, p: 'regarde', o: { gy: -6 } }, { w: 194, d: .2, p: 'leve', o: { gy: -8, sl: 10, bo: .4, gx: 6 } }, { w: 196, p: 'surpris', act: 'sursaut', o: { gy: -9, gx: 6 } }] }),
    E(540, 1275, Tx('SI LÉGÈRES', 130, 'var(--a1)'), { a: 'up', w: 194, dist: 200 }),
  ]);
  /* « Pas de signe. Pas de virgule. Pas de zéros. » : un seul prix, ses morceaux s'envolent un à un ; il les regarde partir */
  const morceau = (x, s, col, an = {}) => E(x, 400, Tx(s, 230, col), { a: 'pop', cut: false, ...an });
  const file = (w, d = .15) => ({ m: [{ w, d, dy: -800, r: 30, dur: .45, e: 'inOut', sfx: 'swish' }] });
  const haut = { gy: -8, gx: 7, sl: 8 }, parti = { gy: -10, gx: 9, sl: 10, bo: .3 };
  S(198, 8, 'cream', [
    sol(1180, 'cream'),
    morceau(330, '20', P.navy, { sfx: 'pop', m: [{ w: 206, s: 1.2, dur: .2 }, { w: 206, d: .25, s: 1, dur: .2 }] }),
    morceau(463, ',', P.coral, file(201)),
    morceau(592, '00', P.coral, file(204)),
    morceau(798, '€', P.coral, file(198, .3)),
    A(250, 1180, { ...HERO, h: 640, k: [{ d: 0, p: 'montre', o: haut }, { w: 198, d: .5, p: 'regarde', o: parti }, { w: 201, p: 'montre', o: haut }, { w: 201, d: .35, p: 'regarde', o: parti }, { w: 204, p: 'montre', o: haut }, { w: 204, d: .35, p: 'regarde', o: parti }, { w: 206, d: .2, p: 'fier', act: 'hoche', o: { bc: 1 } }] }),
    E(710, 700, Tx('PAS DE SIGNE', 72, P.navy), { a: 'left', d: .1, dist: 300 }),
    E(710, 830, Tx('PAS DE VIRGULE', 72, P.navy), { a: 'right', w: 201, d: -.05, dist: 300 }),
    E(710, 960, Tx('PAS DE ZÉROS', 72, P.navy), { a: 'left', w: 204, d: -.15, dist: 300 }),
  ]);
  /* « Juste un petit nombre, » : gros plan, il plisse les yeux pour le lire */
  S(207, 8, 'yellow', [
    E(740, 650, lg('yellow', '20', { w: 420, fs: 90 }), { a: 'right', sfx: 'pop' }),
    A(300, 1620, { ...HERO, h: 1050, dir: .4, k: [{ d: 0, p: 'penche', o: { pen: 5, gy: -3, eo: .75 } }, { w: 209, d: .1, p: 'penche', o: { pen: 6, gy: -3, eo: .55, sa: 5 } }] }),
    E(600, 320, Tx('UN PETIT NOMBRE', 100, P.coral), { a: 'down', d: .1, dist: 200 }),
  ]);
  /* « au bout de la ligne. » : la même ligne en grand ; son doigt la suit jusqu'au bout */
  S(211, 8, 'green', [
    sol(1180, 'green'),
    E(540, 470, lg('green', '20', { w: 840, fs: 90 }), { a: 'none' }),
    E(540, 470, svg(840, 860, 300, `<path d="M50 210 H690" fill="none" stroke="${P.coral}" stroke-width="12" stroke-linecap="round" data-draw='{"d":0.1,"dur":0.4,"sfx":"swish"}'/><ellipse cx="770" cy="194" rx="78" ry="62" fill="none" stroke="${P.coral}" stroke-width="12" data-draw='{"d":0.5,"dur":0.3}'/>`), { a: 'none', cut: false }),
    A(330, 1180, { ...HERO, h: 600, k: [{ d: 0, p: 'leve', o: { gy: -8, gx: 2 } }, { d: .15, p: 'leve', o: { gy: -8, gx: 9, tete: 6, bc: .8 } }] }),
    E(540, 1280, Tx('AU BOUT DE LA LIGNE', 92), { a: 'up', d: .05, dist: 200 }),
  ]);
  /* « Rien de caché : » : la carte se retourne, il montre qu'il n'y a rien derrière */
  S(216, 8, 'cream', [
    sol(1160, 'cream'),
    E(730, 720, menu('cream', { w: 330 }), { a: 'spin', sfx: 'swish' }),
    A(300, 1160, { ...HERO, h: 760, k: [{ d: 0, p: 'montre', o: { gx: 6 } }, { d: .45, p: 'hausse', o: { bc: .7 } }] }),
    E(540, 330, Tx('RIEN DE CACHÉ', 130, P.coral), { a: 'stamp', d: .15, sfx: 'stamp' }),
  ]);
  /* « juste une façon d'écrire » : gros plan, le 20 s'écrit */
  S(219, 8, 'yellow', [
    E(540, 340, Tx("UNE FAÇON D'ÉCRIRE", 98, P.coral), { a: 'down', d: .1, dist: 200 }),
    ...ecriture('yellow', '20', 500, 640, 780, .15, .4),
  ]);
  /* « qui pèse moins lourd. » : il soulève le 20 d'une main ; l'autre écriture est tombée par terre */
  S(223, 8, 'green', [
    sol(1160, 'green'),
    E(240, 1092, O.ligne('20,00 €', { w: 380, fill: P.navy, ink: P.cream }), { a: 'drop', d: .05, dur: .4, rot: -4, sfx: 'thud' }),
    E(722, 436, lg('green', '20', { w: 300 }), { a: 'none', loop: 'float', amp: 14, per: .8 }),
    A(600, 1160, { ...HERO, h: 760, k: [{ d: 0, p: 'leve', o: { gy: -7, bc: 1 } }, { d: .5, p: 'leve', o: { gx: -8, gy: 6, tete: -6, bc: .6 } }] }),
    E(540, 1282, Tx('MOINS LOURD', 130, 'var(--a1)'), { a: 'up', d: .1, dist: 200 }),
  ]);

  /* ===== SCÈNE 9 — BOUCLE : on revient devant la carte du premier plan ===== */
  /* « Alors devant la prochaine carte, » : il arrive devant une carte */
  S(227, 9, 'cream', [
    sol(1150, 'cream'), ...pied(),
    E(MX, MY, menu('cream', { w: MW }), { a: 'drop', sfx: 'thud' }),
    A(320, 1150, { ...HERO, h: 780, x: -520, dir: 1, k: [{ d: 0, x: 0, dur: .8, dir: .5 }, { w: 230, d: .1, p: 'regarde', o: { gy: -4 } }] }),
    E(540, 1270, Tx('LA PROCHAINE CARTE', 98, P.coral), { a: 'up', d: .2, dist: 200 }),
  ]);
  /* « cherche le petit symbole. » : gros plan, la loupe se pose sur la place vide à côté du 20 */
  S(232, 9, 'green', [
    E(720, 740, menu('green', { w: 420 }), { a: 'none' }),
    E(893, 818, O.magnifier({ w: 150, ring: P.navy }), { a: 'right', d: .05, rot: 90, sfx: 'whoosh', loop: 'pulse', amp: .05, per: .7 }),
    A(310, 1600, { ...HERO, h: 1050, dir: .4, k: [{ d: 0, p: 'penche', o: { pen: 5, gy: -2, sl: 9 } }, { w: 234, p: 'penche', o: { pen: 6, gy: 0, eo: .7, sl: -2 } }] }),
    E(590, 310, Tx('CHERCHE LE SYMBOLE', 86, 'var(--a1)'), { a: 'down', d: .1, dist: 200 }),
  ]);
  /* « Et demande-toi… » : même cadre que le tout premier plan ; il réfléchit, puis reprend la pose du début */
  S(236, 9, 'yellow', [
    sol(1150, 'yellow'), ...pied(),
    E(MX, MY, menu('yellow', { w: MW }), { a: 'none' }),
    A(320, 1150, { ...HERO, h: 780, dir: .5, k: [{ d: 0, p: 'pense', o: { gx: 6 } }, { d: .8, p: 'regarde', o: { gy: -4 } }] }),
    E(540, 1270, Tx('ET DEMANDE-TOI…', 115, P.coral), { a: 'up', d: .05, dist: 200 }),
  ]);
})();
