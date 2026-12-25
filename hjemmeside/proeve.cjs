const assert = require('node:assert/strict');
const pw = require('playwright-core');
const { createHash } = require('node:crypto');
const lyd = require('../riget/lyd/klip.json');
const name = process.env.BROWSER || 'chromium';
const url = process.argv[2] || 'http://127.0.0.1:8786/danernes-tidsalder/';
(async () => {
  const b = await pw[name].launch({ executablePath: process.env.BROWSER_BIN });
  try {
    const p = await b.newPage({
      viewport: { width: 1440, height: 900 },
      hasTouch: true,
      reducedMotion: 'reduce',
    });
    p.setDefaultTimeout(25000);
    const fejl = [];
    p.on('request', (r) => {
      if (/(?:\.(?:webm|mp4)|bro\d+\.webp)(\?|$)/i.test(r.url())) fejl.push(r.url());
    });
    await p.addInitScript((sekunder) => {
      window.stemmer = [];
      if (!window.AudioBufferSourceNode) return;
      const proto = AudioBufferSourceNode.prototype;
      for (const navn of ['start', 'stop']) {
        const original = proto[navn];
        proto[navn] = function (...args) {
          if (Math.abs(this.buffer?.duration - sekunder) < 0.06) window.stemmer.push(navn);
          return original.apply(this, args);
        };
      }
    }, lyd.klip.fortaeller.sekunder);
    p.on('pageerror', (e) => fejl.push(e.message));
    p.on('response', (r) => {
      if (r.status() >= 400) fejl.push([r.status(), r.url()]);
    });
    const svar = await p.goto(url);
    assert.equal(svar.status(), 200);
    await p.evaluate(() => document.fonts.ready);
    assert.match(await p.innerText('.udgave'), /M8\.7\.2/);
    assert.match(await p.getAttribute('.udgave', 'href'), /releases\/tag\/m8\.7\.2$/);
    const pakker = await p.locator('.filer a').evaluateAll((as) => as.map((a) => new URL(a.href).pathname));
    assert.deepEqual(pakker, [
      '/svartalfheim-dk/danernes-tidsalder/releases/download/m8.7.2/Danernes-Tidsalder-M872-spil.zip',
      '/svartalfheim-dk/danernes-tidsalder/releases/download/m8.7.2/Danernes-Tidsalder-M872.zip',
      '/svartalfheim-dk/danernes-tidsalder/releases/download/m8.7.2/Danernes-Tidsalder-spilikon.zip',
    ]);
    for (const [width, height] of [
      [320, 568],
      [360, 780],
      [375, 800],
      [390, 844],
      [430, 932],
      [568, 320],
      [667, 375],
      [844, 390],
      [768, 1024],
      [1024, 768],
      [1280, 720],
      [1440, 900],
      [1920, 1080],
    ]) {
      await p.setViewportSize({ width, height });
      const box = await p.evaluate(() => ({
        bredde: document.body.scrollWidth,
        indre: innerWidth,
        knapper: [...document.querySelectorAll('.knap')].map((a) => {
          let r = a.getBoundingClientRect();
          return [r.left, r.right, r.top, r.bottom, document.querySelector('.kyst').offsetHeight];
        }),
        titel: document.querySelector('h1').getBoundingClientRect().right,
      }));
      assert.ok(
        box.bredde <= box.indre &&
          box.titel <= width &&
          box.knapper.every(([l, r, t, j, h]) => l >= 0 && r <= width && t > 0 && j <= h),
        JSON.stringify({ name, width, height, box }),
      );
    }
    console.log(name, b.version(), '13 skærmstørrelser OK');
    await p.setViewportSize({ width: 390, height: 844 });
    await p.tap('#menu');
    await p.tap('#navigation a[href="#spilguide"]');
    assert.equal(new URL(p.url()).hash, '#spilguide');
    assert.equal(await p.getAttribute('#menu', 'aria-expanded'), 'false');
    for (const [i, file] of [
      [2, 'plan'],
      [3, 'kolding'],
      [1, 'bonde'],
    ]) {
      await p.tap('details:nth-child(' + i + ') summary');
      await p.waitForFunction((f) => new URL(document.querySelector('#scene').src).pathname.endsWith('/' + f + '.webp'), file);
      await p.tap('#forstoer-billede');
      await p.waitForFunction(() => document.querySelector('dialog img').naturalWidth === 1440);
      await p.tap('dialog button[autofocus]');
    }
    console.log('Alle billeder i guiden åbner på mobil.');
    await p.setViewportSize({ width: 1024, height: 768 });
    assert.deepEqual(await p.evaluate(() => baelt86.spor.slice(2)), lyd.intro);
    for (const id of ['fortaeller', 'kyst', 'aarer']) {
      const optagelse = await p.request.get(url + id + '.mp3?v=872');
      assert.equal(optagelse.status(), 200);
      assert.equal(createHash('sha256').update(await optagelse.body()).digest('hex'), lyd.klip[id].sha256);
    }
    await p.click('#hav');
    await p.waitForFunction(
      () => !document.querySelector('audio').paused && document.querySelector('audio').currentTime > 0.1,
    );
    assert.equal(await p.locator('video').count(), 0);
    await p.emulateMedia({ reducedMotion: 'no-preference' });
    await p.click('#intro');
    await p.waitForFunction(() => document.querySelector('#tekst86').textContent.includes('Fyn'));
    assert.equal(await p.evaluate(() => document.querySelector('audio').paused), true);
    await p.click('#stop86');
    const tid = () => p.locator('#forloeb86').evaluate((e) => e.value);
    const standset = await tid();
    await p.waitForTimeout(140);
    assert.equal(await tid(), standset);
    await p.click('#stop86');
    await p.waitForFunction(() => document.querySelector('#tekst86').textContent.includes('Middelfart'));
    await p.keyboard.press('Escape');
    await p.waitForFunction(
      () => !document.querySelector('dialog').open && !document.querySelector('audio').paused,
    );
    if (name === 'chromium')
      assert.deepEqual(await p.evaluate(() => [stemmer[0], stemmer.at(-1)]), ['start', 'stop']);
    await p.click('#hav');
    await p.emulateMedia({ reducedMotion: 'reduce' });
    await p.click('#intro');
    await p.waitForFunction(() => document.querySelector('#forloeb86').value > 0.3);
    const foto = () => p.locator('#rejse86').evaluate((c) => c.toDataURL());
    const foer = await foto();
    await p.waitForTimeout(300);
    assert.equal((await foto()) === foer, true);
    await p.click('#spring86');
    await p.waitForSelector('dialog', { state: 'hidden' });
    console.log('Intro i kode, undertekst, pause, lyd, lukning og reduceret bevægelse');
    await p.setViewportSize({ width: 844, height: 390 });
    await p.click('.roed');
    await p.waitForSelector('#laer86');
    assert.equal(p.url(), url + 'spil/?v=m8.7.2');
    assert.match(await p.textContent('.udgave86'), /M8\.7\.2/);
    const manifest = await p.evaluate(async () => {
      const svar = await fetch(document.querySelector('[rel=manifest]').href);
      const data = await svar.json();
      const ikoner = [];
      for (const ikon of data.icons) {
        const img = new Image();
        img.src = ikon.src;
        await img.decode();
        ikoner.push([img.naturalWidth, img.naturalHeight]);
      }
      return [data.display, data.orientation, new URL(data.start_url, svar.url).href, new URL(data.id, svar.url).href, ikoner];
    });
    assert.deepEqual(manifest, [
      'fullscreen',
      'landscape',
      url + 'spil/?v=m8.7.2',
      url + 'spil/',
      [
        [192, 192],
        [512, 512],
      ],
    ]);
    await p.setViewportSize({ width: 390, height: 844 });
    await p.waitForSelector('#vend');
    await p.setViewportSize({ width: 1024, height: 768 });
    await p.waitForSelector('#laer86');
    await p.tap('#laer86');
    assert.equal(await p.getAttribute('#taltHjaelp', 'aria-pressed'), 'true');
    await p.tap('#oev1');
    await p.waitForSelector('#gentag.taler');
    await p.tap('#gentag');
    await p.waitForSelector('#landsby7');
    await p.tap('#landsby7');
    await p.waitForSelector('[data-vad=skov]');
    await p.tap('[data-vad=skov]');
    await p.waitForFunction(() =>
      document.querySelector('#modalnavn').textContent.includes('Træet er i hus'),
    );
    const traelager = await p.evaluate(() => vad6.data.lager[0]);
    assert.equal(traelager, 38);
    console.log('Første ordre fuldført på', name, traelager, 'træ');
    // Gå videre fra træet via den rigtige startmenu og spil begge dele af øvelse 2.
    const valg = (t) => p.locator('#indhold button:has-text("' + t + '")').tap();
    const lager = () => p.evaluate(() => [
      ...vad6.data.lager.slice(0, 2),
      vad6.data.folk.filter((a) => a.slags === 'okse').length,
      plan85.antal,
    ]);
    await p.setViewportSize({ width: 800, height: 360 });
    await valg('Næste øvelse');
    await p.waitForSelector('#gentag.taler');
    assert.match(await p.innerText('#raad86'), /Vagtstue/);
    await p.tap('#hus87');
    await p.tap('[data-vad=okse]');
    assert.deepEqual(await lager(), [34, 42, 3, 0]);
    await p.waitForSelector('#modal[open] #modalnavn:has-text("En ny øksekriger")');
    assert.deepEqual(await lager(), [34, 42, 4, 0]);
    await valg('Prøv med pause');
    await p.tap('#hus87');
    await p.tap('#ur6 [data-vad=pause]');
    await p.tap('[data-vad=okse]');
    assert.deepEqual(await lager(), [36, 48, 3, 1]);
    await p.tap('#slet87');
    assert.deepEqual(await lager(), [36, 48, 3, 0]);
    await p.tap('[data-vad=okse]');
    await p.tap('#fort6');
    assert.deepEqual(await lager(), [34, 42, 3, 0]);
    await p.waitForSelector('#modal[open] #modalnavn:has-text("En ny øksekriger")');
    assert.deepEqual(await lager(), [34, 42, 4, 0]);
    console.log('M8.7.2 · direkte hvervning, fortrydelse og hvervning på pause gennemført');
    assert.deepEqual(fejl, []);
  } finally {
    await b.close();
  }
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
