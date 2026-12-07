/* ===== LOT A — PIÈGE 3 : L'ÉTAGÈRE (scène 4, mots 355 à 473, 123,1 à 162 s) ===== */
{
  V.keywords.push(356, 361, 366, 374, 376, 381, 386, 390, 395, 398, 406, 415, 420, 425, 433, 439, 447, 461, 469, 473);
  const sc = 4, FS = 680, BLANC = '#FFFFFF', VIO = '#7A5CFF';
  const vers = (x, h, X, Y, xl = 0, sl = SOL) => [Math.round(((X - x) * 700) / h - xl), Math.round(((Y - sl) * 700) / h)];
  const abs = (inner, an = {}) => E(960, 540, `<svg width="1920" height="1080" viewBox="0 0 1920 1080" style="overflow:visible">${inner}</svg>`, { a: 'none', cut: false, ...an });

  /* ----- le rayon à trois niveaux (haut, milieu, bas) ----- */
  const COLS = [VIO, PAL.coral, '#35D6B6', PAL.navy, LIME, '#BDAEFF'];
  const etagIn = (w, h) => {
    const lh = h / 3, n = Math.max(3, Math.floor((w - 50) / 104)), pas = (w - 50) / n;
    let s = `<rect x="-7" y="-7" width="${w + 14}" height="${h + 14}" rx="22" fill="${PAL.navy}"/><rect width="${w}" height="${h}" rx="16" fill="${BLANC}"/>`;
    for (let r = 0; r < 3; r++) {
      for (let i = 0; i < n; i++) { const hh = lh * (.52 + ((i * 7 + r * 5) % 4) * .06), bw = pas * .72; s += `<rect x="${25 + i * pas + (pas - bw) / 2}" y="${(r + 1) * lh - 22 - hh}" width="${bw}" height="${hh}" rx="9" fill="${COLS[(i + r * 2) % COLS.length]}"/><rect x="${25 + i * pas + (pas - bw) / 2}" y="${(r + 1) * lh - 22 - hh * .62}" width="${bw}" height="${hh * .26}" fill="rgba(255,255,255,.5)"/>`; }
      s += `<rect x="0" y="${(r + 1) * lh - 22}" width="${w}" height="22" ${r === 2 ? 'rx="10"' : ''} fill="${PAL.navy}"/>`;
    }
    return s;
  };
  const etagere = (w, h) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="overflow:visible">${etagIn(w, h)}</svg>`;
  const niv = (cy, h, r) => cy - h / 2 + (r + .5) * (h / 3) - 11;                    // hauteur à l'écran du milieu du niveau r (0 haut, 1 milieu, 2 bas)
  const halo = (w, h, col) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="overflow:visible"><rect x="6" y="6" width="${w - 12}" height="${h - 12}" rx="18" fill="${col}" fill-opacity=".2" stroke="${col}" stroke-width="12"/></svg>`;
  const voile = (w, h) => O.rect(w, h, 'rgba(27,18,96,.55)', 0);
  const pastille = (txt, fill = PAL.navy, ink = BLANC) => `<svg width="${64 + txt.length * 36}" height="92" viewBox="0 0 ${64 + txt.length * 36} 92"><rect width="${64 + txt.length * 36}" height="92" rx="46" fill="${fill}"/><text x="${32 + txt.length * 18}" y="67" text-anchor="middle" font-size="62" fill="${ink}">${txt}</text></svg>`;
  // trait de regard : pointillés qui se tracent de l'œil vers la cible, puis un point sur la cible
  let nReg = 0;
  const regard = (x1, y1, x2, y2, dr, col = PAL.coral) => { const id = 'c3reg' + (nReg++), d = `M${x1} ${y1} L${x2} ${y2}`; return `<mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080"><path d="${d}" fill="none" stroke="#fff" stroke-width="40" ${dr ? draw(dr) : ''}/></mask><path d="${d}" fill="none" stroke="${col}" stroke-width="11" stroke-dasharray="24 18" stroke-linecap="round" mask="url(#${id})"/>`; };
  const cible = (x, y, an = {}) => E(x, y, `<svg width="70" height="70" viewBox="-35 -35 70 70"><circle r="28" fill="none" stroke="${PAL.coral}" stroke-width="10"/><circle r="9" fill="${PAL.coral}"/></svg>`, { a: 'pop', cut: false, ...an });
  // l'œil d'un personnage posé en (x, sol) de hauteur h, tourné vers la droite
  const oeil = (x, h, sl = SOL) => [x + (62 * h) / 700, sl - (512 * h) / 700];
  // la photo de rayon grandeur nature, sur ses pieds
  const photo = (w, h) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="overflow:visible"><path d="M${w * .2} ${h - 40} L${w * .14} ${h} M${w * .8} ${h - 40} L${w * .86} ${h}" stroke="${NUIT}" stroke-width="16" stroke-linecap="round"/><rect width="${w}" height="${h - 30}" rx="14" fill="${BLANC}"/><svg x="26" y="26" width="${w - 52}" height="${h - 82}" viewBox="-7 -7 ${w + 14} ${h + 14}" preserveAspectRatio="none">${etagIn(w, h)}</svg><path d="M-18 40 L60 -22" stroke="${LIME}" stroke-width="30" opacity=".9"/><path d="M${w + 18} 40 L${w - 60} -22" stroke="${LIME}" stroke-width="30" opacity=".9"/></svg>`;
  const boite = (w, h, col) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" rx="14" fill="${col}"/><rect y="${h * .34}" width="${w}" height="${h * .28}" fill="rgba(255,255,255,.55)"/><circle cx="${w / 2}" cy="${h * .48}" r="${w * .13}" fill="${col}"/></svg>`;
  const etoile = (w, col) => svg(w, 100, 100, `<path d="M50 4 L62 36 L96 38 L70 60 L79 94 L50 75 L21 94 L30 60 L4 38 L38 36 Z" fill="${col}"/>`);
  // le gros plan sur une tablette : fond, planche, un produit seul (A) et un produit qui prend toute la place (B)
  const TAB = { y: 700, xa: 640, xb: 900, pas: 170, bw: 150, bh: 300 };
  const tablette = () => abs(`<rect x="500" y="340" width="1340" height="386" rx="20" fill="${BLANC}"/><rect x="493" y="333" width="1354" height="400" rx="24" fill="none" stroke="${PAL.navy}" stroke-width="14"/><rect x="500" y="${TAB.y}" width="1340" height="26" fill="${PAL.navy}"/>`);
  const prodA = (an = {}) => E(TAB.xa, TAB.y - TAB.bh / 2, boite(TAB.bw, TAB.bh, PAL.navy), { a: 'none', ...an });
  const prodB = (i, an = {}) => E(TAB.xb + i * TAB.pas, TAB.y - TAB.bh / 2, boite(TAB.bw, TAB.bh, PAL.coral), { a: 'none', ...an });

  carton(355, sc, 3, "L'ÉTAGÈRE", 'yellow');

  /* 1 — « Troisième piège. » : il arrive devant le rayon */
  S(355, sc, 'cream', [
    hud(3), sol('cream'),
    E(1250, SOL - 270, etagere(900, 540), { a: 'right', dist: 600, d: .05, sfx: 'swish' }),
    P(520, 640, { ...HERO, x: -520, dir: 1, k: [{ d: 0, x: 0, dur: .9, o: { bc: .8 } }, { d: .95, p: 'regarde', o: { gy: -3 }, dir: .7 }] }),
  ]);

  /* 2 — « Tu es devant le rayon, et tu crois tout regarder. » : sûr de lui, il balaie le rayon du regard : haut, milieu, bas */
  S(357, sc, 'green', (() => {
    const [X, H, cy] = [520, 640, SOL - 270], [ex, ey] = oeil(X, H);
    return [
      hud(3), sol('green'),
      E(1250, cy, etagere(900, 540), { a: 'none' }),
      abs(regard(ex, ey, 830, niv(cy, 540, 0), { w: 363, dur: .3 }, LIME) + regard(ex, ey, 830, niv(cy, 540, 1), { w: 364, d: .12, dur: .3 }, LIME) + regard(ex, ey, 830, niv(cy, 540, 2), { w: 365, d: .2, dur: .3 }, LIME)),
      P(X, H, { ...HERO, dir: .7, k: [
        { d: 0, p: 'regarde', o: { gy: -2 } }, { w: 359, d: .1, p: 'fier', o: { gx: 7, bc: .9 }, act: 'hoche' },
        { w: 363, p: 'fier', o: { gx: 8, gy: -8, tete: -5 } }, { w: 364, d: .12, p: 'fier', o: { gx: 8, gy: 0 } }, { w: 365, d: .2, p: 'fier', o: { gx: 8, gy: 8, tete: 9 } },
        { w: 366, d: .3, p: 'fier', o: { bc: 1, eo: .8, gx: 4 }, dir: .3 }] }),
      E(650, 200, Tx('TOUT REGARDER', 130, 'var(--a1)'), { a: 'up', w: 364, dist: 200, sfx: 'pop' }),
    ];
  })());

  /* 3 — « En vrai, tes yeux ne vont pas partout. » : gros plan ; son regard va en haut, au milieu… et le bas du rayon reste dans l'ombre */
  S(367, sc, 'yellow', (() => {
    const [X, H, SL, cy, eh] = [480, 1000, 1210, 535, 700], [ex, ey] = oeil(X, H, SL);
    return [
      hud(3),
      E(1430, cy, etagere(780, eh), { a: 'none' }),
      E(1430, niv(cy, eh, 2) + 11, voile(780, eh / 3), { a: 'fade', w: 371, cut: false }),
      abs(regard(ex + 40, ey, 1070, niv(cy, eh, 0), { d: .2, dur: .35 }) + regard(ex + 40, ey, 1070, niv(cy, eh, 1), { w: 369, d: .1, dur: .35 })),
      cible(1070, niv(cy, eh, 0), { d: .5 }), cible(1070, niv(cy, eh, 1), { w: 369, d: .4 }),
      P(X, H, { ...HERO, dir: .6, k: [
        { d: 0, p: 'regarde', o: { gy: -8, sl: 8 } }, { w: 369, d: .1, p: 'regarde', o: { gy: -1 } },
        { w: 371, p: 'regarde', o: { gy: -8 } }, { w: 373, d: .1, p: 'regarde', o: { gy: -2, eo: 1.2 } }] }, SL),
      E(640, 215, Tx('PAS PARTOUT', 140, 'var(--a1)'), { a: 'stamp', w: 372, sfx: 'stamp' }),
    ];
  })());

  /* 4 — « En 2009, des chercheurs suivent le regard de clients » : deux chercheurs notent où se posent les yeux d'un client */
  S(375, sc, 'green', (() => {
    const [X, H, cy] = [1120, 580, SOL - 270], [ex, ey] = oeil(X, H);
    return [
      hud(3), sol('green'),
      E(1690, cy, etagere(300, 540), { a: 'none' }),
      abs(regard(ex, ey, 1560, niv(cy, 540, 0), { w: 379, dur: .3 }, LIME) + regard(ex, ey, 1560, niv(cy, 540, 1), { w: 381, dur: .3 }, LIME)),
      P(300, 560, { ...CH1, tient: 'stylo:feuille', dir: .7, k: [{ d: 0, p: 'regarde', o: { aD: 34, fD: -112, aG: 30, fG: -80 } }, { w: 379, d: .2, p: 'ecrit' }] }),
      P(640, 560, { ...CH2, dir: .7, k: [{ d: 0, p: 'pense', o: { gx: 6 } }, { w: 379, d: .1, p: 'montre', o: { bc: .9, gy: -3 }, act: 'hoche' }] }),
      P(X, H, { ...CL1, dir: .8, k: [{ d: 0, p: 'regarde', o: { gy: 4 } }, { w: 379, p: 'regarde', o: { gy: -7, tete: -4 } }, { w: 381, p: 'regarde', o: { gy: 0 } }] }),
      E(480, 235, Tx(cnt({ from: 1989, to: 2009, d: .12, dur: .5, sfx: 'tick' }), 190, 'var(--a1)'), { a: 'pop', d: .03 }),
    ];
  })());

  /* 5 — « devant des photos de rayons, grandeur nature. » : le client face à une photo de rayon aussi haute que lui */
  S(384, sc, 'yellow', [
    hud(3), sol('yellow'),
    E(1300, SOL - 290, photo(800, 580), { a: 'pop', d: .05, sfx: 'pop' }),
    P(250, 540, { ...CH2, tient: 'stylo:feuille', dir: .7, k: [{ d: 0, p: 'ecrit' }, { w: 388, p: 'regarde', o: { aD: 34, fD: -112, aG: 30, fG: -80, gy: -4 } }] }),
    P(680, 620, { ...CL1, dir: .8, k: [{ d: 0, p: 'regarde', o: { gy: -5 } }, { w: 386, d: .1, p: 'penche', o: { gx: 8 } }, { w: 389, p: 'surpris', o: { gx: 8, gy: -6, pen: -4 } }] }),
    abs(`<path d="M1775 300 V840 M1750 340 L1775 296 L1800 340 M1750 800 L1775 844 L1800 800" fill="none" stroke="${PAL.coral}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" ${draw({ w: 389, dur: .4 })}/>`),
    E(1640, 288, pastille('PHOTO', PAL.coral), { a: 'pop', w: 386, rot: 7, sfx: 'pop' }),
    E(620, 200, Tx('GRANDEUR NATURE', 110, 'var(--a1)'), { a: 'up', w: 389, d: -.1, dist: 200, sfx: 'pop' }),
  ]);

  /* 6 — « Résultat : les étagères du haut et du milieu attirent plus le regard » : le haut s'allume, puis le milieu ; les regards du client s'y posent */
  S(391, sc, 'cream', (() => {
    const [X, H, cy, eh] = [300, 600, SOL - 280, 560], [ex, ey] = oeil(X, H), y0 = niv(cy, eh, 0), y1 = niv(cy, eh, 1);
    return [
      hud(3), sol('cream'),
      E(1080, cy, etagere(960, eh), { a: 'none' }),
      E(1080, y0, halo(984, eh / 3 - 6, VIOLET), { a: 'pop', w: 395, sfx: 'pop', cut: false }), E(1726, y0, pastille('HAUT', VIOLET), { a: 'left', w: 395, dist: 200 }),
      E(1080, y1, halo(984, eh / 3 - 6, VIOLET), { a: 'pop', w: 398, sfx: 'pop', cut: false }), E(1726, y1, pastille('MILIEU', VIOLET), { a: 'left', w: 398, dist: 200 }),
      abs(regard(ex, ey, 640, y0, { w: 399, d: .1, dur: .3 }) + regard(ex, ey, 640, y1, { w: 401, dur: .3 })),
      P(X, H, { ...CL1, dir: .8, k: [
        { d: 0, p: 'regarde', o: { gy: 3 } }, { w: 395, p: 'regarde', o: { gy: -8, tete: -4, sl: 8 } }, { w: 398, p: 'regarde', o: { gy: -1 } },
        { w: 399, d: .1, p: 'regarde', o: { gy: -8, eo: 1.2 } }, { w: 401, p: 'regarde', o: { gy: -1, eo: 1.2 }, act: 'hoche' }] }),
      E(430, 200, Tx('RÉSULTAT', 130), { a: 'up', d: .1, dist: 200 }),
    ];
  })());

  /* 7 — « que celles du bas. » : le bas reste dans l'ombre ; le client n'y jette pas un œil */
  S(403, sc, 'green', (() => {
    const [X, H, cy, eh] = [300, 600, SOL - 280, 560], [ex, ey] = oeil(X, H), y2 = niv(cy, eh, 2);
    return [
      hud(3), sol('green'),
      E(1080, cy, etagere(960, eh), { a: 'none' }),
      abs(regard(ex, ey, 640, niv(cy, eh, 0), null, LIME) + regard(ex, ey, 640, niv(cy, eh, 1), null, LIME)),
      E(1080, y2 + 11, voile(960, eh / 3), { a: 'fade', d: .1, cut: false }),
      E(1726, y2, pastille('BAS', PAL.coral), { a: 'left', d: .15, dist: 200, sfx: 'pop' }),
      P(X, H, { ...CL1, dir: .8, k: [{ d: 0, p: 'regarde', o: { gy: -6, tete: -4 } }, { d: .5, p: 'regarde', o: { gy: -2 }, act: 'non' }] }),
    ];
  })());

  /* 8 — « Autre résultat : un produit qui occupe plus de place sur l'étagère » : gros plan sur une tablette ; le produit rose se multiplie et prend toute la place */
  S(407, sc, 'yellow', [
    hud(3), sol('yellow'),
    tablette(),
    prodA(), prodB(0),
    prodB(1, { a: 'pop', w: 412, sfx: 'pop' }), prodB(2, { a: 'pop', w: 413, sfx: 'pop' }), prodB(3, { a: 'pop', w: 414, sfx: 'pop' }), prodB(4, { a: 'pop', w: 415, sfx: 'pop' }),
    abs(`<path d="M835 778 H1645 M865 756 L831 778 L865 800 M1615 756 L1649 778 L1615 800" fill="none" stroke="${PAL.coral}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" ${draw({ w: 415, dur: .35 })}/>`),
    P(270, 640, { ...HERO, dir: .7, k: [
      { d: 0, p: 'regarde', o: { gy: 2 } }, { w: 410, p: 'montre', o: { gy: 2, bc: .6 } },
      { w: 412, d: .1, p: 'surpris', o: { gx: 8, gy: 2, pen: -4 } }, { w: 415, d: .2, p: 'pense', o: { gx: 8, gy: 2 } }] }),
    E(1170, 215, Tx('AUTRE RÉSULTAT', 130), { a: 'up', d: .1, dist: 200, hw: 411 }),
    E(1170, 215, Tx('PLUS DE PLACE', 130, 'var(--a1)'), { a: 'stamp', w: 412, d: -.3, sfx: 'stamp' }),
  ]);

  /* 9 — « est plus regardé. Et du coup, mieux jugé. » : même tablette ; ses regards vont tous au produit rose, puis les étoiles tombent dessus */
  S(418, sc, 'cream', (() => {
    const [X, H] = [270, 640], [ex, ey] = oeil(X, H);
    return [
      hud(3), sol('cream'),
      tablette(),
      prodA(), ...[0, 1, 2, 3, 4].map(i => prodB(i)),
      abs(regard(ex, ey, 990, 520, { d: .15, dur: .3 }) + regard(ex, ey, 1240, 500, { d: .32, dur: .3 }) + regard(ex, ey, 1500, 520, { d: .5, dur: .3 })),
      ...[1090, 1240, 1390].map((x, i) => E(x, 372, etoile(96, VIOLET), { a: 'drop', w: 423, d: .15 + i * .1, sfx: i ? undefined : 'ding' })),
      P(X, H, { ...HERO, dir: .7, k: [
        { d: 0, p: 'regarde', o: { gx: 9, gy: 1, eo: 1.2 } }, { w: 421, p: 'pense', o: { gx: 8 } },
        { w: 423, d: .3, p: 'montre', o: { bc: 1, bo: .5, gy: -3 }, act: 'hoche' }] }),
      E(1170, 215, Tx('PLUS REGARDÉ', 130), { a: 'up', d: .1, dist: 200, hw: 423 }),
      E(1170, 215, Tx('MIEUX JUGÉ', 130, 'var(--a1)'), { a: 'stamp', w: 423, d: .05, sfx: 'stamp' }),
    ];
  })());

  /* 10 — « Autrement dit : ce que tu vois en premier n'est pas forcément le meilleur prix. » : sa main part vers le produit à hauteur des yeux (étiquette chère) ; tout en bas, l'étiquette la moins chère */
  S(426, sc, 'green', (() => {
    const [X, H, cy] = [700, 640, SOL - 270], y1 = niv(cy, 540, 1), y2 = niv(cy, 540, 2);
    return [
      hud(3), sol('green'),
      E(1300, cy, etagere(860, 540), { a: 'none' }),
      E(1010, y1 + 10, O.tag('€€€', { w: 230, fs: 130, fill: PAL.coral, ink: BLANC }), { a: 'pop', w: 431, rot: -6, sfx: 'pop' }),
      E(1010, y2 + 10, O.tag('€', { w: 210, fs: 150, fill: LIME, ink: PAL.navy }), { a: 'pop', w: 436, rot: 5, sfx: 'ding' }),
      P(X, H, { ...HERO, dir: .7, k: [
        { d: 0, p: 'regarde', o: { gy: -2 } },
        { w: 430, d: -.1, p: 'regarde', main: vers(X, H, 884, y1 - 10), o: { gy: 0, eo: 1.2, bc: .9 } },
        { w: 434, p: 'pense', o: { gx: 8, gy: 0 } },
        { w: 437, d: .1, p: 'surpris', o: { gx: 8, gy: 9, tete: 8, pen: 4 } }] }),
      E(760, 200, Tx('PAS LE MEILLEUR PRIX', 110, 'var(--a1)'), { a: 'up', w: 434, d: .1, dist: 200, sfx: 'stamp' }),
    ];
  })());

  /* 11 — « C'est souvent ce qui a la meilleure place. » : même rayon ; le niveau des yeux s'allume, la couronne tombe dessus */
  S(440, sc, 'yellow', (() => {
    const [X, H, cy] = [700, 640, SOL - 270], y1 = niv(cy, 540, 1);
    return [
      hud(3), sol('yellow'),
      E(1300, cy, etagere(860, 540), { a: 'none' }),
      E(1300, y1, halo(884, 174, PAL.coral), { a: 'pop', w: 441, sfx: 'pop', cut: false, loop: 'pulse', amp: .015, per: .7 }),
      E(1300, y1 - 96, O.crown({ w: 170, fill: LIME, band: PAL.navy }), { a: 'drop', w: 444, d: .05, sfx: 'thud' }),
      P(X, H, { ...HERO, dir: .7, k: [
        { d: 0, p: 'pense', o: { gx: 8, gy: 0 } }, { w: 441, d: .1, p: 'regarde', main: vers(X, H, 880, y1), o: { bc: .8, gy: 0 } },
        { w: 446, d: .1, p: 'hausse', o: { bc: .2, gx: 0 }, dir: 0 }] }),
      E(760, 200, Tx('LA MEILLEURE PLACE', 115, 'var(--a1)'), { a: 'up', w: 445, dist: 200, sfx: 'stamp' }),
    ];
  })());

  /* 12 — « Les mêmes chercheurs le précisent : » : les deux chercheurs ; elle lève le doigt, il approuve */
  S(448, sc, 'green', [
    hud(3), sol('green'),
    P(640, 620, { ...CH1, dir: .3, k: [{ d: 0, p: 'pense', o: { gx: 5 } }, { w: 450, d: .1, p: 'leve', o: { bc: .3, sl: 8, bo: .3, gx: 0 }, dir: 0 }] }),
    P(1280, 620, { ...CH2, tient: '-:feuille', dir: -.3, k: [{ d: 0, p: 'regardeG', o: { gy: 0 } }, { w: 451, p: 'croise', o: { bc: .6, gx: -5 }, act: 'hoche' }] }),
    E(960, 200, Tx('LES MÊMES CHERCHEURS', 120), { a: 'up', d: .1, dist: 200, sfx: 'pop' }),
  ]);

  /* 13 — « attirer l'œil ne suffit pas toujours à faire vendre. » : le client regarde le produit, tend la main… hausse les épaules et repart sans rien */
  S(453, sc, 'cream', (() => {
    const [X, H, cy] = [700, 620, SOL - 270], [ex, ey] = oeil(X, H), y1 = niv(cy, 540, 1);
    return [
      hud(3), sol('cream'),
      E(1420, cy, etagere(760, 540), { a: 'none' }),
      abs(regard(ex, ey, 1070, y1 - 10, { d: .15, dur: .3 }), { hw: 458 }),
      cible(1090, y1 - 10, { d: .4, loop: 'pulse', amp: .12, per: .6 }),
      P(X, H, { ...CL1, dir: .8, k: [
        { d: 0, p: 'regarde', o: { gy: -1, eo: 1.3, sl: 9 } }, { w: 454, d: .25, p: 'regarde', main: vers(X, H, 880, y1 + 10), o: { gy: 0, bc: .8 } },
        { w: 456, d: .1, p: 'hausse', o: { bc: -.2, gx: 4 }, dir: .3 },
        { w: 458, d: .1, p: 'debout', x: -900, dur: 1.3, dir: -1, o: { bc: 0 } }] }),
      E(720, 200, Tx('NE SUFFIT PAS TOUJOURS', 105, 'var(--a1)'), { a: 'up', w: 456, dist: 200, sfx: 'buzz' }),
    ];
  })());

  /* 14 — « Le repère : avant de prendre, baisse les yeux. Regarde l'étagère du bas. » : sa main part vers le milieu, s'arrête ; il se baisse, et le bas du rayon s'allume */
  S(462, sc, 'yellow', (() => {
    const [X, H, cy, eh] = [690, 560, FS - 250, 500], y1 = niv(cy, eh, 1), y2 = niv(cy, eh, 2);
    return [
      hud(3), sol('yellow', FS),
      E(1260, cy, etagere(820, eh), { a: 'none' }),
      E(1260, y2, halo(844, eh / 3 - 4, PAL.coral), { a: 'pop', w: 470, d: .1, sfx: 'pop', cut: false, loop: 'pulse', amp: .015, per: .7 }),
      E(1010, y2 + 6, O.tag('€', { w: 190, fs: 150, fill: LIME, ink: PAL.navy }), { a: 'pop', w: 471, rot: 5 }),
      abs(regard(790, 395, 880, y2 - 6, { w: 468, dur: .3 })),
      P(X, H, { ...HERO, dir: .7, k: [
        { d: 0, p: 'regarde', main: vers(X, H, 868, y1, 0, FS), o: { gy: 0, bc: .8 } },
        { w: 464, d: .1, p: 'regarde', o: { aD: 40, fD: -70, gy: 0, eo: 1.25, sl: 9, bc: .2 } },
        { w: 467, d: -.1, p: 'penche', o: { hy: 62, pen: 20, gy: 9, tete: 10, gx: 8, sl: 6, aD: 30, fD: 20 } },
        { w: 470, d: .2, p: 'penche', o: { hy: 62, pen: 20, gy: 9, tete: 10, gx: 8, bc: 1, bo: .4, eo: 1.2, aD: 62, fD: 16 }, act: 'hoche' }] }, FS),
      repere("REGARDE L'ÉTAGÈRE DU BAS", { w: 470 }),
    ];
  })());
}
