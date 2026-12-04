/* Acteurs v2 (04/12/2026) : des personnages articulés qui jouent la scène.
   O.acteur({ h, peau, haut, bas, cheveux, coiffure, blouse, tient, x, dir, k: [ clés ] })
   Une clé : { w | d, p: 'pose', o: {réglages en plus}, x (il marche jusque-là), dur, dir (-1 gauche, 0 face, 1 droite),
               act: 'saut' | 'sursaut' | 'hoche' | 'non' | 'tap', n, main: [x, y], mainG: [x, y], tient }
   Principes d'animation appliqués : élan avant le geste, dépassement puis retour (ressorts), décalage entre
   l'épaule, l'avant-bras et la tête, écrasement et étirement sur les sauts, pieds réellement posés pendant la marche
   (genoux calculés), regard qui part avant le corps, clignements, respiration.
   Le rendu reste déterministe : tout est recalculé à chaque image à partir de t. */
(function () {
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const io = p => p * p * (3 - 2 * p);
  const rad = d => (d * Math.PI) / 180;
  const frac = v => v - Math.floor(v);

  const BASE = { aG: 9, aD: 9, fG: 7, fD: 7, pen: 0, tete: 0, hy: 0, sh: 0, eo: 1, sl: 0, sa: 0, bc: .55, bo: 0, gx: 0, gy: 0, tr: 0, dv: 0, ec: 0 };
  const POSES = {
    debout: {},
    tend: { aD: 72, fD: 10, pen: 5, gx: 6, bc: .7, tete: 4 },
    tendG: { aG: 72, fG: 10, pen: -5, gx: -6, bc: .7, tete: -4 },
    leve: { aD: 160, fD: 10, bc: .95, bo: .55, sl: 6, sh: 6, tete: -3, pen: -2 },
    leveG: { aG: 160, fG: 10, bc: .95, bo: .55, sl: 6, sh: 6, tete: 3, pen: 2 },
    joie: { aG: 150, aD: 150, fG: 18, fD: 18, bc: 1, bo: .9, sl: 8, eo: 1.1, sh: 8 },
    surpris: { aG: 36, aD: 36, fG: 80, fD: 80, eo: 1.5, sl: 13, bc: 0, bo: 1, pen: -6, sh: 13, tete: -4, hy: -4 },
    hausse: { aG: 26, aD: 26, fG: 88, fD: 88, sl: 9, sa: 4, bc: -.25, tete: 10, sh: 22 },
    douleur: { aD: 26, fD: -152, aG: 18, fG: -24, eo: .2, sa: 10, sl: -3, bc: -.9, bo: .4, pen: -9, tete: -9, hy: 18, sh: 10, tr: 1 },
    pense: { aD: 20, fD: -168, aG: 30, fG: -104, tete: 9, sl: 6, sa: 2, bc: -.05, gx: -5, gy: -6, pen: -2 },
    croise: { aD: 28, fD: -116, aG: 28, fG: -116, bc: .1, sl: -2, tete: -4 },
    ecrit: { aD: 34, fD: -112, aG: 30, fG: -80, tete: -7, gy: 7, bc: .15, eo: .8, pen: 5 },
    cache: { aD: 30, fD: -120, aG: 48, fG: -108, tete: 7, gx: -7, gy: 2, sa: -5, bc: -.2, eo: .85, pen: 7, sh: 10 },
    montre: { aD: 98, fD: 64, bc: .85, bo: .3, gx: 5, gy: -3, sl: 4, tete: 4 },
    montreG: { aG: 98, fG: 64, bc: .85, bo: .3, gx: -5, gy: -3, sl: 4, tete: -4 },
    regarde: { gx: 8, tete: 6, sl: 4, bc: .3, pen: 3 },
    regardeG: { gx: -8, tete: -6, sl: 4, bc: .3, pen: -3 },
    penche: { pen: 13, tete: 5, gx: 8, sl: 6, aG: 16, aD: 16, bc: .2, bo: .25 },
    pencheG: { pen: -13, tete: -5, gx: -8, sl: 6, aG: 16, aD: 16, bc: .2, bo: .25 },
    decu: { aG: 4, aD: 4, fG: 2, fD: 2, sa: 9, sl: -3, bc: -.75, tete: -12, gy: 6, hy: 12, sh: -8, pen: 3 },
    fier: { aG: 34, fG: -128, aD: 34, fD: -128, bc: .9, sl: 3, tete: -6, pen: -4, eo: .9 },
  };
  // ressort (fréquence en Hz, amortissement) et retard par famille : le visage part en premier, l'avant-bras en dernier
  const FAM = { visage: [5.5, .85, -.04], corps: [3.2, .62, 0], bras: [2.9, .48, .05], avant: [2.7, .42, .11], tete: [2.7, .5, .07] };
  const DE = { aG: 'bras', aD: 'bras', fG: 'avant', fD: 'avant', pen: 'corps', hy: 'corps', sh: 'corps', ec: 'corps', dv: 'corps', tete: 'tete', eo: 'visage', sl: 'visage', sa: 'visage', bc: 'visage', bo: 'visage', gx: 'visage', gy: 'visage', tr: 'visage' };
  const ressort = (tau, f, z) => { const w = 2 * Math.PI * f, wd = w * Math.sqrt(1 - z * z); return Math.exp(-z * w * tau) * (Math.cos(wd * tau) + ((z * w) / wd) * Math.sin(wd * tau)); };

  const OBJ = {
    carte: c => `<g transform="rotate(-18)"><rect x="-34" y="-58" width="68" height="46" rx="7" fill="${c || '#FF4F7B'}"/><rect x="-26" y="-48" width="16" height="12" rx="3" fill="#C8F560"/><rect x="-26" y="-26" width="40" height="5" rx="2.5" fill="#fff" opacity=".7"/></g>`,
    billet: () => `<g transform="rotate(-14)"><rect x="-44" y="-58" width="88" height="46" rx="6" fill="#35D6B6"/><rect x="-38" y="-52" width="76" height="34" rx="4" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/><circle cx="0" cy="-35" r="11" fill="#fff" opacity=".85"/></g>`,
    stylo: () => `<g transform="rotate(28)"><rect x="-5" y="-58" width="10" height="64" rx="5" fill="#2A1E8C"/><path d="M-5 -56 L0 -70 L5 -56 Z" fill="#FF4F7B"/></g>`,
    ticket: () => `<g transform="rotate(-10)"><path d="M-50 -66 H50 V-50 a8 8 0 0 0 0 16 V-18 H-50 V-34 a8 8 0 0 0 0 -16 Z" fill="#C8F560"/><path d="M22 -62 V-22" stroke="#2A1E8C" stroke-width="3" stroke-dasharray="6 5"/><g transform="translate(-6 -74) rotate(14)"><path d="M-50 -66 H50 V-50 a8 8 0 0 0 0 16 V-18 H-50 V-34 a8 8 0 0 0 0 -16 Z" fill="#F7F5FF"/><path d="M22 -62 V-22" stroke="#2A1E8C" stroke-width="3" stroke-dasharray="6 5"/></g></g>`,
    marteau: () => `<g transform="rotate(20)"><rect x="-6" y="-88" width="12" height="96" rx="6" fill="#F7F5FF"/><rect x="-34" y="-112" width="68" height="36" rx="9" fill="#FF4F7B"/></g>`,
    feuille: () => `<g transform="rotate(-8)"><rect x="-36" y="-78" width="72" height="92" rx="6" fill="#F7F5FF"/><path d="M-22 -56 H22 M-22 -38 H22 M-22 -20 H8" stroke="#2A1E8C" stroke-width="5" stroke-linecap="round" opacity=".55"/></g>`,
  };
  const COIF = {
    court: c => `<path d="M-90 -500 C-100 -590 -40 -618 6 -606 C62 -620 104 -574 90 -498 C80 -540 46 -560 2 -554 C-40 -560 -78 -540 -90 -500 Z" fill="${c}"/>`,
    long: c => `<path d="M-94 -420 C-112 -560 -70 -616 0 -610 C70 -616 112 -560 94 -420 C84 -470 88 -520 60 -548 C20 -560 -30 -552 -60 -548 C-88 -520 -84 -470 -94 -420 Z" fill="${c}"/>`,
    chignon: c => `<circle cx="0" cy="-612" r="34" fill="${c}"/><path d="M-90 -496 C-98 -580 -44 -606 0 -602 C44 -606 98 -580 90 -496 C74 -546 40 -562 0 -560 C-40 -562 -74 -546 -90 -496 Z" fill="${c}"/>`,
    boucle: c => `<g fill="${c}"><circle cx="-62" cy="-560" r="36"/><circle cx="-20" cy="-592" r="40"/><circle cx="30" cy="-590" r="40"/><circle cx="70" cy="-556" r="36"/><circle cx="-86" cy="-516" r="26"/><circle cx="88" cy="-514" r="26"/></g>`,
  };
  const HY = -219, L1 = 99, L2 = 99, B1 = 92, B2 = 88;

  O.acteur = (o = {}) => {
    const { h = 640, peau = '#FFCFB8', haut = '#FF4F7B', bas = '#2A1E8C', cheveux = '#2A1E8C', coiffure = 'court', blouse = false } = o;
    const w = (h * 560) / 700, man = blouse ? '#F7F5FF' : haut;
    const cfg = { x: o.x || 0, k: o.k || [], tient: o.tient || null, c: o.ctient || null, dir: o.dir || 0 };
    const bras = c => `<path class="b${c}" d="" stroke="${man}" stroke-width="40" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path class="p${c}" d="" stroke="${peau}" stroke-width="34" stroke-linecap="round" fill="none"/><g class="m${c}"><g class="o${c}" transform="rotate(180)"></g><circle r="23" fill="${peau}"/></g>`;
    const jambe = c => `<path class="j${c}" d="" stroke="${bas}" stroke-width="50" stroke-linecap="round" stroke-linejoin="round" fill="none"/><g class="pi${c}"><path d="M-22 -4 h46 a20 20 0 0 1 20 20 v6 h-66 a14 14 0 0 1 0 -22 Z" fill="#1B1260"/><path d="M-24 18 h68 v6 h-68 Z" fill="#F7F5FF"/></g>`;
    return `<svg class="acteur" data-acte='${JSON.stringify(cfg).replace(/'/g, '&#39;')}' width="${w}" height="${h}" viewBox="-280 -660 560 700" style="overflow:visible">
      <ellipse class="omb" cx="0" cy="24" rx="118" ry="15" fill="rgba(20,10,60,.17)"/>
      <g class="tout">
        ${jambe('G')}${jambe('D')}
        <g class="hautc">
          ${bras('G')}
          <path d="M-74 -410 Q-82 -300 -62 ${HY + 34} Q0 ${HY + 62} 62 ${HY + 34} Q82 -300 74 -410 Q40 -436 0 -436 Q-40 -436 -74 -410 Z" fill="${man}"/>
          <path d="M22 -430 Q84 -420 74 -330 Q78 -250 62 ${HY + 34} Q40 ${HY + 46} 22 ${HY + 50} Z" fill="rgba(20,10,60,.07)"/>
          ${blouse ? `<path d="M0 -430 V${HY + 52}" stroke="#DCD6F5" stroke-width="6"/><path d="M-30 -432 L0 -368 L30 -432 Z" fill="${haut}"/><rect x="24" y="-318" width="34" height="40" rx="6" fill="none" stroke="#DCD6F5" stroke-width="6"/>` : `<path d="M-34 -432 Q0 -392 34 -432 Z" fill="${peau}"/>`}
          <g class="tete">
            <rect x="-22" y="-462" width="44" height="54" rx="18" fill="${peau}"/>
            <circle cx="-90" cy="-502" r="15" fill="${peau}"/><circle cx="90" cy="-502" r="15" fill="${peau}"/>
            <ellipse cx="0" cy="-510" rx="92" ry="96" fill="${peau}"/>
            <path d="M-78 -460 Q0 -386 78 -460 Q40 -416 0 -414 Q-40 -416 -78 -460 Z" fill="rgba(20,10,60,.06)"/>
            <g class="chev">${COIF[coiffure](cheveux)}</g>
            <g class="vis">
              <ellipse cx="-56" cy="-474" rx="17" ry="11" fill="#FF4F7B" opacity=".28"/><ellipse cx="56" cy="-474" rx="17" ry="11" fill="#FF4F7B" opacity=".28"/>
              <g class="yeux"><g class="yG"><ellipse cx="-36" cy="-512" rx="13" ry="17" fill="#1B1260"/><circle cx="-32" cy="-518" r="5" fill="#fff"/></g><g class="yD"><ellipse cx="36" cy="-512" rx="13" ry="17" fill="#1B1260"/><circle cx="40" cy="-518" r="5" fill="#fff"/></g></g>
              <path class="nez" d="M-6 -488 q6 9 12 0" stroke="rgba(20,10,60,.22)" stroke-width="5" stroke-linecap="round" fill="none"/>
              <path class="sG" d="" stroke="${cheveux}" stroke-width="8" stroke-linecap="round" fill="none"/><path class="sD" d="" stroke="${cheveux}" stroke-width="8" stroke-linecap="round" fill="none"/>
              <path class="bou" d="" fill="#4A1238" stroke="#1B1260" stroke-width="6.5" stroke-linejoin="round" stroke-linecap="round"/>
              <path class="dents" d="" fill="#fff"/>
            </g>
          </g>
          ${bras('D')}
        </g>
      </g></svg>`;
  };

  // bras : angles pour que la main atteigne un point (coordonnées du personnage)
  function versMain(sx, sy, tx, ty, cote) {
    let dx = tx - sx, dy = ty - sy, d = Math.hypot(dx, dy); d = clamp(d, 30, B1 + B2 - 1);
    const a = Math.acos((B1 * B1 + d * d - B2 * B2) / (2 * B1 * d)), base = Math.atan2(dx, dy);   // angle depuis la verticale basse vers +x
    const th1 = base - a * cote, ex = sx + B1 * Math.sin(th1), ey = sy + B1 * Math.cos(th1);
    const th2 = Math.atan2(tx - ex, ty - ey);
    const A = (th1 * 180) / Math.PI * cote, F = ((th2 - th1) * 180) / Math.PI * cote;
    return [A, ((F + 540) % 360) - 180];
  }

  let W = [], acteurs = [];
  const setup0 = V.setup;
  V.setup = function (data) {
    W = data.words; const meta = setup0(data);
    const els = [...document.getElementById('stage').children];
    acteurs = [...document.querySelectorAll('svg.acteur')].map((n, num) => {
      const cfg = JSON.parse(n.dataset.acte), sh = meta.shots[els.indexOf(n.closest('.shot'))];
      const q = c => n.querySelector('.' + c);
      let x = cfg.x, tient = cfg.tient, dir = cfg.dir, pose = { ...BASE, dv: dir };
      const keys = [{ t: -1e9, P: pose, x, tient, dur: .01, c: cfg.c, dir }];
      cfg.k.forEach(k => {
        const t = (k.w != null ? W[k.w].s : sh.t0) + (k.d || 0), nx = k.x != null ? k.x : x;
        if (k.tient !== undefined) tient = k.tient;
        if (k.dir != null) dir = k.dir;
        if (k.p || k.o || k.main || k.mainG || k.dir != null) {
          pose = { ...BASE, ...(k.p ? POSES[k.p] : pose), ...(k.o || {}), dv: dir };
          if (k.main) [pose.aD, pose.fD] = versMain(64, -386, k.main[0], k.main[1], 1);
          if (k.mainG) [pose.aG, pose.fG] = versMain(-64, -386, k.mainG[0], k.mainG[1], -1);
        }
        const marche = nx !== x;
        keys.push({ t, P: pose, x: nx, x0: x, marche, dur: k.dur != null ? k.dur : marche ? Math.max(.4, Math.abs(nx - x) / 430) : .3, tient, c: k.c || cfg.c, act: k.act, n: k.n || 1, dir, trace: k.trace });
        x = nx;
      });
      // élan : avant un grand geste des bras, le corps se tasse brièvement
      keys.forEach((k, i) => { if (i) { const a = keys[i - 1].P, b = k.P; k.elan = clamp((Math.abs(b.aG - a.aG) + Math.abs(b.aD - a.aD) + Math.abs(b.fG - a.fG) * .5 + Math.abs(b.fD - a.fD) * .5) / 160); } });
      return { n, sh, keys, num, shot: n.closest('.shot'), q, e: Object.fromEntries(['tout', 'hautc', 'tete', 'chev', 'vis', 'yeux', 'yG', 'yD', 'nez', 'sG', 'sD', 'bou', 'dents', 'omb', 'bG', 'bD', 'pG', 'pD', 'mG', 'mD', 'oG', 'oD', 'jG', 'jD', 'piG', 'piD'].map(c => [c, q(c)])), obj: null };
    });
    return meta;
  };

  function val(a, c, i, t) {
    const k = a.keys[i]; if (!i) return k.P[c];
    const [f, z, d] = FAM[DE[c]], t0 = k.t + d + (DE[c] === 'bras' || DE[c] === 'avant' ? .07 * (k.elan || 0) : 0);
    if (t <= t0) return val(a, c, i - 1, t);
    return k.P[c] + (val(a, c, i - 1, t0) - k.P[c]) * ressort(t - t0, f, z);
  }

  function etat(a, t) {
    let i = 0; while (a.keys[i + 1] && a.keys[i + 1].t <= t) i++;
    const k = a.keys[i], s = {}, u = t - k.t;
    for (const c in BASE) s[c] = val(a, c, i, t);
    s.x = k.x; s.saut = 0; s.sx = 1; s.sy = 1; s.pG = [0, 0, 0]; s.pD = [0, 0, 0]; s.k = k; s.avD = 0;
    // élan avant le geste
    if (k.elan > .25 && u < .2) { const e = Math.sin((Math.PI * u) / .2) * k.elan; s.hy += 9 * e; s.sh -= 4 * e; }
    // marche : pieds posés au sol (appui) puis levés en arc (balancier), bassin qui monte et descend, bras opposés
    if (k.marche) {
      const p = clamp(u / k.dur), e = p - (Math.sin(2 * Math.PI * p) / (2 * Math.PI)) * .55, D = k.x - k.x0, sens = Math.sign(D);
      s.x = k.x0 + D * e;
      if (p < 1) {
        const nPas = Math.max(1, Math.round(Math.abs(D) / 150)), hp = Math.abs(D) / (2 * nPas), am = Math.min(1, p / .1, (1 - p) / .16);
        const c0 = (Math.abs(D) * e) / (4 * hp);
        const pied = c => { c = frac(c); if (c < .5) return [hp * (1 - 4 * c), 0, 0]; const v = (c - .5) * 2; return [hp * (-1 + 2 * io(v)), 36 * Math.sin(Math.PI * v), 26 * Math.sin(2 * Math.PI * v)]; };
        const g = pied(c0), d = pied(c0 + .5);
        s.pG = [g[0] * sens * am, g[1] * am, -g[2] * sens * am]; s.pD = [d[0] * sens * am, d[1] * am, -d[2] * sens * am];
        s.hy += am * (5 + 7 * Math.cos(4 * Math.PI * c0)); s.dv = s.dv + (sens - s.dv) * Math.min(1, p / .08) * Math.min(1, (1 - p) / .12 + (k.dir === sens ? 1 : 0));
        const bal = 24 * Math.cos(2 * Math.PI * c0) * am * sens;
        s.aG += bal - 5 * am; s.aD += bal - 5 * am; s.fG -= sens * 16 * am + bal * .4; if (!k.tient || k.tient[0] === '-') s.fD += sens * 16 * am + bal * .4;
        s.pen += 6 * sens * am; s.tete -= 3 * sens * am; s.gx += 6 * sens * am; s.sh += 2 * Math.cos(4 * Math.PI * c0) * am;
      } else { const v = u - k.dur; s.pen -= Math.sign(D) * 5 * Math.exp(-v * 9) * Math.cos(v * 16); }   // arrêt : le buste part en avant puis revient
    }
    // actions ponctuelles
    if (k.act === 'saut') {
      const T = .64, nn = Math.floor(u / T), v = nn < k.n ? (u - nn * T) / T : -1;
      if (v >= 0) {
        if (v < .22) { const e = io(v / .22); s.hy += 40 * e; s.sy *= 1 - .07 * e; s.sx *= 1 + .05 * e; }
        else if (v < .78) { const q = (v - .22) / .56; s.saut = 105 * 4 * q * (1 - q); s.sy *= 1 + .08 * Math.cos(Math.PI * q) * (q < .5 ? 1 : .4); s.sx *= 1 - .04 * Math.cos(Math.PI * q) * (q < .5 ? 1 : .4); const tu = Math.sin(Math.PI * q); s.pG[1] += 22 * tu; s.pD[1] += 34 * tu; s.hy -= 8 * tu; }
        else { const e = 1 - (v - .78) / .22; s.hy += 34 * e * e; s.sy *= 1 - .08 * e * e; s.sx *= 1 + .06 * e * e; }
      }
    } else if (k.act === 'sursaut' && u < .34) { const q = u / .34; s.saut = 30 * 4 * q * (1 - q); s.sh += 10 * Math.sin(Math.PI * q); s.sy *= 1 + .04 * Math.sin(Math.PI * q); }
    else if (k.act === 'hoche' && u < .9) s.tete += 0, s.hd = 9 * Math.sin(u * 14) * Math.exp(-u * 2.2);
    else if (k.act === 'non' && u < 1) { s.gx += 5 * Math.sin(u * 15) * Math.exp(-u * 2); s.nonx = 9 * Math.sin(u * 15) * Math.exp(-u * 2); }
    else if (k.act === 'tap' && u > .18 && u < .5) s.avD = 16 * Math.sin((Math.PI * (u - .18)) / .32);
    // écriture : la main suit les lignes de la feuille, de gauche à droite, ligne après ligne (trace: [x0, y0, x1, y1, nombre de lignes])
    if (k.trace) {
      const [x0, y0, x1, y1, nl = 2] = k.trace, v = Math.max(0, u - .25), li = Math.min(nl - 1, Math.floor(v / .5)), q = clamp((v - li * .5) / .42);
      const tx = x0 + (x1 - x0) * q + Math.sin(v * 38) * 3, ty = y0 + (nl > 1 ? ((y1 - y0) * li) / (nl - 1) : 0) + Math.sin(v * 31) * 4;
      const [A, F] = versMain(64, -386 - s.sh, tx, ty, 1), b = io(clamp(u / .25));
      s.aD += (A - s.aD) * b; s.fD += (F - s.fD) * b; s.gx += (2 + 4 * q - s.gx) * b * .6; s.tete += Math.sin(v * 12.5) * 1.2;
    }
    // vie : respiration, poids qui passe d'un pied à l'autre, micro-mouvements
    const r = Math.sin(t * 2.2 + a.num * 1.9);
    s.sh += r * 1.6; s.hy += r * 1.2; s.tete += Math.sin(t * 1.25 + a.num) * 1.5; s.pen += Math.sin(t * .9 + a.num * 2) * .9;
    if (s.tr > .1) { s.pen += Math.sin(t * 46) * 1.1 * s.tr; s.tete += Math.sin(t * 39) * 1.3 * s.tr; }
    if (k.P === POSES_ECRIT(k) && u > .3) { s.fD += Math.sin(t * 17 + a.num) * 6; s.aD += Math.sin(t * 8.5 + a.num) * 3; s.gx += Math.sin(t * 8.5 + a.num) * 1.5; }
    return s;
  }
  const POSES_ECRIT = k => (k.P.fD === POSES.ecrit.fD && k.P.aD === POSES.ecrit.aD ? k.P : null);

  function genou(hx, hy, ax, ay, sens) {
    let dx = ax - hx, dy = ay - hy, d = Math.hypot(dx, dy); const dm = L1 + L2 - .5;
    if (d > dm) { dx *= dm / d; dy *= dm / d; d = dm; }
    const a = Math.acos(clamp(d / (L1 + L2), 0, 1)), b = Math.atan2(dy, dx);
    const k1 = [hx + L1 * Math.cos(b + a), hy + L1 * Math.sin(b + a)], k2 = [hx + L1 * Math.cos(b - a), hy + L1 * Math.sin(b - a)];
    return (k1[0] - k2[0]) * sens > 0 ? k1 : k2;
  }

  const base = window.renderAt;
  window.renderAt = function (t) {
    base(t);
    for (const a of acteurs) {
      if (a.shot.style.display === 'none') continue;
      const s = etat(a, t), s0 = etat(a, t - .09), e = a.e, k = s.k, f = v => v.toFixed(2);
      const dv = clamp(s.dv, -1, 1), adv = Math.abs(dv);
      e.tout.setAttribute('transform', `translate(${f(s.x)} ${f(-s.saut)})`);
      e.omb.setAttribute('transform', `translate(${f(s.x)} 0) scale(${f(1 - s.saut / 240)} 1)`);
      e.omb.setAttribute('opacity', f(1 - s.saut / 200));
      // jambes : la hanche descend, les chevilles restent où sont les pieds, le genou se place tout seul
      const hy = HY + s.hy, hw = 30 * (1 - .5 * adv), ec = 6 + s.ec;
      [['G', -1, s.pG], ['D', 1, s.pD]].forEach(([c, cote, p]) => {
        const hx = cote * hw, ax = cote * (hw + ec * (1 - adv)) + p[0], ay = -22 - p[1];
        const sens = adv > .25 ? Math.sign(dv) : cote * .6;
        const g = genou(hx, hy, ax, ay, sens);
        e['j' + c].setAttribute('d', `M${f(hx)} ${f(hy)} L${f(g[0])} ${f(g[1])} L${f(ax)} ${f(ay)}`);
        const flip = adv > .25 ? Math.sign(dv) : cote;
        e['pi' + c].setAttribute('transform', `translate(${f(ax)} ${f(ay)}) rotate(${f(p[2])}) scale(${flip} 1)`);
      });
      // buste : penche, s'écrase et s'étire autour du bassin
      e.hautc.setAttribute('transform', `translate(0 ${f(hy)}) rotate(${f(s.pen)}) scale(${s.sx.toFixed(4)} ${s.sy.toFixed(4)}) translate(0 ${-HY})`);
      [['G', -1, s.aG, s.fG, 0], ['D', 1, s.aD, s.fD, s.avD]].forEach(([c, cote, A, F, av]) => {
        const sx = cote * (64 - 8 * adv), sy = -386 - s.sh, t1 = rad(A) * cote, t2 = rad(A + F) * cote;
        const ex = sx + B1 * Math.sin(t1), ey = sy + B1 * Math.cos(t1), l2 = B2 + av, mx = ex + l2 * Math.sin(t2), my = ey + l2 * Math.cos(t2);
        e['b' + c].setAttribute('d', `M${f(sx)} ${f(sy)} L${f(ex)} ${f(ey)} L${f(ex + (l2 - 22) * Math.sin(t2))} ${f(ey + (l2 - 22) * Math.cos(t2))}`);
        e['p' + c].setAttribute('d', `M${f(ex + (l2 - 20) * Math.sin(t2))} ${f(ey + (l2 - 20) * Math.cos(t2))} L${f(mx)} ${f(my)}`);
        e['m' + c].setAttribute('transform', `translate(${f(mx + 12 * Math.sin(t2))} ${f(my + 12 * Math.cos(t2))}) rotate(${f(-(A + F) * cote)})`);
      });
      // tête : suit le corps avec un temps de retard, les cheveux encore après
      const retard = (s.pen - s0.pen) * .9 + (s.x - s0.x) * -.07;
      const hd = s.hd || 0;
      e.tete.setAttribute('transform', `translate(${f(dv * 5 + (s.nonx || 0) * .3)} ${f(-s.sh * .55 + hd)}) rotate(${f(s.tete - retard)} 0 -432)`);
      e.chev.setAttribute('transform', `translate(${f(-dv * 5)} 0) rotate(${f((s.tete - s0.tete) * -.5 + retard * .6)} 0 -520)`);
      e.vis.setAttribute('transform', `translate(${f(dv * 20 + s.gx * 1.3 + (s.nonx || 0))} ${f(s.gy * .8 + hd * .5)})`);
      e.yeux.setAttribute('transform', `translate(${f(s.gx * .75)} ${f(s.gy * .6)})`);
      e.nez.setAttribute('transform', `translate(${f(dv * 8)} 0)`);
      // yeux : clignement régulier, et un clignement à chaque changement d'attitude
      let eo = Math.max(.08, s.eo);
      const cg = (t * .31 + a.num * .43) % 1, u = t - k.t;
      if (eo > .5 && eo < 1.3) { if (cg < .05) eo *= Math.abs(cg - .025) / .025 * .9 + .1; if (u > .02 && u < .14 && a.keys.indexOf(k) > 1) eo *= Math.abs(u - .08) / .06 * .9 + .1; }
      e.yG.setAttribute('transform', `translate(-36 -512) scale(1 ${eo.toFixed(3)}) translate(36 512)`); e.yD.setAttribute('transform', `translate(36 -512) scale(1 ${eo.toFixed(3)}) translate(-36 512)`);
      const sy = -548 - s.sl - 6 * Math.max(0, eo - 1);
      e.sG.setAttribute('d', `M-54 ${f(sy + s.sa * .9)} Q-36 ${f(sy - 7)} -18 ${f(sy - s.sa)}`); e.sD.setAttribute('d', `M18 ${f(sy - s.sa)} Q36 ${f(sy - 7)} 54 ${f(sy + s.sa * .9)}`);
      // bouche : sourire fermé, bouche ouverte (dents en haut), grimace dents serrées
      const by = -458, bo = clamp(s.bo), bw = 30 - 9 * bo * (1 - Math.abs(s.bc)), c = s.bc * 15, hh = bo * 32;
      if (s.tr > .5) {
        e.bou.setAttribute('fill', '#fff'); e.bou.setAttribute('d', `M-26 ${by - 4} Q0 ${by - 12} 26 ${by - 4} L24 ${by + 12} Q0 ${by + 6} -24 ${by + 12} Z`);
        e.dents.setAttribute('d', `M-9 ${by - 8} v16 h2 v-16 Z M7 ${by - 8} v16 h2 v-16 Z`); e.dents.setAttribute('fill', '#1B1260');
      } else if (hh < 3) { e.bou.setAttribute('fill', 'none'); e.bou.setAttribute('d', `M${f(-bw)} ${f(by - c * .35)} Q0 ${f(by + c)} ${f(bw)} ${f(by - c * .35)}`); e.dents.setAttribute('d', ''); }
      else {
        e.bou.setAttribute('fill', '#4A1238');
        e.bou.setAttribute('d', `M${f(-bw)} ${f(by - c * .3)} Q0 ${f(by + c * .5 - hh * .2)} ${f(bw)} ${f(by - c * .3)} Q${f(bw * .8)} ${f(by + hh + c * .4)} 0 ${f(by + hh + c * .5)} Q${f(-bw * .8)} ${f(by + hh + c * .4)} ${f(-bw)} ${f(by - c * .3)} Z`);
        e.dents.setAttribute('fill', '#fff');
        e.dents.setAttribute('d', s.bc > .35 && hh > 12 ? `M${f(-bw * .7)} ${f(by - c * .12 + 2)} Q0 ${f(by + c * .45 - hh * .12 + 2)} ${f(bw * .7)} ${f(by - c * .12 + 2)} L${f(bw * .55)} ${f(by + 9)} Q0 ${f(by + c * .4 + 8)} ${f(-bw * .55)} ${f(by + 9)} Z` : '');
      }
      if (a.obj !== k.tient + '|' + k.c) { a.obj = k.tient + '|' + k.c; const g = k.tient ? k.tient.split(':') : []; e.oD.innerHTML = g[0] && g[0] !== '-' ? OBJ[g[0]](k.c) : ''; e.oG.innerHTML = g[1] ? OBJ[g[1]](k.c) : ''; }
    }
  };
})();
