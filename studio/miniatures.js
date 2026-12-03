/* Miniatures (couvertures) des vidéos : l'image du premier plan, sans sous-titre, recentrée pour
   survivre au recadrage des grilles de profil. Sortie : comptes/miniatures/<n°>.jpg (1080×1920).
   node studio/miniatures.js            → toutes les vidéos
   node studio/miniatures.js 013 014    → seulement celles-là
   MINI="reels:0.86" node studio/miniatures.js 006 → comptes/miniatures/reels/006.jpg, contenu réduit à 86 %
   (tient aussi dans le recadrage carré de la grille Instagram).
   Le plan utilisé est le 1er, sauf pour les vidéos listées dans PLAN (titre plus parlant au 2e plan). */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const PLAN = { '013': 2, '014': 2 };
const racine = path.join(__dirname, '..');
const MINI = process.env.MINI ? process.env.MINI.split(':') : null;
const out = path.join(racine, 'comptes', 'miniatures', MINI ? MINI[0] : '');
fs.mkdirSync(out, { recursive: true });
(async () => {
  const veux = process.argv.slice(2);
  const dossiers = fs.readdirSync(path.join(racine, 'videos')).filter(d => /^\d{3}-/.test(d) && fs.existsSync(path.join(racine, 'videos', d, 'livraison')))
    .filter(d => !veux.length || veux.includes(d.slice(0, 3)));
  const browser = await chromium.launch();
  for (const d of dossiers) {
    const dir = path.join(racine, 'videos', d), n = d.slice(0, 3);
    const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
    await page.goto('file://' + path.join(__dirname, 'player.html'));
    await page.addScriptTag({ path: path.join(dir, 'plans.js') });
    const data = JSON.parse(fs.readFileSync(path.join(dir, 'mots.json'), 'utf8'));
    const meta = await page.evaluate(async dd => { V.grain(); const m = V.setup(dd); await document.fonts.ready; return m; }, data);
    await page.evaluate(() => Promise.all([document.fonts.load('200px Anton'), document.fonts.load('800 60px InterX')]));
    const s = meta.shots[(PLAN[n] || 1) - 1];
    const t = s.t1 - 0.04;
    await page.evaluate(([t, ech]) => {
      renderAt(t);
      document.getElementById('subs').style.display = 'none';
      const shot = [...document.querySelectorAll('.shot')].find(e => e.style.display === 'block');
      const cam = shot.querySelector('.cam');
      // le contenu des plans tient entre y = 190 et y = 1330 : on le descend pour le centrer (sans grossir : les titres larges toucheraient les bords)
      cam.style.transformOrigin = '50% 40%';
      cam.style.transform = `translate(0px, 175px) scale(${ech})`;
    }, [t, MINI ? +MINI[1] : 1]);
    await page.screenshot({ path: path.join(out, n + '.jpg'), type: 'jpeg', quality: 93 });
    console.log(n, 'plan', PLAN[n] || 1, 'à', t.toFixed(2), 's');
    await page.close();
  }
  await browser.close();
})();
