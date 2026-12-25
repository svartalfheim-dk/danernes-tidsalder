// M5. Alle ordrer gives med de samme knapper som under spil. Ingen ændring af gemte tilstande.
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
    // Browserens asynkrone dialog-close kan nulstille starttiden på den første billedramme.
    if (await p.evaluate((t) => r.tid === t && !modal.open && !pause && aktiv, f[0]))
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
  await p.click('#andre86');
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

async function spil(b, i, w, h) {
  await aabn(b, w, h, w <= 1024);
  if (w === 1440) await foto('Spilvalg');
  await klik('kronespil');
  if (w === 1440) await foto('Herskere');
  await klik('k-hersker-' + i);
  assert.equal((await laes()).bane, 3);
  await bred(w, h);
}
async function raad(n) {
  if (!(await p.isVisible('#raadsal5'))) await klik('tingknap');
  await klik('k-' + n);
  const d = await p.evaluate(() => el('raadsal5').scrollWidth - el('raadsal5').clientWidth);
  assert.ok(d < 2, 'Rådet er for bredt på side ' + n);
}
async function giv(n, x) {
  await klik('k-' + n + '-' + x);
  assert.equal(
    await p.locator('#raadsvar').getAttribute('class'),
    '',
    n + ' ' + x + ' · ' + (await p.textContent('#raadsvar')),
  );
}
async function luk() {
  await klik('raadluk');
}
async function vind(t, grund) {
  await gaa(t - 1);
  assert.deepEqual((await laes()).vinder, []);
  await gaa(t);
  const slut = await laes();
  assert.deepEqual(slut.vinder, [0]);
  assert.equal(slut.tid, t);
  assert.ok(slut.grund.startsWith(grund), slut.grund);
  assert.equal(await p.textContent('#modalnavn'), 'Sejr');
  if (grund !== 'Fire') assert.notEqual(slut.land.by[14]?.ejer, 0);
  await foto(grund + '-sejr');
  console.log('Sejr', slut.profiler[0], slut.grund, t);
  await klik('luk');
  await p.clock.fastForward(1100);
  assert.deepEqual(await laes(), slut);
  await p.close();
}
async function gemt(t, navn) {
  const k = await laes();
  assert.equal(k.tid, t);
  await klik('menu');
  await klik('gem');
  if (motor === 'chromium' && process.env.GEM) {
    fs.mkdirSync(process.env.GEM, { recursive: true });
    const event = p.waitForEvent('download');
    await klik('menu');
    await klik('download');
    await (await event).saveAs(path.join(process.env.GEM, navn + '.json'));
  }
  await gaa(t + 4);
  const efter = await laes();
  await klik('menu');
  await klik('hent');
  assert.deepEqual((await laes()).ting, k.ting);
  await klik('fortsaet');
  await gaa(t + 4);
  assert.deepEqual((await laes()).ting, efter.ting);
}
async function ud(b, fejltest = false) {
  await spil(b, 2, fejltest ? 1280 : 1440, fejltest ? 720 : 900);
  await raad(3);
  await giv('aftal', 1);
  await raad(1);
  await klik('k-pant-0');
  assert.match(await p.textContent('#raadsvar'), /tre ruter/);
  await giv('fiskeri', 13);
  await giv('eksport', 0);
  await giv('eksport', 2);
  await luk();
  await gaa(6);
  await foto('Handelsflaaden');
  await gaa(38);
  await raad(1);
  await giv('eksport', 1);
  await luk();
  await gaa(48);
  await raad(1);
  await giv('pant', 0);
  assert.deepEqual((await laes()).ting.handel.nye, [false, false, false]);
  await luk();
  await gaa(50);
  await raad(1);
  await giv('patrulje', 0);
  await luk();
  await gaa(58);
  await raad(1);
  await giv('eksport', 1);
  await luk();
  await gaa(63);
  if (!fejltest) await gemt(63, 'M5-Handel');
  await gaa(78);
  await raad(1);
  await giv('eksport', 0);
  await luk();
  await gaa(98);
  if (fejltest) {
    await gaa(138);
    let k = await laes();
    assert.equal(k.mig.afbrudt, 1);
    assert.equal(k.ting.handel.frist, null);
    assert.deepEqual(k.ting.handel.nye, [true, true, false]);
    await gaa(800);
    k = await laes();
    assert.ok(k.vinder.length && !k.vinder.includes(0));
    assert.equal(await p.textContent('#modalnavn'), 'Nederlag');
    console.log('To ruter, mistet pant, nederlag ved', k.tid);
    await foto('Nederlag');
    await p.close();
    return;
  }
  await raad(1);
  await giv('eksport', 2);
  await foto('Tre-ruter');
  await luk();
  await gaa(110);
  assert.deepEqual((await laes()).ting.handel.nye, [true, true, true]);
  await foto('To-krav');
  await vind(138, 'Handel');
}
async function valg(b) {
  await spil(b, 3, 1024, 768);
  await raad(3);
  for (let i = 1; i <= 3; i++) await giv('aftal', i);
  await raad(2);
  await giv('opgave', 0);
  await giv('opgave', 2);
  await luk();
  await gaa(6);
  await foto('Hjaelp');
  await gaa(24);
  await raad(2);
  await giv('opgave', 4);
  await luk();
  await gaa(36);
  await raad(2);
  await giv('valg', 0);
  assert.equal((await laes()).ting.stemmer, 3);
  await foto('Kongevalg');
  await luk();
  await gaa(70);
  await gemt(70, 'M5-Valg');
  await raad(3);
  await foto('Freden');
  await luk();
  await vind(126, 'Kongevalg');
}
async function by(x) {
  await klik('byliste');
  await vaelg('#indhold .liste button:nth-child(' + (x + 1) + ')');
}
async function torve(b) {
  await spil(b, 3, 844, 390);
  await klik('trae');
  await klik('viden');
  await klik('gren1');
  await klik('soldat');
  await klik('gruppe1');
  await klik('soldat');
  for (const [t, h, x, angrib] of [
    [10, 0],
    [20, 0],
    [30, 0, 13, true],
    [40, 1],
    [50, 1],
    [60, 1, 12, true],
    [90, 0, 13, true],
    [90, 1, 8, true],
    [150, 0],
    [160, 0, 14, true],
    [180, 1, 8, true],
    [270, 0, 11],
    [270, 1, 8, true],
    [330, 0, 11],
    [360, 0, 11],
    [390, 0, 11],
    [400, 0, 0, true],
  ]) {
    await gaa(t);
    await klik('gruppe' + h);
    if (x != null) await by(x);
    if (t === 180) await foto('To-haere');
    await klik(angrib ? 'fremad' : 'soldat');
    if (t === 330) await gemt(330, 'M5-Haere');
  }
  await foto('Kronen-telefon');
  await vind(422, 'Fire');
}
async function modsvar(b) {
  for (const gribInd of [false, true]) {
    await spil(b, 0, 1280, 720);
    await klik('trae');
    await gaa(70);
    await vaelg('#frister5 button:first-child');
    assert.match(await p.textContent('#raadsal5 .krav5'), /Korsør/);
    if (gribInd) await giv('patrulje', 1);
    await luk();
    if (gribInd) {
      for (const t of [89, 108, 127]) {
        await gaa(t);
        await raad(1);
        await giv('patrulje', 1);
        await luk();
      }
    }
    await gaa(149);
    const krav = (await laes()).ting.frister;
    assert.equal(krav.length, 2);
    assert.equal(krav[0].d, 150);
    assert.deepEqual(krav[0].nye, [true, !gribInd, true]);
    if (gribInd) {
      await raad(0);
      assert.match(await p.textContent('#raadsal5 .krav5'), /Korsør/);
      await foto('Modspil');
      await luk();
    }
    await gaa(150);
    const k = await laes();
    assert.deepEqual(k.vinder, gribInd ? [] : [2]);
    assert.deepEqual(k.ting.frister, [krav[1]]);
    await p.close();
  }
  console.log('Absalon vandt ved 150. Med blokade ved Korsør udløb hans krav, og valget fortsatte.');
}
async function fest(b) {
  await spil(b, 2, 1280, 720);
  await raad(3);
  for (let i = 1; i <= 3; i++) await giv('aftal', i);
  await raad(2);
  await giv('opgave', 0);
  await giv('opgave', 2);
  await raad(4);
  await giv('hoej', 13);
  await raad(1);
  await giv('eksport', 2);
  await luk();
  await klik('viden');
  await klik('gren3');
  await gaa(45);
  await klik('viden');
  await klik('gren1');
  await gaa(120);
  await raad(4);
  await giv('normal', 13);
  await luk();
  await klik('viden');
  await klik('raadknap');
  await gaa(165);
  assert.equal((await laes()).mig.skole.alder, 2);
  await raad(4);
  await giv('bryggeri', 13);
  await luk();
  await gaa(175);
  await raad(4);
  await giv('bryg', 13);
  await luk();
  await gaa(195);
  await raad(4);
  assert.equal((await laes()).mig.lager[5], 1);
  await giv('fest', 13);
  await foto('Byfest');
  const k = await laes();
  assert.equal(k.mig.lager[5], 0);
  assert.equal(k.ting.byer[0].moral, 6);
  assert.equal(k.ting.byer[0].by.uro, 2);
  console.log('Søkort, Ledingsliste, første aldersskift, bryggeri og byfest ved', k.tid);
  await p.close();
}
async function telefon(b) {
  await spil(b, 0, 844, 390);
  await raad(4);
  await giv('hoej', 3);
  await luk();
  await gaa(15);
  for (const w of [
    [568, 320],
    [667, 375],
    [844, 390],
  ]) {
    await bred(...w);
    for (let i = 0; i < 6; i++) await raad(i);
    if (w[0] === 844) {
      await raad(1);
      await foto('Handel-telefon');
    }
    await bred(390, 844);
    await p.clock.fastForward(3000);
    assert.equal((await laes()).tid, 15);
    await bred(...w);
    await luk();
  }
  await gaa(120);
  let k = await laes();
  assert.equal(k.ting.byer.find((i) => i.x === 3).by.varsel, 150);
  await raad(4);
  await foto('Byfred-telefon');
  await giv('normal', 3);
  await luk();
  assert.equal((await laes()).ting.byer.find((i) => i.x === 3).by.varsel, 0);
  console.log('Telefon · bredformat, berøring, rotation, alle seks faner, afværget oprør.');
  await p.close();
}
(async () => {
  const b = await browsere[motor].launch({ executablePath: process.env.BROWSER_BIN });
  try {
    console.log(motor, b.version());
    const test = { handel: ud, valg, hær: torve, tab: (b) => ud(b, true), telefon, fest, modsvar };
    for (const n of (process.env.BANER || 'handel valg hær tab telefon fest modsvar').split(' ')) {
      await test[n](b);
      assert.deepEqual(fejl, []);
    }
  } catch (e) {
    if (p && !p.isClosed()) {
      console.log(
        fejl,
        await p.evaluate(() => [
          dyst?.tid,
          el('signal').textContent,
          el('modalnavn').textContent,
          dyst?.mig.bud.slice(0, 3),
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
