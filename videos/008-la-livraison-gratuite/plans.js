/* Vidéo 008 — « La livraison gratuite dès 35 € » — version jouée par des personnages (05/12/2026 ; plans précédents : plans-v5.js)
   Plans calés sur les indices de mots de mots.json. Le fond suit le cycle de la palette. */
(function () {
  const { E, Tx, shot, PAL: P, TINT: T } = V;
  const cnt = o => `<span data-count='${JSON.stringify(o)}'></span>`;
  const svg = (w, vw, vh, inner) => `<svg width="${w}" height="${(w * vh) / vw}" viewBox="0 0 ${vw} ${vh}" style="overflow:visible">${inner}</svg>`;

  /* ----- objets propres à cette vidéo ----- */
  // panier d'achat générique
  O.panier = (o = {}) => {
    const { w = 520, fill = P.coral, ink = P.cream } = o;
    return svg(w, 520, 460,
      `<path d="M150,150 Q260,-60 370,150" fill="none" stroke="${fill}" stroke-width="30" stroke-linecap="round"/>
       <rect x="0" y="140" width="520" height="60" rx="20" fill="${fill}"/>
       <path d="M40,200 H480 L430,460 H90 Z" fill="${fill}"/>
       <g stroke="${ink}" stroke-width="16" stroke-linecap="round" opacity=".55"><path d="M170,250 L190,410 M260,250 V410 M350,250 L330,410"/></g>`);
  };
  // message de panier avec barre de progression (pct = remplissage de 0 à 1)
  O.msg = (l1, l2, pct, o = {}) => {
    const { w = 900, fill = P.cream, ink = P.navy, bar = P.coral, fs = 110 } = o;
    return svg(w, 900, 420,
      `<rect width="900" height="420" rx="44" fill="${fill}"/>
       <text x="450" y="140" text-anchor="middle" font-size="${fs}" fill="${ink}">${l1}</text>
       <text x="450" y="236" text-anchor="middle" font-size="62" fill="${ink}" opacity=".75">${l2}</text>
       <rect x="70" y="296" width="760" height="56" rx="28" fill="${ink}" opacity=".2"/>
       <rect x="70" y="296" width="${760 * pct}" height="56" rx="28" fill="${bar}"/>`);
  };
  // camion de livraison générique
  O.camion = (o = {}) => {
    const { w = 640, fill = P.cream, cab = P.yellow, ink = P.navy } = o;
    return svg(w, 640, 400,
      `<rect x="0" y="0" width="400" height="290" rx="22" fill="${fill}"/>
       <path d="M410,90 H540 L640,200 V290 H410 Z" fill="${cab}"/><path d="M450,120 H528 L590,196 H450 Z" fill="${ink}" opacity=".8"/>
       <rect x="0" y="280" width="640" height="34" rx="10" fill="${ink}"/>
       <circle cx="130" cy="320" r="70" fill="${ink}"/><circle cx="130" cy="320" r="28" fill="${fill}"/>
       <circle cx="510" cy="320" r="70" fill="${ink}"/><circle cx="510" cy="320" r="28" fill="${fill}"/>`);
  };
  // paire de chaussettes
  O.chaussettes = (o = {}) => {
    const { w = 420, fill = P.coral, band = P.cream } = o;
    const one = (x, r) => `<g transform="translate(${x},0) rotate(${r} 110 200)"><path d="M40,0 H180 V230 Q180,300 250,330 Q330,360 300,420 Q280,460 200,440 L80,400 Q40,385 40,330 Z" fill="${fill}"/><rect x="40" y="0" width="140" height="56" fill="${band}"/><path d="M48,300 Q60,372 120,400" fill="none" stroke="${band}" stroke-width="16" stroke-linecap="round" opacity=".7"/></g>`;
    return svg(w, 520, 470, one(0, -8) + one(190, 8));
  };
  // deux chocolats sans marque : un beau (dôme décoré) et un basique (carré)
  O.chocoBon = (o = {}) => {
    const { w = 420, dome = P.navy } = o;
    return svg(w, 420, 360,
      `<path d="M20,250 L60,360 H360 L400,250 Z" fill="${P.cream}"/>
       <g stroke="${T.cream2}" stroke-width="10"><path d="M110,262 L130,350 M210,262 V350 M310,262 L290,350"/></g>
       <path d="M40,260 Q40,20 210,20 Q380,20 380,260 Z" fill="${dome}"/>
       <path d="M90,170 Q150,110 210,170 T330,170" fill="none" stroke="${P.yellow}" stroke-width="20" stroke-linecap="round"/>
       <path d="M120,100 Q170,60 220,100 T310,100" fill="none" stroke="${P.yellow}" stroke-width="16" stroke-linecap="round"/>`);
  };
  O.chocoBasique = (o = {}) => {
    const { w = 300 } = o;
    return svg(w, 300, 240,
      `<rect x="0" y="40" width="300" height="200" rx="26" fill="${T.coral2}"/><rect x="26" y="0" width="248" height="200" rx="22" fill="${P.coral}"/>
       <rect x="56" y="30" width="188" height="140" rx="12" fill="none" stroke="${T.coral2}" stroke-width="12"/>`);
  };
  // drapeau d'arrivée
  O.drapeau = (o = {}) => {
    const { w = 420, ink = P.navy, light = P.cream } = o;
    let c = '';
    for (let r = 0; r < 4; r++) for (let k = 0; k < 5; k++) c += `<rect x="${60 + k * 68}" y="${20 + r * 60}" width="68" height="60" fill="${(r + k) % 2 ? ink : light}"/>`;
    return svg(w, 420, 560, `<rect x="60" y="20" width="340" height="240" fill="${light}"/>${c}<rect x="30" y="0" width="34" height="560" rx="17" fill="${ink}"/>`);
  };
  // paquet cadeau
  O.cadeau = (o = {}) => {
    const { w = 480, fill = P.coral, rib = P.yellow } = o;
    return svg(w, 480, 480,
      `<path d="M240,110 C140,-20 60,60 240,110 C420,60 340,-20 240,110 Z" fill="${rib}"/>
       <rect x="0" y="110" width="480" height="110" rx="16" fill="${fill}"/><rect x="34" y="220" width="412" height="260" rx="12" fill="${fill}"/>
       <rect x="34" y="220" width="412" height="30" fill="rgba(0,0,0,.2)"/><rect x="200" y="110" width="80" height="370" fill="${rib}"/>`);
  };
  // fenêtre de boutique en ligne générique
  O.ecran = (o = {}) => {
    const { w = 760, fill = P.cream, bar = P.navy, item = P.coral } = o;
    return svg(w, 760, 620,
      `<rect width="760" height="620" rx="36" fill="${fill}"/><path d="M0,36 a36,36 0 0 1 36,-36 H724 a36,36 0 0 1 36,36 V110 H0 Z" fill="${bar}"/>
       <circle cx="64" cy="56" r="18" fill="${P.coral}"/><circle cx="124" cy="56" r="18" fill="${P.yellow}"/><circle cx="184" cy="56" r="18" fill="${T.green2}"/>
       <path d="M300,210 Q380,268 460,210 L580,280 L520,370 L480,340 V550 H280 V340 L240,370 L180,280 Z" fill="${item}"/>`);
  };

  V.style = 2;        // charte validée le 26/11/2026
  V.keywords = [11, 11, 18, 21, 28, 28, 41, 50, 55, 57, 69, 82, 90, 96, 107, 114, 120, 128, 132, 137, 143, 156, 161, 174, 182, 191, 195, 227, 227];

  /* ----- aides (mêmes que les vidéos 001 et 009) ----- */
  const S = (w, scene, bg, html) => shot({ w, bg, scene, html });
  // personnage posé sur la ligne de sol `sol`, centré en xc (o.h = taille)
  const A = (xc, sol, o, an = {}) => E(xc, sol - o.h * .477, o.html ? o.html(o) : O.acteur(o), { a: 'none', cut: false, ...an });
  // point de l'écran (X, Y) → coordonnées du personnage, pour main: / mainG:
  const vers = (xc, sol, h, X, Y, xl = 0) => { const s = h / 700; return [Math.round((X - xc) / s - xl), Math.round((Y - (sol - 24 * s)) / s)]; };
  const sol = (y, bg) => E(540, y, O.rect(1300, 14, bg === 'green' ? 'rgba(255,255,255,.28)' : 'rgba(42,30,140,.16)', 7), { a: 'none', cut: false });

  /* ----- les personnages (toujours les mêmes d'un plan à l'autre) ----- */
  const HERO = { peau: '#FFCFB8', haut: P.coral, bas: P.navy, cheveux: '#2A1E8C', coiffure: 'court' };            // le client, « tu »
  const CH1 = { peau: '#C68B6A', haut: '#5B3BF5', bas: P.navy, cheveux: '#1B1260', coiffure: 'chignon', blouse: true };   // étude de 2007
  const CH2 = { peau: '#FFCFB8', haut: P.coral, bas: P.navy, cheveux: '#7A5CFF', coiffure: 'court', blouse: true };
  const CH3 = { peau: '#8D5A44', haut: P.coral, bas: P.navy, cheveux: '#1B1260', coiffure: 'boucle', blouse: true };      // les études suivantes
  const CH4 = { peau: '#FFCFB8', haut: '#5B3BF5', bas: P.navy, cheveux: '#2A1E8C', coiffure: 'long', blouse: true };
  const ET1 = { peau: '#8D5A44', haut: '#5B3BF5', bas: '#1B1260', cheveux: '#1B1260', coiffure: 'boucle' };       // participants et clients
  const ET2 = { peau: '#C68B6A', haut: '#7A5CFF', bas: '#1B1260', cheveux: '#1B1260', coiffure: 'long' };
  // le livreur : casquette ajoutée dans le groupe de la tête, colis tenu dans une main (avant-bras à l'horizontale)
  const CASQUETTE = `<path d="M-96 -566 Q0 -672 96 -566 Z" fill="#00A88A"/><rect x="-116" y="-576" width="232" height="20" rx="10" fill="#1B1260"/>`;
  const COLIS = `<rect x="-62" y="-118" width="124" height="112" rx="10" fill="#7A5CFF"/><rect x="-12" y="-118" width="24" height="112" fill="${P.yellow}"/><rect x="-62" y="-74" width="124" height="20" fill="${P.yellow}" opacity=".85"/>`;
  const livreur = c => o => O.acteur(o).replace('<g class="vis">', CASQUETTE + '<g class="vis">')
    .replace(`<g class="m${c}"><g class="o${c}" transform="rotate(180)"></g>`, `<g class="m${c}"><g class="o${c}" transform="rotate(180)"></g><g transform="rotate(${c === 'G' ? -90 : 90})">${COLIS}</g>`);
  const LIV = { peau: '#C68B6A', haut: '#00A88A', bas: '#1B1260', cheveux: '#1B1260', coiffure: 'court' };
  const LIVG = { ...LIV, html: livreur('G') }, LIVD = { ...LIV, html: livreur('D') };

  /* ----- décors propres à cette version ----- */
  const pan = (o = {}) => O.panier({ fill: P.coral, ink: '#FFFFFF', ...o });
  const msg = (o = {}) => O.msg('PLUS QUE 4 €', 'pour la livraison gratuite', .88, { fill: P.navy, ink: '#FFFFFF', bar: P.yellow, ...o });
  // téléphone géant générique (sans marque) sur son pied : l'écran de « toi »
  const tel = (w = 400) => svg(w, 400, 760,
    `<rect width="400" height="760" rx="56" fill="#1B1260"/><rect x="18" y="18" width="364" height="724" rx="40" fill="#FFFFFF"/>
     <rect x="150" y="34" width="100" height="18" rx="9" fill="#1B1260"/><rect x="44" y="80" width="190" height="16" rx="8" fill="#DCD6F5"/><circle cx="336" cy="88" r="16" fill="#DCD6F5"/>`);
  const pied = x => [E(x, 1085, O.rect(46, 130, '#1B1260', 0), { a: 'none' }), E(x, 1139, O.rect(230, 24, '#1B1260', 12), { a: 'none' })];
  const bouton = () => svg(250, 250, 72, `<rect width="250" height="72" rx="36" fill="${P.coral}"/><text x="125" y="52" text-anchor="middle" font-size="46" fill="#FFFFFF">AJOUTER</text>`);
  // socle d'exposition (avec ou sans lettre)
  const socle = (l = '') => svg(240, 240, 220, `<rect width="240" height="220" rx="18" fill="${P.navy}"/><rect width="240" height="36" rx="16" fill="#7A5CFF"/>${l ? `<text x="120" y="172" text-anchor="middle" font-size="130" fill="#FFFFFF">${l}</text>` : ''}`);
  // récapitulatif de commande : lignes + total (le montant du total est posé par-dessus, en compteur)
  const recu = rows => svg(440, 440, 600,
    `<path d="M0,24 a24,24 0 0 1 24,-24 H416 a24,24 0 0 1 24,24 V580 l-27.5,20 -27.5,-20 -27.5,20 -27.5,-20 -27.5,20 -27.5,-20 -27.5,20 -27.5,-20 -27.5,20 -27.5,-20 -27.5,20 -27.5,-20 -27.5,20 -27.5,-20 -27.5,20 -27.5,-20 Z" fill="#FFFFFF"/>
     <path d="M0,24 a24,24 0 0 1 24,-24 H416 a24,24 0 0 1 24,24 V84 H0 Z" fill="${P.navy}"/><text x="220" y="60" text-anchor="middle" font-size="46" fill="#FFFFFF">COMMANDE</text>
     ${rows.map((r, i) => `<text x="34" y="${160 + i * 72}" font-size="44" fill="${P.navy}">${r[0]}</text><text x="406" y="${160 + i * 72}" text-anchor="end" font-size="44" fill="${P.navy}">${r[1]}</text>`).join('')}
     <path d="M30,${130 + rows.length * 72} H410" stroke="${P.navy}" stroke-width="5" stroke-dasharray="14 10" opacity=".5"/>
     <text x="220" y="430" text-anchor="middle" font-size="44" fill="${P.navy}" opacity=".7">TOTAL</text>`);
  // table des deux chocolats
  const table = () => svg(520, 520, 200, `<rect width="520" height="200" rx="18" fill="#7A5CFF"/><rect width="520" height="36" rx="16" fill="#BDAEFF"/>`);
  // tableau sur chevalet
  const tableau = () => svg(520, 520, 800,
    `<path d="M120 420 L60 800 M400 420 L460 800" stroke="${P.navy}" stroke-width="18" stroke-linecap="round"/>
     <rect width="520" height="440" rx="26" fill="#FFFFFF"/><rect x="7" y="7" width="506" height="426" rx="21" fill="none" stroke="${P.navy}" stroke-width="14"/>`);
  // double flèche (l'écart entre deux prix)
  const ecart = () => svg(700, 700, 60, `<path d="M30 30 H670 M70 6 L26 30 L70 54 M630 6 L674 30 L630 54" fill="none" stroke="${P.coral}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>`);
  // étagère
  const etag = w => O.rect(w, 16, 'rgba(255,255,255,.55)', 8);
  const lit = { aD: 30, fD: -110, aG: 30, fG: -110, gy: 8, gx: 0, tete: 0, bc: .5 };

  /* ===== SCÈNE 1 — ACCROCHE : « Regarde bien ce message de livraison gratuite. » =====
     Il arrive devant son écran, se penche, montre le message qui sort de l'écran, et s'illumine. */
  S(0, 1, 'yellow', [
    sol(1150, 'yellow'),
    E(740, 640, tel(), { a: 'none' }), ...pied(740),
    E(740, 640, pan({ w: 190 }), { a: 'none' }),
    E(740, 930, bouton(), { a: 'none' }),
    A(260, 1150, { ...HERO, h: 700, x: -430, dir: 1, k: [
      { d: 0, x: 0, dur: .55, dir: .6 }, { w: 1, d: .1, p: 'penche', o: { gy: -3 } },
      { w: 3, p: 'montre', o: { gx: 7, gy: -5, bc: .9, bo: .4 } }, { w: 5, d: .1, p: 'montre', o: { gx: 7, gy: -7, eo: 1.35, bc: 1, bo: .7, sl: 10 }, act: 'hoche' }] }),
    E(740, 720, msg({ w: 350 }), { a: 'drop', d: .05, sfx: 'thud', m: [{ w: 3, dx: -60, dy: -350, s: 1.6, dur: .4, e: 'inOut', sfx: 'pop' }] }),
    E(540, 1270, Tx('REGARDE BIEN', 140, P.navy), { a: 'up', d: .1 }),
  ]);
  /* « Plus que 4 euros. » : gros plan, il lève les yeux vers le message, la tentation monte */
  S(7, 1, 'green', [
    A(350, 1560, { ...HERO, h: 1100, k: [{ d: 0, p: 'regarde', o: { gy: -8, sl: 9, bc: .6 } }, { w: 9, p: 'surpris', o: { bc: .9, bo: .7, pen: 0 } }, { w: 10, d: .15, p: 'pense', o: { gx: 6, gy: -6, bc: .5 } }] }),
    E(660, 400, msg({ w: 600 }), { a: 'right', sfx: 'pop', m: [{ w: 9, s: 1.06, dur: .2 }, { w: 9, d: .25, s: 1, dur: .2 }] }),
    E(790, 730, Tx('4 €', 220, 'var(--a1)'), { a: 'stamp', d: .25, rot: 6 }),
  ]);
  /* « Il vient de te faire ajouter un article. » : il hésite, se penche, appuie sur AJOUTER ; les chaussettes tombent dans le panier, il réalise */
  S(11, 1, 'cream', [
    sol(1150, 'cream'),
    E(750, 640, tel(), { a: 'none' }), ...pied(750),
    E(750, 590, pan({ w: 190 }), { a: 'none' }),
    E(750, 400, O.chaussettes({ w: 120 }), { a: 'down', dist: 160, w: 16, d: .12, m: [{ w: 16, d: .3, dy: 170, s: .8, dur: .35, e: 'inOut', sfx: 'thud' }] }),
    E(750, 820, bouton(), { a: 'none', m: [{ w: 16, d: .1, s: .9, dur: .1 }, { w: 16, d: .22, s: 1, dur: .2, sfx: 'click' }] }),
    E(750, 935, msg({ w: 300 }), { a: 'none' }),
    A(430, 1150, { ...HERO, h: 700, x: -140, dir: .6, k: [
      { d: 0, x: 0, dur: .5, p: 'pense', o: { gx: 6 } }, { w: 13, p: 'penche', o: { gy: 2, bc: .4 } },
      { w: 16, d: -.12, main: vers(430, 1150, 700, 640, 822), act: 'tap', o: { pen: 6, gx: 7, bc: .8 } }, { w: 18, p: 'surpris', act: 'sursaut', dir: 0 }] }),
    E(540, 1270, Tx('+ 1 ARTICLE', 140, P.coral), { a: 'up', w: 16, d: .3, sfx: 'stamp' }),
  ]);

  /* ===== SCÈNE 2 — LE TEST : il te parle, les deux paniers arrivent, il regarde l'un, l'autre, puis te laisse choisir ===== */
  S(19, 2, 'yellow', [
    sol(1180, 'yellow'),
    E(220, 1070, socle('A'), { a: 'left', w: 22, sfx: 'swish' }), E(220, 862, pan({ w: 230 }), { a: 'left', w: 22 }),
    E(840, 1070, socle('B'), { a: 'right', w: 23 }), E(840, 862, pan({ w: 230 }), { a: 'right', w: 23 }),
    A(540, 1180, { ...HERO, h: 660, k: [
      { d: 0, p: 'montre', o: { gx: 0, gy: 0, bc: .9, bo: .4 }, act: 'hoche' }, { w: 22, p: 'regardeG', o: { aG: 60, fG: 20 } },
      { w: 23, d: .12, p: 'regarde', o: { aD: 60, fD: 20 } }, { w: 25, p: 'hausse', o: { bc: .6 } }, { w: 27, p: 'tend', o: { gx: 0, tete: 0, pen: 0, bc: .9, bo: .5, aD: 80, fD: 0 } }] }),
    E(540, 320, Tx('FAIS LE TEST', 160, P.navy), { a: 'down', sfx: 'pop' }),
    E(540, 1275, Tx('À TOI DE CHOISIR', 104, P.coral), { a: 'up', w: 24, dist: 200 }),
  ]);

  /* ===== SCÈNE 3 — PANIER A ===== */
  /* « Panier A : 31 euros d'achats, » : il arrive devant son panier, le prix tombe, il approuve */
  S(28, 3, 'green', [
    sol(1160, 'green'),
    E(770, 1050, socle('A'), { a: 'none' }), E(770, 838, pan({ w: 250 }), { a: 'pop', d: .1, sfx: 'pop' }),
    E(760, 560, O.tag('31 €', { w: 380, sub: 'd’achats' }), { a: 'drop', w: 30, sfx: 'thud', rot: -4 }),
    A(320, 1160, { ...HERO, h: 700, x: -380, dir: 1, k: [{ d: 0, x: 0, dur: .6, dir: .5 }, { w: 30, p: 'montre', o: { gy: -5, bc: .8 }, act: 'hoche' }, { w: 32, p: 'fier', dir: 0 }] }),
    E(540, 320, Tx('PANIER A', 180, 'var(--a1)'), { a: 'down', sfx: 'stamp' }),
  ]);
  /* « plus 4 euros 90 de livraison. » : le livreur tend le colis, les frais tombent, il déchante et sort un billet */
  S(33, 3, 'cream', [
    sol(1160, 'cream'),
    A(790, 1160, { ...LIVG, h: 680, dir: -.6, k: [{ d: 0, o: { aG: 15, fG: 75, bc: .7 } }, { w: 34, o: { aG: 62, fG: 28, bc: .8, pen: -4 } }, { w: 36, o: { aG: 62, fG: 28, bc: .9, bo: .3, pen: -4 }, act: 'hoche' }] }),
    A(240, 1160, { ...HERO, h: 680, dir: .5, k: [{ d: 0, p: 'joie', o: { bo: .6 } }, { w: 34, d: .15, p: 'surpris', act: 'sursaut' }, { w: 36, p: 'decu', o: { gx: 6 } }, { w: 37, p: 'tend', tient: 'billet', o: { bc: -.5, sa: 6 } }] }),
    E(500, 370, O.tag('+ 4,90 €', { w: 480, fs: 130, fill: P.navy, ink: '#FFFFFF' }), { a: 'drop', w: 34, sfx: 'thud', rot: -3 }),
    E(540, 1275, Tx('LA LIVRAISON', 140, P.coral), { a: 'up', d: .1, sfx: 'whoosh' }),
  ]);
  /* « Total : 35 euros 90. » : le récapitulatif tombe, le total grimpe, il hausse les épaules */
  S(38, 3, 'yellow', [
    sol(1150, 'yellow'),
    E(720, 600, recu([['ACHATS', '31 €'], ['LIVRAISON', '4,90 €']]), { a: 'down', dist: 300, sfx: 'stamp' }),
    E(720, 800, Tx(cnt({ from: 31, to: 35.9, w: 39, dur: .8, dec: 2, suf: ' €', sfx: 'tick' }), 120, P.coral), { a: 'pop', d: .15 }),
    A(250, 1150, { ...HERO, h: 700, k: [{ d: 0, p: 'regarde', o: { gy: -4 } }, { w: 39, p: 'penche', o: { sl: 9, gy: -2 } }, { w: 40, p: 'hausse', o: { gx: 6, bc: .2 } }] }),
    E(540, 1262, Tx('TOTAL', 130, P.navy), { a: 'up', d: .1 }),
  ]);

  /* ===== SCÈNE 4 — PANIER B ===== */
  /* « Panier B : tu ajoutes des chaussettes à 9 euros. » : il arrive, lève les chaussettes, les lâche dans le panier */
  S(41, 4, 'green', [
    sol(1160, 'green'),
    E(290, 1050, socle('B'), { a: 'none' }), E(290, 838, pan({ w: 250 }), { a: 'pop', d: .1, sfx: 'pop' }),
    E(585, 705, O.chaussettes({ w: 150 }), { a: 'pop', w: 44, sfx: 'pop', m: [{ w: 46, dx: -295, dy: 70, r: -20, s: .9, dur: .35, e: 'inOut', sfx: 'thud' }] }),
    A(780, 1160, { ...HERO, h: 700, x: 380, dir: -1, k: [
      { d: 0, x: 0, dur: .6, dir: -.5 }, { w: 44, d: -.1, mainG: vers(780, 1160, 700, 590, 650), o: { gx: -6, gy: -4, bc: .8 } },
      { w: 46, mainG: vers(780, 1160, 700, 570, 740), o: { gx: -8, pen: -6, bc: .9 } }, { w: 48, p: 'fier', dir: 0 }] }),
    E(330, 560, O.tag('+ 9 €', { w: 360 }), { a: 'drop', w: 47, sfx: 'pop', rot: -4 }),
    E(540, 320, Tx('PANIER B', 180, 'var(--a1)'), { a: 'down', sfx: 'stamp' }),
  ]);
  /* « Livraison offerte. » : le livreur tend le colis, zéro euro, il saute de joie */
  S(50, 4, 'cream', [
    sol(1160, 'cream'),
    A(290, 1160, { ...LIVD, h: 680, dir: .6, k: [{ d: 0, o: { aD: 62, fD: 28, bc: 1, bo: .5, pen: 4 } }] }),
    A(790, 1160, { ...HERO, h: 680, dir: -.4, k: [{ d: 0, p: 'joie', act: 'saut' }] }),
    E(540, 330, Tx('OFFERTE', 210, P.coral), { a: 'stamp', sfx: 'stamp' }),
    E(470, 590, O.tag('0 €', { w: 240, fill: P.yellow }), { a: 'pop', d: .1, rot: -5, sfx: 'whoosh' }),
  ]);
  /* « Total : 40 euros. » : le récapitulatif du panier B, il lève le pouce, fier de son coup */
  S(52, 4, 'yellow', [
    sol(1150, 'yellow'),
    E(330, 600, recu([['ACHATS', '31 €'], ['CHAUSSETTES', '9 €'], ['LIVRAISON', '0 €']]), { a: 'down', dist: 300, sfx: 'stamp' }),
    E(330, 800, Tx(cnt({ from: 31, to: 40, d: .3, dur: .45, suf: ' €', sfx: 'tick' }), 130, P.coral), { a: 'pop', d: .15, m: [{ w: 53, d: .2, s: 1.12, dur: .2, sfx: 'pop' }] }),
    A(800, 1150, { ...HERO, h: 700, dir: -.3, k: [{ d: 0, p: 'regardeG', o: { gy: -4, bc: .6 } }, { w: 53, d: .1, p: 'leve', o: { bc: 1, bo: .6 }, dir: 0 }] }),
    E(540, 1262, Tx('TOTAL', 130, P.navy), { a: 'up', d: .1 }),
  ]);
  /* « Tu prends lequel ? Si tu as dit B, » : il regarde A, puis B, te pose la question, puis désigne B */
  S(55, 4, 'green', [
    sol(1180, 'green'),
    E(250, 450, O.tag('35,90 €', { w: 380, fs: 120, sub: 'panier A' }), { a: 'left', sfx: 'pop', rot: -3 }),
    E(775, 450, O.tag('40 €', { w: 340, sub: 'panier B' }), { a: 'right', d: .1, rot: 3, m: [{ w: 62, s: 1.12, dur: .25, sfx: 'pop' }] }),
    A(540, 1180, { ...HERO, h: 660, k: [
      { d: 0, p: 'regardeG', o: { gy: -6 } }, { w: 56, d: .1, p: 'regarde', o: { gy: -6 } }, { w: 57, d: .1, p: 'hausse', o: { gx: 0 } },
      { w: 60, p: 'pense', o: { gx: 0, gy: 0 } }, { w: 62, p: 'montre', o: { gy: -5, bc: .8 }, act: 'hoche' }] }),
    E(540, 1275, Tx('LEQUEL ?', 130, 'var(--a1)'), { a: 'up', d: .15 }),
  ]);

  /* ===== SCÈNE 5 — LA RÉVÉLATION ===== */
  /* « tu viens de payer 4 euros 10 de plus… » : il est content de lui, l'étiquette tombe, il sursaute */
  S(63, 5, 'cream', [
    sol(1160, 'cream'),
    A(320, 1160, { ...HERO, h: 720, k: [{ d: 0, p: 'fier', o: { bc: 1 } }, { w: 66, p: 'regarde', o: { gy: -8, sl: 8 } }, { w: 67, d: .05, p: 'surpris', act: 'sursaut' }, { w: 69, d: .1, p: 'douleur' }] }),
    E(750, 600, O.tag('+ 4,10 €', { w: 400, fs: 125, fill: P.coral, ink: '#FFFFFF' }), { a: 'drop', w: 66, sfx: 'thud', rot: 4, loop: 'swing', amp: 3, per: 1.1 }),
    E(540, 320, Tx('TU PAIES', 170, P.navy), { a: 'down' }),
    E(540, 1265, Tx('DE PLUS', 130, P.coral), { a: 'up', w: 67, d: .2, m: [{ w: 69, s: 1.1, dur: .2, sfx: 'stamp' }] }),
  ]);
  /* « pour économiser 4 euros 90. » : il refait le compte, compare les deux étiquettes, et secoue la tête */
  S(71, 5, 'yellow', [
    sol(1160, 'yellow'),
    E(290, 560, O.tag('+ 4,10 €', { w: 400, fs: 125, fill: P.coral, ink: '#FFFFFF' }), { a: 'none', rot: -3 }),
    E(290, 820, O.tag('4,90 €', { w: 400, fs: 125, sub: 'de livraison' }), { a: 'drop', w: 73, sfx: 'thud', rot: 3 }),
    A(760, 1160, { ...HERO, h: 720, dir: -.3, k: [{ d: 0, p: 'pense', o: { gx: -6, gy: -3 } }, { w: 72, p: 'pencheG', o: { gy: -2, sl: 8 } }, { w: 73, d: .15, p: 'hausse', o: { gx: -7, eo: 1.3 } }, { w: 74, d: .2, p: 'decu', act: 'non' }] }),
    E(540, 320, Tx('POUR ÉCONOMISER', 125, P.navy), { a: 'down', sfx: 'pop' }),
  ]);
  /* « Et des chaussettes, tu n'en cherchais pas. » : il tient les chaussettes à bout de bras, perplexe, fait non, hausse l'épaule */
  S(75, 5, 'green', [
    sol(1160, 'green'),
    E(695, 795, O.chaussettes({ w: 200 }), { a: 'pop', sfx: 'pop', m: [{ w: 79, r: -8, dur: .1, sfx: 'buzz' }, { w: 79, d: .12, r: 8, dur: .12 }, { w: 79, d: .26, r: 0, dur: .15 }] }),
    A(420, 1160, { ...HERO, h: 760, k: [
      { d: 0, main: vers(420, 1160, 760, 690, 690), o: { gx: 7, gy: 1, sl: 8, tete: 6 } }, { w: 77, d: .2, main: vers(420, 1160, 760, 690, 690), o: { gx: 7, gy: 1, sl: 8, sa: 5, tete: 10, bc: -.2 } },
      { w: 79, main: vers(420, 1160, 760, 690, 690), o: { gx: 0, gy: 0, sl: 4, tete: 0, bc: -.3 }, act: 'non' }, { w: 80, d: .25, main: vers(420, 1160, 760, 690, 690), o: { gx: 0, gy: 0, aG: 26, fG: 88, sl: 9, tete: 8, bc: -.2, sh: 14 } }] }),
    E(800, 420, Tx('?', 280, 'var(--a1)'), { a: 'pop', w: 77, rot: 10, sfx: 'pop', loop: 'swing', amp: 6, per: 1.1 }),
    E(540, 1275, Tx('PAS CHERCHÉES', 140), { a: 'up', w: 78, sfx: 'stamp' }),
  ]);

  /* ===== SCÈNE 6 — LE CERVEAU ET LE GRATUIT ===== */
  /* « Pourquoi ? Parce que ton cerveau ne traite pas » : gros plan, il se gratte le menton, le cerveau apparaît, il fait non */
  S(82, 6, 'cream', [
    A(350, 1560, { ...HERO, h: 1100, k: [{ d: 0, p: 'pense', o: { gx: 0, gy: 0 } }, { w: 85, p: 'pense', o: { gx: 7, gy: -8, sl: 10 } }, { w: 87, d: .1, p: 'pense', o: { gx: 7, gy: -8 }, act: 'non' }] }),
    E(650, 330, Tx('POURQUOI ?', 120, P.navy), { a: 'down', sfx: 'pop' }),
    E(790, 640, O.brain({ w: 300, fill: P.coral, fold: '#FFFFFF' }), { a: 'pop', w: 85, sfx: 'pop', loop: 'float', amp: 8, per: 1.2 }),
    E(760, 875, Tx('TON CERVEAU', 76, P.coral), { a: 'up', w: 85, d: .1, dist: 160 }),
  ]);
  /* « gratuit comme un prix normal. » : entre les deux étiquettes, il n'a d'yeux que pour le zéro */
  S(90, 6, 'yellow', [
    sol(1160, 'yellow'),
    E(215, 660, O.tag('9 €', { w: 300 }), { a: 'left', rot: -4 }),
    E(800, 520, O.tag('0 €', { w: 300, fill: P.yellow }), { a: 'right', sfx: 'pop', rot: 4, loop: 'pulse', amp: .04, per: .6 }),
    A(520, 1160, { ...HERO, h: 700, k: [{ d: 0, p: 'montre', o: { gy: -4, eo: 1.35, bc: 1, bo: .6 } }, { w: 92, p: 'regardeG', o: { bc: -.2, sa: 4 }, act: 'non' }, { w: 93, d: .25, p: 'montre', o: { gy: -4, eo: 1.35, bc: 1, bo: .7 }, act: 'saut' }] }),
    E(540, 310, Tx('GRATUIT', 200, P.coral), { a: 'stamp', sfx: 'stamp' }),
    E(540, 1275, Tx('PAS UN PRIX NORMAL', 105, P.navy), { a: 'up', w: 92, dist: 200 }),
  ]);

  /* ===== SCÈNE 7 — LES DEUX CHOCOLATS ===== */
  /* « En 2007, des chercheurs proposent » : les deux chercheurs entrent, l'une salue, puis ils tendent la main */
  S(95, 7, 'green', [
    sol(1210, 'green'),
    E(540, 430, Tx(cnt({ from: 1990, to: 2007, d: .1, dur: .5, sfx: 'tick' }), 340), { a: 'pop' }),
    A(310, 1210, { ...CH1, h: 640, x: -440, k: [{ d: 0, x: 0, dur: .62 }, { d: .64, p: 'leveG', dir: 0 }, { w: 99, p: 'tend', o: { bc: .8 } }] }),
    A(760, 1210, { ...CH2, h: 640, x: 440, k: [{ d: .08, x: 0, dur: .62 }, { d: .72, p: 'fier', dir: 0 }, { w: 99, d: .1, p: 'tendG', o: { bc: .8 } }] }),
    E(540, 1285, Tx('DES CHERCHEURS', 104), { a: 'up', w: 97, dist: 200 }),
  ]);
  /* « deux chocolats. » : la table, les deux chocolats, chacun présente le sien */
  S(100, 7, 'yellow', [
    sol(1230, 'yellow'),
    A(165, 1230, { ...CH1, h: 640, dir: .4, k: [{ d: 0, p: 'montre', o: { gx: 7, gy: 3, bc: .8 } }] }),
    A(900, 1230, { ...CH2, h: 640, dir: -.4, k: [{ d: 0, p: 'montreG', o: { gx: -7, gy: 3, bc: .8 } }] }),
    E(540, 1130, table(), { a: 'none' }),
    E(420, 920, O.chocoBon({ w: 260 }), { a: 'pop', sfx: 'pop' }),
    E(670, 950, O.chocoBasique({ w: 200 }), { a: 'pop', d: .12, sfx: 'pop' }),
    E(540, 330, Tx('2 CHOCOLATS', 170, P.navy), { a: 'down' }),
  ]);
  /* « Un très bon, à une quinzaine de centimes. » : la chercheuse le présente, toi tu en as l'eau à la bouche ; le prix tombe */
  S(102, 7, 'green', [
    sol(1200, 'green'),
    A(180, 1200, { ...CH1, h: 620, dir: .4, k: [{ d: 0, p: 'montre', o: { gx: 7, gy: 2, bc: .8 } }, { w: 107, d: -.1, p: 'leve', o: { gx: 6, gy: -6 } }] }),
    E(500, 1090, socle(), { a: 'none' }),
    E(500, 873, O.chocoBon({ w: 250 }), { a: 'pop', sfx: 'pop', m: [{ w: 103, s: 1.1, dur: .2 }, { w: 104, d: .2, s: 1, dur: .2 }] }),
    A(830, 1200, { ...HERO, h: 620, dir: -.5, k: [{ d: 0, p: 'pencheG', o: { eo: 1.3, bc: .9, bo: .4 } }, { w: 104, p: 'joie', o: { gx: -6 } }, { w: 107, p: 'regardeG', o: { gy: -8, sl: 8 } }, { w: 108, d: .2, p: 'pense', o: { gx: -5, gy: -5 }, act: 'hoche' }] }),
    E(500, 560, O.tag('15 c', { w: 340, sub: 'environ' }), { a: 'drop', w: 107, sfx: 'thud', rot: -3 }),
    E(540, 310, Tx('TRÈS BON', 170, 'var(--a1)'), { a: 'stamp', w: 103, sfx: 'stamp' }),
  ]);
  /* « Un basique, à un centime. » : le chercheur présente le basique, toi tu boudes, bras croisés */
  S(110, 7, 'yellow', [
    sol(1200, 'yellow'),
    A(220, 1200, { ...HERO, h: 620, dir: .5, k: [{ d: 0, p: 'croise', o: { gx: 7, bc: -.1 } }, { w: 111, d: .15, p: 'hausse', o: { gx: 7 } }, { w: 113, d: .1, p: 'regarde', o: { gy: -8, sl: 9, bc: .2 } }] }),
    E(540, 1090, socle(), { a: 'none' }),
    E(540, 896, O.chocoBasique({ w: 210 }), { a: 'pop', sfx: 'pop' }),
    A(880, 1200, { ...CH2, h: 620, dir: -.4, k: [{ d: 0, p: 'montreG', o: { gx: -7, gy: 2, bc: .8 } }, { w: 113, d: -.1, p: 'leveG', o: { gx: -6, gy: -6 } }] }),
    E(540, 560, O.tag('1 c', { w: 340 }), { a: 'drop', w: 113, sfx: 'thud', rot: 3 }),
    E(540, 310, Tx('BASIQUE', 170, 'var(--a1)'), { a: 'stamp', w: 111, sfx: 'stamp' }),
  ]);
  /* « La grande majorité prend le bon. » : les trois participants marchent vers le bon chocolat et lèvent les bras */
  S(115, 7, 'green', [
    sol(1210, 'green'),
    E(230, 640, etag(300), { a: 'none' }), E(230, 528, O.chocoBon({ w: 240 }), { a: 'none' }),
    E(850, 640, etag(230), { a: 'none' }), E(850, 564, O.chocoBasique({ w: 170 }), { a: 'none' }),
    A(140, 1210, { ...ET1, h: 540, x: 330, k: [{ d: 0, x: 0, dur: .7 }, { w: 118, p: 'leveG', o: { bc: 1, bo: .5 }, dir: 0 }] }),
    A(350, 1210, { ...HERO, h: 540, x: 330, k: [{ d: .1, x: 0, dur: .7 }, { w: 118, d: .08, p: 'joie', act: 'saut', dir: 0 }] }),
    A(560, 1210, { ...ET2, h: 540, x: 330, k: [{ d: .2, x: 0, dur: .7 }, { w: 118, d: .16, p: 'leveG', o: { bc: 1 }, dir: -.4 }] }),
    E(230, 372, O.crown({ w: 170 }), { a: 'drop', w: 118, sfx: 'ding' }),
    E(540, 1285, Tx('LA GRANDE MAJORITÉ', 100), { a: 'up', w: 116, dist: 200 }),
  ]);
  /* « Puis ils baissent les deux prix » : le chercheur attrape les deux étiquettes et les fait descendre */
  S(121, 7, 'yellow', [
    sol(1190, 'yellow'),
    E(235, 640, O.tag('15 c', { w: 270 }), { a: 'none', m: [{ w: 123, dy: 200, dur: .4, e: 'inOut', sfx: 'fall' }] }),
    E(815, 640, O.tag('1 c', { w: 270 }), { a: 'none', m: [{ w: 123, d: .06, dy: 200, dur: .4, e: 'inOut' }] }),
    A(540, 1190, { ...CH2, h: 700, k: [
      { d: 0, mainG: vers(540, 1190, 700, 385, 645), main: vers(540, 1190, 700, 672, 645), o: { bc: .8, sl: 6 } },
      { w: 123, d: -.08, mainG: vers(540, 1190, 700, 385, 845), main: vers(540, 1190, 700, 672, 845), o: { bc: 1, bo: .4, hy: 14, gy: 5 } },
      { w: 126, mainG: vers(540, 1190, 700, 385, 845), main: vers(540, 1190, 700, 672, 845), o: { bc: 1, bo: .2, hy: 6 }, act: 'hoche' }] }),
    E(540, 320, Tx('ILS BAISSENT', 160, P.navy), { a: 'down', sfx: 'swish' }),
    E(540, 1285, Tx('LES 2 PRIX', 120, P.coral), { a: 'up', w: 122 }),
  ]);
  /* « d'un centime. » : les deux chercheurs montrent les nouveaux prix */
  S(127, 7, 'green', [
    sol(1180, 'green'),
    A(175, 1180, { ...CH1, h: 620, dir: .4, k: [{ d: 0, p: 'montre', o: { gx: 7, gy: -3, bc: .8 } }] }),
    A(895, 1180, { ...CH2, h: 620, dir: -.4, k: [{ d: 0, p: 'montreG', o: { gx: -7, gy: -3, bc: .8 } }] }),
    E(540, 520, O.tag('14 c', { w: 330, fill: P.yellow }), { a: 'pop', sfx: 'click', rot: -3 }),
    E(540, 750, O.tag('0 c', { w: 330, fill: P.yellow }), { a: 'pop', d: .08, rot: 3 }),
    E(540, 1282, Tx('− 1 CENTIME', 125, 'var(--a1)'), { a: 'stamp', d: .1, sfx: 'stamp' }),
  ]);
  /* « L'écart reste le même. » : bras écartés entre les deux prix, il mesure, puis hausse les épaules */
  S(129, 7, 'cream', [
    sol(1180, 'cream'),
    E(215, 610, O.tag('14 c', { w: 290, fill: P.navy, ink: '#FFFFFF' }), { a: 'left', sfx: 'swish' }),
    E(825, 610, O.tag('0 c', { w: 260, fill: P.navy, ink: '#FFFFFF' }), { a: 'right', d: .06 }),
    E(540, 470, ecart(), { a: 'pop', d: .1 }),
    A(540, 1180, { ...HERO, h: 660, k: [{ d: 0, p: 'regardeG', o: { aG: 84, fG: 6, aD: 84, fD: 6, gy: -5 } }, { w: 130, d: .15, p: 'regarde', o: { aG: 84, fG: 6, aD: 84, fD: 6, gy: -5 } }, { w: 132, p: 'hausse', o: { gx: 0 } }] }),
    E(540, 300, Tx('MÊME ÉCART', 150, P.coral), { a: 'stamp', d: .35, m: [{ w: 132, s: 1.08, dur: .2, sfx: 'stamp' }] }),
  ]);
  /* « Mais le basique devient » : le chercheur colle le nouveau prix sur le basique */
  S(133, 7, 'green', [
    sol(1200, 'green'),
    E(400, 1090, socle(), { a: 'none' }),
    E(400, 896, O.chocoBasique({ w: 210 }), { a: 'none' }),
    E(400, 620, O.tag('0 c', { w: 340, fill: P.yellow }), { a: 'drop', d: .1, sfx: 'thud', rot: -3 }),
    A(790, 1200, { ...CH2, h: 660, dir: -.4, k: [{ d: 0, p: 'montreG', o: { gx: -7, gy: -2, bc: 1, bo: .4 } }, { w: 136, p: 'montreG', o: { gx: 0, gy: 0, bc: 1 }, act: 'hoche' }] }),
    E(540, 320, Tx('LE BASIQUE', 170, 'var(--a1)'), { a: 'down' }),
  ]);
  /* « gratuit. La majorité » : gros plan, tes yeux s'écarquillent, tu sautes et tu tends la main */
  S(137, 7, 'yellow', [
    E(770, 760, O.burst({ w: 380, col: '#FFFFFF' }), { a: 'pop', loop: 'spin', per: 6 }),
    E(770, 760, O.chocoBasique({ w: 210 }), { a: 'pop', d: .05, loop: 'float', amp: 8, per: 1.2 }),
    A(350, 1540, { ...HERO, h: 1050, k: [{ d: 0, p: 'surpris', o: { bc: .8 } }, { w: 138, p: 'joie', o: { gx: 7, eo: 1.3 }, act: 'saut' }, { w: 139, d: .2, p: 'tend', o: { gx: 8, eo: 1.3, bc: 1, bo: .7 } }] }),
    E(540, 320, Tx('GRATUIT', 210, P.coral), { a: 'stamp', sfx: 'stamp' }),
  ]);
  /* « bascule sur le gratuit. » : les trois participants traversent l'écran vers le chocolat gratuit */
  S(140, 7, 'green', [
    sol(1190, 'green'),
    E(230, 640, etag(300), { a: 'none' }), E(230, 528, O.chocoBon({ w: 240 }), { a: 'none' }),
    E(850, 640, etag(230), { a: 'none' }), E(850, 564, O.chocoBasique({ w: 170 }), { a: 'none' }),
    E(850, 430, O.tag('0 c', { w: 200, fill: P.yellow }), { a: 'none', m: [{ d: .5, s: 1.15, dur: .2, sfx: 'ding' }] }),
    A(480, 1190, { ...ET1, h: 540, x: -440, k: [{ d: .16, x: 0, dur: .7 }, { d: .9, p: 'leve', o: { bc: 1, bo: .5 }, dir: .4 }] }),
    A(690, 1190, { ...HERO, h: 540, x: -440, k: [{ d: .08, x: 0, dur: .7 }, { d: .82, p: 'joie', act: 'saut', dir: 0 }] }),
    A(900, 1190, { ...ET2, h: 540, x: -440, k: [{ d: 0, x: 0, dur: .7 }, { d: .74, p: 'leve', o: { bc: 1 }, dir: 0 }] }),
    E(540, 1285, Tx('BASCULE', 120, 'var(--a1)'), { a: 'stamp', sfx: 'stamp' }),
  ]);
  /* « Pour un seul centime d'écart, comme avant. Ça s'appelle » : il fixe la pièce, la montre, hausse les épaules, puis lève le doigt */
  S(144, 7, 'cream', [
    sol(1170, 'cream'),
    A(350, 1170, { ...HERO, h: 760, k: [{ d: 0, p: 'pense', o: { gx: 6, gy: -4 } }, { w: 147, p: 'montre', o: { gy: -4, sl: 10, bo: .3, bc: 0 } }, { w: 149, p: 'hausse', o: { gx: 0 } }, { w: 151, p: 'leve', o: { bc: .8, bo: .3 }, act: 'hoche' }] }),
    E(770, 610, O.coin('1', { w: 280 }), { a: 'pop', w: 145, sfx: 'coin', loop: 'float', amp: 8, per: 1.3 }),
    E(540, 310, Tx('POUR 1 CENTIME', 135, P.navy), { a: 'down', d: .05, dist: 200 }),
    E(540, 1280, Tx('COMME AVANT', 140, P.coral), { a: 'up', w: 149, sfx: 'pop' }),
  ]);

  /* ===== SCÈNE 8 — LE NOM, ET LA NUANCE ===== */
  /* « l'effet du prix zéro. Depuis, » : la chercheuse dévoile le nom sur le tableau et saute */
  S(153, 8, 'yellow', [
    sol(1220, 'yellow'),
    E(640, 820, tableau(), { a: 'none' }),
    E(640, 495, Tx("L'EFFET DU", 70, P.navy), { a: 'down', dist: 120 }),
    E(640, 612, Tx('PRIX', 120, P.coral), { a: 'stamp', w: 155, sfx: 'stamp' }),
    E(640, 758, Tx('ZÉRO', 150, P.coral), { a: 'stamp', w: 156, sfx: 'stamp' }),
    A(190, 1220, { ...CH1, h: 660, dir: .4, k: [{ d: 0, p: 'montre', o: { gx: 7, gy: -3, bc: .8 } }, { w: 156, p: 'joie', o: { gx: 6 }, act: 'saut' }, { w: 157, d: .15, p: 'regarde', o: { gy: -3 } }] }),
    E(540, 300, Tx("ÇA S'APPELLE", 120, P.navy), { a: 'down', sfx: 'pop' }),
  ]);
  /* « d'autres études l'ont nuancé. » : deux autres chercheurs arrivent avec leurs résultats, la première écoute */
  S(158, 8, 'green', [
    sol(1185, 'green'),
    A(220, 1185, { ...CH1, h: 620, dir: .4, k: [{ d: 0, p: 'croise', o: { gx: 7 } }, { w: 161, p: 'pense', o: { gx: 6, gy: -3 } }] }),
    A(545, 1185, { ...CH3, h: 620, tient: 'feuille', x: 420, k: [{ d: 0, x: 0, dur: .6 }, { w: 160, d: -.1, p: 'leve', o: { bc: .3 }, dir: 0 }] }),
    A(850, 1185, { ...CH4, h: 620, tient: '-:feuille', x: 420, k: [{ d: .1, x: 0, dur: .6 }, { w: 160, p: 'regardeG', o: { gy: -5 }, act: 'hoche', dir: 0 }] }),
    E(540, 320, Tx("D'AUTRES ÉTUDES", 130), { a: 'down' }),
    E(540, 1285, Tx('NUANCÉ', 120, 'var(--a1)'), { a: 'up', w: 159, m: [{ w: 161, s: 1.1, dur: .2, sfx: 'stamp' }] }),
  ]);
  /* « Il dépend du contexte. » : le chercheur pèse d'un côté, puis de l'autre */
  S(162, 8, 'yellow', [
    sol(1180, 'yellow'),
    E(200, 560, O.arrow({ w: 230, fill: P.coral }), { a: 'up', rot: -90, sfx: 'rise' }),
    E(870, 540, O.arrow({ w: 230, fill: P.navy }), { a: 'down', d: .1, rot: 90 }),
    A(540, 1180, { ...CH3, h: 740, k: [{ d: 0, p: 'hausse' }, { w: 163, d: .1, p: 'hausse', o: { aG: 70, fG: 40, aD: 8, fD: 60, pen: -6, tete: -6, gx: -6 } }, { w: 164, d: .15, p: 'hausse', o: { aD: 70, fD: 40, aG: 8, fG: 60, pen: 6, tete: 6, gx: 6 } }] }),
    E(540, 310, Tx('ÇA DÉPEND', 180, P.navy), { a: 'stamp', sfx: 'stamp' }),
    E(540, 1275, Tx('DU CONTEXTE', 130, P.coral), { a: 'up', d: .2 }),
  ]);

  /* ===== SCÈNE 9 — LE SITE DE MODE ===== */
  /* « Et sur un site de mode, » : il parcourt la boutique en ligne et touche l'écran */
  S(166, 9, 'green', [
    sol(1150, 'green'),
    E(745, 965, O.rect(40, 370, '#1B1260', 0), { a: 'none' }), E(745, 1139, O.rect(230, 24, '#1B1260', 12), { a: 'none' }),
    E(745, 600, O.ecran({ w: 430, fill: '#FFFFFF' }), { a: 'pop', sfx: 'pop', m: [{ w: 169, d: .1, s: 1.05, dur: .12 }, { w: 169, d: .25, s: 1, dur: .2 }] }),
    A(400, 1150, { ...HERO, h: 700, dir: .5, k: [{ d: 0, p: 'penche', o: { gy: -2, bc: .6 } }, { w: 169, d: -.15, main: vers(400, 1150, 700, 565, 690), act: 'tap', o: { gx: 7, bc: .8 } }, { w: 171, p: 'regarde', o: { bc: .9, gy: -3 } }] }),
    E(540, 1270, Tx('SITE DE MODE', 140), { a: 'up', d: .1 }),
  ]);
  /* « avec un seuil de livraison gratuite, les clients dépensaient » : trois clients lèvent les yeux vers le message, puis ajoutent chacun un article */
  S(172, 9, 'yellow', [
    sol(1185, 'yellow'),
    E(540, 400, O.msg('LIVRAISON GRATUITE', 'à partir d’un montant', .7, { w: 760, fs: 96, fill: P.navy, ink: '#FFFFFF', bar: P.yellow }), { a: 'drop', sfx: 'pop' }),
    ...[[150, ET1], [450, HERO], [750, ET2]].flatMap(([x, c], i) => [
      E(x + 140, 1122, pan({ w: 140 }), { a: 'none' }),
      E(x + 150, 915, O.chaussettes({ w: 80 }), { a: 'pop', w: 177, d: .25 + i * .14, m: [{ w: 177, d: .6 + i * .14, dy: 160, dur: .3, e: 'inOut', sfx: i ? undefined : 'thud' }] }),
      A(x, 1185, { ...c, h: 540, dir: .3, k: [{ d: i * .08, p: 'regarde', o: { gy: -8, sl: 8 } }, { w: 174, d: i * .1, p: 'pense', o: { gy: -7 }, act: 'hoche' }, { w: 177, d: .15 + i * .14, p: 'tend', o: { bc: .9 } }, { w: 180, d: i * .08, p: 'fier', dir: 0 }] }),
    ]),
    E(540, 1285, Tx('UN SEUIL', 120, P.coral), { a: 'stamp', w: 174, sfx: 'stamp' }),
  ]);
  /* « environ 9 % de plus. » : il lit sa facture, sursaute, puis s'affaisse */
  S(181, 9, 'cream', [
    sol(1170, 'cream'),
    A(290, 1170, { ...HERO, h: 720, tient: 'feuille', k: [{ d: 0, p: 'debout', o: lit }, { w: 182, d: .1, p: 'surpris', act: 'sursaut' }, { w: 184, d: .1, p: 'decu', o: { gx: 5 } }] }),
    E(710, 330, Tx('ENVIRON', 110, P.navy), { a: 'down', dist: 200 }),
    E(710, 570, Tx(cnt({ from: 0, to: 9, w: 182, dur: .5, pre: '+', suf: ' %', sfx: 'tick' }), 240, P.coral), { a: 'pop', w: 182, m: [{ w: 182, d: .6, s: 1.08, dur: .2 }, { w: 182, d: .85, s: 1, dur: .2 }] }),
    E(710, 920, pan({ w: 280 }), { a: 'right', d: .1 }),
    E(540, 1265, Tx('DE PLUS', 130, P.navy), { a: 'up', w: 183, sfx: 'stamp' }),
  ]);

  /* ===== SCÈNE 10 — LA MORALE ===== */
  /* « Le seuil n'est pas un cadeau. » : il tend les bras vers le cadeau, la croix tombe, il déchante */
  S(186, 10, 'green', [
    sol(1170, 'green'),
    E(760, 985, O.cadeau({ w: 350 }), { a: 'pop', sfx: 'pop' }),
    E(760, 985, O.cross({ w: 400, col: P.navy, sw: 44, draw: { w: 189, sfx: 'buzz' } }), { a: 'none', w: 188 }),
    A(330, 1170, { ...HERO, h: 720, dir: .4, k: [{ d: 0, p: 'tend', o: { bc: 1, bo: .5, eo: 1.2, gx: 7 } }, { w: 189, d: .1, p: 'surpris', act: 'sursaut' }, { w: 190, d: .25, p: 'decu', o: { gx: 6 } }] }),
    E(540, 320, Tx('PAS UN CADEAU', 150, 'var(--a1)'), { a: 'stamp', w: 188, sfx: 'stamp' }),
  ]);
  /* « C'est une ligne d'arrivée, » : il court vers le drapeau */
  S(192, 10, 'yellow', [
    sol(1180, 'yellow'),
    E(815, 980, O.drapeau({ w: 300 }), { a: 'drop', sfx: 'thud' }),
    A(480, 1180, { ...HERO, h: 660, x: -560, dir: 1, k: [{ d: 0, x: 0, dur: .85 }, { w: 195, d: .1, p: 'tend', o: { bc: 1, bo: .5 }, dir: .6 }] }),
    E(540, 320, Tx("LIGNE D'ARRIVÉE", 128, P.navy), { a: 'down', w: 193 }),
  ]);
  /* « placée un peu plus loin que ton panier. » : il va la toucher, elle recule, encore ; il se retourne vers son panier */
  S(196, 10, 'cream', [
    sol(1180, 'cream'),
    E(170, 1088, pan({ w: 210 }), { a: 'none' }),
    E(640, 1013, O.drapeau({ w: 250 }), { a: 'none', m: [{ w: 197, dx: 100, dur: .3, sfx: 'swish' }, { w: 199, dx: 195, dur: .35, sfx: 'swish' }] }),
    A(400, 1180, { ...HERO, h: 660, dir: .6, k: [
      { d: 0, p: 'tend', o: { bc: .9, bo: .4, gx: 7 } }, { w: 197, d: .1, p: 'penche', o: { aD: 80, fD: 6, eo: 1.3, bo: .5, bc: -.1 } },
      { w: 199, d: .05, x: 70, dur: .4, p: 'tend', o: { sa: 6, bc: -.4 } }, { w: 201, p: 'decu', dir: 0 }, { w: 202, p: 'regardeG', o: { bc: -.5, sa: 5, gy: 5 } }] }),
    E(540, 320, Tx('UN PEU PLUS LOIN', 122, P.navy), { a: 'down', w: 197 }),
  ]);
  /* « Et le « gratuit », c'est ce que tu as payé le plus cher. » : il montre le tampon, tâte sa poche, les pièces s'envolent, il s'affaisse */
  S(204, 10, 'green', [
    sol(1170, 'green'),
    E(690, 400, O.stamp('GRATUIT', { w: 500, fs: 150, h: 240, col: P.yellow }), { a: 'stamp', sfx: 'pop', rot: -4 }),
    A(330, 1170, { ...HERO, h: 720, k: [
      { d: 0, p: 'montre', o: { gy: -5, bc: 1, bo: .4 } }, { w: 207, d: .1, p: 'fier', o: { bc: 1 } },
      { w: 210, d: -.15, main: [96, -216], act: 'tap', o: { gy: 7, tete: -6, sa: 5, bc: -.3 } }, { w: 212, p: 'surpris', act: 'sursaut' }, { w: 214, p: 'decu' }] }),
    ...[0, 1, 2].map(i => E(432, 925, O.coin('€', { w: 100, small: '' }), { a: 'pop', w: 210, d: i * .12, sfx: i ? undefined : 'coin', m: [{ w: 210, d: .3 + i * .12, dx: 160 + i * 115, dy: -290 - (i % 2) * 40, r: 360, dur: .5, e: 'inOut' }] })),
    E(540, 1275, Tx('PAYÉ LE PLUS CHER', 118, 'var(--a1)'), { a: 'up', w: 212, sfx: 'stamp' }),
  ]);

  /* ===== SCÈNE 11 — BOUCLE ===== */
  /* « Alors la prochaine fois qu'il manque » : il revient vers son panier, se penche, réfléchit */
  S(216, 11, 'cream', [
    sol(1170, 'cream'),
    E(300, 1060, socle(), { a: 'none' }), E(300, 848, pan({ w: 250 }), { a: 'none' }),
    A(770, 1170, { ...HERO, h: 700, x: 400, dir: -1, k: [{ d: 0, x: 0, dur: .6, dir: -.5 }, { w: 218, d: .1, p: 'pencheG', o: { gy: 4 } }, { w: 221, p: 'pense', o: { gx: -6, gy: 3 } }] }),
    E(540, 320, Tx('LA PROCHAINE FOIS', 118, P.navy), { a: 'down', sfx: 'pop' }),
  ]);
  /* « trois fois rien à ton panier… » : même décor que le premier plan ; le message est là, il hésite, le doigt en l'air */
  S(222, 11, 'yellow', [
    sol(1150, 'yellow'),
    E(740, 640, tel(), { a: 'none' }), ...pied(740),
    E(740, 640, pan({ w: 190 }), { a: 'none' }),
    E(740, 930, bouton(), { a: 'none' }),
    A(260, 1150, { ...HERO, h: 700, dir: .6, k: [{ d: 0, p: 'penche', o: { gy: -3 } }, { w: 224, p: 'pense', o: { gx: 6, gy: -5 } }, { w: 226, d: .1, p: 'montre', o: { gx: 0, gy: 0, sl: 8, bc: .3 }, dir: 0 }] }),
    E(680, 370, msg({ w: 560 }), { a: 'drop', sfx: 'thud', loop: 'float', amp: 6, per: 1.4 }),
    E(540, 1270, Tx('TROIS FOIS RIEN…', 122, P.navy), { a: 'up', d: .1 }),
  ]);
})();
