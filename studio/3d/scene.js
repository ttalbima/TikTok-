/* Essai 3D (05/12/2026) : accroche de la 009 en vraie 3D (three.js), personnage façon figurine,
   lumières, ombres, caméra en mouvement. window.renderAt(t) dessine l'image exacte de l'instant t. */
(function () {
  const T3 = THREE, PI = Math.PI;
  T3.ColorManagement.legacyMode = false;   // couleurs données en sRGB, calcul en linéaire
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const io = p => { p = clamp(p); return p * p * (3 - 2 * p); };
  const outExpo = p => (p >= 1 ? 1 : 1 - Math.pow(2, -10 * clamp(p)));
  const lerp = (a, b, p) => a + (b - a) * p;
  const ressort = (tau, f = 3, z = .5) => { if (tau <= 0) return 1; const w = 2 * PI * f, wd = w * Math.sqrt(1 - z * z); return Math.exp(-z * w * tau) * (Math.cos(wd * tau) + ((z * w) / wd) * Math.sin(wd * tau)); };
  const C = { indigo: 0x2A1E8C, violet: 0x5B3BF5, turq: 0x00A88A, lilas: 0xE2D9FF, blanc: 0xF7F5FF, rose: 0xFF4F7B, citron: 0xC8F560, peau: 0xFFC9AE, nuit: 0x1B1260, or: 0xFFC83D };

  const W = 1080, H = 1920;
  const renderer = new T3.WebGLRenderer({ canvas: document.getElementById('c3d'), antialias: true, preserveDrawingBuffer: true });
  renderer.setSize(W, H, false); renderer.setPixelRatio(1);
  renderer.outputEncoding = T3.sRGBEncoding; renderer.toneMapping = T3.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T3.PCFSoftShadowMap;
  const scene = new T3.Scene();
  scene.background = new T3.Color(0xB9A8FF); scene.fog = new T3.Fog(0xB9A8FF, 10, 24);
  const pm = new T3.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new T3.RoomEnvironment(), .04).texture;
  const cam = new T3.PerspectiveCamera(32, W / H, .1, 60);

  const mat = (c, o = {}) => new T3.MeshPhysicalMaterial({ color: c, roughness: .42, metalness: 0, clearcoat: .55, clearcoatRoughness: .3, envMapIntensity: .75, ...o });
  const mesh = (g, m, o = {}) => { const x = new T3.Mesh(g, m); x.castShadow = o.cast !== false; x.receiveShadow = o.recv !== false; return x; };
  const grp = (...ch) => { const g = new T3.Group(); ch.forEach(c => g.add(c)); return g; };
  const rbox = (w, h, d, r, c, o) => mesh(new T3.RoundedBoxGeometry(w, h, d, 6, r), mat(c, o));
  const texte = (txt, o = {}) => {   // texte dessiné sur une image, posé sur un plan
    const cv = document.createElement('canvas'); cv.width = o.w || 512; cv.height = o.h || 256; const x = cv.getContext('2d');
    if (o.fond) { x.fillStyle = o.fond; x.fillRect(0, 0, cv.width, cv.height); }
    x.font = `${o.fs || 180}px Anton`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = o.col || '#fff'; x.fillText(txt, cv.width / 2, cv.height / 2 + (o.dy || 8));
    const t = new T3.CanvasTexture(cv); t.encoding = T3.sRGBEncoding; t.anisotropy = 8; return { t, cv, x };
  };

  /* ---------- lumières ---------- */
  scene.add(new T3.HemisphereLight(0xffffff, 0x8E7BE6, .9));
  const cle = new T3.DirectionalLight(0xFFF3E6, 2.6); cle.position.set(3.2, 6.5, 5.5); cle.castShadow = true;
  cle.shadow.mapSize.set(2048, 2048); cle.shadow.camera.left = -6; cle.shadow.camera.right = 6; cle.shadow.camera.top = 6; cle.shadow.camera.bottom = -3; cle.shadow.camera.far = 30; cle.shadow.bias = -.0004; cle.shadow.radius = 5; cle.shadow.normalBias = .03;
  scene.add(cle);
  const contre = new T3.DirectionalLight(0xFF6A9A, 1.6); contre.position.set(-5, 3.5, -4); scene.add(contre);
  const face = new T3.DirectionalLight(0xBFD3FF, .6); face.position.set(-2, 2, 6); scene.add(face);
  const eclair = new T3.PointLight(0xFFE38A, 0, 9, 2); eclair.position.set(0, 2.4, .8); scene.add(eclair);

  /* ---------- décor : un magasin stylisé ---------- */
  const sol = mesh(new T3.CircleGeometry(30, 64), mat(0x9C8AEE, { roughness: .32, clearcoat: .8, clearcoatRoughness: .2, envMapIntensity: .5 }), { cast: false }); sol.rotation.x = -PI / 2; scene.add(sol);
  const dalles = new T3.Group();
  for (let i = -6; i <= 6; i++) for (let j = -5; j <= 3; j++) if ((i + j) & 1) { const d = mesh(new T3.PlaneGeometry(1.48, 1.48), mat(0xB3A3F5, { roughness: .3, clearcoat: .8 }), { cast: false }); d.rotation.x = -PI / 2; d.position.set(i * 1.5, .002, j * 1.5); dalles.add(d); }
  scene.add(dalles);
  // rayonnages au fond, chargés de boîtes de couleur
  const cols = [C.rose, C.violet, C.turq, C.citron, C.blanc, C.indigo];
  const rayon = x0 => {
    const g = new T3.Group(), fond = rbox(3.2, 3.3, .7, .06, 0x3B2BB0); fond.position.set(0, 1.65, 0); g.add(fond);
    for (let e = 0; e < 4; e++) {
      const pl = rbox(3.3, .07, .86, .03, C.blanc); pl.position.set(0, .45 + e * .78, .06); g.add(pl);
      for (let k = 0; k < 9; k++) { const hh = .34 + ((k * 7 + e * 3) % 5) * .06, b = rbox(.26, hh, .3, .04, cols[(k * 5 + e * 2 + x0) % 6]); b.position.set(-1.38 + k * .345, .49 + e * .78 + hh / 2, .22); g.add(b); }
    }
    return g;
  };
  [[-3.9, -4.6, 0], [-.3, -4.6, 1], [3.3, -4.6, 2], [6.9, -4.6, 3]].forEach(([x, z, k]) => { const r = rayon(k); r.position.set(x, 0, z); scene.add(r); });
  const cote = rayon(4); cote.position.set(-5.4, 0, -1.6); cote.rotation.y = PI / 2; scene.add(cote);
  // suspensions lumineuses
  [-2.5, .6, 3.6].forEach((x, i) => { const l = mesh(new T3.SphereGeometry(.24, 32, 16), new T3.MeshStandardMaterial({ color: 0xffffff, emissive: 0xFFF1D6, emissiveIntensity: 1.6 }), { cast: false }); l.position.set(x, 4.3, -2.2 - (i % 2) * .5); scene.add(l); const f = mesh(new T3.CylinderGeometry(.012, .012, 3, 8), mat(C.nuit), { cast: false }); f.position.set(x, 5.9, l.position.z); scene.add(f); });

  // la caisse : meuble, tapis, terminal de paiement
  const caisse = new T3.Group(); scene.add(caisse); caisse.position.set(1.55, 0, 0);
  const meuble = rbox(1.5, .95, 1.1, .1, C.indigo); meuble.position.y = .475; caisse.add(meuble);
  const plateau = rbox(1.6, .08, 1.2, .04, C.blanc); plateau.position.y = .99; caisse.add(plateau);
  const tapis = rbox(.9, .03, .7, .015, 0x2B2450, { roughness: .8, clearcoat: 0 }); tapis.position.set(.25, 1.045, .1); caisse.add(tapis);
  const tpe = new T3.Group(); caisse.add(tpe); tpe.position.set(-.55, 1.03, .28);
  const pied = mesh(new T3.CylinderGeometry(.035, .05, .26, 20), mat(C.nuit)); pied.position.y = .13; tpe.add(pied);
  const tete = new T3.Group(); tete.position.y = .3; tete.rotation.set(-.5, -.9, 0, 'YXZ'); tpe.add(tete);
  tete.add(rbox(.26, .44, .07, .03, C.nuit));
  const ecranT = texte('10 €', { w: 256, h: 192, fs: 110, col: '#0B3B33', fond: '#5FF0CF' });
  const ecran = mesh(new T3.PlaneGeometry(.2, .15), new T3.MeshStandardMaterial({ map: ecranT.t, emissive: 0xffffff, emissiveMap: ecranT.t, emissiveIntensity: .75, roughness: .3 }), { cast: false }); ecran.position.set(0, .11, .037); tete.add(ecran);
  for (let i = 0; i < 12; i++) { const b = rbox(.045, .035, .02, .008, C.blanc); b.position.set(-.065 + (i % 3) * .065, -.02 - Math.floor(i / 3) * .05, .04); tete.add(b); }
  const onde = mesh(new T3.TorusGeometry(.16, .014, 12, 48), new T3.MeshBasicMaterial({ color: 0x5FF0CF, transparent: true }), { cast: false, recv: false }); onde.position.set(0, .1, .06); tete.add(onde);

  /* ---------- le personnage ---------- */
  const L1 = .4, L2 = .4, B1 = .25, B2 = .24;
  function perso(o = {}) {
    const p = { root: new T3.Group() }, haut = mat(o.haut || C.rose), bas = mat(o.bas || C.indigo), peau = mat(o.peau || C.peau, { roughness: .55, clearcoat: .2, sheen: .6 }), chev = mat(o.cheveux || C.indigo, { roughness: .5 });
    p.hanches = new T3.Group(); p.root.add(p.hanches);
    p.bassin = mesh(new T3.SphereGeometry(.2, 32, 20), bas); p.bassin.scale.set(1.08, .72, .84); p.hanches.add(p.bassin);
    p.buste = new T3.Group(); p.buste.position.y = .06; p.hanches.add(p.buste);
    const torse = mesh(new T3.CapsuleGeometry(.195, .22, 12, 32), haut); torse.position.y = .27; torse.scale.set(1.1, 1, .82); p.buste.add(torse);
    p.cou = new T3.Group(); p.cou.position.y = .56; p.buste.add(p.cou);
    const cou = mesh(new T3.CylinderGeometry(.07, .08, .1, 20), peau); cou.position.y = .02; p.cou.add(cou);
    p.tete = new T3.Group(); p.tete.position.y = .3; p.cou.add(p.tete);
    const crane = mesh(new T3.SphereGeometry(.27, 48, 32), peau); crane.scale.set(1, 1.04, .96); p.tete.add(crane);
    const cheveux = mesh(new T3.SphereGeometry(.288, 48, 24, 0, 2 * PI, 0, 1.5), chev); cheveux.rotation.x = -.62; cheveux.position.set(0, .02, -.012); p.tete.add(cheveux);
    const meche = mesh(new T3.SphereGeometry(.13, 24, 16), chev); meche.scale.set(1.5, .55, .7); meche.position.set(.05, .235, .15); meche.rotation.z = -.2; p.tete.add(meche);
    [-1, 1].forEach(s => { const or = mesh(new T3.SphereGeometry(.05, 16, 12), peau); or.position.set(s * .265, -.01, 0); p.tete.add(or); });
    p.yeux = [-1, 1].map(s => {
      const g = new T3.Group(); g.position.set(s * .1, .02, .235); p.tete.add(g);
      const pup = mesh(new T3.SphereGeometry(.043, 24, 16), mat(C.nuit, { roughness: .08, clearcoat: 1 }), { cast: false }); pup.scale.set(1, 1.32, .5); g.add(pup);
      const ref = mesh(new T3.SphereGeometry(.012, 10, 8), new T3.MeshBasicMaterial({ color: 0xffffff }), { cast: false }); ref.position.set(.014, .02, .022); g.add(ref);
      const sourcil = mesh(new T3.CapsuleGeometry(.014, .07, 6, 10), chev, { cast: false }); sourcil.rotation.z = PI / 2; sourcil.position.set(0, .1, .03); g.add(sourcil);
      return { g, pup, ref, sourcil, s };
    });
    const nez = mesh(new T3.SphereGeometry(.032, 16, 12), peau); nez.position.set(0, -.045, .265); p.tete.add(nez);
    [-1, 1].forEach(s => { const j = mesh(new T3.CircleGeometry(.045, 20), new T3.MeshBasicMaterial({ color: 0xFF7F9E, transparent: true, opacity: .38 }), { cast: false, recv: false }); j.position.set(s * .17, -.07, .2); j.rotation.y = s * .65; p.tete.add(j); });
    p.bouche = mesh(new T3.SphereGeometry(.05, 24, 16), mat(0x4A1238, { roughness: .6, clearcoat: 0 }), { cast: false }); p.bouche.position.set(0, -.125, .232); p.tete.add(p.bouche);
    p.dents = mesh(new T3.BoxGeometry(.07, .016, .01), new T3.MeshBasicMaterial({ color: 0xffffff }), { cast: false }); p.dents.position.set(0, -.108, .262); p.tete.add(p.dents);
    p.bras = [-1, 1].map(s => {
      const ep = new T3.Group(); ep.position.set(s * .255, .44, 0); p.buste.add(ep);
      const b1 = mesh(new T3.CapsuleGeometry(.068, B1 - .06, 8, 16), haut); b1.position.y = -B1 / 2; ep.add(b1);
      const co = new T3.Group(); co.position.y = -B1; ep.add(co);
      const b2 = mesh(new T3.CapsuleGeometry(.06, B2 - .06, 8, 16), haut); b2.position.y = -B2 / 2; co.add(b2);
      const main = new T3.Group(); main.position.y = -B2 - .03; co.add(main);
      main.add(mesh(new T3.SphereGeometry(.075, 20, 16), peau));
      return { ep, co, main, s };
    });
    p.jambes = [-1, 1].map(s => {
      const h = new T3.Group(); h.position.set(s * .105, -.04, 0); p.hanches.add(h);
      const j1 = mesh(new T3.CapsuleGeometry(.088, L1 - .1, 8, 16), bas); j1.position.y = -L1 / 2; h.add(j1);
      const ge = new T3.Group(); ge.position.y = -L1; h.add(ge);
      const j2 = mesh(new T3.CapsuleGeometry(.076, L2 - .1, 8, 16), bas); j2.position.y = -L2 / 2; ge.add(j2);
      const pied = new T3.Group(); pied.position.y = -L2; ge.add(pied);
      const ch = mesh(new T3.CapsuleGeometry(.075, .14, 8, 16), mat(C.nuit)); ch.rotation.x = PI / 2; ch.position.set(0, -.02, .06); ch.scale.set(1, 1, .8); pied.add(ch);
      const sem = rbox(.16, .035, .31, .015, C.blanc); sem.position.set(0, -.075, .06); pied.add(sem);
      return { h, ge, pied, s };
    });
    // la carte bancaire, dans la main droite
    p.carte = new T3.Group(); p.bras[1].main.add(p.carte); p.carte.position.set(0, -.11, .03); p.carte.rotation.set(.2, 0, .1);
    const cb = rbox(.2, .13, .012, .005, o.carte || C.violet, { metalness: .2, roughness: .25 }); p.carte.add(cb);
    const puce = rbox(.04, .032, .004, .001, C.or, { metalness: .9, roughness: .25 }); puce.position.set(-.055, .012, .008); p.carte.add(puce);
    return p;
  }
  const heros = perso(); scene.add(heros.root);

  /* pose : hauteur du bassin, pieds (cibles), bras (angles ou cible), buste, tête, visage */
  function poser(p, s) {
    p.root.position.set(s.x, s.saut || 0, s.z || 0); p.root.rotation.y = s.cap;
    p.hanches.position.y = .9 - (s.bas || 0); p.hanches.rotation.set(0, s.hanY || 0, s.hanZ || 0);
    p.buste.rotation.set(s.penX || 0, s.busY || 0, s.penZ || 0); p.buste.scale.set(s.sx || 1, s.sy || 1, s.sx || 1);
    p.cou.rotation.set(s.tX || 0, s.tY || 0, s.tZ || 0);
    p.jambes.forEach((j, i) => {   // genou calculé : la cheville va où est le pied
      const c = s.pieds[i], hy = p.hanches.position.y - .04, dy = (c[1] + .1) - hy, dz = c[0], d = Math.min(Math.hypot(dy, dz), L1 + L2 - .004);
      const a0 = Math.atan2(dz, -dy), a1 = Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1)), k = PI - Math.acos(clamp((L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2), -1, 1));
      j.h.rotation.x = -(a0 + a1); j.ge.rotation.x = k; j.pied.rotation.x = (a0 + a1) - k + (c[2] || 0);
    });
    p.bras.forEach((b, i) => {
      const a = s.bras[i];
      if (a.cible) {   // la main va vers un point (repère du buste : y vers le haut, z vers l'avant)
        const dy = a.cible[1], dz = a.cible[2], d = Math.min(Math.hypot(dy, dz), B1 + B2 - .003), a0 = Math.atan2(dz, -dy), a1 = Math.acos(clamp((B1 * B1 + d * d - B2 * B2) / (2 * B1 * d), -1, 1)), k = PI - Math.acos(clamp((B1 * B1 + B2 * B2 - d * d) / (2 * B1 * B2), -1, 1));
        b.ep.rotation.set(-(a0 - a1) * (a.m == null ? 1 : a.m) + (a.x || 0) * (1 - (a.m == null ? 1 : a.m)), 0, b.s * (a.z || .08)); b.co.rotation.set(-k * (a.m == null ? 1 : a.m) + (a.c || 0) * (1 - (a.m == null ? 1 : a.m)), 0, 0);
      } else { b.ep.rotation.set(a.x || 0, a.y || 0, b.s * (a.z == null ? .1 : a.z)); b.co.rotation.set(a.c || 0, 0, 0); }
      b.ep.position.y = .44 + (s.epaules || 0);
    });
    const f = s.vis;
    p.yeux.forEach(y => {
      y.pup.scale.set(1 + Math.max(0, f.oe - 1) * .35, 1.32 * Math.max(.08, f.oe), .5);
      y.g.position.x = y.s * .1 + (f.gx || 0) * .02; y.g.position.y = .02 + (f.gy || 0) * .02;
      y.sourcil.position.y = .095 + (f.sl || 0) * .01 + Math.max(0, f.oe - 1) * .03; y.sourcil.rotation.z = PI / 2 + y.s * (f.sa || 0) * .06;
    });
    p.bouche.scale.set(lerp(1.15, .75, clamp(f.bo)) * (f.bl || 1), lerp(.16, 1.05, clamp(f.bo)), .42);
    p.bouche.position.y = -.125 - clamp(f.bo) * .018; p.bouche.rotation.z = 0;
    p.dents.visible = f.bo > .35 && (f.bc || 0) >= 0; p.dents.scale.x = lerp(.6, 1, clamp(f.bo));
  }

  /* ---------- accessoires d'action ---------- */
  const pieces = [...Array(10)].map((_, i) => { const m = mesh(new T3.CylinderGeometry(.075, .075, .018, 28), mat(C.or, { metalness: .85, roughness: .28 })); scene.add(m); return m; });
  // « ×2 » : un bloc épais qui tombe du ciel
  const x2T = texte('×2', { w: 512, h: 384, fs: 330, col: '#2A1E8C' });
  const x2 = grp(rbox(1.15, .86, .2, .09, C.citron)); const x2f = mesh(new T3.PlaneGeometry(1.05, .79), new T3.MeshStandardMaterial({ map: x2T.t, transparent: true, roughness: .4 }), { cast: false }); x2f.position.z = .102; x2.add(x2f); scene.add(x2);
  const choc = mesh(new T3.TorusGeometry(.5, .03, 10, 64), new T3.MeshBasicMaterial({ color: 0xffffff, transparent: true }), { cast: false, recv: false }); choc.rotation.x = PI / 2; scene.add(choc);
  // le coffre « COMPTE » et sa croix
  const coffre = new T3.Group(); scene.add(coffre);
  const caisson = rbox(.95, 1.05, .8, .08, C.indigo, { metalness: .35, roughness: .35 }); caisson.position.y = .525; coffre.add(caisson);
  const cT = texte('COMPTE', { w: 512, h: 160, fs: 120, col: '#F7F5FF' }); const cF = mesh(new T3.PlaneGeometry(.7, .22), new T3.MeshStandardMaterial({ map: cT.t, transparent: true }), { cast: false }); cF.position.set(0, .82, .405); coffre.add(cF);
  const volant = mesh(new T3.TorusGeometry(.15, .028, 12, 40), mat(C.blanc, { metalness: .8, roughness: .25 })); volant.position.set(0, .42, .42); coffre.add(volant);
  const croix = new T3.Group(); [-1, 1].forEach(s => { const b = mesh(new T3.CapsuleGeometry(.07, 1.25, 8, 16), mat(C.rose, { emissive: C.rose, emissiveIntensity: .25 })); b.rotation.z = s * PI / 4; croix.add(b); }); croix.position.set(0, .55, .5); coffre.add(croix);
  // l'éclair
  const fe = new T3.Shape(); [[.14, 1.5], [-.3, .35], [-.02, .35], [-.2, -.75], [.34, .6], [.05, .6]].forEach(([x, y], i) => (i ? fe.lineTo(x, y) : fe.moveTo(x, y)));
  const foudre = mesh(new T3.ExtrudeGeometry(fe, { depth: .12, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 3 }), new T3.MeshStandardMaterial({ color: 0xFFC400, emissive: 0xFF8A00, emissiveIntensity: .2, roughness: .3 })); scene.add(foudre);
  const etincelles = [...Array(14)].map(() => { const m = mesh(new T3.SphereGeometry(.03, 8, 6), new T3.MeshBasicMaterial({ color: 0xFFE98A }), { cast: false, recv: false }); scene.add(m); return m; });

  /* ---------- la scène, instant par instant ---------- */
  // temps de la voix (009) : « Par carte » 0 · « tu acceptes de payer plus » 1,02-2,28 · « Parfois le double » 2,63-3,53 ·
  // « Et ça n'a rien à voir avec ton compte » 3,87-5,9 · « C'est une histoire de douleur » 6,2-7,5 · « Regarde d'où ça vient » 7,7-8,8
  const CAM = [
    { t: 0, p: [1.3, 1.55, 6.3], c: [-.9, 1.05, 0], f: 38 }, { t: .95, p: [2.5, 1.6, 5.3], c: [.78, 1.1, 0], f: 36 }, { t: 2.62, p: [2.2, 1.55, 4.3], c: [.86, 1.2, 0], f: 34 },
    { t: 2.63, p: [1.55, 1.75, 3.4], c: [.84, 1.58, 0], f: 32, cut: 1 }, { t: 3.86, p: [1.3, 1.7, 3.0], c: [.86, 1.6, 0], f: 32 },
    { t: 3.87, p: [-2.6, 1.55, 6.2], c: [-.6, .98, 0], f: 38, cut: 1 }, { t: 6.19, p: [-.4, 1.85, 6.4], c: [-.55, .95, 0], f: 38 },
    { t: 6.2, p: [1.7, .55, 3.5], c: [.25, 1.45, 0], f: 40, cut: 1 }, { t: 7.05, p: [1.45, .6, 3.2], c: [.3, 1.5, 0], f: 38 }, { t: 7.69, p: [1.6, .75, 3.7], c: [.05, 1.35, 0], f: 40 },
    { t: 7.7, p: [.25, 1.6, 3.1], c: [.25, 1.38, 0], f: 32, cut: 1 }, { t: 8.3, p: [.25, 1.75, 4.0], c: [.25, 1.3, 0], f: 34 }, { t: 9.2, p: [.25, 3.0, 7.8], c: [.25, 1.1, 0], f: 36 },
  ];
  const secousses = [[1.08, .03], [3.3, .11], [5.02, .07], [7.06, .16]];
  const v3 = (a, b, p) => a.map((v, i) => lerp(v, b[i], p));

  // marche d'entrée : de x = -2,1 à x = 0,62, en 0,95 s
  const X0 = -1.3, X1 = .62, TM = .9;
  function marche(t) {
    const p = clamp(t / TM), e = p - (Math.sin(2 * PI * p) / (2 * PI)) * .5, D = X1 - X0, nPas = 3, hp = D / (2 * nPas), am = Math.min(1, (1 - p) / .16), c0 = (D * e) / (4 * hp);
    const pied = c => { c -= Math.floor(c); if (c < .5) return [hp * (1 - 4 * c), 0, 0]; const v = (c - .5) * 2; return [hp * (-1 + 2 * io(v)), .15 * Math.sin(PI * v), .7 * Math.sin(2 * PI * v)]; };
    const g = pied(c0), d = pied(c0 + .5);
    return { x: X0 + D * e, am, c0, pieds: [[g[0] * am, g[1] * am, g[2] * am], [d[0] * am, d[1] * am, d[2] * am]], fini: p >= 1 };
  }

  window.renderAt = function (t) {
    /* --- le héros --- */
    const m = marche(t), s = { x: m.x, z: 0, cap: PI / 2, pieds: m.pieds, bras: [{}, {}], vis: { oe: 1, bo: 0, sl: 0, sa: 0, gx: 0, gy: 0 } };
    const bal = Math.cos(2 * PI * m.c0) * m.am;
    s.bas = .03 + (m.fini ? 0 : m.am * (.02 + .028 * Math.cos(4 * PI * m.c0)));
    s.penX = .1 * m.am; s.busY = -.18 * bal; s.hanY = .14 * bal; s.hanZ = .04 * Math.sin(2 * PI * m.c0) * m.am;
    s.bras[0] = { x: -.75 * bal, c: -.35 * m.am - .25 * Math.max(0, bal), z: .1 }; s.bras[1] = { x: .55 * bal - .25, c: -.9, z: .1 };
    s.vis.bo = .15; s.vis.sl = 1; s.tX = -.05;
    const resp = Math.sin(t * 2.3);
    s.epaules = resp * .004; s.sy = 1 + resp * .006;
    // 0,95 s : il tend la carte vers le terminal, la pose (bip), se penche vers l'écran
    const tend = 1 - ressort(t - .82, 3.1, .55);
    if (t > .82) {
      const tap = t > 1.02 && t < 1.3 ? Math.sin((PI * (t - 1.02)) / .28) * .05 : 0;
      s.bras[1] = { cible: [0, -.02 + .02 * tend, .37 + .08 * tend + tap], m: tend, x: -.25, c: -.9, z: .12 };
      s.penX = .13 * tend; s.tX = .12 * tend; s.vis.gy = -.6 * tend;
    }
    // 1,75 s : le prix grimpe, il recule le buste, les yeux s'écarquillent
    const peur = 1 - ressort(t - 1.78, 3.4, .45);
    if (t > 1.78) { s.penX = lerp(.13, -.2, peur); s.tX = lerp(.12, -.1, peur); s.vis.oe = 1 + .55 * peur; s.vis.bo = .15 + .75 * peur; s.vis.sl = 1 + 4 * peur; s.epaules += .035 * peur; s.bras[0] = { x: -.5 * peur, c: -1.5 * peur, z: .1 + .5 * peur }; }
    // 2,63 s (gros plan) : il se tourne vers nous, « ×2 » s'écrase à côté de lui, il sursaute
    if (t >= 2.63) {
      const tour = 1 - ressort(t - 2.66, 2.6, .6); s.cap = lerp(PI / 2, .32, tour); s.bras[1] = { x: -.5, c: -1.75, z: .25 }; s.bras[0] = { x: -.3, c: -1.2, z: .35 };
      s.penX = -.06; s.tX = -.05; s.tY = .15 * tour; s.vis.oe = 1.5; s.vis.bo = .85; s.vis.sl = 5; s.vis.gx = .5 * tour;
      const su = t - 3.3; if (su > 0 && su < .4) { const q = su / .4; s.saut = .16 * 4 * q * (1 - q); s.sy = 1 + .06 * Math.sin(PI * q); s.epaules += .05 * Math.sin(PI * q); s.vis.gx = .9; s.tY = .5; }
      if (su >= .4) { s.tY = lerp(.5, .2, io((su - .4) / .3)); s.vis.gx = .7; s.vis.bo = .5; s.vis.sa = 3; }
    }
    // 3,87 s : plan large, il hausse les épaules, fait non de la tête ; le coffre arrive, la croix le barre
    if (t >= 3.87) {
      const u = t - 3.87, h = 1 - ressort(u - .05, 2.8, .5), bas = io((u - 1.5) / .4);
      s.cap = .25; s.x = X1 - 1.75; s.epaules = .07 * h * (1 - bas); s.bras[0] = { x: -.25 * h, c: -1.75 * h * (1 - bas * .8), z: .1 + .75 * h * (1 - bas * .7) }; s.bras[1] = { x: -.25 * h, c: -1.75 * h * (1 - bas * .8), z: .1 + .75 * h * (1 - bas * .7) };
      s.penX = -.05; s.tZ = .14 * h * (1 - bas); s.tY = (u > .55 && u < 1.6 ? .42 * Math.sin((u - .55) * 11) * Math.exp(-(u - .55) * 1.6) : 0) + lerp(0, -.55, io((u - 1.1) / .35));
      s.vis = { oe: 1, bo: .1 + .25 * bas, sl: 3 * h, sa: 3 * h, gx: -.8 * io((u - 1.1) / .35), gy: 0, bc: -1 };
      s.pieds = [[0, 0, 0], [0, 0, 0]]; s.bas = .03;
    }
    // 6,2 s : il lève la carte, l'éclair la frappe (7,06 s), il bondit en arrière
    if (t >= 6.2) {
      const u = t - 6.2, leve = 1 - ressort(u - .05, 2.9, .5), f = t - 7.06;
      s.cap = .45; s.x = X1 - .3; s.bras[1] = { x: -2.6 * leve, c: -.35 * leve, z: .25 }; s.bras[0] = { x: 0, c: -.2, z: .14 };
      s.penX = -.08 * leve; s.tX = -.3 * leve; s.tY = 0; s.tZ = 0; s.epaules = 0; s.vis = { oe: 1.1, bo: .3, sl: 2, sa: 0, gx: .3, gy: .9 };
      if (f > 0) {
        const q = clamp(f / .5), recul = outExpo(f / .45);
        s.x -= .55 * recul; s.saut = .22 * 4 * q * (1 - q); s.bas = .03 + (f > .5 ? .09 * Math.exp(-(f - .5) * 9) : 0);
        s.bras[1] = { x: lerp(-2.6, -.4, recul), c: lerp(-.35, -2.1, recul), z: .5 }; s.bras[0] = { x: -.4 * recul, c: -1.9 * recul, z: .55 * recul + .14 };
        s.penX = lerp(-.08, .22, recul) + Math.sin(f * 48) * .012; s.tX = lerp(-.3, .12, recul); s.epaules = .06 * recul;
        s.vis = { oe: lerp(1.6, .12, io((f - .12) / .2)), bo: .7, sl: -1, sa: 5, gx: 0, gy: 0, bc: -1, bl: 1.25 };
        s.pieds = [[-.05 + .14 * q * (1 - q) * 4, .1 * 4 * q * (1 - q) * .3, 0], [.08, 0, 0]];
      }
    }
    // 7,7 s : il se redresse, nous regarde et pointe vers nous
    if (t >= 7.7) {
      const u = t - 7.7, h = 1 - ressort(u - .02, 3, .5);
      s.cap = 0; s.x = .25; s.saut = 0; s.bas = .03; s.pieds = [[0, 0, 0], [0, 0, 0]];
      s.bras[1] = { x: -1.45 * h, c: -.12, z: .12 }; s.bras[0] = { x: 0, c: -.25, z: .16 };
      s.penX = .1 * h; s.tX = -.04; s.tY = 0; s.tZ = .05 * Math.sin(u * 5) * Math.exp(-u * 1.5); s.epaules = 0;
      s.vis = { oe: 1.12, bo: .45, sl: 3, sa: 0, gx: 0, gy: 0 };
    }
    // clignements
    const cg = (t * .37 + .2) % 1; if (cg < .05 && s.vis.oe > .5 && s.vis.oe < 1.3) s.vis.oe *= Math.abs(cg - .025) / .025;
    poser(heros, s);

    /* --- terminal : bip, écran, prix qui grimpe --- */
    const bip = t - 1.08; onde.visible = bip > 0 && bip < .7; if (onde.visible) { onde.scale.setScalar(.4 + bip * 3.4); onde.material.opacity = 1 - bip / .7; }
    tete.position.y = .3 + (bip > 0 && bip < .25 ? -.012 * Math.sin((PI * bip) / .25) : 0);
    const prix = Math.round(lerp(10, 19, io((t - 1.5) / .6))); if (ecranT.aff !== prix) { ecranT.aff = prix; const x = ecranT.x; x.fillStyle = prix > 10 ? '#FFB3C7' : '#5FF0CF'; x.fillRect(0, 0, 256, 192); x.fillStyle = prix > 10 ? '#8C0F3A' : '#0B3B33'; x.font = '110px Anton'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(prix + ' €', 128, 104); ecranT.t.needsUpdate = true; }
    ecran.material.emissiveIntensity = .75 + (bip > 0 ? .9 * Math.exp(-bip * 5) : 0);
    // les pièces s'envolent de sa poche vers le terminal pendant que le prix monte
    pieces.forEach((pc, i) => {
      const u = (t - 1.45 - i * .07) / .55; pc.visible = u > 0 && u < 1 && t < 2.63;
      if (pc.visible) { const a = [X1 + .05, .95, .22], b = [1.02, 1.32, .3]; pc.position.set(lerp(a[0], b[0], u), lerp(a[1], b[1], u) + .75 * 4 * u * (1 - u), lerp(a[2], b[2], u) + .25 * Math.sin(i * 2.4) * (1 - u)); pc.rotation.set(u * 9 + i, u * 6, i); pc.scale.setScalar(Math.min(1, u * 5, (1 - u) * 6)); }
    });
    /* --- « ×2 » --- */
    const tx = t - 3.2; x2.visible = t >= 3.05 && t < 3.87;
    if (x2.visible) {
      const ch = clamp((t - 3.05) / .21), y = lerp(4.2, 1.98, ch * ch), ap = t - 3.26;
      x2.position.set(1.2, y + (ap > 0 ? .1 * Math.exp(-ap * 7) * Math.abs(Math.sin(ap * 16)) : 0), -.15); x2.rotation.set(0, -.25, ap > 0 ? .12 + .1 * Math.exp(-ap * 6) * Math.sin(ap * 22) : .3 * (1 - ch));
      const ec = ap > 0 && ap < .16 ? Math.sin((PI * ap) / .16) : 0; x2.scale.set(.6 * (1 + .16 * ec), .6 * (1 - .2 * ec), .6); x2.position.z = -.45;
    }
    const tc = t - 3.26; choc.visible = tc > 0 && tc < .45 && t < 3.87; if (choc.visible) { choc.position.set(1.2, 1.7, -.45); choc.rotation.x = 0; choc.scale.setScalar(.6 + tc * 5); choc.material.opacity = 1 - tc / .45; }
    /* --- coffre et croix --- */
    coffre.visible = t >= 3.87 && t < 6.2;
    if (coffre.visible) {
      const u = t - 4.25, g = outExpo(u / .5), ko = t - 5.02;
      coffre.position.set(lerp(3.5, -.05, g), 0, .45); coffre.rotation.y = -.35 + (1 - g) * 1.2; coffre.rotation.z = ko > 0 ? -.08 * Math.exp(-ko * 6) * Math.sin(ko * 20) + lerp(0, .12, io(ko / .5)) : 0; volant.rotation.z = u * 3;
      croix.visible = ko > -.12; if (croix.visible) { const q = clamp((ko + .12) / .12); croix.scale.setScalar(lerp(2, 1, q * q) * (ko > 0 ? 1 + .12 * Math.exp(-ko * 8) : 1)); croix.position.z = lerp(1.3, .5, q); }
    }
    /* --- éclair --- */
    const f = t - 7.06; foudre.visible = t >= 6.9 && f < .5;
    if (foudre.visible) {
      const ch = clamp((t - 6.9) / .16), mainX = X1 - .3 + .28, y = lerp(5.2, 2.05, ch * ch);
      foudre.position.set(mainX, y + (f > 0 ? Math.sin(f * 70) * .02 : 0), .25); foudre.rotation.set(0, .45, .06); foudre.scale.setScalar(f > .3 ? 1 - (f - .3) / .2 : 1 + (f > 0 ? .25 * Math.exp(-f * 14) : 0)); foudre.material.emissiveIntensity = .2 + (f > 0 ? .5 * Math.exp(-f * 8) : 0); foudre.scale.multiplyScalar(.72);
    }
    eclair.intensity = f > 0 ? 4 * Math.exp(-f * 7) * (1 + .5 * Math.sin(f * 90)) : 0; eclair.position.set(X1, 2.3, .8);
    etincelles.forEach((e, i) => { e.visible = f > 0 && f < .6; if (e.visible) { const a = i * 2.39, r = f * (1.6 + (i % 4) * .5), g = 4.5; e.position.set(X1 + Math.cos(a) * r, 2.05 + Math.sin(a * 1.7) * r * .7 + f * 1.2 - g * f * f * .5, .3 + Math.sin(a) * r * .6); e.scale.setScalar(1 - f / .6); } });
    const dram = t >= 6.2 && t < 7.7 ? io((t - 6.2) / .3) * (1 - io((t - 7.45) / .25)) : 0;
    cle.intensity = 2.6 - 1.6 * dram; contre.intensity = 1.6 + 2 * dram; renderer.toneMappingExposure = 1.0 - .2 * dram + (f > 0 ? .25 * Math.exp(-f * 9) : 0);

    /* --- caméra : trajectoire lissée entre les clés, coupes franches, secousses --- */
    let i = 0; while (CAM[i + 1] && CAM[i + 1].t <= t) i++;
    const a = CAM[i], b = CAM[i + 1] || a, q = b === a || b.cut ? 0 : io((t - a.t) / (b.t - a.t));
    let pos = v3(a.p, b.p, q), vis = v3(a.c, b.c, q); cam.fov = lerp(a.f, b.f, q);
    // léger flottement de caméra à l'épaule + secousses aux impacts
    pos[0] += Math.sin(t * 1.3) * .025; pos[1] += Math.sin(t * 1.7 + 1) * .018;
    for (const [ts, am] of secousses) { const u = t - ts; if (u > 0 && u < .5) { const e = am * Math.exp(-u * 9); pos[0] += Math.sin(u * 61) * e; pos[1] += Math.cos(u * 53) * e; vis[1] += Math.sin(u * 47) * e * .6; } }
    cam.position.set(...pos); cam.lookAt(...vis); cam.updateProjectionMatrix();
    renderer.render(scene, cam);
    if (window.surcouche) window.surcouche(t);
  };
})();
