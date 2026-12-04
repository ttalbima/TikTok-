/* Vidéo 001 — « Pourquoi 9,99 € te paraît moins cher ? » — version JOUÉE PAR DES PERSONNAGES (04/12/2026)
   Un plan = { w: indice du mot où il démarre (voir mots.json), bg, scene, html }.
   Dans E(x, y, contenu, anim) : w = mot déclencheur, d = décalage en secondes.
   Personnages : studio/acteurs.js (O.acteur). Plans de la v10 sauvegardés dans plans-v10.js. */
(function () {
  const { E, Tx, shot, PAL: P, TINT: T } = V;
  V.style = 2;
  const cnt = o => `<span data-count='${JSON.stringify(o)}'></span>`;

  // mots-clés : accents de la musique (inchangés)
  V.keywords = [1, 6, 7, 11, 20, 22, 44, 53, 59, 64, 80, 88, 97, 103, 117, 135, 139, 144, 167, 174, 181, 190];

  /* ----- aides ----- */
  const S = (w, scene, bg, html) => shot({ w, bg, scene, html });
  // personnage posé sur la ligne de sol `sol`, centré en xc (o.h = taille)
  const A = (xc, sol, o, an = {}) => E(xc, sol - o.h * .477, o.html ? o.html(o) : O.acteur(o), { a: 'none', cut: false, ...an });
  // point de l'écran (X, Y) → coordonnées du personnage, pour main: / mainG:
  const vers = (xc, sol, h, X, Y, xl = 0) => { const s = h / 700; return [Math.round((X - xc) / s - xl), Math.round((Y - (sol - 24 * s)) / s)]; };
  const sol = (y, bg) => E(540, y, O.rect(1300, 14, bg === 'green' ? 'rgba(255,255,255,.28)' : 'rgba(42,30,140,.16)', 7), { a: 'none', cut: false });

  /* ----- les personnages (toujours les mêmes d'un plan à l'autre) ----- */
  const HERO = { peau: '#FFCFB8', haut: P.coral, bas: P.navy, cheveux: '#2A1E8C', coiffure: 'court' };            // le client, « tu »
  const VEN = { peau: '#C68B6A', haut: '#5B3BF5', bas: P.navy, cheveux: '#1B1260', coiffure: 'boucle' };           // le vendeur
  const CH1 = { peau: '#C68B6A', haut: '#5B3BF5', bas: P.navy, cheveux: '#1B1260', coiffure: 'chignon', blouse: true };   // étude de 2005
  const CH2 = { peau: '#FFCFB8', haut: P.coral, bas: P.navy, cheveux: '#7A5CFF', coiffure: 'court', blouse: true };
  const CH3 = { peau: '#8D5A44', haut: P.coral, bas: P.navy, cheveux: '#1B1260', coiffure: 'boucle', blouse: true };      // test de 2003
  const CH4 = { peau: '#FFCFB8', haut: '#5B3BF5', bas: P.navy, cheveux: '#2A1E8C', coiffure: 'long', blouse: true };
  const ET1 = { peau: '#8D5A44', haut: '#5B3BF5', bas: '#1B1260', cheveux: '#1B1260', coiffure: 'boucle' };
  const ET3 = { peau: '#C68B6A', haut: '#7A5CFF', bas: '#1B1260', cheveux: '#1B1260', coiffure: 'long' };
  // accessoires de tête : ajoutés dans le groupe de la tête, ils suivent ses mouvements
  const coiffe = (tete, vis = '') => o => O.acteur(o).replace('<g class="vis">', tete + '<g class="vis">' + vis);
  const HAUTFORME = `<rect x="-74" y="-728" width="148" height="140" rx="10" fill="#1B1260"/><rect x="-74" y="-624" width="148" height="22" fill="${P.coral}"/><rect x="-116" y="-600" width="232" height="24" rx="12" fill="#1B1260"/>`;
  const MOUSTACHE = `<path d="M-40 -468 Q-20 -490 0 -476 Q20 -490 40 -468 Q20 -462 0 -468 Q-20 -462 -40 -468 Z" fill="#1B1260"/>`;
  const VISIERE = `<path d="M-94 -566 Q0 -660 94 -566 Z" fill="${P.yellow}"/><rect x="-112" y="-574" width="224" height="18" rx="9" fill="#9BD12C"/>`;
  const PATRON = { peau: '#FFCFB8', haut: '#2A1E8C', bas: '#1B1260', cheveux: '#1B1260', coiffure: 'court', html: coiffe(HAUTFORME, MOUSTACHE) };
  const PATRON2 = { peau: '#C68B6A', haut: '#5B3BF5', bas: '#1B1260', cheveux: '#1B1260', coiffure: 'court', html: coiffe(HAUTFORME, MOUSTACHE) };
  const CAIS = { peau: '#FFCFB8', haut: '#5B3BF5', bas: '#1B1260', cheveux: '#7A5CFF', coiffure: 'court', html: coiffe(VISIERE) };
  const CLIENTE = { peau: '#C68B6A', haut: '#F7F5FF', bas: '#1B1260', cheveux: '#1B1260', coiffure: 'chignon' };

  /* ----- objets propres à cette vidéo ----- */
  const neuf = `<tspan fill="${P.coral}">9</tspan>,99 €`;
  const t3 = (k, o = {}) => O.tag(['- CHER', '…9', '+ CHER'][k], { w: 290, fs: 110, fill: k === 1 ? P.yellow : P.navy, ink: k === 1 ? P.navy : P.cream, ...o });
  // règle graduée
  const regle = () => `<svg width="560" height="60" viewBox="0 0 560 60"><rect width="560" height="60" rx="10" fill="${P.yellow}"/>${Array.from({ length: 13 }, (_, i) => `<rect x="${36 + i * 40}" y="0" width="6" height="${i % 2 ? 22 : 36}" fill="${P.navy}"/>`).join('')}</svg>`;
  // panneau du chiffre de gauche : le 9 est entouré quand la chercheuse le touche
  const panneau = () => `<svg width="500" height="470" viewBox="0 0 500 470" style="overflow:visible"><path d="M90 300 L40 470 M410 300 L460 470" stroke="${P.navy}" stroke-width="16" stroke-linecap="round"/>
    <rect width="500" height="310" rx="24" fill="#FFFFFF"/><text x="250" y="232" text-anchor="middle" font-size="220" fill="${P.navy}"><tspan fill="${P.coral}">9</tspan>,99</text>
    <ellipse cx="92" cy="155" rx="74" ry="122" fill="none" stroke="${P.coral}" stroke-width="12" data-draw='{"w":64,"dur":0.4}'/></svg>`;
  // comptoir (bloc) et rail d'étiquettes
  const comptoir = () => `<svg width="360" height="230" viewBox="0 0 360 230"><rect width="360" height="230" rx="18" fill="${P.navy}"/><rect width="360" height="34" rx="16" fill="#7A5CFF"/></svg>`;
  const rail = (w = 900) => O.rect(w, 16, 'rgba(42,30,140,.45)', 8);
  // colonne de podium avec son libellé
  const colonne = (txt, fill, ink) => `<svg width="220" height="420" viewBox="0 0 220 420"><rect width="220" height="420" rx="16" fill="${fill}"/><text x="110" y="76" text-anchor="middle" font-size="58" fill="${ink}">${txt}</text></svg>`;
  const loupe = () => `<div style="transform:scaleX(-1)">${O.magnifier({ w: 300 })}</div>`;

  /* ===== SCÈNE 1 — ACCROCHE : « Pourquoi 9,99 € te paraît moins cher ? » =====
     Le client arrive devant l'étiquette, hésite, puis sourit et la montre. */
  S(0, 1, 'yellow', [
    sol(1150, 'yellow'),
    E(725, 490, O.tag('9,99 €', { w: 460 }), { a: 'drop', sfx: 'thud', rot: -4, loop: 'swing', amp: 2.5, per: 1.4 }),
    A(270, 1150, { ...HERO, h: 700, x: -430, dir: 1, k: [
      { d: 0, x: 0, dur: .55, dir: .6 }, { w: 1, d: .12, p: 'penche', o: { gy: -6 }, dir: 0 }, { d: 1.25, p: 'pense' },
      { w: 2, p: 'regarde', o: { gy: -6, bc: .7 } }, { w: 4, p: 'montre', o: { bc: 1, bo: .6 }, act: 'hoche' }] }),
    E(540, 1270, Tx('MOINS CHER ?', 140, 'var(--a1)'), { a: 'up', w: 3, sfx: 'pop' }),
  ]);

  /* ===== SCÈNE 2 — « Un centime d'écart. Pourtant, ce 9 a déjà fait vendre plus… en augmentant le prix. » ===== */
  // il regarde une étiquette, puis l'autre, et hausse les épaules
  S(6, 2, 'green', [
    sol(1150, 'green'),
    E(260, 430, O.tag('9,99 €', { w: 350 }), { a: 'left', rot: -4 }),
    E(775, 430, O.tag('10,00 €', { w: 350, fill: P.yellow }), { a: 'right', d: .08, rot: 4 }),
    A(540, 1150, { ...HERO, h: 620, k: [{ d: 0, p: 'regardeG', o: { gy: -7 } }, { w: 7, d: .1, p: 'regarde', o: { gy: -7 } }, { w: 8, d: .1, p: 'hausse' }] }),
    E(540, 1270, Tx("1 CENTIME D'ÉCART", 110, 'var(--a1)'), { a: 'up', w: 7, sfx: 'pop' }),
  ]);
  // le vendeur brandit son 9, montre ses ventes qui montent, saute de joie
  S(9, 2, 'cream', [
    sol(1150, 'cream'),
    E(280, 380, Tx('9', 320, 'var(--a1)'), { a: 'stamp', d: .1, sfx: 'stamp' }),
    E(610, 1150 - 90, O.bar(180, { w: 110, fill: P.navy, grow: { w: 14, sfx: 'rise' } }), { a: 'none' }),
    E(750, 1150 - 150, O.bar(300, { w: 110, fill: P.navy, grow: { w: 15 } }), { a: 'none' }),
    E(890, 1150 - 220, O.bar(440, { w: 110, fill: P.green, grow: { w: 16 } }), { a: 'none' }),
    A(280, 1150, { ...VEN, h: 620, k: [{ d: 0, p: 'leve' }, { w: 12, p: 'montre', o: { gx: 7 } }, { w: 15, p: 'joie', act: 'saut', n: 2 }] }),
    E(540, 1270, Tx('VEND PLUS', 150), { a: 'up', w: 14 }),
  ]);
  // il pousse l'étiquette vers le haut : le client sursaute
  S(17, 2, 'yellow', [
    sol(1150, 'yellow'),
    E(545, 690, O.tag('PRIX', { w: 300, fill: P.navy, ink: P.cream }), { a: 'pop', m: [{ w: 18, dy: -250, s: 1.12, dur: .4, sfx: 'rise' }] }),
    A(230, 1150, { ...VEN, h: 620, k: [{ d: 0, main: vers(230, 1150, 620, 400, 700), o: { gx: 7, bc: .8 } }, { w: 18, p: 'leve', o: { gx: 6, gy: -6 } }] }),
    A(860, 1150, { ...HERO, h: 620, k: [{ d: 0, p: 'regardeG' }, { w: 18, d: .15, p: 'surpris', act: 'sursaut', o: { gx: -7, gy: -5 } }] }),
    E(540, 1270, Tx('PLUS CHER', 150, 'var(--a1)'), { a: 'stamp', w: 18, d: .25, sfx: 'stamp' }),
  ]);

  /* ===== SCÈNE 3 — LE CERVEAU ===== */
  // gros plan : il réfléchit, ses yeux lisent de gauche à droite
  S(21, 3, 'green', [
    sol(1320, 'green'),
    E(790, 560, O.brain({ w: 270 }), { a: 'pop', sfx: 'pop', loop: 'float', per: 1.4 }),
    E(770, 800, O.line('M20,20 H380', { w: 400, vw: 400, vh: 40, col: P.yellow, sw: 26, draw: { w: 24, dur: .7 } }), { a: 'none', cut: false }),
    A(360, 1320, { ...HERO, h: 900, k: [{ d: 0, p: 'pense' }, { w: 23, o: { gx: -9, gy: 0 } }, { w: 25, o: { gx: 0, gy: 0 } }, { w: 26, d: .1, o: { gx: 9, gy: 0 } }, { w: 27, d: .25, p: 'regarde', act: 'hoche' }] }),
    E(540, 300, Tx('TON CERVEAU', 130, 'var(--a1)'), { a: 'down', d: .1, dist: 200 }),
  ]);
  // il voit le 9, le montre, et l'étiquette file dans la boîte « 9 € »
  S(28, 3, 'cream', [
    sol(1150, 'cream'),
    E(690, 480, O.tag(neuf, { w: 400, fill: P.yellow }), { a: 'right', m: [{ w: 31, s: 1.14, dur: .2 }, { w: 34, dy: 430, s: .6, dur: .4, e: 'inOut', sfx: 'swish' }] }),
    E(690, 980, O.box('9 €', { w: 380, fs: 100 }), { a: 'up', d: .05 }),
    A(230, 1150, { ...HERO, h: 620, k: [{ d: 0, p: 'regarde', o: { gy: -7 } }, { w: 31, p: 'montre', act: 'hoche' }, { w: 34, p: 'tend', o: { gy: 5 } }, { w: 35, d: .2, p: 'fier' }] }),
    E(540, 300, Tx('IL VOIT LE 9', 110), { a: 'down', d: .1, dist: 200, sfx: 'pop' }),
  ]);
  // il n'a lu qu'un tiers de l'étiquette, et il a déjà décidé
  S(37, 3, 'yellow', [
    sol(1150, 'yellow'),
    E(540, 320, O.rect(800, 46, 'rgba(42,30,140,.2)', 23), { a: 'none', cut: false }),
    E(540, 320, O.line('M23,23 H270', { w: 800, vw: 800, vh: 46, col: P.coral, sw: 46, draw: { dur: .5 } }), { a: 'none', cut: false }),
    E(540, 410, Tx(`LECTURE : ${cnt({ from: 0, to: 33, dur: .5, suf: ' %' })}`, 64, 'var(--ink)', { font: 'inter' }), { a: 'fade', cut: false }),
    A(330, 1150, { ...HERO, h: 660, tient: 'feuille', k: [{ d: 0, p: 'tend', o: { gx: 5, gy: 3 } }, { w: 39, o: { gx: 9, gy: 3, bc: .8 } }, { w: 41, p: 'fier', act: 'hoche' }] }),
    E(540, 1270, Tx('DÉJÀ CLASSÉ', 140, 'var(--a1)'), { a: 'stamp', w: 39, sfx: 'stamp' }),
  ]);
  // « Résultat : 9,99 € » : il arrive, l'étiquette tombe, il sursaute
  S(42, 3, 'cream', [
    sol(1150, 'cream'),
    E(540, 320, Tx('RÉSULTAT', 170), { a: 'stamp', sfx: 'stamp' }),
    E(700, 660, O.tag('9,99 €', { w: 440, fill: P.yellow }), { a: 'drop', w: 43, sfx: 'thud', rot: -3 }),
    A(290, 1150, { ...HERO, h: 640, x: -420, dir: 1, k: [{ d: 0, x: 0, dur: .6, dir: .6 }, { d: .68, p: 'pense', dir: 0 }, { w: 43, d: .2, p: 'surpris', act: 'sursaut', o: { gx: 8 } }, { w: 43, d: .75, p: 'regarde', o: { bc: .7 } }] }),
  ]);
  // il porte l'étiquette au-dessus de sa tête et la range dans la boîte « 9 € », pas dans « 10 € »
  S(44, 3, 'green', [
    sol(1150, 'green'),
    E(540, 530, O.tag('9,99 €', { w: 340 }), { a: 'down', dist: 300, m: [{ w: 46, dx: -320, dy: 480, s: .6, r: -10, dur: .45, e: 'inOut', sfx: 'swish' }] }),
    E(220, 1010, O.box('9 €…', { w: 300, fs: 92 }), { a: 'up' }),
    E(860, 1010, O.box('10 €', { w: 300, fs: 92, fill: '#5B3BF5' }), { a: 'up', d: .08 }),
    E(220, 800, O.check({ w: 130, col: P.yellow, sw: 50, draw: { w: 50, sfx: 'pop' } }), { a: 'none' }),
    A(540, 1150, { ...HERO, h: 600, k: [{ d: 0, p: 'joie', o: { aG: 165, aD: 165, fG: 8, fD: 8, bo: 0, bc: .5, eo: 1, sl: 3, gy: -6 } }, { w: 46, p: 'tendG', o: { gy: 6 } }, { w: 48, p: 'fier', act: 'hoche' }] }),
    E(540, 1270, Tx('9 € ET QUELQUES', 120, 'var(--a1)'), { a: 'up', w: 48, sfx: 'stamp' }),
  ]);
  // « Pas dans dix » : il fait non devant la boîte barrée
  S(51, 3, 'yellow', [
    sol(1180, 'yellow'),
    E(750, 800, O.box('10 €', { w: 380, fs: 100 }), { a: 'pop' }),
    E(750, 800, O.cross({ w: 360, draw: { w: 53, sfx: 'buzz' } }), { a: 'none' }),
    A(290, 1180, { ...HERO, h: 700, k: [{ d: 0, p: 'regarde' }, { w: 52, p: 'croise', act: 'non' }] }),
    E(540, 320, Tx('PAS 10', 190), { a: 'down', dist: 200 }),
  ]);

  /* ===== SCÈNE 4 — L'ÉTUDE DE 2005 ET SA RÈGLE ===== */
  // les deux chercheurs entrent : l'une montre la règle posée sous l'étiquette, l'autre note
  S(54, 4, 'green', [
    sol(1150, 'green'),
    E(540, 370, O.tag('9,99 €', { w: 380 }), { a: 'pop', sfx: 'pop' }),
    E(540, 500, regle(), { a: 'left', d: .15, sfx: 'swish' }),
    A(320, 1150, { ...CH1, h: 620, x: -420, dir: 1, k: [{ d: 0, x: 0, dur: .5 }, { d: .55, p: 'montre', dir: 0, o: { gy: -6 } }] }),
    A(760, 1150, { ...CH2, h: 620, tient: 'stylo:feuille', x: 420, dir: -1, k: [{ d: .06, x: 0, dur: .5 }, { d: .62, p: 'ecrit', dir: 0 }] }),
    E(540, 1270, Tx('MESURÉ', 150, 'var(--a1)'), { a: 'up', d: .15 }),
  ]);
  // « en 2005 » : elle montre l'année, il écrit puis brandit sa feuille
  S(58, 4, 'yellow', [
    sol(1250, 'yellow'),
    E(540, 400, Tx(cnt({ from: 1990, to: 2005, dur: .5, sfx: 'tick' }), 300), { a: 'pop' }),
    A(300, 1250, { ...CH1, h: 680, k: [{ d: 0, p: 'leve', o: { gy: -7 } }, { w: 60, p: 'montre', act: 'hoche' }] }),
    A(780, 1250, { ...CH2, h: 680, tient: 'stylo:feuille', k: [{ d: 0, p: 'ecrit' }, { w: 60, d: .2, p: 'leveG', o: { bc: .9 } }] }),
  ]);
  // elle présente le panneau et tape sur le chiffre de gauche
  S(62, 4, 'green', [
    sol(1150, 'green'),
    E(700, 720, panneau(), { a: 'right', sfx: 'pop' }),
    A(290, 1150, { ...CH1, h: 620, k: [{ d: 0, p: 'regarde' }, { w: 63, p: 'montre' }, { w: 64, d: -.05, main: vers(290, 1150, 620, 452, 700), act: 'tap', o: { gx: 8, bc: .9, bo: .4 } }, { w: 66, p: 'fier', o: { gx: 0 } }] }),
    E(540, 310, Tx("L'EFFET DU CHIFFRE", 100), { a: 'down', d: .1, dist: 200 }),
    E(540, 1270, Tx('DE GAUCHE', 150, 'var(--a1)'), { a: 'up', w: 65, sfx: 'stamp' }),
  ]);
  // « Et il a une règle » : il désigne le livre
  S(67, 4, 'yellow', [
    sol(1150, 'yellow'),
    E(730, 660, O.book('RÈGLE', { w: 330 }), { a: 'drop', d: .05, sfx: 'thud', rot: 4 }),
    A(310, 1150, { ...CH2, h: 640, k: [{ d: 0, p: 'regarde', o: { gy: -5 } }, { w: 69, p: 'montre', act: 'hoche' }] }),
    E(540, 1270, Tx('UNE RÈGLE', 150, 'var(--a1)'), { a: 'stamp', w: 70, sfx: 'stamp' }),
  ]);
  // le premier chiffre bascule de 4 à 3 : elle tape la carte, ils sautent
  S(72, 4, 'green', [
    sol(1150, 'green'),
    E(420, 520, O.rect(250, 380, P.navy, 28), { a: 'pop', sfx: 'click' }),
    E(420, 520, Tx('4', 300, '#FFFFFF'), { a: 'none', hw: 78, hd: -.06, cut: false }),
    E(420, 520, Tx('3', 300, P.yellow), { a: 'down', dist: 300, w: 78, sfx: 'click', cut: false }),
    E(700, 520, Tx(',00', 300), { a: 'none', hw: 78, hd: -.06 }),
    E(700, 520, Tx(',99', 300), { a: 'down', dist: 300, w: 78, d: .05 }),
    A(170, 1150, { ...CH1, h: 520, k: [{ d: 0, p: 'montre', o: { gy: -5 } }, { w: 74, p: 'montre', act: 'hoche', o: { gx: 0, gy: 0 } }, { w: 78, d: -.2, main: vers(170, 1150, 520, 300, 745), act: 'tap', o: { gx: 8, gy: -5 } }, { w: 80, p: 'joie', act: 'saut' }] }),
    A(880, 1150, { ...CH2, h: 520, k: [{ d: .1, p: 'croise' }, { w: 76, p: 'regardeG', o: { gy: -6 } }, { w: 80, d: .08, p: 'leveG', o: { bc: 1 } }] }),
    E(540, 1270, Tx('LE 1ER CHIFFRE', 140, 'var(--a1)'), { a: 'stamp', w: 77, sfx: 'stamp' }),
  ]);
  // « Entre 3,60 » : le client arrive dans le rayon
  S(81, 4, 'cream', [
    sol(1150, 'cream'),
    E(690, 400, rail(520), { a: 'none', cut: false }),
    E(690, 540, O.tag('3,60 €', { w: 460, fill: P.navy, ink: P.cream }), { a: 'drop', sfx: 'thud', loop: 'swing', amp: 2, per: 1.3 }),
    A(280, 1150, { ...HERO, h: 640, x: -420, dir: 1, k: [{ d: 0, x: 0, dur: .6, dir: .6 }, { d: .66, p: 'regarde', o: { gy: -6 }, dir: 0 }, { w: 82, d: .35, p: 'pense' }] }),
  ]);
  // « et 3,59 » : la seconde étiquette tombe, il se penche
  S(83, 4, 'green', [
    sol(1150, 'green'),
    E(330, 440, O.tag('3,60 €', { w: 440 }), { a: 'none' }),
    E(330, 690, O.tag('3,59 €', { w: 440, fill: P.yellow }), { a: 'drop', w: 84, sfx: 'thud' }),
    A(790, 1150, { ...HERO, h: 640, k: [{ d: 0, p: 'regardeG', o: { gy: -7 } }, { w: 84, d: .3, p: 'pencheG', o: { gy: -2 } }] }),
    E(540, 1270, Tx('3 = 3', 150, 'var(--a1)'), { a: 'pop', w: 84, d: .75, sfx: 'pop' }),
  ]);
  // « tu ne sens rien » : il hausse les épaules, croise les bras
  S(85, 4, 'yellow', [
    sol(1200, 'yellow'),
    A(540, 1200, { ...HERO, h: 760, k: [{ d: 0, p: 'hausse' }, { w: 87, d: .05, p: 'croise', act: 'non', o: { eo: .7, bc: -.1 } }] }),
    E(540, 330, Tx('RIEN.', 240), { a: 'stamp', w: 88, sfx: 'stamp' }),
  ]);
  // « Entre 4 euros et 3,99 » : la nouvelle étiquette tombe, il sursaute et sourit
  S(89, 4, 'cream', [
    sol(1150, 'cream'),
    E(330, 440, O.tag('4,00 €', { w: 440, fill: P.navy, ink: P.cream }), { a: 'drop', sfx: 'thud' }),
    E(330, 690, O.tag('3,99 €', { w: 440, fill: P.coral, ink: '#FFFFFF' }), { a: 'drop', w: 92, sfx: 'thud' }),
    A(790, 1150, { ...HERO, h: 640, k: [{ d: 0, p: 'regardeG', o: { gy: -7 } }, { w: 91, p: 'pense', o: { gx: -6 } }, { w: 92, d: .25, p: 'surpris', act: 'sursaut', o: { gx: -8 } }, { w: 92, d: .8, p: 'pencheG', o: { bc: .9, bo: .4 } }] }),
    E(540, 1270, Tx('4 DEVIENT 3', 140, 'var(--a1)'), { a: 'up', w: 92, d: .3, sfx: 'pop' }),
  ]);
  // « tu sens une vraie baisse » : la courbe plonge, il saute de joie
  S(93, 4, 'green', [
    sol(1150, 'green'),
    E(700, 580, O.line('M20,30 C220,30 260,60 320,170 S440,440 620,460', { w: 440, vw: 640, vh: 490, col: P.coral, sw: 34, draw: { dur: .7, sfx: 'fall' } }), { a: 'none' }),
    E(860, 330, O.coin('1', { w: 150 }), { a: 'spin', d: .5, sfx: 'coin' }),
    A(300, 1150, { ...HERO, h: 640, k: [{ d: 0, p: 'regarde', o: { gy: -4 } }, { w: 94, p: 'joie', act: 'saut', n: 2 }] }),
    E(540, 1270, Tx('VRAIE BAISSE', 150, 'var(--a1)'), { a: 'stamp', w: 96, sfx: 'stamp' }),
  ]);

  /* ===== SCÈNE 5 — LA LÉGENDE ===== */
  // « D'où vient cette habitude ? » : il cherche
  S(98, 5, 'yellow', [
    sol(1160, 'yellow'),
    E(245, 610, Tx('?', 230, 'var(--a2)'), { a: 'pop', w: 101, rot: -12, sfx: 'pop' }),
    E(835, 610, Tx('?', 230, 'var(--a1)'), { a: 'pop', w: 101, d: .2, rot: 12, sfx: 'pop' }),
    A(540, 1160, { ...HERO, h: 700, k: [{ d: 0, p: 'pense' }, { w: 100, p: 'hausse' }, { w: 101, d: .25, p: 'pense', o: { gx: 5 } }] }),
    E(540, 300, Tx("D'OÙ VIENT", 110), { a: 'down', dist: 200 }),
    E(540, 1270, Tx('CETTE HABITUDE', 130, 'var(--a1)'), { a: 'up', w: 100 }),
  ]);
  // « Une légende raconte » : il présente le parchemin
  S(102, 5, 'cream', [
    sol(1150, 'cream'),
    E(640, 470, O.scroll({ w: 560, txt: 'LÉGENDE', fs: 130 }), { a: 'pop', w: 103, sfx: 'swish' }),
    A(270, 1150, { ...HERO, h: 600, k: [{ d: 0, p: 'regarde', o: { gy: -6 } }, { w: 103, p: 'montre', act: 'hoche' }] }),
    E(540, 1270, Tx('ON RACONTE QUE…', 120), { a: 'up', d: .2 }),
  ]);
  // « qu'au XIXe siècle » : le patron entre, haut-de-forme et moustache
  S(106, 5, 'green', [
    sol(1230, 'green'),
    E(540, 330, Tx('XIX<span style="font-size:.5em;vertical-align:.9em">E</span> SIÈCLE', 170), { a: 'stamp', sfx: 'stamp' }),
    A(540, 1230, { ...PATRON, h: 680, x: -520, dir: 1, k: [{ d: 0, x: 0, dur: .6 }, { d: .64, p: 'fier', dir: 0 }] }),
  ]);
  // « les patrons voulaient forcer » : l'un ordonne du doigt, l'autre approuve
  S(108, 5, 'yellow', [
    sol(1280, 'yellow'),
    A(310, 1280, { ...PATRON, h: 680, k: [{ d: 0, p: 'montre', o: { sa: -7, bc: -.3 } }, { w: 111, p: 'tend', act: 'tap', o: { sa: -7, bc: -.3 } }] }),
    A(770, 1280, { ...PATRON2, h: 680, k: [{ d: .1, p: 'croise' }, { w: 110, p: 'croise', act: 'hoche', o: { sa: -5 } }] }),
    E(540, 330, Tx('LES PATRONS', 170, 'var(--a1)'), { a: 'down', d: .08, dist: 200, sfx: 'pop' }),
  ]);
  // « les caissiers à ouvrir le tiroir » : le caissier arrive, tape sur la caisse, le tiroir sort
  S(112, 5, 'cream', [
    sol(1150, 'cream'),
    E(780, 815, O.drawer({ w: 260 }), { a: 'none', m: [{ w: 117, dy: 78, dur: .25, sfx: 'kaching' }] }),
    E(780, 735, O.register({ w: 300 }), { a: 'pop', sfx: 'pop' }),
    E(780, 1035, comptoir(), { a: 'none' }),
    A(420, 1150, { ...CAIS, h: 640, x: -480, dir: 1, k: [{ d: 0, x: 0, dur: .55, dir: .6 }, { w: 114, main: vers(420, 1150, 640, 632, 770), act: 'tap', o: { gx: 8, gy: 2 } }, { w: 116, d: .05, main: vers(420, 1150, 640, 632, 770), act: 'tap', o: { gx: 8, gy: 2, pen: 4 } }, { w: 117, d: .08, p: 'surpris', act: 'sursaut', o: { gx: 8, gy: 6 } }] }),
    E(540, 1270, Tx('OUVRIR LE TIROIR', 110), { a: 'up', w: 115 }),
  ]);
  // « pour rendre un centime » : la pièce passe de sa main à celle de la cliente
  S(118, 5, 'green', [
    sol(1150, 'green'),
    E(486, 800, O.coin('1', { w: 90 }), { a: 'pop', d: .1, m: [{ w: 119, dx: 112, dy: -50, dur: .22, e: 'outCubic', sfx: 'coin' }, { w: 119, d: .22, dx: 122, dy: 6, dur: .2, e: 'lin' }] }),
    A(250, 1150, { ...CAIS, h: 620, k: [{ d: 0, p: 'tend', o: { gx: 6 } }, { w: 120, d: .1, p: 'debout', act: 'hoche', o: { gx: 6, bc: .8 } }] }),
    A(830, 1150, { ...CLIENTE, h: 620, k: [{ d: 0, p: 'tendG' }, { w: 120, d: .1, p: 'tendG', o: { eo: 1.35, sl: 9, gx: -7, gy: 6, tete: -8 } }, { w: 121, d: .3, p: 'tendG', o: { bc: 1, bo: .4 } }] }),
    E(540, 330, Tx('1 CENTIME', 180, 'var(--a1)'), { a: 'stamp', w: 121, sfx: 'stamp' }),
  ]);
  // « donc à enregistrer la vente » : il tape, le ticket sort, le patron approuve
  S(122, 5, 'yellow', [
    sol(1150, 'yellow'),
    E(350, 545, O.receipt({ w: 130 }), { a: 'up', dist: 180, w: 124, sfx: 'print' }),
    E(300, 735, O.register({ w: 300 }), { a: 'none' }),
    E(300, 1035, comptoir(), { a: 'none' }),
    A(620, 1150, { ...CAIS, h: 640, k: [{ d: 0, p: 'regardeG' }, { w: 124, d: -.2, mainG: vers(620, 1150, 640, 462, 775), o: { gx: -8, gy: 2, bc: .8 } }, { w: 126, p: 'fier' }] }),
    A(870, 1150, { ...PATRON, h: 640, k: [{ d: .1, p: 'croise', o: { gx: -7 } }, { w: 124, d: .3, p: 'croise', act: 'hoche', o: { gx: -7, bc: .9 } }] }),
    E(540, 1270, Tx('VENTE ENREGISTRÉE', 100), { a: 'up', d: .2, dist: 200 }),
  ]);
  // « au lieu d'empocher le billet » : il cache le billet contre lui, le patron surgit
  S(127, 5, 'cream', [
    sol(1320, 'cream'),
    A(360, 1320, { ...CAIS, h: 800, tient: 'billet', k: [{ d: 0, p: 'tend', o: { gx: -8, sa: -5, bc: .5 } }, { w: 129, p: 'cache', o: { gx: 8 } }, { w: 131, p: 'surpris', act: 'sursaut', o: { gx: 8 } }] }),
    A(830, 1320, { ...PATRON, h: 800, x: 460, dir: -1, k: [{ w: 130, d: -.15, x: 0, dur: .4, dir: -.6 }, { w: 131, d: .05, p: 'montreG', o: { sa: -8, bc: -.6, gx: -7 } }] }),
    E(540, 310, Tx('INTERDIT', 150, 'var(--a1)'), { a: 'stamp', w: 130, sfx: 'buzz' }),
  ]);
  // « Jolie histoire. » : le client applaudit des deux bras
  S(132, 5, 'green', [
    sol(1200, 'green'),
    E(170, 620, O.burst({ w: 220, n: 8 }), { a: 'spin', d: .15, loop: 'spin', per: 5, cut: false }),
    E(900, 760, O.burst({ w: 200, n: 8, col: P.coral }), { a: 'spin', d: .35, loop: 'spin', per: 5, cut: false }),
    A(540, 1200, { ...HERO, h: 720, k: [{ d: 0, p: 'fier', o: { bc: 1 } }, { w: 133, p: 'joie', act: 'hoche', o: { bo: .8 } }, { w: 133, d: .5, p: 'fier', o: { bc: 1, tete: 8 } }] }),
    E(540, 320, Tx('JOLIE HISTOIRE', 130), { a: 'pop', sfx: 'pop' }),
  ]);
  // « Jamais prouvée. » : il hausse les épaules devant le parchemin
  S(134, 5, 'yellow', [
    sol(1150, 'yellow'),
    E(700, 540, O.scroll({ w: 480, txt: '?', fs: 200 }), { a: 'none', m: [{ w: 135, d: .16, r: 4, dur: .08 }, { w: 135, d: .26, r: 0, dur: .12 }] }),
    A(260, 1150, { ...HERO, h: 620, k: [{ d: 0, p: 'regarde', o: { gy: -5 } }, { w: 135, d: -.1, p: 'hausse', act: 'non' }] }),
    E(540, 1270, Tx('JAMAIS PROUVÉE', 130, 'var(--a1)'), { a: 'stamp', w: 135, sfx: 'stamp' }),
  ]);

  /* ===== SCÈNE 6 — L'EXPÉRIENCE DE 2003 ===== */
  // « Ce qui est prouvé est plus étrange. En 2003, » : il montre le dossier tamponné, s'interroge, l'année arrive
  S(136, 6, 'cream', [
    sol(1150, 'cream'),
    E(720, 620, O.clipboard({ w: 260 }), { a: 'pop', d: .1, sfx: 'pop', hw: 143, hd: -.06 }),
    E(720, 640, O.stamp('PROUVÉ', { w: 440, fs: 150 }), { a: 'stamp', w: 139, rot: -8, sfx: 'stamp', hw: 143, hd: -.06 }),
    E(720, 620, Tx(cnt({ from: 1990, to: 2003, w: 143, d: .1, dur: .5, sfx: 'tick' }), 240), { a: 'pop', w: 143 }),
    A(290, 1150, { ...HERO, h: 640, x: -420, dir: 1, k: [{ d: 0, x: 0, dur: .55, dir: .6 }, { w: 139, p: 'montre', act: 'hoche', dir: 0 }, { w: 141, p: 'pense' }, { w: 142, d: .3, p: 'penche', o: { sl: 10, eo: 1.2 } }, { w: 143, d: .1, p: 'regarde', o: { gy: -5, eo: 1.2, sl: 8 } }, { w: 144, d: .25, p: 'montre', o: { bc: .8 } }] }),
    E(540, 1270, Tx('PLUS ÉTRANGE', 140, 'var(--a1)'), { a: 'pop', w: 141, sfx: 'pop' }),
  ]);
  // « deux chercheurs testent » : ils entrent, l'un salue, l'autre note
  S(145, 6, 'green', [
    sol(1150, 'green'),
    A(320, 1150, { ...CH3, h: 640, x: -420, dir: 1, k: [{ d: 0, x: 0, dur: .5 }, { d: .55, p: 'leveG', dir: 0 }] }),
    A(760, 1150, { ...CH4, h: 640, tient: 'stylo:feuille', x: 420, dir: -1, k: [{ d: .08, x: 0, dur: .5 }, { d: .62, p: 'ecrit', dir: 0 }] }),
    E(540, 330, Tx('2 CHERCHEURS', 150), { a: 'down', d: .1, dist: 200, sfx: 'pop' }),
    E(540, 1270, Tx('UN TEST', 150, 'var(--a1)'), { a: 'up', w: 147, sfx: 'pop' }),
  ]);
  // « un catalogue de vêtements » : gros plan, il tient le catalogue
  S(148, 6, 'yellow', [
    sol(1320, 'yellow'),
    E(740, 640, O.catalogue({ w: 330 }), { a: 'drop', sfx: 'thud', m: [{ w: 149, d: .3, r: -4, dur: .3 }] }),
    A(320, 1320, { ...CH3, h: 860, k: [{ d: 0, p: 'regarde' }, { d: .4, main: vers(320, 1320, 860, 590, 770), o: { gx: 8, bc: .9 } }, { w: 150, d: .1, main: vers(320, 1320, 860, 590, 770), act: 'hoche', o: { gx: 0, bc: 1, bo: .4 } }] }),
    E(540, 300, Tx('DE VÊTEMENTS', 120), { a: 'down', w: 150, dist: 200 }),
  ]);
  // « Même article, trois prix » : il regarde l'article, puis compte les trois étiquettes
  S(152, 6, 'cream', [
    sol(1150, 'cream'),
    E(700, 390, O.shirt({ w: 230, fill: '#5B3BF5' }), { a: 'pop', sfx: 'pop' }),
    E(700, 940, t3(2), { a: 'left', w: 156 }),
    E(700, 780, t3(1), { a: 'right', w: 155, sfx: 'pop' }),
    E(700, 620, t3(0), { a: 'left', w: 154, sfx: 'pop' }),
    A(240, 1150, { ...HERO, h: 620, k: [{ d: 0, p: 'regarde', o: { gy: -8 } }, { w: 153, p: 'montre' }, { w: 153, d: .5, p: 'pense' }, { w: 155, p: 'surpris', o: { gx: 8, gy: 3 } }] }),
    E(540, 1270, Tx('MÊME ARTICLE', 140, 'var(--a1)'), { a: 'up', d: .1 }),
  ]);
  // « selon le catalogue reçu » : trois clients, trois catalogues qui leur tombent dans les mains
  const fan = (dx, d) => ({ a: 'pop', m: [{ w: 158, d, dx, dy: 550, dur: .4, e: 'inOut', sfx: d ? undefined : 'swish' }] });
  const lit = { aD: 30, fD: -110, aG: 30, fG: -110, gy: 8, gx: 0, tete: 0, bc: .5 };
  S(157, 6, 'green', [
    sol(1150, 'green'),
    A(200, 1150, { ...ET1, h: 520, k: [{ d: 0, p: 'regarde', o: { gy: -8 } }, { w: 158, d: .2, p: 'debout', o: lit }, { w: 159, d: .2, p: 'debout', act: 'hoche', o: { ...lit, bc: .9 } }] }),
    A(540, 1150, { ...HERO, h: 520, k: [{ d: 0, p: 'debout', o: { gy: -9 } }, { w: 158, d: .3, p: 'debout', o: lit }, { w: 159, d: .35, p: 'debout', o: { ...lit, sl: 8, eo: 1.2 } }] }),
    A(880, 1150, { ...ET3, h: 520, k: [{ d: 0, p: 'regardeG', o: { gy: -8 } }, { w: 158, d: .4, p: 'debout', o: lit }, { w: 159, d: .5, p: 'debout', act: 'hoche', o: lit }] }),
    E(540, 380, O.catalogue({ w: 150 }), fan(-340, 0)),
    E(540, 380, O.catalogue({ w: 150 }), fan(340, .2)),
    E(540, 380, O.catalogue({ w: 150, fill: P.navy }), fan(0, .1)),
    E(540, 1270, Tx('3 CATALOGUES', 130, 'var(--a1)'), { a: 'up', d: .15, dist: 200 }),
  ]);
  // « Le prix du milieu finit par un 9. » : il longe les trois étiquettes et s'arrête sous celle du milieu
  S(160, 6, 'yellow', [
    sol(1150, 'yellow'),
    E(540, 350, rail(860), { a: 'none', cut: false }),
    E(220, 470, t3(0, { w: 230 }), { a: 'down', dist: 200, sfx: 'pop' }),
    E(850, 470, t3(2, { w: 230 }), { a: 'down', d: .16, dist: 200 }),
    E(540, 470, t3(1, { w: 230 }), { a: 'down', d: .08, dist: 200, m: [{ w: 163, dy: -10, s: 1.4, dur: .35, sfx: 'rise' }] }),
    A(540, 1150, { ...HERO, h: 600, x: -400, dir: 1, k: [{ d: .1, x: 0, dur: .6, dir: .6 }, { w: 163, p: 'leve', dir: 0, o: { gy: -8 } }, { w: 165, p: 'montre', act: 'hoche', o: { gx: 0, gy: 0 } }, { w: 167, p: 'leve', o: { bc: 1, bo: .6, gy: -6 } }] }),
    E(540, 1270, Tx('FINIT PAR UN 9', 140, 'var(--a1)'), { a: 'stamp', w: 164, sfx: 'stamp' }),
  ]);
  // « Et c'est lui qui vend le plus. » : le podium ; la colonne du milieu monte avec le client, qui saute de joie
  const monte = [{ w: 170, dy: -170, dur: .6, e: 'outCubic' }];
  S(168, 6, 'green', [
    E(220, 890 + 210, colonne('- CHER', '#F7F5FF', P.navy), { a: 'none' }),
    E(850, 890 + 210, colonne('+ CHER', '#F7F5FF', P.navy), { a: 'none' }),
    E(540, 890 + 210, colonne('…9', P.yellow, P.navy), { a: 'none', m: [{ ...monte[0], sfx: 'rise' }] }),
    E(540, 1170, O.rect(1300, 340, P.navy, 0), { a: 'none', cut: false }),
    A(220, 892, { ...ET1, h: 430, k: [{ d: 0, p: 'debout' }, { w: 170, d: .2, p: 'regarde', o: { gy: -8, sl: 9 } }, { w: 173, p: 'decu', o: { gx: 6 } }] }),
    A(850, 892, { ...ET3, h: 430, k: [{ d: .1, p: 'debout' }, { w: 170, d: .3, p: 'regardeG', o: { gy: -8, sl: 9 } }, { w: 174, p: 'croise', o: { gx: -6, bc: -.5 } }] }),
    A(540, 892, { ...HERO, h: 430, k: [{ d: 0, p: 'debout' }, { w: 170, p: 'surpris', o: { bc: .8 } }, { w: 172, p: 'joie', act: 'saut', n: 1 }] }, { m: monte }),
    E(540, 1150, Tx('VEND LE PLUS', 150, P.yellow), { a: 'up', w: 172, dist: 200, sfx: 'ding' }),
  ]);
  // « Plus que le prix le moins cher. » : face à face devant leurs barres
  S(175, 6, 'cream', [
    sol(1150, 'cream'),
    E(160, 1150 - 110, O.bar(220, { w: 140, fill: P.navy, grow: { d: .1 } }), { a: 'none' }),
    E(880, 1150 - 300, O.bar(600, { w: 140, fill: P.green, grow: { d: .2, dur: .6 } }), { a: 'none' }),
    E(175, 820, t3(0, { w: 240 }), { a: 'pop', loop: 'shake', lw: 180, ldur: .45, amp: 6 }),
    E(830, 440, t3(1, { w: 250 }), { a: 'pop', d: .08 }),
    A(420, 1150, { ...ET1, h: 560, k: [{ d: 0, p: 'regarde', o: { gy: -8 } }, { w: 178, p: 'surpris', act: 'sursaut', o: { gx: 8, gy: -6 } }, { w: 180, p: 'decu', act: 'non' }] }),
    A(680, 1150, { ...HERO, h: 560, k: [{ d: .08, p: 'fier' }, { w: 176, p: 'leve', o: { bc: 1, gy: -7 } }, { w: 180, p: 'fier', act: 'hoche', o: { bc: 1 } }] }),
    E(540, 1270, Tx('PLUS QUE LE MOINS CHER', 90, 'var(--a1)'), { a: 'stamp', w: 176, sfx: 'stamp' }),
  ]);

  /* ===== SCÈNE 7 — BOUCLE ===== */
  // « Alors devant la prochaine étiquette, » : il marche le long du rayon, l'étiquette descend, il s'arrête
  S(182, 7, 'green', [
    sol(1150, 'green'),
    E(540, 410, O.rect(1000, 16, 'rgba(255,255,255,.45)', 8), { a: 'none', cut: false }),
    E(700, 580, O.tag('9,99 €', { w: 440 }), { a: 'down', dist: 500, w: 186, org: '8% 50%', loop: 'swing', amp: 5, per: 1.1, sfx: 'swish' }),
    A(290, 1150, { ...HERO, h: 660, x: -470, dir: 1, k: [{ d: 0, x: 0, dur: .8, dir: .6 }, { w: 185, p: 'regarde', o: { gy: -6 }, dir: 0 }, { w: 186, d: .3, p: 'penche', o: { gy: -5 } }] }),
    E(540, 300, Tx('LA PROCHAINE', 120, 'var(--a1)'), { a: 'down', w: 184, dist: 200, sfx: 'pop' }),
  ]);
  // « regarde le premier chiffre. » : gros plan, il pose la loupe sur le 9
  S(187, 7, 'cream', [
    sol(1320, 'cream'),
    E(720, 640, Tx(`<span style="color:${P.coral}">9</span>,99`, 260), { a: 'none' }),
    E(505, 669, loupe(), { a: 'left', dist: 500, d: .08, sfx: 'whoosh', org: '60% 40%', m: [{ w: 189, s: 1.12, dur: .25 }] }),
    A(200, 1320, { ...HERO, h: 860, k: [{ d: 0, main: vers(200, 1320, 860, 423, 772), o: { gx: 8, gy: -2, pen: 4 } }, { w: 189, main: vers(200, 1320, 860, 423, 772), act: 'hoche', o: { gx: 8, gy: -2, pen: 6, bc: .8 } }] }),
    E(540, 300, Tx('1ER CHIFFRE', 130, 'var(--a1)'), { a: 'stamp', w: 189, sfx: 'stamp' }),
  ]);
  // « Et demande-toi… » : même cadre que le tout premier plan, le titre reste en suspens
  S(191, 7, 'yellow', [
    sol(1150, 'yellow'),
    E(725, 490, O.tag('9,99 €', { w: 460 }), { a: 'none', rot: -4, loop: 'swing', amp: 2.5, per: 1.4 }),
    A(270, 1150, { ...HERO, h: 700, k: [{ d: 0, p: 'regarde', o: { gy: -6 } }, { w: 192, p: 'pense' }] }),
    E(440, 1270, O.disc({ w: 70, fill: P.coral }), { a: 'pop', sfx: 'pop' }),
    E(540, 1270, O.disc({ w: 70, fill: P.coral }), { a: 'pop', w: 192, sfx: 'pop' }),
    E(640, 1270, O.disc({ w: 70, fill: P.coral }), { a: 'pop', w: 192, d: .28, sfx: 'pop' }),
  ]);
})();
