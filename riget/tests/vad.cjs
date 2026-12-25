// M6. Kun spillets synlige betjening og browserens ur. Aflæs den offentlige visning.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const browsere = require('playwright-core');
const motor = process.env.BROWSER || 'chromium';
const billeder = process.env.BILLEDER;
const url = pathToFileURL(path.resolve(process.argv[2] || 'riget/dist/Danernes-Tidsalder.html')).href;
const fejl = [];
let p,
  touch = false;
const laes = () => p.evaluate(() => vad6.data);
const vaelg = async (s) => {
  const a = p.locator(s);
  if (touch) await a.tap();
  else await a.click();
};
const klik = (id) => vaelg('#' + id);
async function foto(navn) {
  if (billeder) {
    fs.mkdirSync(billeder, { recursive: true });
    await p.screenshot({ path: path.join(billeder, navn + '.png') });
  }
}
async function aabn(b, width, height, tryk = false) {
  touch = tryk;
  p = await b.newPage({ viewport: { width, height }, hasTouch: tryk, offline: motor !== 'webkit' });
  p.on('pageerror', (e) => fejl.push(e.message));
  p.on('request', (req) => {
    if (/^https?:/.test(req.url())) fejl.push(req.url());
  });
  await p.route(/^https?:/, (a) => a.abort());
  p.setDefaultTimeout(7500);
  await p.clock.install({ time: new Date('2026-01-02T03:04:00Z') });
  await p.clock.pauseAt(new Date('2026-01-02T03:04:05Z'));
  await p.goto(url);
  await p.waitForSelector('#venter', { state: 'hidden' });
  await p.click('#andre86');
  assert.deepEqual(fejl, []);
}

