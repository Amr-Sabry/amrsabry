// Renders fresh frames of the CNNBA tool pages for their link previews.
// Run from the repo root before build.py:   node cnn/_build/shoot_tools.cjs
// Needs Playwright (Chromium). Writes cnn/_build/shots/*.png
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..', '..'), OUT = path.join(__dirname, 'shots');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.json': 'application/json' };

const server = http.createServer((q, s) => {
  let p = decodeURIComponent(q.url.split('?')[0]);
  let f = path.join(ROOT, p);
  if (!path.extname(f) && fs.existsSync(f + '.html')) f += '.html';
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { s.writeHead(404); return s.end(); }
  s.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(s);
});

(async () => {
  await new Promise(r => server.listen(0, r));
  const base = 'http://localhost:' + server.address().port;
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1500, height: 1000 } });
  await p.addInitScript(() => localStorage.clear());

  // motion: one landed frame per template (grid first)
  await p.goto(base + '/cnn/motion'); await p.waitForTimeout(1500);
  const ids = await p.evaluate(() => { window.__cnnba.state.playing = false; return [...document.querySelectorAll('.card')].map(c => c.dataset.id); });
  for (const id of ids) {
    await p.click(`.card[data-id="${id}"]`);
    const d = await p.evaluate(() => {
      const s = window.__cnnba.state, sc = s.scene;
      const t = sc.hold != null ? sc.hold : sc.gout != null ? sc.gout - 0.4 : Math.min(...sc.groups.map(g => g.tout == null ? sc.dur : g.tout)) - 0.4;
      const c = document.createElement('canvas'); c.width = 1080; c.height = 1920;
      window.__cnnba.render(c.getContext('2d'), t, {}); return c.toDataURL('image/png');
    });
    fs.writeFileSync(path.join(OUT, `motion-${id}.png`), Buffer.from(d.split(',')[1], 'base64'));
  }

  // kashida: the space-justified and the kashida-justified columns
  await p.goto(base + '/cnn/kashida'); await p.waitForTimeout(1500);
  await p.locator('#p2').screenshot({ path: path.join(OUT, 'kashida-spaces.png') });
  await p.locator('#p3').screenshot({ path: path.join(OUT, 'kashida-kashida.png') });

  await b.close(); server.close();
  console.log('shots:', fs.readdirSync(OUT).join(' '));
})();
