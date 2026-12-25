// Kør fra projektroden. Playwright styrer kun uret og det synlige input.
// Spillets tilstand aflæses gennem den samme Rust-grænseflade som brugerfladen.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const browsers = require('playwright-core');
const fil = path.resolve(process.argv[2] || 'helsingoer/dist/Hold-Helsingoer.html');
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
    await p.waitForSelector('#venter', { state: 'hidden' });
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
  async function drej(p, width, height) {
    await p.setViewportSize({ width, height });
    await p.clock.fastForward(20);
    assert.equal(await p.isVisible('#vend'), height >= width);
  }
  async function synlig(p) {
    const udenfor = await p.evaluate(() =>
      Array.from(document.querySelectorAll('header button,footer button'))
        .filter((e) => {
          const r = e.getBoundingClientRect();
          return (
            r.width > 0 &&
            (r.left < 0 ||
              r.right > innerWidth + 0.5 ||
              r.top < 0 ||
              r.bottom > innerHeight + 0.5 ||
              e.scrollWidth > e.clientWidth + 3)
          );
        })
        .map((b) => [b.id, b.innerText, b.scrollWidth, b.clientWidth]),
    );
    assert.deepEqual(udenfor, []);
  }
  async function vaelg(p, n, tryk = false) {
    const b = p.locator('#valg [data-menu="' + n + '"]');
    if (tryk) await b.tap();
    else await b.click();
  }
  const spor = process.env.SPOR
    ? fs
        .readFileSync(process.env.SPOR, 'utf8')
        .trim()
        .split('\n')
        .map((l) => JSON.parse(l))
    : null;
  if (spor) assert.equal(spor.length, 121);
  async function spilTil(p, fra, til) {
    for (let i = fra; i < til; i++) {
      await gaa(p, 1);
      if (spor) assert.deepEqual(await by(p), spor[i + 1], 'Afvigelse fra Rust ved sekund ' + (i + 1));
    }
  }
  async function markoer(p) {
    return p.evaluate(() => {
      const k = el('overblik'),
        g = k.getContext('2d');
      const [x, y] = sejl(20);
      const farve = g.getImageData(Math.floor(x * k.width), Math.floor(y * k.height), 1, 1).data;
      return farve[0] > 210 && farve[1] < 155 && farve[2] < 150;
    });
  }
  const p = await aabn(1440, 900);
  await synlig(p);
  await billede(p, 'Helsingoer-M2');
  await gaa(p, 3);
  assert.equal((await by(p)).tid, 0);
  assert.deepEqual((await by(p)).fjender, []);
  for (const a of ['okse', 'okse', 'musketer', 'musketer', 'spejd']) await klik(p, a);
  if (spor) assert.deepEqual(await by(p), spor[0]);
  assert.equal(await markoer(p), false);
  await spilTil(p, 0, 3);
  assert.equal(await markoer(p), true);
  assert.deepEqual(
    (await by(p)).fjender.map((u) => u.art),
    ['okse', 'vagt'],
  );
  await spilTil(p, 3, 4);
  await billede(p, 'Udsyn');
  await klik(p, 'hjaelp');
  await gaa(p, 2);
  assert.equal((await by(p)).tid, 4);
  await klik(p, 'luk');
  await klik(p, 'plus');
  await klik(p, 'plus');
  assert.equal(await p.evaluate(() => zoom), 1.5);
  await p.locator('#overblik').click({ position: { x: 40, y: 25 } });
  assert.ok(await p.evaluate(() => kx < 0.5));
  await klik(p, 'midt');
  await spilTil(p, 4, 50);
  assert.equal((await by(p)).tid, 50);
  await klik(p, 'togt');
  await spilTil(p, 50, 66);
  assert.ok((await by(p)).torv.mad > 0);
  await billede(p, 'Slaget');
  await spilTil(p, 66, 96);
  assert.ok((await by(p)).torv.tid > 0);
  await billede(p, 'Torvet');
  await spilTil(p, 96, 114);
  assert.equal((await by(p)).torv.ejer, 0);
  assert.equal((await by(p)).slut, null);
  await spilTil(p, 114, 120);
  const sejr = await by(p);
  assert.equal(sejr.tid, 120);
  assert.equal(sejr.slut, 0);
  assert.equal(sejr.tal.told, 2);
  assert.match(await tekst(p, 'dialogtitel'), /Sejr/);
  await billede(p, 'Sejr');
  await klik(p, 'luk');
  await billede(p, 'Efter-kampen');
  await klik(p, 'resultatknap');
  await p.locator('#svar button').last().click();
  assert.match(await tekst(p, 'dialogtitel'), /tolden/);
  await p.locator('summary').click();
  await gaa(p, 4);
  assert.deepEqual(await by(p), sejr);
  await p.locator('#svar button').first().click();
  assert.match(await tekst(p, 'dialogtitel'), /Sejr/);
  await p.locator('#svar button').first().click();
  assert.equal((await by(p)).tid, 0);
  assert.equal((await by(p)).torv.vaern, 12);
  await klik(p, 'pauseknap');
  await klik(p, 'okse');
  await drej(p, 800, 800);
  await gaa(p, 5);
  await drej(p, 1366, 768);
  await gaa(p, 5);
  assert.equal((await by(p)).rige.koe[0].length, 0);
  assert.equal(await p.isVisible('#satpaa'), true);
  await klik(p, 'satpaa');
  assert.equal((await by(p)).rige.koe[0].length, 1);
  await klik(p, 'varer');
  await p.locator('[data-aflys="0"]').click();
  assert.equal((await by(p)).rige.lager[0], 24);
  for (let i = 0; i < 3; i++) await klik(p, 'tempo');
  await gaa(p, 75);
  assert.equal((await by(p)).slut, 1);
  assert.equal((await by(p)).tid, 600);
  assert.match(await tekst(p, 'dialogtitel'), /Tiden/);
  await drej(p, 400, 760);
  await drej(p, 1280, 720);
  assert.ok(await p.isVisible('#vindue'));
  await p.close();
  console.log('Pc · landvej, syn, kø, pause, kamera, sejr, ny kamp og nederlag bestod.');
  const t = await aabn(1024, 768, true);
  const tap = async (p, id) => p.locator('#' + id).tap();
  await synlig(t);
  await billede(t, 'Tablet');
  await vaelg(t, 'by', true);
  await tap(t, 'skov');
  await vaelg(t, 'haer', true);
  await tap(t, 'okse');
  await vaelg(t, 'flaade', true);
  await tap(t, 'vagt');
  await gaa(t, 13);
  await tap(t, 'vagt');
  await gaa(t, 12);
  await tap(t, 'eskorte');
  await gaa(t, 17);
  await vaelg(t, 'faerge', true);
  await tap(t, 'folk');
  await gaa(t, 6);
  await billede(t, 'Overfart');
  await gaa(t, 15);
  assert.equal((await by(t)).fod, 2);
  assert.equal((await by(t)).torv.tid, 0);
  await tap(t, 'mad');
  await gaa(t, 57);
  assert.equal((await by(t)).slut, 0);
  assert.equal((await by(t)).torv.skift, 117);
  await t.close();
  console.log('Tablet · skov, to vagtskibe, færge, tropper, særskilt proviant og told bestod.');
  const m = await aabn(390, 844, true);
  assert.ok(await m.isVisible('#vend'));
  assert.ok(!(await m.isVisible('#verden')));
  await m.keyboard.press('1');
  await gaa(m, 4);
  assert.equal((await by(m)).rige.koe[0].length, 0);
  for (const [w, h] of [
    [568, 320],
    [667, 375],
    [740, 360],
    [812, 375],
    [844, 390],
  ]) {
    await drej(m, w, h);
    for (const n of ['by', 'faerge', 'flaade', 'haer']) {
      await vaelg(m, n, true);
      await synlig(m);
    }
  }
  await billede(m, 'Helsingoer-telefon');
  for (const n of ['okse', 'okse', 'musketer', 'musketer']) await tap(m, n);
  await gaa(m, 2);
  const foer = await by(m);
  await drej(m, 390, 844);
  await gaa(m, 12);
  await billede(m, 'Vend');
  assert.deepEqual(await by(m), foer);
  await drej(m, 844, 390);
  await tap(m, 'tempo');
  await tap(m, 'tempo');
  await gaa(m, 12);
  assert.equal((await by(m)).tid, 50);
  await tap(m, 'togt');
  await gaa(m, 18);
  assert.equal((await by(m)).slut, 0);
  await m.close();
  console.log('Telefon · berøring i fem størrelser, rotation under spillet og fuld sejr bestod.');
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
