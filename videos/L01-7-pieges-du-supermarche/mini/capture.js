const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
(async () => { const dir = path.join(__dirname, '../essai-mini'); const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  p.on('pageerror', e => console.error('ERREUR', e.message));
  await p.goto('file://' + path.join(__dirname, '../../../studio/player.html') + '?paysage'); await p.addScriptTag({ path: path.join(dir, 'plans.js') });
  const data = JSON.parse(fs.readFileSync(path.join(dir, 'mots.json')));
  await p.evaluate(async d => { V.grain(); V.setup(d); await document.fonts.ready; await document.fonts.load('200px Anton'); renderAt(1.2); document.getElementById('subs').style.display = 'none'; document.querySelector('.shot .cam').style.transform = 'none'; }, data);
  await p.screenshot({ path: path.join(__dirname, '../livraison/L01-miniature.jpg'), type: 'jpeg', quality: 93 }); await b.close(); console.log('ok'); })();
