const { chromium } = require('playwright');
const path = require('path');
const [, , dir, shotDir] = process.argv;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1100, height: 900 } });
  await p.goto('file://' + path.resolve(dir, 'all.html'));
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(800);
  // overflow check: content inside .body must not exceed sheet bottom (minus footer)
  const issues = await p.evaluate(() => [...document.querySelectorAll('.sheet')].map(s => {
    const foot = s.querySelector('.foot').getBoundingClientRect();
    const sr = s.getBoundingClientRect();
    let maxB = 0;
    s.querySelectorAll('.body > .blk, .cvbody, .toc').forEach(e => { maxB = Math.max(maxB, e.getBoundingClientRect().bottom); });
    return { id: s.id, over: Math.round(maxB - foot.top), footOut: Math.round(foot.bottom - sr.bottom), slack: Math.round(foot.top - maxB) };
  }));
  issues.forEach(i => console.log(i.id.padEnd(26), 'slack', i.slack, i.footOut > 0 ? 'FOOT-CLIPPED ' + i.footOut : ''));
  if (shotDir) {
    const sheets = await p.$$('.sheet');
    for (const s of sheets) { const id = await s.getAttribute('id'); await s.screenshot({ path: path.join(shotDir, id + '.png') }); }
  }
  for (const f of ['all', 'P', 'A', 'B']) {
    await p.goto('file://' + path.resolve(dir, f + '.html'));
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(500);
    await p.pdf({ path: path.resolve(dir, f + '.pdf'), preferCSSPageSize: true, printBackground: true });
  }
  const fs = require('fs');
  const sd = path.resolve(dir, 'single');
  if (fs.existsSync(sd)) for (const f of fs.readdirSync(sd).filter(f => f.endsWith('.html'))) {
    await p.goto('file://' + path.join(sd, f));
    await p.evaluate(() => document.fonts.ready);
    await p.pdf({ path: path.join(sd, f.replace('.html', '.pdf')), preferCSSPageSize: true, printBackground: true });
  }
  await b.close();
})();
