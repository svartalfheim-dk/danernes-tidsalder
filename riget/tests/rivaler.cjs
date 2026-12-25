// M8. Kun spillets synlige betjening og browserens ur. Aflæs den offentlige visning.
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
  assert.deepEqual(fejl, []);
}

const vad = (n) => vaelg('[data-vad="' + n + '"]');
const valg = async (id) => {
  await vad('folk');
  await vad('find-' + id);
};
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

const fyn = (n) => vaelg('[data-fyn="' + n + '"]');
const knap = (t) => vaelg('#indhold button:has-text("' + t + '")');
const status = () =>
  p.evaluate(() =>
    vad6.aaben
      ? { fase: vad6.data.m7.maal ? 'slag' : 'landsby', tid: vad6.data.tid }
      : { fase: fyn7.data.fase, tid: r.tid },
  );
const kort = () => p.evaluate(() => ({ v: fyn7.data, rige: r }));
async function gaa(t) {
  let s = await status();
  while (s.tid < t && !['slut', 'rapport'].includes(s.fase)) {
    const lokal = s.fase !== 'kort',
      vælger = lokal ? '#ur6 [data-vad=tempo]' : '#tempo';
    for (let i = 0; i < 5 && (await p.textContent(vælger)) !== '8×'; i++) await vaelg(vælger);
    assert.equal(await p.textContent(vælger), '8×');
    const ms = Math.min(1000, (t - s.tid) * 125);
    await p.clock.fastForward(ms);
    let ny = await status();
    if (ny.tid === s.tid) {
      await p.clock.fastForward(ms);
      ny = await status();
    }
    assert.ok(ny.tid > s.tid, JSON.stringify(ny));
    s = ny;
  }
  return s;
}
async function afgang(by) {
  await klik('angrib7');
  await knap(by === 7 ? 'Sejl ud' : 'Marchér');
}
async function kopi(navn) {
  if (motor !== 'chromium' || touch) return;
  const hent = p.waitForEvent('download');
  if (await laes()) await vad('menu');
  else await klik('menu');
  await fyn('download');
  const buffer = fs.readFileSync(await (await hent).path());
  if (process.env.GEM) fs.writeFileSync(process.env.GEM.replace('Felttog', navn), buffer);
  return buffer;
}

