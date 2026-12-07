/* ===== MI-PARCOURS (scène 6, mots 661 à 698) =====
   Le parcours du magasin en largeur : neuf étapes. Les quatre premières se cochent une à une sur leur mot,
   les cinq autres restent cachées ; le héros est au milieu du trajet, souffle, puis repart. */
{
  V.keywords.push(662, 666, 671, 674, 676, 677, 680, 685, 686, 690, 696, 698);
  const sc = 6, XS = k => 200 + 190 * k, YS = 165, HX = 865;
  const I = (inner) => `<g fill="none" stroke="${PAL.navy}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">${inner}</g>`;
  const ICONES = [
    I(`<path d="M8,22 h14 l10,42 h44 l8,-30 h-56"/><circle cx="38" cy="80" r="6"/><circle cx="70" cy="80" r="6"/>`),
    I(`<path d="M38,74 V22 L78,14 V66"/><circle cx="27" cy="76" r="11" fill="${PAL.navy}"/><circle cx="67" cy="68" r="11" fill="${PAL.navy}"/>`),
    I(`<path d="M12,34 H88 M12,62 H88 M12,90 H88"/><path d="M26,16 v14 M54,12 v18 M72,18 v12 M34,46 v12 M64,44 v14 M24,74 v12 M48,72 v14 M74,74 v12" stroke-width="12"/>`),
    `<text x="50" y="76" text-anchor="middle" font-size="76" fill="${PAL.navy}">€</text><path d="M12,64 L88,32" stroke="${PAL.coral}" stroke-width="10" stroke-linecap="round"/>`,
  ];
  const NOMS = ['CHARIOT', 'MUSIQUE', 'ÉTAGÈRE', 'PRIX BARRÉ'];
  const ouverte = k => `<svg width="140" height="140" viewBox="-20 -20 140 140"><circle cx="50" cy="50" r="66" fill="#FFFFFF" stroke="${PAL.navy}" stroke-width="8"/>${ICONES[k]}</svg>`;
  const cachee = () => `<svg width="140" height="140" viewBox="-20 -20 140 140"><circle cx="50" cy="50" r="66" fill="${VIOLET}" opacity=".55"/><text x="50" y="84" text-anchor="middle" font-size="96" fill="#FFFFFF">?</text></svg>`;
  const coche = (k, an) => E(XS(k) + 52, YS - 50, `<svg width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="32" r="32" fill="${PAL.coral}"/><path d="M17,33 l11,11 l20,-23" fill="none" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg>`, an);
  // o.entree : les étapes entrent une à une ; o.pouls : les quatre premières battent ; o.coches : mots des quatre coches (ou 'fixe') ; o.reste : mot où les cinq cachées s'agitent
  const parcours = (o = {}) => [
    E(960, YS, O.rect(1540, 12, 'rgba(42,30,140,.25)', 6), { a: 'none', cut: false }),
    E((XS(0) + HX) / 2, YS, O.rect(HX - XS(0), 12, PAL.coral, 6), { a: 'none', cut: false }),
    ...[0, 1, 2, 3].map(k => E(XS(k), YS, ouverte(k), { a: o.entree ? 'pop' : 'none', d: o.entree ? .1 + k * .08 : 0, m: o.pouls ? [{ d: .15 + k * .22, s: 1.25, dur: .16 }, { d: .37 + k * .22, s: 1, dur: .2 }] : [] })),
    ...[4, 5, 6, 7, 8].map(k => E(XS(k), YS, cachee(), { a: o.entree ? 'pop' : 'none', d: o.entree ? .1 + k * .08 : 0, ...(o.reste != null ? { loop: 'shake', amp: 6, lw: o.reste, ldur: .6, m: [{ w: o.reste, s: 1.15, dur: .25 }] } : {}) })),
    ...(o.coches ? [0, 1, 2, 3].map(k => coche(k, o.coches === 'fixe' ? { a: 'none' } : { a: 'pop', w: o.coches[k], sfx: 'ding' })
      + E(XS(k), YS + 108, Tx(NOMS[k], 44, o.ink || PAL.navy), o.coches === 'fixe' ? { a: 'none' } : { a: 'up', w: o.coches[k], dist: 80 })) : []),
  ].join('');

  /* « Petite pause au milieu du magasin. » — il arrive au milieu du trajet et souffle */
  S(661, sc, 'yellow', [
    sol('yellow'),
    parcours({ entree: true }),
    E(1430, 560, Tx('PETITE PAUSE', 150, PAL.navy), { a: 'right', w: 661, d: .2, dist: 400, sfx: 'pop' }),
    P(HX, 560, { ...HERO, x: -500, dir: 1, k: [{ d: 0, x: 0, dur: 1, dir: .5 }, { w: 664, p: 'decu', o: { bc: .1, bo: .5 }, dir: 0 }, { w: 666, p: 'hausse', o: { bc: .6 } }] }),
  ]);
  /* « Tu as déjà croisé quatre pièges : » — il lève les yeux vers les quatre premières étapes */
  S(667, sc, 'cream', [
    sol('cream'),
    parcours({ pouls: true }),
    E(1430, 560, Tx('QUATRE PIÈGES', 140, PAL.coral), { a: 'right', w: 670, dist: 400, sfx: 'stamp' }),
    P(HX, 560, { ...HERO, k: [{ d: 0, p: 'regardeG', o: { gy: -8 } }, { w: 670, p: 'leveG', o: { gx: -8, gy: -8 } }, { w: 672, p: 'regardeG', o: { gy: -8, bc: .7 } }] }),
  ]);
  /* « le chariot, la musique, l'étagère, le prix barré. » — les quatre coches, une par mot */
  S(673, sc, 'green', [
    sol('green'),
    parcours({ coches: [674, 676, 677, 679], ink: '#FFFFFF' }),
    E(1430, 560, Tx('DÉJÀ CROISÉS', 140, LIME), { a: 'right', d: .1, dist: 400 }),
    P(HX, 560, { ...HERO, k: [{ d: 0, p: 'montreG', o: { aG: 150, fG: 10, gx: -9, gy: -8 } }, { w: 676, o: { aG: 140, gx: -7, gy: -8 }, act: 'hoche' }, { w: 677, o: { aG: 128, gx: -5, gy: -8 }, act: 'hoche' }, { w: 679, o: { aG: 112, gx: -2, gy: -8 }, act: 'hoche' }, { w: 680, d: .3, p: 'fier' }] }),
  ]);
  /* « Et tu n'as encore rien payé. » — son billet est toujours dans sa main */
  S(681, sc, 'yellow', [
    sol('yellow'),
    parcours({ coches: 'fixe' }),
    E(1440, 560, Tx('ENCORE RIEN PAYÉ', 110, PAL.navy), { a: 'right', w: 683, dist: 400, sfx: 'pop' }),
    P(HX, 560, { ...HERO, tient: 'billet', k: [{ d: 0, p: 'tend', o: { gy: 5 } }, { w: 684, p: 'leve', o: { bc: 1, bo: .5 } }, { w: 686, p: 'fier', act: 'hoche' }] }),
  ]);
  /* « Il en reste cinq. Et ce sont les plus discrets. On continue. » — les cinq étapes cachées s'agitent, il repart */
  S(687, sc, 'cream', [
    sol('cream'),
    parcours({ coches: 'fixe', reste: 689 }),
    E(410, 480, Tx('IL EN RESTE CINQ', 90, PAL.coral), { a: 'left', w: 688, dist: 400, sfx: 'stamp' }),
    E(410, 640, Tx('LES PLUS DISCRETS', 84, PAL.navy), { a: 'left', w: 694, dist: 400 }),
    P(HX, 560, { ...HERO, dir: .5, k: [{ d: 0, p: 'regarde', o: { gy: -8 } }, { w: 690, p: 'surpris', o: { gx: 8, gy: -8 } }, { w: 693, p: 'pense', o: { gx: 7, gy: -6 } }, { w: 697, d: -.15, x: 1300, dur: 1.2, dir: 1 }] }),
  ]);
}
