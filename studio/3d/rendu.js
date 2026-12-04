// node studio/3d/rendu.js images <t1,t2,…> <dossier>   → images fixes   |   node studio/3d/rendu.js film <t0> <t1> <sortie.mp4>
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'); const { spawn } = require('child_process');
const TITRES = [
  { t0: 1.72, t1: 2.63, txt: 'TU PAIES PLUS', x: 470, y: 330, fs: 150, col: '#FFFFFF', rot: -3 },
  { t0: 3.26, t1: 3.87, txt: 'LE DOUBLE', x: 470, y: 1130, fs: 170, col: '#C8F560', rot: -3 },
  { t0: 4.42, t1: 6.2, txt: 'RIEN À VOIR', x: 470, y: 330, fs: 150, col: '#FFFFFF', rot: -2 },
  { t0: 7.06, t1: 7.7, txt: 'DOULEUR', x: 470, y: 1120, fs: 210, col: '#FF4F7B', rot: -4 },
  { t0: 8.02, t1: 99, txt: "D'OÙ ÇA VIENT ?", x: 470, y: 330, fs: 128, col: '#FFFFFF', rot: -2 },
];
(async () => {
  const [mode, a, b, c] = process.argv.slice(2);
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-webgl'] });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  page.on('pageerror', e => { console.error('ERREUR PAGE', e.message); process.exitCode = 1; }); page.on('console', m => m.type() === 'error' && console.error('console', m.text()));
  await page.goto('file://' + path.join(__dirname, 'page.html'));
  await page.evaluate(() => Promise.all([document.fonts.load('200px Anton'), document.fonts.load('800 60px InterX')]));
  await page.addScriptTag({ path: path.join(__dirname, 'scene.js') }); await page.addScriptTag({ path: path.join(__dirname, 'surcouche.js') });
  const mots = JSON.parse(fs.readFileSync(path.join(__dirname, '../../videos/009-carte-ou-especes/mots.json'))).words.filter(w => w.s < 8.9);
  await page.evaluate(([m, t]) => { poserSurcouche(m, t); renderAt(0); }, [mots, TITRES]);
  if (mode === 'images') { fs.mkdirSync(b, { recursive: true }); let k = 0; for (const t of a.split(',').map(Number)) { const t0 = Date.now(); await page.evaluate(t => renderAt(t), t); await page.screenshot({ path: path.join(b, String(k++).padStart(3, '0') + '.jpg'), type: 'jpeg', quality: 88 }); console.log(t, Date.now() - t0, 'ms'); } }
  else { const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'png', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '15', '-pix_fmt', 'yuv420p', '-r', '30', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-movflags', '+faststart', c], { stdio: ['pipe', 'inherit', 'inherit'] });
    const done = new Promise(r => ff.on('close', r)); for (let f = Math.round(a * 30); f < Math.round(b * 30); f++) { await page.evaluate(t => renderAt(t), f / 30 + 1e-4); const buf = await page.screenshot({ type: 'png' }); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); } ff.stdin.end(); await done; console.log('film écrit'); }
  await browser.close();
})();
