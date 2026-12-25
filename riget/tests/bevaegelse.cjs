// Afprøv de virkelige figurer på slagmarken og gengiv et kontaktark med
// samme tegnemetode. Feltets ur manipuleres ikke gennem motoren.
const assert = require('node:assert/strict');
const fs = require('node:fs'),
  path = require('node:path');
const { pathToFileURL } = require('node:url');
const motor = process.env.BROWSER || 'chromium';
const url = pathToFileURL(path.resolve(process.argv[2] || 'riget/dist/Danernes-Tidsalder.html')).href;
const billeder = process.env.BILLEDER;

async function ark(p) {
  const billede = await p.evaluate(() => {
    const c = document.createElement('canvas'),
      g = c.getContext('2d');
    c.width = 1136;
    c.height = 684;
    g.fillStyle = '#0a1c24';
    g.fillRect(0, 0, c.width, c.height);
    g.font = 'bold 30px Georgia';
    g.fillStyle = '#f9dfa6';
    g.fillText('Danernes Tidsalder', 28, 46);
    g.font = '16px sans-serif';
    g.fillStyle = '#bcdae0';
    g.fillText(
      'Lillebælt     /     M8.7                                      Udsnit af fire bevægelser i spilklienten',
      455,
      43,
    );
    const rækker = [
      ['Hvile', 'Øksekriger', 'okse', 'hvile', [0, 0.65, 1.3, 2.1, 3.8, 5.1]],
      ['Hug', 'Bonde', 'bonde', 'arbejde', [0, 0.23, 0.39, 0.5, 0.6, 0.86]],
      ['Udfald', 'Øksekriger', 'okse', 'angreb', [0, 0.13, 0.24, 0.35, 0.38, 0.59]],
      ['Bueskud', 'Bueskytte', 'bue', 'angreb', [0, 0.1, 0.19, 0.24, 0.26, 0.5]],
    ];
    rækker.forEach(([navn, rolle, slags, klip, tider], ri) => {
      const y = 70 + ri * 151;
      g.fillStyle = ri % 2 ? '#203d40' : '#2b4a4b';
      g.fillRect(16, y, 1104, 147);
      g.fillStyle = '#ffdf9a';
      g.font = 'bold 24px Georgia';
      g.fillText(navn, 35, y + 65);
      g.fillStyle = '#fbebce';
      g.font = '16px sans-serif';
      g.fillText(rolle, 35, y + 92);
      tider.forEach((del, i) => {
        const x = 228 + 157 * i;
        g.fillStyle = '#152d2d';
        g.beginPath();
        g.ellipse(x, y + 128, 33, 7, 0, 0, Math.PI * 2);
        g.fill();
        figurer85.mal(
          g,
          { id: 5, slags, job: slags === 'bonde' ? 'skov' : 'fri' },
          x,
          y + 128,
          98,
          klip,
          0,
          3,
          { nu: del * 1000, del },
        );
      });
    });
    return c.toDataURL();
  });
  fs.writeFileSync(
    path.join(billeder, 'Figurer-' + motor + '.png'),
    Buffer.from(billede.split(',')[1], 'base64'),
  );
}

async function proeve(b, ro) {
  const p = await b.newPage({
    viewport: { width: 800, height: 360 },
    hasTouch: true,
    reducedMotion: ro ? 'reduce' : 'no-preference',
  });
  const fejl = [];
  p.on('pageerror', (err) => fejl.push(err.message));
  p.setDefaultTimeout(7500);
  await p.clock.install({ time: new Date('2026-01-03T02:00:00Z') });
  await p.clock.pauseAt(new Date('2026-01-03T02:00:02Z'));
  await p.goto(url);
  await p.waitForSelector('#laer86');
  if (billeder && !ro) await ark(p);
  const maal = await p.evaluate(() => {
    const orig = figurer85.mal;
    window.klip87 = {};
    figurer85.mal = function (...args) {
      const [g, a, , , , klip, , , tid] = args;
      if (g.canvas === el('flade6')) {
        const k = klip + '-' + a.slags;
        klip87[k] ??= new Set();
        klip87[k].add(tid?.nu ?? 'fast');
      }
      return orig(...args);
    };
    return Object.entries(kurver87).map(([k, v]) => [
      k,
      Object.keys(v.channels).length,
      Object.values(v.channels).every(
        (c) => c.length === Math.round(v.seconds * 60) && c.every(Number.isFinite),
      ),
    ]);
  });
  assert.deepEqual(maal, [
    ['Hvile', 6, true],
    ['Hug', 5, true],
    ['Udfald', 7, true],
    ['Bueskud', 4, true],
  ]);
  const frem = async (n = 1, ms = 1000) => {
    for (let i = 0; i < n; i++) await p.clock.fastForward(ms);
  };
  const tap = async (sel) => {
    await p.tap(sel);
    await frem(1, 35);
  };
  const klik = (t) => tap('#indhold button:has-text("' + t + '")');
  const felt = () => p.evaluate(() => el('flade6').toDataURL());
  await tap('#laer86');
  await tap('#oev1');
  await tap('#landsby7');
  const foer = await felt();
  await frem(3, 350);
  assert.equal(foer === (await felt()), ro, 'Hvile med og uden reduceret bevægelse');
  assert.equal(await p.evaluate(() => vad6.data.tid), 0);
  await tap('#ur6 [data-vad=pause]');
  const frosset = await felt();
  await frem(2, 450);
  assert.ok(frosset === (await felt()), 'Ingen bevægelse på pause');
  await tap('#fort6');
  await tap('[data-vad=skov]');
  await frem(5);
  await frem(4, 150);
  if (billeder && !ro) await p.screenshot({ path: path.join(billeder, 'Hug-' + motor + '.png') });
  await frem(4);
  await tap('#indhold button:has-text("Afslut øvelse")');
  await tap('#oev3');
  await frem(2);
  await klik('Vis Kolding');
  await tap('#angrib7');
  await klik('Marchér');
  await frem(18);
  await klik('Før forsvaret');
  await tap('[data-vad=beskyt]');
  await frem(14);
  await frem(55, 200);
  assert.equal(await p.textContent('#modalnavn'), 'Kolding holder stand');
  const set = await p.evaluate(() => Object.fromEntries(Object.entries(klip87).map(([k, v]) => [k, v.size])));
  console.log(motor, ro ? 'ro' : 'bevægelse', set);
  if (ro) assert.ok(Object.entries(set).every(([k, n]) => k.startsWith('hvile-') && n === 1));
  else
    for (const k of ['hvile-okse', 'arbejde-bonde', 'angreb-okse', 'angreb-bue', 'gang-bonde'])
      assert.ok(set[k] >= 2, k + ' skal tegnes på flere tidspunkter');
  assert.deepEqual(fejl, []);
  const log = await p.evaluate(() => fyn7.kopi());
  await p.close();
  return log;
}
(async () => {
  const b = await require('playwright-core')[motor].launch({ executablePath: process.env.BROWSER_BIN });
  try {
    assert.equal(await proeve(b, false), await proeve(b, true), 'Samme log med og uden bevægelse');
  } finally {
    await b.close();
  }
})().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