const vad = (n) => vaelg('[data-vad="' + n + '"]');
const valg = async (id) => {
  await vad('folk');
  await vad('find-' + id);
};
async function peg(x, y) {
  const [a, b] = await p.evaluate(
    ([x, y]) => {
      const r = el('flade6').getBoundingClientRect(),
        v = vad6.punkt([x, y]);
      return [r.left + v[0], r.top + v[1]];
    },
    [x, y],
  );
  if (touch) await p.touchscreen.tap(a, b);
  else await p.mouse.click(a, b);
}
async function gaa(t) {
  let gammel = -1,
    d = await laes();
  while (d.tid < t && !d.slut) {
    assert.notEqual(gammel, d.tid, 'Uret er gået i stå ved ' + d.tid);
    gammel = d.tid;
    for (let i = 0; i < 3 && (await p.textContent('#ur6 [data-vad=tempo]')) !== '8×'; i++) await vad('tempo');
    assert.equal(await p.textContent('#ur6 [data-vad=tempo]'), '8×');
    const ms = Math.min(1000, (t - gammel) * 125);
    await p.clock.fastForward(ms);
    d = await laes();
    if (d.tid === gammel) {
      await p.clock.fastForward(ms);
      d = await laes();
    }
  }
  assert.equal(d.tid, t);
  return d;
}
async function drej(width, height) {
  await p.setViewportSize({ width: height, height: width });
  await p.clock.fastForward(24);
  assert.ok(await p.isVisible('#vend'));
  const v = await laes();
  await p.clock.fastForward(2000);
  assert.deepEqual(await laes(), v);
  await p.setViewportSize({ width, height });
  await p.clock.fastForward(24);
  assert.equal(await p.isVisible('#vend'), false);
}
async function fil(f) {
  const [vaelger] = await Promise.all([p.waitForEvent('filechooser'), vaelg('[data-spil=fil]')]);
  await vaelger.setFiles(f);
}
async function byg(n, x, y) {
  await vad(n);
  await peg(x, y);
  await vad('bekraeft');
}
async function slag(b, w, h) {
  await aabn(b, w, h, w <= 1024);
  if (!touch) await foto('Spilvalg');
  await klik('vadspil');
  await p.clock.fastForward(50);
  await foto('Vadet-' + w);
  const start = await laes();
  assert.equal(start.tid, 0);
  assert.deepEqual(start.fjender, []);
  await peg(16, 9);
  assert.match(await p.innerText('#svar6'), /land/);
  assert.deepEqual(await laes(), start);
  await byg('taarn', 11, 8);
  assert.match(await p.innerText('#svar6'), /mangler sten/);
  assert.deepEqual(await laes(), start);
  await vad('fortryd');
  await vad('skov');
  await peg(7, 10.6);
  await vad('sten');
  await peg(8, 5.55);
  await vad('vagtstue');
  await peg(7, 9);
  assert.equal(await p.isVisible('[data-vad=bekraeft]'), false);
  await peg(11, 8);
  if (!touch) await foto('Byggegrund');
  await vad('bekraeft');
  assert.deepEqual((await laes()).lager, [10, 36, 2]);
  assert.deepEqual(
    (await laes()).folk.slice(1, 4).map((a) => a.job),
    ['skov', 'byg', 'sten'],
  );
  await drej(w, h);
  let d = await gaa(19);
  assert.equal(d.huse[2].rest, 0);
  await peg(11, 6.85);
  for (let i = 0; i < 4; i++) await vad('okse');
  d = await laes();
  assert.equal(d.huse[2].ko.length, 4);
  await vad('bue');
  assert.deepEqual(await laes(), d);
  assert.match(await p.innerText('#svar6'), /fire pladser/);
  await vad('annuller');
  await vad('okse');
  assert.deepEqual(await laes(), d);
  await gaa(60);
  assert.match(await p.innerText('#trussel6'), /Bro/);
  if (motor === 'chromium' && !touch && process.env.GEM) {
    const henter = p.waitForEvent('download');
    await vad('menu');
    await vad('download');
    await (await henter).saveAs(path.join(path.dirname(process.env.GEM), 'M6-Ved-broen.json'));
  }
  await vad('trussel');
  await p.clock.fastForward(30);
  assert.ok(await p.isVisible('#mini6'));
  const m = await p.locator('#mini6').boundingBox();
  const sted = [m.x + m.width * 0.1, m.y + m.height * 0.5];
  if (touch) await p.touchscreen.tap(...sted);
  else await p.mouse.click(...sted);
  const broX = await p.evaluate(() => vad6.punkt([16, 4])[0] / el('flade6').clientWidth);
  assert.ok(broX > 0.65);
  await vad('hjem');
  await p.clock.fastForward(30);
  assert.equal(await p.isVisible('#mini6'), false);
  await gaa(83);
  if (!touch) await foto('Broen');
  d = await gaa(103);
  assert.equal(d.tab[1], 2);
  await vad('haer');
  await vad('torv');
  d = await gaa(114);
  const gemt = d;
  assert.ok(d.folk.some((a) => a.proviant));
  await vaelg('#ur6 [data-vad=pause]');
  await p.clock.fastForward(1000);
  assert.deepEqual(await laes(), d);
  await vad('menu');
  await vad('gem');
  let buffer;
  if (motor === 'chromium' && !touch) {
    const modtag = p.waitForEvent('download');
    await vad('menu');
    await vad('download');
    buffer = fs.readFileSync(await (await modtag).path());
    if (process.env.GEM) fs.writeFileSync(process.env.GEM, buffer);
  }
  await klik('fort6');
  const videre = await gaa(118);
  await vad('menu');
  await vad('hent');
  assert.deepEqual(await laes(), d);
  assert.ok(await p.isVisible('#fort6'));
  if (buffer) {
    await vad('menu');
    await fil({ name: 'forkert.json', mimeType: 'application/json', buffer: Buffer.from('{}') });
    await p.waitForSelector('#modal[open]');
    assert.match(await p.innerText('#modalnavn'), /Kunne ikke/);
    await klik('luk');
    assert.deepEqual(await laes(), d);
    await klik('fort6');
    assert.deepEqual(await gaa(118), videre);
    await vad('menu');
    await fil({ name: 'Slaget.json', mimeType: 'application/json', buffer });
    await p.waitForSelector('#fort6');
    assert.deepEqual(await laes(), d);
  }
  await klik('fort6');
  assert.deepEqual(await gaa(118), videre);
  d = await gaa(136);
  assert.ok(d.ur > 0 && d.mad > 0);
  await foto('Oesttorvet-' + w);
  d = await gaa(172);
  assert.equal(d.ur, 44);
  assert.equal(d.slut, null);
  d = await gaa(173);
  assert.equal(d.slut, 'Torvet er dit');
  if (!touch) await foto('Sejr');
  await p.clock.fastForward(1000);
  assert.deepEqual(await laes(), d);
  await vaelg('#indhold button:has-text("Nyt slag")');
  assert.deepEqual(await laes(), start);
  await vaelg('#ur6 [data-vad=pause]');
  assert.equal((await gaa(123)).slut, null);
  assert.equal((await gaa(124)).slut, 'Langhuset faldt');
  if (!touch) await foto('Tab');
  await vaelg('#indhold button:has-text("Alle kampformer")');
  await klik('fortsaetvad');
  assert.deepEqual(await laes(), gemt);
  assert.equal((await laes()).tid, 114);
  console.log(w, h, 'afvisning, byggeri, forsvar, gemt 114, torv 173, langhus 124');
  await p.close();
}
async function styre(b) {
  await aabn(b, 1280, 720);
  await klik('vadspil');
  const punkt = ([x, y]) =>
    p.evaluate(
      (q) => {
        const r = el('flade6').getBoundingClientRect(),
          [x, y] = vad6.punkt(q);
        return [r.left + x, r.top + y];
      },
      [x, y],
    );
  await p.mouse.move(...(await punkt([9, 7.8])));
  await p.mouse.down();
  await p.mouse.move(...(await punkt([11.15, 11.6])), { steps: 6 });
  await p.mouse.up();
  assert.match(await p.innerText('#felt6'), /2 valgt/);
  await p.keyboard.press('Control+1');
  await vad('hold');
  assert.equal((await laes()).folk.filter((f) => f.job === 'hold').length, 2);
  await peg(8, 5.55);
  await p.keyboard.press('1');
  await vad('gaa');
  await peg(20, 13);
  await p.keyboard.down('Shift');
  await peg(22, 15);
  await p.keyboard.up('Shift');
  let h = (await laes()).folk.filter((f) => f.job === 'gaa');
  assert.equal(h.length, 2);
  for (const a of h) {
    assert.ok(a.vej.some((p) => p[0] === 16 && p[1] === 13));
    assert.equal(a.ko.length, 1);
  }
  await vad('stop');
  await valg(8);
  await vad('frem');
  await peg(12, 5);
  h = (await laes()).folk.filter((f) => f.job === 'frem');
  assert.equal(h.length, 1);
  assert.equal(h[0].id, 8);
  await valg(9);
  await vad('hold');
  await p.clock.fastForward(1000);
  await p.clock.fastForward(1000);
  const d = await laes();
  assert.ok(d.tid > 0 && d.tid <= 2);
  await p.keyboard.press('Space');
  await p.clock.fastForward(1000);
  assert.deepEqual(await laes(), d);
  await vad('menu');
  await p.clock.fastForward(500);
  assert.deepEqual(await laes(), d);
  await klik('luk');
  if (motor === 'chromium') {
    await p.mouse.move(...(await punkt([16, 9])));
    await p.mouse.wheel(0, -95);
    await p.clock.fastForward(50);
  } else await vad('plus');
  assert.ok((await punkt([1, 1]))[0] < 0);
  const x = (await punkt([7, 9]))[0];
  await p.keyboard.press('ArrowRight');
  assert.ok((await punkt([7, 9]))[0] < x);
  console.log('Ramme, gruppe, hold, to etaper, fremrykning, pause og kamera');
  await p.close();
}
async function drift(b) {
  await aabn(b, 568, 320, true);
  await klik('vadspil');
  await foto('Kompakt');
  await valg(7);
  await byg('gaard', 10, 13);
  await valg(6);
  await vad('sten');
  await gaa(14);
  await valg(13);
  await vad('bemand');
  assert.equal((await laes()).folk.find((f) => f.id === 7).job, 'mark');
  await valg(5);
  await byg('taarn', 11, 8);
  const d = await gaa(34);
  assert.equal(d.loft, 16);
  assert.equal(d.huse[3].rest, 0);
  assert.equal(d.lager[1], 40);
  await valg(14);
  await vad('bemand');
  await gaa(46);
  assert.equal((await laes()).folk.find((a) => a.id === 9).job, 'vagt');
  await vad('frigiv');
  assert.equal((await laes()).folk.find((a) => a.id === 9).job, 'fri');
  await vad('bemand');
  await vad('plus');
  await p.clock.fastForward(100);
  await foto('Taarn');
  await vad('hjem');
  await valg(1);
  await vad('bonde');
  await gaa(55);
  assert.equal((await laes()).folk.length, 7);
  console.log('568 320 gård, mark, tårn, vagt, langhus');
  await p.close();
}
(async () => {
  const b = await browsere[motor].launch({ executablePath: process.env.BROWSER_BIN });
  try {
    console.log(motor, b.version());
    for (const [w, h] of [
      [1440, 900],
      [1024, 768],
      [844, 390],
    ]) {
      await slag(b, w, h);
      assert.deepEqual(fejl, []);
    }
    await drift(b);
    await styre(b);
    assert.deepEqual(fejl, []);
  } catch (e) {
    console.log(
      fejl,
      await p.evaluate(() => [
        vad6.data?.tid,
        el('svar6').innerText,
        el('modalnavn').innerText,
        el('felt6').innerText,
      ]),
    );
    await foto('Fejl');
    throw e;
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