async function start(b, w, h) {
  await aabn(b, w, h, w <= 1024);
  await klik('rivalspil');
  await p.clock.fastForward(24);
  const { v, rige } = await kort();
  assert.equal(v.m8.antal, 2);
  assert.equal(rige.sted, 5);
  assert.deepEqual(
    v.m8.ledere.map((h) => h.gaarde),
    [1, 1],
  );
}
async function traen(t) {
  const før = await kort();
  await klik('landsby7');
  await valg(13);
  await vad('okse');
  await vad('okse');
  assert.equal((await laes()).lager[1], før.rige.lager[1] - 12);
  await klik('trussel6');
  await gaa(t + 20);
  assert.equal((await kort()).v.haer.length, før.v.haer.length + 2);
}
async function forstaerkning(b) {
  await start(b, 844, 390);
  await klik('landsby7');
  await gaa(81);
  await knap('Vis Kolding');
  assert.equal((await kort()).v.m8.trussel.til, 4);
  await gaa(93);
  await afgang(4);
  await gaa(105);
  assert.equal((await kort()).rige.sted, 4);
  await klik('landsby7');
  await gaa(117);
  assert.equal(await p.textContent('#modalnavn'), 'Forsvar Kolding');
  await knap('Før forsvaret');
  assert.equal((await laes()).forsvar, true);
  await vad('beskyt');
  await p.close();
  console.log('844 390 varsel i landsbyen, flytning 93–105, kaldt til forsvar 117');
}
async function kampagne(b, w, h) {
  await start(b, w, h);
  await foto('Rivaler-' + w);
  await traen(0);
  await afgang(7);
  await gaa(36);
  await knap('Før hæren');
  await vad('torv');
  await gaa(101);
  assert.equal((await laes()).ur, 44);
  await gaa(102);
  const taget = (await kort()).v.m8;
  assert.equal(taget.antal, 3);
  assert.equal(taget.ledere[1].aktiv, false);
  await fyn('fortsaet');
  await fyn('by4');
  await afgang(7);
  await gaa(120);
  assert.equal((await kort()).rige.sted, 4);
  await gaa(126);
  await knap('Vis Kolding');
  await gaa(162);
  await knap('Før forsvaret');
  assert.equal((await laes()).forsvar, true);
  await kopi('Forsvar');
  await vad('beskyt');
  await gaa(181);
  await foto('Forsvar-' + w);
  await gaa(187);
  assert.equal((await kort()).v.rapport.udfald, 'Angrebet afværget');
  await fyn('fortsaet');
  await traen(187);
  await fyn('by3');
  await afgang(3);
  await gaa(219);
  await knap('Før hæren');
  await vad('torv');
  await gaa(287);
  assert.equal((await laes()).ur, 44);
  await gaa(288);
  const { v, rige } = await kort();
  assert.equal(v.slut, 'Lillebælt er dit');
  assert.equal(v.m8.antal, 4);
  assert.equal(v.haer.length, 4);
  assert.equal(rige.sejr, true);
  // De fire måltider koster tilsammen 18. Den gamle log betalte kun 8.
  assert.deepEqual(rige.lager.slice(0, 3), [18, 16 + 8 - 18, 8]);
  await foto('Vundet-' + w);
  await fyn('ud');
  assert.ok(await p.isVisible('#rivalspil'));
  console.log(w, h, 'Middelfart 102, forsvar af Kolding 187, Jelling og sejr 288, fire overlevende');
  await p.close();
}
async function tilbage(b, w, h) {
  await start(b, w, h);
  await gaa(40);
  assert.ok((await kort()).v.m8.ledere.every((h) => h.stue && h.gaarde >= 2));
  await vaelg('#ledere8 button');
  await foto('Raad-' + w);
  await klik('luk');
  await gaa(81);
  assert.equal(await p.textContent('#modalnavn'), 'Kolding er truet');
  assert.equal(
    await p
      .locator('#indhold p b')
      .first()
      .evaluate((e) => getComputedStyle(e).display),
    'inline',
  );
  await foto('Varsel-' + w);
  await knap('Vis Kolding');
  const a = (await kort()).v.m8.trussel;
  assert.deepEqual([a.afgang, a.folk, a.til], [105, 4, 4]);
  await kopi('Varsel');
  await fyn('by7');
  const foer = await kort();
  await afgang(7);
  assert.match(await p.textContent('#signal'), /Et angreb er varslet/);
  assert.deepEqual(await kort(), foer);
  await klik('pauseknap');
  await p.clock.fastForward(4500);
  assert.deepEqual(await kort(), foer);
  await klik('fortsaet');
  await fyn('by4');
  await gaa(111);
  assert.ok((await kort()).v.m8.trussel.tur);
  await foto('Angreb-' + w);
  await gaa(117);
  await knap('Før forsvaret');
  await gaa(161);
  const gemt = await laes();
  assert.equal(gemt.ur, 14);
  await drej(w, h);
  await foto('Torvet-' + w);
  await vad('menu');
  await fyn('gem');
  await gaa(166);
  const videre = await laes();
  await vad('menu');
  await fyn('hent');
  assert.deepEqual(await laes(), gemt);
  await klik('fort6');
  await gaa(166);
  assert.deepEqual(await laes(), videre);
  await gaa(191);
  assert.equal((await laes()).ur, 44);
  await gaa(192);
  const tab = await kort();
  assert.equal(tab.v.m8.antal, 1);
  assert.equal(tab.v.m8.ejere[4], 3);
  assert.equal(tab.rige.sted, 5);
  assert.equal(tab.v.rapport.ur, 45);
  await foto('Tab-' + w);
  await fyn('gem');
  await klik('menu');
  await fyn('hent');
  assert.deepEqual(await kort(), tab);
  await fyn('fortsaet');
  await kopi('Generobring');
  await traen(192);
  await fyn('by4');
  await afgang(4);
  await gaa(224);
  await knap('Før hæren');
  await vad('torv');
  await gaa(289);
  assert.equal((await laes()).ur, 44);
  await gaa(290);
  assert.equal((await kort()).v.m8.antal, 2);
  await klik('luk');
  await klik('menu');
  await fyn('hent');
  assert.deepEqual(await kort(), tab);
  await fyn('fortsaet');
  await gaa(221);
  await knap('Vis Fredericia');
  await gaa(260);
  assert.ok((await kort()).v.m8.trussel.byg);
  await gaa(288);
  const soe = await kort();
  assert.equal(soe.v.m8.trussel.tur.baade, 4);
  await foto('Sigrid-' + w);
  await klik('menu');
  await fyn('gem');
  await gaa(289);
  await klik('menu');
  await fyn('hent');
  assert.deepEqual(await kort(), soe);
  await klik('fortsaet');
  await gaa(291);
  await knap('Før forsvaret');
  await gaa(366);
  const { v, rige } = await kort();
  assert.equal(v.slut, 'Begge grænsebyer faldt');
  assert.equal(rige.sejr, false);
  await p.clock.fastForward(2000);
  assert.deepEqual(await kort(), { v, rige });
  console.log(
    w,
    h,
    'varsel, ulovlig ordre, gem og genoptag, Kolding tabt 192, generobret 290, søangreb og nederlag 366',
  );
  await p.close();
}
(async () => {
  const b = await browsere[motor].launch({ executablePath: process.env.BROWSER_BIN });
  try {
    console.log(motor, b.version());
    await forstaerkning(b);
    assert.deepEqual(fejl, []);
    for (const [w, h] of [
      [1440, 900],
      [1024, 768],
      [844, 390],
      [568, 320],
    ]) {
      await tilbage(b, w, h);
      await kampagne(b, w, h);
      assert.deepEqual(fejl, []);
    }
  } catch (e) {
    console.log(
      fejl,
      await p.evaluate(() => [
        r?.tid,
        fyn7.data?.fase,
        vad6.data?.tid,
        el('signal').textContent,
        el('svar6').innerText,
        el('modalnavn').innerText,
        el('felt6').innerText,
      ]),
    );
    await foto('Fejl8');
    throw e;
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
