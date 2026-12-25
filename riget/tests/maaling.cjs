// Brug browserens rigtige ur. Målingen er et lokalt sammenligningsgrundlag, ikke en fysisk enhedstest.
const { chromium } = require('playwright-core');
const { pathToFileURL } = require('node:url');
const path = require('node:path');
const assert = require('node:assert/strict');
const krone = process.env.MILEPAEL === 'M5';
const fil = pathToFileURL(path.resolve(process.argv[2] || 'riget/dist/Danernes-Tidsalder.html')).href;
(async () => {
  const browser = await chromium.launch();
  try {
    console.log('Chromium', browser.version());
    for (const [width, height] of [
      [1440, 900],
      [1024, 768],
      [844, 390],
    ]) {
      const p = await browser.newPage({
        viewport: { width, height },
        hasTouch: width !== 1440,
        offline: true,
      });
      const fejl = [];
      p.on('pageerror', (e) => fejl.push(e.message));
      await p.goto(fil);
      await p.click('#andre86');
      await p.waitForSelector(krone ? '#kronespil' : '#riger');
      const klar = await p.evaluate(() => Math.round(performance.now()));
      if (krone) {
        for (const id of [
          'kronespil',
          'k-hersker-2',
          'tingknap',
          'k-1',
          'k-fiskeri-13',
          'k-eksport-0',
          'k-eksport-2',
          'raadluk',
          'tempo',
          'tempo',
          'tempo',
        ])
          await p.click('#' + id);
        assert.equal(await p.evaluate(() => dyst.ting.handel.skibe.filter(Boolean).length), 2);
      } else {
        await p.click('#riger');
        await p.click('#hersker1');
        await p.click('#soldat');
        await p.click('#soldat');
        await p.click('#tempo');
        await p.click('#tempo');
        await p.click('#tempo');
        await p.waitForFunction(() => dyst.tid >= 20);
        await p.click('#byliste');
        await p.locator('#indhold .liste button').nth(13).click();
        const ordre = await p.textContent('#fremad');
        assert.ok(ordre.includes('København'), ordre);
        await p.click('#fremad');
      }
      const svar = await p.evaluate(async () => {
        const tider = [];
        let sidste = await new Promise(requestAnimationFrame),
          start = sidste;
        const foer = dyst.tid;
        while (sidste - start < 3200) {
          const nu = await new Promise(requestAnimationFrame);
          tider.push(nu - sidste);
          sidste = nu;
        }
        const efter = dyst.tid;
        tider.sort((a, b) => a - b);
        const gem = kerne.gem(),
          t = performance.now(),
          k = wasm_bindgen.Dyst.hent(gem);
        const tid = performance.now() - t;
        const ens = k.vis(flok, maal) === kerne.vis(flok, maal);
        k.free();
        return {
          start: foer,
          slut: efter,
          billeder: tider.length,
          ms: Math.round(sidste - start),
          fps: +((1000 * tider.length) / (sidste - start)).toFixed(1),
          p95_ms: +tider[Math.floor(0.95 * tider.length)].toFixed(1),
          gendan_ms: +tid.toFixed(2),
          ens,
        };
      });
      console.log(JSON.stringify({ width, height, klar_ms: klar, ...svar }));
      assert.ok(svar.ens && svar.slut > svar.start);
      if (krone) assert.deepEqual(await p.evaluate(() => dyst.ting.handel.solgt), [1, 0, 1]);
      assert.deepEqual(fejl, []);
      await p.close();
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
