/* Personnage de la série (essai du 04/12/2026) : une bulle « commentateur » posée à côté des sous-titres.
   La bouche suit la voix (formes déduites des lettres de chaque mot, calées sur mots.json),
   les yeux regardent l'image puis le spectateur, clignent, et réagissent aux questions et aux chiffres.
   V.perso(data, {x, y, r}) l'ajoute par-dessus les plans ; rien n'est touché dans plans.js. */
(function () {
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, p) => a + (b - a) * p;
  const smooth = p => p * p * (3 - 2 * p);
  const outBack = p => { const c = 1.9; p = clamp(p) - 1; return 1 + (c + 1) * p * p * p + c * p * p; };

  // formes de bouche : [largeur, ouverture, arrondi] (0..1)
  const B = { repos: [.62, .0, 0], M: [.55, .0, 0], A: [.72, 1, 0], E: [.86, .5, 0], I: [.9, .3, 0], O: [.5, .8, 1], U: [.36, .5, 1], F: [.6, .16, 0], C: [.66, .34, 0] };

  function formes(mot) {
    let m = mot.toLowerCase().normalize('NFC').replace(/[^a-zàâäçéèêëîïôöùûüœ0-9]/g, '');
    if (/^\d+$/.test(m)) return ['E', 'C', 'A', 'C'];
    if (m.length > 3) m = m.replace(/(es|ent|e|s|t|d|x|z)$/, '');   // lettres muettes de fin
    const out = [];
    for (let i = 0; i < m.length; i++) {
      const c = m[i], d = m.slice(i, i + 2), tr = m.slice(i, i + 3);
      let f;
      if (tr === 'eau') { f = 'O'; i += 2; }
      else if (d === 'ou' || d === 'où') { f = 'U'; i++; }
      else if (d === 'au' || d === 'on' || d === 'om') { f = 'O'; i++; }
      else if (d === 'oi') { out.push('U'); f = 'A'; i++; }
      else if (d === 'an' || d === 'en' || d === 'am' || d === 'em') { f = 'A'; i++; }
      else if (d === 'ai' || d === 'ei' || d === 'in' || d === 'eu') { f = 'E'; i++; }
      else if ('aàâ'.includes(c)) f = 'A';
      else if ('eéèêë'.includes(c)) f = 'E';
      else if ('iîïy'.includes(c)) f = 'I';
      else if ('oôöœ'.includes(c)) f = 'O';
      else if ('uùûü'.includes(c)) f = 'U';
      else if ('mbp'.includes(c)) f = 'M';
      else if ('fv'.includes(c)) f = 'F';
      else if (c === 'h') continue;
      else f = 'C';
      if (out[out.length - 1] !== f) out.push(f);
    }
    return out.length ? out : ['C'];
  }

  V.perso = function (data, o) {
    const R = o.r || 105, words = data.words, shots = V.meta.shots;
    // clés de bouche : une forme par son, réparties sur la durée du mot, bouche fermée dans les silences
    const keys = [{ t: -1, f: 'repos' }];
    words.forEach((w, k) => {
      const fs = formes(w.w), d = Math.max(.08, w.e - w.s), n = Math.min(fs.length, Math.max(1, Math.round(d / .075)));
      for (let j = 0; j < n; j++) keys.push({ t: w.s + d * (j + .35) / n, f: fs[Math.round(j * (fs.length - 1) / Math.max(1, n - 1))] });
      const nx = words[k + 1];
      if (!nx || nx.s - w.e > .13) keys.push({ t: w.e + .07, f: 'repos' });
    });
    keys.push({ t: 1e9, f: 'repos' });
    // phrases : ton de la fin (question, exclamation, chiffre) pour l'expression
    const phrases = []; let deb = 0;
    words.forEach((w, k) => { if (/[.?!…]$/.test(w.w) || k === words.length - 1) { phrases.push({ t0: words[deb].s, t1: w.e, q: /\?$/.test(w.w), x: /!$/.test(w.w) }); deb = k + 1; } });
    const chiffres = words.filter(w => /\d|double|triple|moitié|gratuit/i.test(w.w)).map(w => w.s);
    const clins = []; for (let t = 1.7, k = 0; t < data.duration; t += 2.3 + ((k * 37) % 17) / 10, k++) clins.push(t);

    const el = document.createElement('div');
    el.id = 'perso';
    el.style.cssText = `position:absolute;left:${o.x - R - 20}px;top:${o.y - R - 20}px;width:${2 * R + 40}px;height:${2 * R + 40}px;transform-origin:50% 100%;filter:drop-shadow(0 14px 22px rgba(0,0,0,.38))`;
    el.innerHTML = `<svg width="${2 * R + 40}" height="${2 * R + 40}" viewBox="-125 -125 250 250">
      <defs><linearGradient id="pfond" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7A5CFF"/><stop offset="1" stop-color="#2A1E8C"/></linearGradient>
      <clipPath id="pclip"><circle r="105"/></clipPath></defs>
      <circle r="113" fill="#FFFFFF"/><circle r="105" fill="url(#pfond)"/>
      <g clip-path="url(#pclip)"><g id="pcorps">
        <path d="M-92 125 C-92 62 -52 46 0 46 C52 46 92 62 92 125 Z" fill="#FF4F7B"/>
        <path d="M-22 46 L0 68 L22 46 Z" fill="#E2D9FF"/>
        <g id="ptete">
          <rect x="-13" y="26" width="26" height="30" rx="10" fill="#E2D9FF"/>
          <ellipse cx="0" cy="-12" rx="56" ry="60" fill="#F7F5FF"/>
          <path d="M-58 -18 C-64 -76 -22 -92 8 -84 C44 -90 66 -60 57 -16 C50 -44 30 -56 2 -52 C-24 -56 -48 -44 -58 -18 Z" fill="#2A1E8C"/>
          <ellipse cx="-34" cy="12" rx="11" ry="7" fill="#FF4F7B" opacity=".35"/><ellipse cx="34" cy="12" rx="11" ry="7" fill="#FF4F7B" opacity=".35"/>
          <g id="pyeux">
            <g id="poeilg"><ellipse cx="-22" cy="-12" rx="9.5" ry="12" fill="#2A1E8C"/><circle id="prg" cx="-19" cy="-16" r="3.4" fill="#FFFFFF"/></g>
            <g id="poeild"><ellipse cx="22" cy="-12" rx="9.5" ry="12" fill="#2A1E8C"/><circle id="prd" cx="25" cy="-16" r="3.4" fill="#FFFFFF"/></g>
          </g>
          <path id="psg" d="" stroke="#2A1E8C" stroke-width="5.5" stroke-linecap="round" fill="none"/>
          <path id="psd" d="" stroke="#2A1E8C" stroke-width="5.5" stroke-linecap="round" fill="none"/>
          <path id="pbouche" d="" fill="#3A1040" stroke="#2A1E8C" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>
          <path id="pdents" d="" fill="#FFFFFF"/>
        </g>
      </g></g></svg>`;
    document.getElementById('root').insertBefore(el, document.getElementById('subs'));
    const $ = id => el.querySelector('#' + id);
    const tete = $('ptete'), corps = $('pcorps'), yeux = $('pyeux'), og = $('poeilg'), od = $('poeild'), sg = $('psg'), sd = $('psd'), bouche = $('pbouche'), dents = $('pdents');

    const base = window.renderAt;
    window.renderAt = function (t) {
      base(t);
      // bouche
      let k = 0; while (keys[k + 1].t <= t) k++;
      const a = B[keys[k].f], b = B[keys[k + 1].f], p = smooth(clamp((t - keys[k].t) / Math.min(.11, keys[k + 1].t - keys[k].t)));
      const w = lerp(a[0], b[0], p) * 26, h = lerp(a[1], b[1], p) * 17, rd = lerp(a[2], b[2], p);
      const ph = phrases.find(f => t >= f.t0 - .05 && t <= f.t1 + .5) || { q: false, x: false, t0: 0, t1: 0 };
      const finPh = clamp((t - (ph.t1 - .7)) / .3) * clamp((ph.t1 + .5 - t) / .2);
      const sourire = h < 1.2 ? 5 : 2 * (1 - rd);
      const my = 24;
      if (h < 1.2) { bouche.setAttribute('d', `M${-w} ${my} Q0 ${my + sourire} ${w} ${my}`); bouche.setAttribute('fill', 'none'); dents.setAttribute('d', ''); }
      else {
        bouche.setAttribute('fill', '#3A1040');
        bouche.setAttribute('d', `M${-w} ${my} Q0 ${my - h * (.25 + .5 * rd)} ${w} ${my} Q${w * (.55 + .45 * rd)} ${my + h * 1.5} 0 ${my + h * 1.5} Q${-w * (.55 + .45 * rd)} ${my + h * 1.5} ${-w} ${my} Z`);
        dents.setAttribute('d', rd < .5 && h > 5 ? `M${-w * .62} ${my + 1.5} Q0 ${my - h * .12} ${w * .62} ${my + 1.5} L${w * .52} ${my + 5.5} Q0 ${my + 4} ${-w * .52} ${my + 5.5} Z` : '');
      }
      // plan en cours : regard vers l'image au changement de plan, puis vers le spectateur
      let cur = shots[0]; for (const s of shots) if (t >= s.t0 - 1e-6) cur = s;
      const lt = t - cur.t0;
      const versImage = clamp(lt / .12) * (1 - smooth(clamp((lt - .75) / .3)));
      const accroche = t < 1.2 ? 0 : 1;
      const gx = 5.5 * versImage * accroche, gy = -6.5 * versImage * accroche;
      yeux.setAttribute('transform', `translate(${gx.toFixed(2)} ${gy.toFixed(2)})`);
      // réaction aux chiffres : yeux écarquillés ; clignement
      let surprise = 0; for (const c of chiffres) { const d = t - c; if (d > -.05 && d < .7) surprise = Math.max(surprise, clamp((d + .05) / .1) * clamp((.7 - d) / .25)); }
      let cl = 1; for (const c of clins) { const d = Math.abs(t - c); if (d < .09) cl = Math.min(cl, d / .09); }
      if (surprise > .3) cl = 1;
      const sy = (1 + .28 * surprise) * (.1 + .9 * cl);
      og.setAttribute('transform', `translate(-22 -12) scale(${1 + .12 * surprise} ${sy.toFixed(3)}) translate(22 12)`);
      od.setAttribute('transform', `translate(22 -12) scale(${1 + .12 * surprise} ${sy.toFixed(3)}) translate(-22 12)`);
      // sourcils : levés sur la surprise, un seul levé sur une question
      const lg = -9 * surprise - 7 * finPh * (ph.q ? 1 : 0) - 3 * finPh * (ph.x ? 1 : 0), ld = -9 * surprise + 2 * finPh * (ph.q ? 1 : 0) - 3 * finPh * (ph.x ? 1 : 0);
      const yg = -34 + gy * .5 + lg, yd = -34 + gy * .5 + ld, inc = 3 * finPh * (ph.q ? 1 : 0);
      sg.setAttribute('d', `M-33 ${yg + 2} Q-22 ${yg - 5} -11 ${yg + 1 - inc}`);
      sd.setAttribute('d', `M11 ${yd + 1 + inc} Q22 ${yd - 5} 33 ${yd + 2}`);
      // tête : hoche avec la voix, penche sur les questions, petit sursaut à chaque plan
      const hoche = Math.sin(t * 5.2) * 1.1 + h * .12;
      const penche = 5 * finPh * (ph.q ? 1 : 0) + Math.sin(t * 1.7) * 1.6 + 2.5 * versImage * accroche;
      tete.setAttribute('transform', `translate(${(gx * .5).toFixed(2)} ${(hoche - 4 * surprise).toFixed(2)}) rotate(${penche.toFixed(2)} 0 40)`);
      corps.setAttribute('transform', `translate(0 ${(Math.sin(t * 2.6) * 1.2).toFixed(2)})`);
      const entree = outBack(clamp((t - .15) / .45));
      const saut = lt < .3 && cur.i > 0 ? Math.sin(lt / .3 * Math.PI) * .045 : 0;
      el.style.transform = `scale(${(entree * (1 + saut)).toFixed(4)})`;
    };
    return { cles: keys.length, phrases: phrases.length };
  };
})();
