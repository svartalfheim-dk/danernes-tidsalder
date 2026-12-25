// Spil begge nye baner alene med kontrollerne. Det virtuelle ur lader også en afgørelse på samme sekund gentages.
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
const laes = () => p.evaluate(() => dyst);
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
async function gaa(t) {
  while (true) {
    const f = await p.evaluate(() => [r.tid, tempo, pause, r.sejr, modal.open, aktiv]);
    if (f[0] === t || f[3]) return f[0];
    assert.ok(f[0] < t && !f[2] && !f[4] && f[5], JSON.stringify(f) + ' → ' + t);
    if (f[1] < 8) {
      await klik('tempo');
      continue;
    }
    const ms = Math.min(1000, (t - f[0]) * 125);
    await p.clock.fastForward(ms);
    assert.ok(await p.evaluate((t) => r.tid > t, f[0]), 'Uret stoppede ved ' + f[0]);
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
  if (width>height) await p.click('#andre86');
  assert.deepEqual(fejl, []);
}
async function bred(width, height) {
  await p.setViewportSize({ width, height });
  await p.clock.fastForward(24);
  assert.equal(await p.isVisible('#vend'), width <= height);
  if (width > height) {
    const diff = await p.evaluate(() => el('dyst').scrollHeight - el('dyst').clientHeight);
    assert.ok(diff <= 2, 'Sidepanel er ' + diff + ' px for højt ved ' + width + '×' + height);
  }
}
async function kyst(b, n) {
  await aabn(b, n ? 1024 : 1440, n ? 768 : 900, !!n);
  if (!n) await foto('Spilvalg');
  await klik('kyster');
  await klik(n ? 'truet' : 'fred');
  await klik('viden');
  if (!n) await foto('Teknologier');
  await klik('gren3');
  await klik('saelg');
  if (n) await klik('eskorte');
  await gaa(12);
  assert.equal((await laes()).mig.skole.tid[3], 27);
  await gaa(24);
  await klik('saelg');
  await gaa(34);
  if (n) await foto('Truet-kyst');
  await gaa(45);
  assert.equal((await laes()).mig.skole.tid[3], 60);
  await klik('projekt1');
  await gaa(120);
  if (n) assert.equal((await laes()).mig.mistet, 8);
  assert.equal((await laes()).mig.lager[3], 24);
  await klik('samling');
  await gaa(164);
  assert.equal((await laes()).mig.skole.alder, 1);
  await gaa(165);
  assert.deepEqual((await laes()).vinder, [0]);
  assert.equal(await p.textContent('#modalnavn'), 'Sejr');
  if (!n) await foto('Raadet');
  console.log('Kyst', n, 'to grene, to leverancer, sejr ved 165');
  await p.close();
}
async function by(x) {
  await klik('byliste');
  await vaelg('#indhold .liste button:nth-child(' + (x + 1) + ')');
}
async function kronen(b) {
  await aabn(b, 1440, 900);
  await klik('riger');
  await klik('hersker1');
  assert.equal((await laes()).land.by[0], null);
  await klik('trae');
  await klik('viden');
  await klik('gren1');
  for (let i = 0; i < 3; i++) await klik('soldat');
  await gaa(30);
  await by(13);
  await klik('fremad');
  await klik('gruppe1');
  for (let i = 0; i < 3; i++) await klik('soldat');
  await gaa(40);
  const lam = await laes();
  assert.equal(lam.land.egne[0].ben.til, 13);
  await klik('menu');
  await klik('gem');
  await gaa(55);
  const foer = await laes();
  await klik('menu');
  await klik('hent');
  assert.equal((await laes()).tid, 40);
  assert.ok(await p.isVisible('#fortsaet'));
  await klik('fortsaet');
  await gaa(55);
  await klik('gruppe1');
  assert.deepEqual((await laes()).land.egne, foer.land.egne);
  assert.deepEqual((await laes()).mig, foer.mig);
  await gaa(60);
  await by(8);
  await klik('fremad');
  await gaa(95);
  await klik('viden');
  await klik('gren3');
  for (const [t, h, x, ordre] of [
    [95, 0, 0],
    [125, 1, 8],
    [160, 0, 0],
    [190, 1, 8],
    [220, 0, 12, 1],
    [270, 0, 12, 1],
    [275, 1, 8],
    [330, 0, 12, 1],
    [340, 0, 0],
    [390, 1, 12, 1],
    [405, 0, 0],
  ]) {
    await gaa(t);
    await klik('gruppe' + h);
    await by(x);
    if (t === 160) await foto('Fire-riger');
    if (t === 390) await foto('Krav-paa-kronen');
    await klik(ordre ? 'soldat' : 'fremad');
  }
  await gaa(420);
  assert.deepEqual((await laes()).land.varsel, [0, 421]);
  await gaa(421);
  const v = await laes();
  assert.deepEqual(v.vinder, [0]);
  await foto('Kronen');
  await klik('luk');
  await p.clock.fastForward(1000);
  assert.deepEqual(v, await laes());
  console.log('Roskilde · to hære, gem og indlæs, 4 nøglebyer, sejr ved', v.tid);
  await p.close();
}
async function forsvar(b) {
  await aabn(b, 844, 390, true);
  await klik('kyster');
  await klik('truet');
  await klik('projekt3');
  await klik('saelg');
  await klik('eskorte');
  await gaa(24);
  await klik('saelg');
  await gaa(45);
  await klik('projekt1');
  await gaa(80);
  for (let i = 0; i < 2; i++) {
    await klik('mobil');
    await klik('enbonde');
  }
  assert.equal((await laes()).gaarde, 2);
  await gaa(90);
  assert.equal((await laes()).mig.havn.skjul, 0);
  for (let i = 0; i < 2; i++) {
    await klik('mobil');
    await vaelg('#indhold [data-spil=hjem]');
  }
  assert.equal((await laes()).gaarde, 4);
  await gaa(120);
  await klik('samling');
  await gaa(165);
  assert.deepEqual((await laes()).vinder, [0]);
  await vaelg('#indhold [data-spil=valg]');
  await klik('riger');
  await klik('hersker0');
  await klik('viden');
  await klik('gren1');
  await gaa(1800);
  const resultat = await laes();
  assert.equal(resultat.vinder.length, 1);
  assert.notEqual(resultat.vinder[0], 0);
  assert.equal(await p.textContent('#modalnavn'), 'Nederlag');
  await foto('Nederlag');
  console.log(
    'Telefon · indkaldelse, forsvar, hjemsendelse, sejr ved 165 og tab af kronen ved',
    resultat.tid,
  );
  await p.close();
}
async function filtest(b) {
  await aabn(b, 1280, 720);
  await klik('kyster');
  await klik('truet');
  await klik('projekt0');
  await klik('saelg');
  await gaa(9);
  const foer = await laes();
  await klik('menu');
  await klik('gem');
  await klik('menu');
  const hent = p.waitForEvent('download');
  await klik('download');
  const sti = await (await hent).path();
  const data = fs.readFileSync(sti);
  assert.equal(JSON.parse(data).tid, 9);
  await p.reload();
  await p.click('#andre86');
  await klik('fortsaetgemt');
  assert.deepEqual(await laes(), foer);
  await klik('fortsaet');
  await gaa(14);
  const bevaret = await laes();
  async function aabnFil(buffer) {
    await klik('menu');
    const vaelger = p.waitForEvent('filechooser');
    await vaelg('#indhold [data-spil=fil]');
    await (await vaelger).setFiles({ name: 'kamp.json', mimeType: 'application/json', buffer });
  }
  await aabnFil(Buffer.from('{"version":"gammel"}'));
  await p.waitForSelector('#modal[open]');
  assert.match(await p.textContent('#modalnavn'), /Kunne ikke/);
  assert.deepEqual(await laes(), bevaret);
  await klik('luk');
  await aabnFil(data);
  await p.waitForSelector('#fortsaet');
  assert.deepEqual(await laes(), foer);
  await klik('fortsaet');
  await gaa(12);
  assert.equal((await laes()).mig.havn.solgt, 1);
  console.log('Genåbning, filoverførsel, ugyldig fil og enkelt levering bestod.');
  await p.close();
}
async function telefon(b) {
  await aabn(b, 390, 844, true);
  assert.ok(await p.isVisible('#vend'));
  await bred(844, 390);
  await p.click('#andre86');
  await klik('kyster');
  await klik('truet');
  for (const [w, h] of [
    [568, 320],
    [667, 375],
    [844, 390],
  ])
    await bred(w, h);
  await klik('projekt0');
  await klik('saelg');
  await gaa(10);
  await foto('Viden-telefon');
  const tid = (await laes()).tid;
  await bred(390, 844);
  await p.clock.fastForward(3500);
  assert.equal((await laes()).tid, tid);
  await bred(844, 390);
  await gaa(80);
  assert.ok((await laes()).mig.alarm);
  await gaa(200);
  assert.deepEqual((await laes()).vinder, [1]);
  await vaelg('#indhold [data-spil=valg]');
  await klik('riger');
  await klik('hersker0');
  for (const [w, h] of [
    [568, 320],
    [667, 375],
    [844, 390],
  ])
    await bred(w, h);
  await klik('gruppe2');
  await by(2);
  await klik('fremad');
  await gaa(5);
  assert.equal((await laes()).land.by[2].ejer, 4);
  await foto('Riger-telefon');
  await gaa(25);
  const d = await laes();
  assert.ok(d.land.by[2].t < d.tid);
  assert.equal(d.land.by[2].vagt, undefined);
  await p.close();
  console.log('Telefon · berøring, rotation, bavner, nederlag, spejder og gammel observation bestod.');
}
(async () => {
  const b = await browsere[motor].launch({ executablePath: process.env.BROWSER_BIN });
  try {
    console.log(motor, b.version());
    for (const navn of (
      process.env.BANER ||
      (motor === 'chromium' ? 'fred truet krone telefon fil forsvar' : 'fred truet krone telefon')
    ).split(' ')) {
      if (navn === 'fil') await filtest(b);
      else if (navn === 'forsvar') await forsvar(b);
      else if (navn === 'krone') await kronen(b);
      else if (navn === 'telefon') await telefon(b);
      else await kyst(b, navn === 'truet' ? 1 : 0);
    }
    assert.deepEqual(fejl, []);
  } catch (e) {
    if (p && !p.isClosed()) {
      console.log(
        await p.evaluate(() => [
          el('signal').textContent,
          el('modalnavn').textContent,
          dyst?.tid,
          el('fremad').textContent,
        ]),
      );
      await foto('Fejl');
    }
    throw e;
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
