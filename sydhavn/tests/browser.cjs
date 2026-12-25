// Kør fra projektroden. Playwright styrer kun uret og det synlige input.
// Spillets tilstand aflæses gennem den samme Rust-grænseflade som brugerfladen.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const browsers = require('playwright-core');
const fil = path.resolve(process.argv[2] || 'sydhavn/dist/Fra-skov-til-skib.html');
const motor = process.env.BROWSER || 'chromium';
const maal = process.env.BILLEDER;
if (maal) fs.mkdirSync(maal, { recursive: true });

async function kontroller(browser) {
  const fejl = [];
  async function aabn(width, height, hasTouch = false) {
    const p = await browser.newPage({ viewport: { width, height }, hasTouch, offline: motor !== 'webkit' });
    p.setDefaultTimeout(7500);
    await p.route(/^https?:/, (route) => route.abort());
    p.on('pageerror', (e) => fejl.push(e.message));
    p.on('request', (req) => {
      if (/^https?:/.test(req.url())) fejl.push(req.url());
    });
    await p.clock.install({ time: new Date('2026-01-02T03:04:00Z') });
    await p.clock.pauseAt(new Date('2026-01-02T03:04:05Z'));
    await p.goto(pathToFileURL(fil).href);
    // I højformat skjuler CSS ventebeskeden, allerede mens billederne indlæses.
    // Først efter start() sætter spillet selv attributten hidden.
    await p.waitForSelector('#venter[hidden]', { state: 'attached' });
    assert.deepEqual(fejl, []);
    return p;
  }
  const by = (p) => p.evaluate(() => JSON.parse(spil.laes()));
  const tekst = (p, id) => p.locator('#' + id).textContent();
  const klik = (p, id) => p.locator('#' + id).click();
  async function gaa(p, n) {
    for (let i = 0; i < n; i++) await p.clock.fastForward(1000);
  }
  async function billede(p, navn) {
    if (maal) await p.screenshot({ path: path.join(maal, navn + '.png') });
  }
  async function tjek(p, t, trae, skov, havn, koe) {
    const nu = await by(p);
    assert.deepEqual(
      [nu.tid, nu.lager, nu.skov, nu.havn, nu.koe, nu.vundet],
      [t, [trae, 12, 0, 0, 0, 0], skov, havn, koe, t === 64],
    );
    assert.deepEqual(await p.locator('#varer b').allTextContents(), nu.lager.map(String));
    assert.equal(await tekst(p, 'rest'), String(skov));
    assert.equal(
      await p.locator('time').textContent(),
      t < 60 ? '00:' + String(t).padStart(2, '0') : '01:04',
    );
    if (maal) {
      const navn = String(t).padStart(2, '0');
      await billede(p, navn);
      if (process.env.ZOOM === '1') {
        const klikFlere = async (id, n) => {
          for (let i = 0; i < n; i++) await p.locator('#' + id).dispatchEvent('click');
          await p.clock.fastForward(40);
        };
        if (t === 64) await klik(p, 'luk');
        await klikFlere('minusknap', 2);
        await billede(p, navn + '-05');
        await klikFlere('plus', 10);
        await billede(p, navn + '-3');
        await klikFlere('midt', 1);
        assert.deepEqual(await by(p), nu);
      }
    }
    console.log(t + ' s · lager ' + trae + ' · skov ' + skov + ' · havn ' + havn + ' · kø ' + koe.length);
  }

  const p = await aabn(1440, 900);
  await gaa(p, 3);
  assert.equal((await by(p)).tid, 0);
  await billede(p, 'start');
  await klik(p, 'skov');
  assert.match(await tekst(p, 'job'), /^Henter træ/);
  await tjek(p, 0, 3, 60, null, []);
  for (let t = 1; t <= 64; t++) {
    // Ryk til næste hele sekund, også efter eventuelle billeder af zoom.
    const delta = await p.evaluate(() => Math.round((1 - resttid) * 1000));
    await p.clock.fastForward(delta);
    if ((await by(p)).tid < t) await p.clock.fastForward(20);
    assert.equal((await by(p)).tid, t);
    if ([28, 53].includes(t)) {
      const foer = await by(p);
      await klik(p, t === 28 ? 'havn' : 'faerge');
      assert.deepEqual(await by(p), foer);
      assert.equal(await tekst(p, 'besked'), 'Mangler 1 træ');
      assert.equal(await p.isVisible('#besked'), true);
    }
    if (t === 29) await klik(p, 'havn');
    if (t === 54) {
      await klik(p, 'stop');
      await klik(p, 'faerge');
    }
    const punkter = {
      4: [3, 60, null, []],
      8: [3, 60, null, []],
      9: [5, 58, null, []],
      28: [11, 52, null, []],
      29: [1, 50, 0, []],
      41: [5, 46, 12, []],
      53: [9, 42, 12, []],
      54: [1, 40, 12, [0]],
      64: [1, 40, 12, []],
    };
    if (punkter[t]) await tjek(p, t, ...punkter[t]);
  }
  if (await p.isVisible('dialog')) await klik(p, 'luk');
  const slut = await by(p);
  await gaa(p, 4);
  assert.deepEqual(await by(p), slut);
  await billede(p, 'faerge');
  await klik(p, 'ny');
  assert.equal((await by(p)).tid, 0);
  await p.keyboard.press('Shift+3');
  await p.keyboard.press('Shift+4');
  await p.keyboard.press('Control+6');
  await p.keyboard.press('2');
  await p.keyboard.press('6');
  await p.mouse.click(180, 475, { button: 'right' });
  await gaa(p, 2);
  assert.deepEqual(
    (await by(p)).folk.map((f) => f.vej),
    [2, 0, 2, 2],
  );
  await p.keyboard.press('Space');
  const pause = await by(p);
  assert.ok(pause.pause);
  await klik(p, 'plus');
  await p.keyboard.press('ArrowLeft');
  await gaa(p, 4);
  assert.deepEqual(await by(p), pause);
  await klik(p, 'midt');
  await klik(p, 'satpaa');
  await p.keyboard.press('x');
  await gaa(p, 6);
  assert.equal((await by(p)).tid, 14);
  await p.keyboard.press('b');
  await gaa(p, 6);
  await p.keyboard.press('f');
  await gaa(p, 5);
  assert.ok((await by(p)).vundet);
  assert.equal((await by(p)).tid, 36);
  await klik(p, 'ja');
  await p.keyboard.press('t');
  await gaa(p, 1);
  await klik(p, 'ny');
  await gaa(p, 2);
  assert.equal((await by(p)).tid, 1);
  await klik(p, 'ja');
  assert.equal((await by(p)).tid, 0);
  await p.close();
  console.log('Gruppe, højreklik, pause, hastighed, hurtig sejr og genstart bestod.');

  async function drej(side, width, height) {
    await side.setViewportSize({ width, height });
    await side.clock.fastForward(50);
    await side.waitForFunction(
      () => matchMedia('(max-aspect-ratio: 1/1)').matches === innerHeight >= innerWidth,
    );
    assert.equal(await side.isVisible('#vend'), width <= height);
    assert.equal(await side.isVisible('#skov'), width > height);
  }
  async function hoejformat(side) {
    const foer = await by(side);
    await drej(side, 390, 844);
    await side.keyboard.press('t');
    await side.keyboard.press('Space');
    await gaa(side, 5);
    assert.deepEqual(await by(side), foer);
    await billede(side, 'vent');
  }
  const v = await aabn(1280, 720);
  await klik(v, 'skov');
  await gaa(v, 1);
  await klik(v, 'pauseknap');
  await hoejformat(v);
  await drej(v, 1280, 720);
  await gaa(v, 2);
  assert.ok((await by(v)).pause);
  assert.equal((await by(v)).tid, 1);
  await klik(v, 'satpaa');
  await gaa(v, 1);
  assert.equal((await by(v)).tid, 2);
  await v.close();
  console.log('Manuel pause overlever vending.');
  if (motor !== 'firefox') {
    const m = await aabn(390, 844, true);
    const tap = (id) => m.locator('#' + id).tap();
    assert.ok(await m.isVisible('#vend'));
    await m.keyboard.press('t');
    await gaa(m, 2);
    assert.equal((await by(m)).startet, false);
    for (const [width, height] of [
      [568, 320],
      [700, 290],
      [844, 390],
      [1024, 768],
    ]) {
      await drej(m, width, height);
      const flader = await m.evaluate(() => {
        const knapper = [
          'skovsted',
          'havnsted',
          'skov',
          'havn',
          'faerge',
          'stop',
          'hjem',
          'bonde1',
          'bonde2',
          'bonde3',
          'bonde4',
          'tempo',
          'hjaelp',
          'pauseknap',
          'plus',
          'minusknap',
        ];
        return knapper.filter((id) => {
          const k = document.getElementById(id),
            r = k.getBoundingClientRect();
          return (
            r.x < 0 ||
            r.right > innerWidth ||
            r.y < 0 ||
            r.bottom > innerHeight ||
            !k.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2))
          );
        });
      });
      assert.deepEqual(flader, [], width + ' × ' + height);
      await billede(m, 'start-' + width);
    }
    await tap('bonde3');
    await tap('skov');
    await gaa(m, 2);
    assert.equal((await by(m)).folk[2].vej, 2);
    await tap('stop');
    await tap('hjem');
    await gaa(m, 2);
    assert.equal((await by(m)).folk[2].vej, 0);
    await tap('ny');
    await tap('ja');
    await tap('skovsted');
    await tap('tempo');
    await tap('tempo');
    await gaa(m, 8);
    assert.equal((await by(m)).tid, 32);
    await tap('havnsted');
    await gaa(m, 1);
    assert.equal((await by(m)).havn, 4);
    await hoejformat(m);
    await drej(m, 844, 390);
    await billede(m, 'mobil-byggeri');
    await gaa(m, 5);
    assert.equal((await by(m)).havn, 12);
    await tap('faerge');
    await gaa(m, 1);
    await billede(m, 'mobil-faerge');
    await gaa(m, 2);
    assert.ok((await by(m)).vundet);
    await billede(m, 'mobil-sejr');
    await drej(m, 390, 844);
    await drej(m, 844, 390);
    await tap('ja');
    if (motor === 'chromium') {
      const cdp = await m.context().newCDPSession(m);
      const tryk = (type, punkter) =>
        cdp.send('Input.dispatchTouchEvent', {
          type,
          touchPoints: punkter.map((x, id) => ({ x, y: 189, id })),
        });
      await tryk('touchStart', [332, 417]);
      await tryk('touchMove', [274, 478]);
      await tryk('touchEnd', []);
      assert.ok(await m.evaluate(() => camera.z > 1));
      assert.equal((await by(m)).startet, false);
      await tap('midt');
    }
    await tap('skov');
    await tap('tempo');
    await tap('tempo');
    await gaa(m, 8);
    await tap('havn');
    await gaa(m, 6);
    await tap('faerge');
    await gaa(m, 3);
    assert.ok((await by(m)).vundet);
    await m.close();
    console.log('Bredformat, berøring på tablet og telefon, højformat og igangværende byggeri bestod.');
  }
  assert.deepEqual(fejl, []);
}
(async () => {
  const b = await browsers[motor].launch({ executablePath: process.env.BROWSER_BIN });
  try {
    console.log(motor, b.version());
    await kontroller(b);
  } finally {
    await b.close();
  }
})().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
