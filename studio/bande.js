// Bande d'images pour contrôler un mouvement : node studio/bande.js <dossier vidéo> <t0> <t1> <pas> <sortie.jpg>
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'); const { spawnSync } = require('child_process');
(async () => { const [dir, t0, t1, pas, out] = process.argv.slice(2); const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => console.error('ERREUR', e.message));
  await p.goto('file://' + path.join(__dirname, 'player.html')); await p.addScriptTag({ path: path.join(dir, 'plans.js') });
  const data = JSON.parse(fs.readFileSync(path.join(dir, 'mots.json')));
  await p.evaluate(async d => { V.setup(d); await document.fonts.ready; await document.fonts.load('200px Anton'); renderAt(0); }, data);
  const tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'bande-')); let n = 0;
  for (let t = +t0; t <= +t1 + 1e-6; t += +pas) { await p.evaluate(t => renderAt(t), t); await p.screenshot({ path: `${tmp}/${String(n++).padStart(3, '0')}.jpg`, type: 'jpeg', quality: 80, clip: { x: 0, y: 200, width: 1080, height: 1250 } }); }
  await b.close(); const cols = Math.min(n, 8);
  spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', `${tmp}/%03d.jpg`, '-frames:v', '1', '-vf', `scale=250:-1,tile=${cols}x${Math.ceil(n / cols)}:padding=4:color=white`, out], { stdio: 'inherit' }); console.log(n, 'images'); })();
