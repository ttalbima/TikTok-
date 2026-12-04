/* Titres et sous-titres en 2D par-dessus l'image 3D (cadrage TikTok/Shorts : rien à droite de x = 900, sous-titres à y = 1330). */
window.poserSurcouche = function (mots, titres) {
  const sur = document.getElementById('sur'), clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const back = p => { const c = 1.9; p = clamp(p) - 1; return 1 + (c + 1) * p * p * p + c * p * p; };
  const T = titres.map(d => { const e = document.createElement('div'); e.className = 'ti'; e.textContent = d.txt; e.style.cssText += `left:${d.x}px;top:${d.y}px;font-size:${d.fs}px;color:${d.col};`; sur.appendChild(e); return { ...d, e }; });
  const clean = w => w.replace(/[«»"]/g, '').replace(/[.,:;]+$/g, '').toUpperCase();
  let chunks = [], cur = [];
  const flush = () => { if (cur.length) { chunks.push(cur); cur = []; } };
  mots.forEach(w => { const txt = clean(w.w), len = cur.reduce((n, c) => n + c.txt.length + 1, 0) + txt.length; if (cur.length && (len > 17 || cur.length >= 3)) flush(); cur.push({ ...w, txt }); if (/[.?!…:,]$/.test(w.w)) flush(); }); flush();
  chunks = chunks.map(c => { const el = document.createElement('div'); el.className = 'chunk'; el.innerHTML = c.map(w => `<span>${w.txt}</span>`).join(' '); sur.appendChild(el); return { el, words: c, spans: [...el.querySelectorAll('span')], t0: c[0].s }; });
  chunks.forEach((c, k) => { const nx = chunks[k + 1]; c.t1 = Math.min(nx ? nx.t0 : 1e9, c.words[c.words.length - 1].e + .45); });
  window.surcouche = t => {
    for (const d of T) { const u = t - d.t0, on = u >= 0 && t < d.t1; d.e.style.display = on ? 'block' : 'none'; if (on) d.e.style.transform = `translate(-50%,-50%) rotate(${d.rot || 0}deg) scale(${(.4 + .6 * back(u / .28)) * (1 + .04 * Math.sin(u * 3))})`; }
    chunks.forEach((c, k) => { const nx = chunks[k + 1], on = t >= c.t0 - .02 && t < c.t1 && !(nx && t >= nx.t0 - .02); c.el.style.display = on ? 'block' : 'none'; if (!on) return; c.el.style.transform = `translate(-50%,-50%) scale(${.92 + .08 * back((t - c.t0 + .02) / .12)})`; let act = 0; c.words.forEach((w, i) => { if (t >= w.s - .02) act = i; }); c.spans.forEach((s, i) => s.classList.toggle('act', i === act)); });
  };
};
