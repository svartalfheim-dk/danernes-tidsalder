// Kør fra projektroden. Playwright styrer kun uret og det synlige input.
// Spillets tilstand aflæses gennem den samme Rust-grænseflade som brugerfladen.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const browsers = require('playwright-core');
const fil = path.resolve(process.argv[2] || 'riget/dist/Danernes-Tidsalder.html');
const motor = process.env.BROWSER || 'chromium';
const maal = process.env.BILLEDER;
if (maal) fs.mkdirSync(maal, { recursive: true });

async function kontroller(browser) {
  const fejl = [];
  async function aabn(width, height, hasTouch = false) {
    const p = await browser.newPage({ viewport: { width, height }, hasTouch, offline: motor !== 'webkit' });
    p.setDefaultTimeout(14000);
    await p.route(/^https?:/, (route) => route.abort());
    p.on('pageerror', (e) => fejl.push(e.message));
    p.on('request', (req) => {
      if (/^https?:/.test(req.url())) fejl.push(req.url());
    });
    await p.clock.install({ time: new Date('2026-01-02T03:04:00Z') });
    await p.clock.pauseAt(new Date('2026-01-02T03:04:05Z'));
    await p.goto(pathToFileURL(fil).href);
    await p.waitForSelector('#venter', { state: 'hidden' });
    if (height >= width) await p.setViewportSize({ width: height, height: width });
    await p.locator('#andre86').click();
    await p.locator('#solo').click();
    if (height >= width) await p.setViewportSize({ width, height });
    assert.deepEqual(fejl, []);
    return p;
  }
  const spil = (p) => p.evaluate(() => JSON.parse(motor.laes()));
  const klik = (p, id) => p.locator('#' + id).click();
  const tap = (p, id) => p.locator('#' + id).tap();
  async function foto(p, navn) {
    if (maal) await p.screenshot({ path: path.join(maal, navn + '.png') });
  }
  async function gaa(p, n) {
    for (let j = 0; j < n; j++) await p.clock.fastForward(1000);
  }
  async function skift(p, width, height) {
    await p.setViewportSize({ width, height });
    await p.clock.fastForward(25);
    assert.equal(await p.isVisible('#vend'), height >= width);
  }
  async function maalBy(p, x, tryk = false) {
    await (tryk ? tap : klik)(p, 'byliste');
    const b = p.locator('#indhold .liste button');
    assert.equal(await b.count(), 18);
    if (tryk) await b.nth(x).tap();
    else await b.nth(x).click();
    assert.equal(await p.evaluate(() => maal), x);
  }
  async function kortvalg(p, x, tryk) {
    const [a, b] = await p.evaluate((i) => {
      const [x, y] = sk(bypunkt[i]),
        f = flade.getBoundingClientRect();
      return [f.left + x, f.top + y];
    }, x);
    if (tryk) await p.touchscreen.tap(a, b);
    else await p.mouse.click(a, b);
    assert.equal(await p.evaluate(() => maal), x);
  }
  const p = await aabn(1440, 900);
  let tilstand = await spil(p);
  assert.equal(tilstand.ruter.length, 26);
  assert.equal(tilstand.antal, 1);
  assert.equal(await p.evaluate(() => etiketter.length), 18);
  assert.equal(await p.locator('#hjem').textContent(), 'Jelling');
  await foto(p, 'Saml-Danmark');
  for (let i = 0; i < 18; i++) {
    await kortvalg(p, i, false);
    await klik(p, 'bynavn');
    assert.equal(await p.locator('article').count(), 4);
    assert.ok(!(await p.locator('#indhold').textContent()).includes(']('));
    const kilder = await p.locator('#indhold a[href^="https://"]').count();
    assert.ok(kilder >= (i === 2 || i === 4 ? 2 : 1));
    if (i === 4) {
      assert.match(await p.locator('#indhold').textContent(), /1248.*1268/);
      await foto(p, 'Koldinghus');
    }
    await klik(p, 'luk');
  }
  await klik(p, 'rute');
  await p.locator('#indhold button').nth(1).click();
  assert.equal(await p.evaluate(() => valgt.vej), null);
  await klik(p, 'ind');
  assert.ok(await p.isVisible('#mini'));
  await p.locator('#mini').click({ position: { x: 19, y: 14 } });
  assert.ok(await p.evaluate(() => cx < B / 2 && cy < H / 2));
  await klik(p, 'midt');
  await klik(p, 'skov');
  await klik(p, 'hverv');
  await klik(p, 'hverv');
  for (let j = 0; j < 4; j++) await klik(p, 'tempo');
  await gaa(p, 2);
  assert.equal((await spil(p)).rige.folk.length, 3);
  await klik(p, 'pauseknap');
  const foer = await spil(p);
  await skift(p, 700, 700);
  await gaa(p, 2);
  await skift(p, 1440, 900);
  await gaa(p, 2);
  assert.deepEqual(await spil(p), foer);
  await klik(p, 'fortsaet');
  let overfart = false,
    vinter = false;
  for (const x of [6, 4, 5, 7, 8, 9, 10, 11, 15, 12, 16, 14, 13, 17, 2, 1, 0]) {
    for (let i = 0; i < 12; i++) {
      const state = await spil(p),
        r = state.rige;
      if (r.by[x].egen) break;
      assert.equal(r.sejr, false);
      await maalBy(p, x);
      await gaa(p, 2);
      if (r.folk.length < 3) {
        await klik(p, 'hverv');
        await gaa(p, 1);
      }
      for (let j = 0; j < 18 && (await spil(p)).rige.lager[0] < 30; j++) await gaa(p, 1);
      const a = p.locator('#afsted');
      assert.ok(await a.isEnabled(), await a.textContent());
      await klik(p, 'afsted');
      for (let j = 0; j < 28; j++) {
        await gaa(p, 1);
        const t = await spil(p),
          k = t.rige;
        if (!overfart && k.tur?.ben.so) {
          await foto(p, 'Faerger');
          overfart = true;
        }
        if (!vinter && t.is) {
          await foto(p, 'Vinter');
          vinter = true;
        }
        if (!k.tur && !k.slag && !k.vej.length && !k.byggeri.length) break;
      }
    }
    const k = await spil(p);
    assert.ok(k.rige.by[x].egen, 'Mangler ' + k.navne[x]);
  }
  tilstand = await spil(p);
  assert.ok(vinter && overfart);
  assert.equal(tilstand.antal, 18);
  assert.ok(tilstand.rige.sejr);
  assert.equal(await p.locator('#modalnavn').textContent(), 'Danmark er samlet');
  await foto(p, 'Danmark-samlet');
  await klik(p, 'luk');
  await gaa(p, 1);
  assert.deepEqual(await spil(p), tilstand);
  console.log('18 byer i filen ved', tilstand.rige.tid, 'sekunder. Færge, vinter og sluttilstand bestod.');
  await p.close();
  const t = await aabn(1024, 768, true);
  await foto(t, 'Danmark-tablet');
  await tap(t, 'dinby');
  assert.equal(await t.locator('#indhold button').count(), 10);
  await t.locator('#indhold button').nth(8).tap();
  assert.equal((await spil(t)).rige.sted, 17);
  await maalBy(t, 13, true);
  await tap(t, 'hverv');
  await gaa(t, 10);
  await tap(t, 'afsted');
  assert.equal((await spil(t)).rige.byggeri.length, 2);
  await tap(t, 'tempo');
  await gaa(t, 14);
  assert.ok((await spil(t)).rige.tur.ben.so);
  await foto(t, 'Bornholm');
  await tap(t, 'menu');
  await t.locator('#indhold button').filter({ hasText: 'Hold Helsingør' }).tap();
  const status = await spil(t);
  const bane = t.frameLocator('#bane');
  await bane.locator('#venter').waitFor({ state: 'hidden' });
  await bane.locator('#okse').tap();
  await gaa(t, 2);
  assert.match(await bane.locator('#ur').textContent(), /09:/);
  await tap(t, 'tilbage');
  assert.deepEqual(await spil(t), status);
  await t.close();
  console.log('Tablet · 10 hjemsteder, overfart fra Rønne, besøg i Helsingør og retur bestod.');
  const m = await aabn(390, 844, true);
  assert.ok(await m.isVisible('#vend'));
  await m.keyboard.press('b');
  await gaa(m, 2);
  assert.equal((await spil(m)).rige.tid, 0);
  for (const [w, h] of [
    [568, 320],
    [667, 375],
    [844, 390],
  ]) {
    await skift(m, w, h);
    assert.ok(await m.evaluate(() => el('afsted').getBoundingClientRect().bottom <= innerHeight + 0.5));
    await maalBy(m, 15, true);
    await kortvalg(m, 2, true);
  }
  await foto(m, 'Danmark-telefon');
  await tap(m, 'hverv');
  await gaa(m, 2);
  const stop = await spil(m);
  await skift(m, 390, 844);
  await gaa(m, 6);
  assert.deepEqual(await spil(m), stop);
  await skift(m, 844, 390);
  await gaa(m, 9);
  await tap(m, 'afsted');
  await gaa(m, 2);
  assert.ok((await spil(m)).rige.tur);
  await m.close();
  console.log('Telefon · bredformat, byliste, kortvalg, rotation og march bestod.');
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
