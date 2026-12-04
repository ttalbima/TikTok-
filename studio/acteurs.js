/* Acteurs (essai du 04/12/2026) : des personnages articulés qui jouent la scène.
   O.acteur({ h, peau, haut, bas, cheveux, coiffure, blouse, tient, x, k: [ {w|d, p: 'pose', x, dur, tient} … ] })
   Chaque clé du tableau k fait passer le personnage à une pose (bras, jambes, visage) à l'instant du mot w
   (ou d secondes après le début du plan) ; si x change, il marche jusque-là.
   Le rendu reste déterministe : tout est recalculé à chaque image à partir de t. */
(function () {
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const io = p => p * p * (3 - 2 * p);
  const back = p => { const c = 1.6; p = clamp(p) - 1; return 1 + (c + 1) * p * p * p + c * p * p; };

  // aG/aD : bras levé vers l'extérieur (0 = le long du corps, 90 = à l'horizontale, 170 = en l'air)
  // fG/fD : avant-bras plié (positif = vers le haut et l'extérieur, négatif = vers soi)
  // eo : yeux ouverts · sl : sourcils levés · sa : sourcils inquiets (+) ou fâchés (−) · bc : bouche sourire (+) ou moue (−) · bo : bouche ouverte
  const BASE = { aG: 9, aD: 9, fG: 4, fD: 4, jG: 0, jD: 0, pen: 0, tete: 0, dy: 0, eo: 1, sl: 0, sa: 0, bc: .55, bo: 0, gx: 0, gy: 0, tr: 0 };
  const POSES = {
    debout: {},
    tend: { aD: 70, fD: 14, pen: 4, gx: 5, bc: .7 },
    tendG: { aG: 70, fG: 14, pen: -4, gx: -5, bc: .7 },
    leve: { aD: 158, fD: 6, bc: .9, bo: .5, sl: 5, dy: -8 },
    leveG: { aG: 158, fG: 6, bc: .9, bo: .5, sl: 5, dy: -8 },
    joie: { aG: 150, aD: 150, fG: 14, fD: 14, bc: 1, bo: .8, sl: 7, eo: 1.1, dy: -26 },
    surpris: { aG: 40, aD: 40, fG: 70, fD: 70, eo: 1.45, sl: 12, bc: 0, bo: 1, dy: -12, pen: -3 },
    hausse: { aG: 30, aD: 30, fG: 82, fD: 82, sl: 9, sa: 4, bc: -.25, tete: 9, dy: -8 },
    douleur: { aD: 24, fD: -150, aG: 14, eo: .22, sa: 9, sl: -2, bc: -.9, bo: .35, pen: -7, tete: -7, dy: 8, tr: 1 },
    pense: { aD: 22, fD: -166, tete: 8, sl: 6, sa: 2, bc: -.05, gx: -4, gy: -6 },
    ecrit: { aD: 34, fD: -112, aG: 30, fG: -78, tete: -5, gy: 7, bc: .15, eo: .8, pen: 3 },
    cache: { aD: 34, fD: -112, aG: 46, fG: -104, tete: 6, gx: -7, gy: 2, sa: -5, bc: -.2, eo: .85, pen: 5 },
    montre: { aD: 96, fD: 62, bc: .85, bo: .3, gx: 4, gy: -3, sl: 4 },
    montreG: { aG: 96, fG: 62, bc: .85, bo: .3, gx: -4, gy: -3, sl: 4 },
    regarde: { gx: 7, tete: 5, sl: 4, bc: .3 },
    regardeG: { gx: -7, tete: -5, sl: 4, bc: .3 },
    decu: { aG: 4, aD: 4, sa: 8, sl: -3, bc: -.7, tete: -8, gy: 6, dy: 10, pen: 2 },
  };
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
  let nb = 0;
  O.acteur = (o = {}) => {
    const { h = 640, peau = '#FFCFB8', haut = '#FF4F7B', bas = '#2A1E8C', cheveux = '#2A1E8C', coiffure = 'court', blouse = false } = o;
    const id = 'ac' + (nb++), w = (h * 560) / 700, ombre = 'rgba(20,10,60,.16)';
    const bras = c => `<g class="a${c}"><path d="M0 0 V92" stroke="${blouse ? '#F7F5FF' : haut}" stroke-width="40" stroke-linecap="round"/>
        <g class="f${c}" transform="translate(0 92)"><path d="M0 0 V84" stroke="${blouse ? '#F7F5FF' : haut}" stroke-width="36" stroke-linecap="round"/><path d="M0 62 V84" stroke="${peau}" stroke-width="36" stroke-linecap="round"/>
        <g class="m${c}" transform="translate(0 96)"><g class="o${c}" transform="rotate(180)"></g><circle r="23" fill="${peau}"/></g></g></g>`;
    const jambe = c => `<g class="j${c}"><path d="M0 0 V178" stroke="${bas}" stroke-width="50" stroke-linecap="round"/><path d="M-6 196 h44 a18 18 0 0 1 0 22 h-56 a14 14 0 0 1 -6 -22 Z" fill="#1B1260"/></g>`;
    return `<svg class="acteur" id="${id}" data-acte='${JSON.stringify({ x: o.x || 0, k: o.k || [], tient: o.tient || null, c: o.ctient || null }).replace(/'/g, '&#39;')}' width="${w}" height="${h}" viewBox="-280 -660 560 700" style="overflow:visible">
      <ellipse class="omb" cx="0" cy="22" rx="120" ry="16" fill="${ombre}"/>
      <g class="tout"><g class="corps">
        <g transform="translate(-64 -386)">${bras('G')}</g>
        <g transform="translate(-30 -200)">${jambe('G')}</g><g transform="translate(30 -200)">${jambe('D')}</g>
        <rect x="-80" y="-420" width="160" height="${blouse ? 290 : 240}" rx="54" fill="${blouse ? '#F7F5FF' : haut}"/>
        ${blouse ? `<path d="M0 -420 V-130" stroke="#DCD6F5" stroke-width="6"/><path d="M-30 -420 L0 -360 L30 -420" fill="${haut}"/><rect x="26" y="-300" width="34" height="40" rx="6" fill="none" stroke="#DCD6F5" stroke-width="6"/>` : `<path d="M-34 -420 Q0 -384 34 -420" fill="${peau}"/>`}
        <g class="tete">
          <rect x="-22" y="-452" width="44" height="50" rx="18" fill="${peau}"/>
          <ellipse cx="0" cy="-510" rx="92" ry="96" fill="${peau}"/>
          ${COIF[coiffure](cheveux)}
          <g class="vis">
            <ellipse cx="-56" cy="-476" rx="17" ry="11" fill="#FF4F7B" opacity=".28"/><ellipse cx="56" cy="-476" rx="17" ry="11" fill="#FF4F7B" opacity=".28"/>
            <g class="yeux"><g class="yG"><ellipse cx="-36" cy="-512" rx="13" ry="17" fill="#1B1260"/><circle cx="-32" cy="-518" r="5" fill="#fff"/></g><g class="yD"><ellipse cx="36" cy="-512" rx="13" ry="17" fill="#1B1260"/><circle cx="40" cy="-518" r="5" fill="#fff"/></g></g>
            <path class="sG" d="" stroke="${cheveux}" stroke-width="8" stroke-linecap="round" fill="none"/><path class="sD" d="" stroke="${cheveux}" stroke-width="8" stroke-linecap="round" fill="none"/>
            <path class="bou" d="" fill="#4A1238" stroke="#1B1260" stroke-width="6.5" stroke-linejoin="round" stroke-linecap="round"/>
          </g>
        </g>
        <g transform="translate(64 -386)">${bras('D')}</g>
      </g></g></svg>`;
  };

  let W = [], acteurs = [];
  const setup0 = V.setup;
  V.setup = function (data) {
    W = data.words; const meta = setup0(data);
    const els = [...document.getElementById('stage').children];
    acteurs = [...document.querySelectorAll('svg.acteur')].map((n, num) => {
      const cfg = JSON.parse(n.dataset.acte), sh = meta.shots[els.indexOf(n.closest('.shot'))];
      const q = c => n.querySelector('.' + c);
      let x = cfg.x, tient = cfg.tient;
      const keys = [{ t: -1e9, p: 'debout', x, tient, dur: .01, c: cfg.c }];
      cfg.k.forEach(k => {
        const t = (k.w != null ? W[k.w].s : sh.t0) + (k.d || 0);
        const nx = k.x != null ? k.x : x;
        if (k.tient !== undefined) tient = k.tient;
        keys.push({ t, p: k.p || keys[keys.length - 1].p, x: nx, marche: nx !== x, dur: k.dur != null ? k.dur : nx !== x ? Math.max(.35, Math.abs(nx - x) / 520) : .28, tient, c: k.c || cfg.c });
        x = nx;
      });
      return { n, sh, keys, num, shot: n.closest('.shot'), tout: q('tout'), corps: q('corps'), tete: q('tete'), vis: q('vis'), yeux: q('yeux'), yG: q('yG'), yD: q('yD'), sG: q('sG'), sD: q('sD'), bou: q('bou'), omb: q('omb'),
        aG: q('aG'), aD: q('aD'), fG: q('fG'), fD: q('fD'), jG: q('jG'), jD: q('jD'), oG: q('oG'), oD: q('oD'), obj: null };
    });
    return meta;
  };

  const base = window.renderAt;
  window.renderAt = function (t) {
    base(t);
    for (const a of acteurs) {
      if (a.shot.style.display === 'none') continue;
      let i = 0; while (a.keys[i + 1] && a.keys[i + 1].t <= t) i++;
      const k = a.keys[i], prev = a.keys[Math.max(0, i - 1)];
      const pr = clamp((t - k.t) / k.dur), p = k.marche ? io(pr) : back(pr);
      const A = { ...BASE, ...POSES[prev.p] }, B = { ...BASE, ...POSES[k.p] }, s = {};
      for (const c in BASE) s[c] = A[c] + (B[c] - A[c]) * (c === 'eo' || c === 'bo' ? clamp(pr * 2) : p);
      const x = prev.x + (k.x - prev.x) * (k.marche ? io(pr) : 1);
      // marche : jambes et bras qui alternent, corps qui rebondit, regard dans le sens de la marche
      const enMarche = k.marche && pr < 1;
      const ph = t * 11 + a.num * 2;
      if (enMarche) {
        const am = Math.sin(Math.PI * clamp(pr * 1.15)), sens = Math.sign(k.x - prev.x);
        s.jG += 24 * Math.sin(ph) * am; s.jD -= 24 * Math.sin(ph) * am; s.dy -= 12 * Math.abs(Math.cos(ph)) * am;
        s.aG += 16 * Math.sin(ph) * am; if (k.tient == null) s.aD -= 16 * Math.sin(ph) * am;
        s.pen += 5 * sens * am; s.gx += 7 * sens * am;
      }
      // vie : respiration, léger balancement, clignement ; tremblement sur la douleur ; écriture
      const resp = Math.sin(t * 2.3 + a.num * 1.9);
      s.dy += resp * 2.5; s.tete += Math.sin(t * 1.3 + a.num) * 1.6; s.aG += resp * 1.5; s.aD += resp * 1.5;
      if (s.tr > .1) { s.pen += Math.sin(t * 46) * 1.2 * s.tr; s.tete += Math.sin(t * 39) * 1.4 * s.tr; }
      if (k.p === 'ecrit' && pr >= 1) { s.fD += Math.sin(t * 17 + a.num) * 6; s.aD += Math.sin(t * 8.5 + a.num) * 3; }
      if ((k.p === 'joie' || k.p === 'leve' || k.p === 'leveG') && pr >= 1) { s.dy -= Math.abs(Math.sin((t - k.t) * 7)) * 18 * Math.exp(-(t - k.t - k.dur) * 1.2); s.aD += Math.sin(t * 9) * 5; s.aG -= Math.sin(t * 9) * 5; }
      if ((k.p === 'montre' || k.p === 'montreG') && pr >= 1) { s.fD += Math.sin(t * 8) * 9 * (k.p === 'montre' ? 1 : 0); s.fG += Math.sin(t * 8) * 9 * (k.p === 'montreG' ? 1 : 0); }
      const cg = (t * .37 + a.num * .41) % 1; if (cg < .045 && s.eo > .5 && s.eo < 1.3) s.eo *= Math.abs(cg - .0225) / .0225 * .9 + .1;

      a.tout.setAttribute('transform', `translate(${x.toFixed(1)} 0)`);
      a.omb.setAttribute('transform', `translate(${x.toFixed(1)} 0) scale(${(1 + s.dy / 260).toFixed(3)} 1)`);
      a.corps.setAttribute('transform', `translate(0 ${s.dy.toFixed(2)}) rotate(${s.pen.toFixed(2)} 0 -200)`);
      a.jG.setAttribute('transform', `rotate(${(s.jG - s.pen).toFixed(2)})`); a.jD.setAttribute('transform', `rotate(${(s.jD - s.pen).toFixed(2)})`);
      a.aG.setAttribute('transform', `rotate(${s.aG.toFixed(2)})`); a.aD.setAttribute('transform', `rotate(${(-s.aD).toFixed(2)})`);
      a.fG.setAttribute('transform', `translate(0 92) rotate(${s.fG.toFixed(2)})`); a.fD.setAttribute('transform', `translate(0 92) rotate(${(-s.fD).toFixed(2)})`);
      a.tete.setAttribute('transform', `rotate(${s.tete.toFixed(2)} 0 -430)`);
      a.vis.setAttribute('transform', `translate(${(s.gx * 1.3).toFixed(2)} ${(s.gy * .8).toFixed(2)})`);
      a.yeux.setAttribute('transform', `translate(${(s.gx * .7).toFixed(2)} ${(s.gy * .6).toFixed(2)})`);
      const eo = Math.max(.08, s.eo);
      a.yG.setAttribute('transform', `translate(-36 -512) scale(1 ${eo.toFixed(3)}) translate(36 512)`); a.yD.setAttribute('transform', `translate(36 -512) scale(1 ${eo.toFixed(3)}) translate(-36 512)`);
      const sy = -548 - s.sl - 6 * Math.max(0, eo - 1);
      a.sG.setAttribute('d', `M-54 ${sy + s.sa * .9} Q-36 ${sy - 7} -18 ${sy - s.sa}`); a.sD.setAttribute('d', `M18 ${sy - s.sa} Q36 ${sy - 7} 54 ${sy + s.sa * .9}`);
      const by = -462, bw = 30 - 9 * s.bo * (1 - Math.abs(s.bc)), c = s.bc * 15, hh = s.bo * 30;
      if (hh < 3) { a.bou.setAttribute('fill', 'none'); a.bou.setAttribute('d', `M${-bw} ${by - c * .35} Q0 ${by + c} ${bw} ${by - c * .35}`); }
      else { a.bou.setAttribute('fill', '#4A1238'); a.bou.setAttribute('d', `M${-bw} ${by - c * .3} Q0 ${by + c * .5 - hh * .2} ${bw} ${by - c * .3} Q${bw * .8} ${by + hh + c * .4} 0 ${by + hh + c * .5} Q${-bw * .8} ${by + hh + c * .4} ${-bw} ${by - c * .3} Z`); }
      if (a.obj !== k.tient + '|' + k.c) { a.obj = k.tient + '|' + k.c; const g = k.tient ? k.tient.split(':') : []; a.oD.innerHTML = g[0] && g[0] !== '-' ? OBJ[g[0]](k.c) : ''; a.oG.innerHTML = g[1] ? OBJ[g[1]](k.c) : ''; }
    }
  };
})();
