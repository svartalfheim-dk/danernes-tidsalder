// M7. Kun spillets synlige betjening og browserens ur. Aflæs den offentlige visning.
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
  await vad('menu');
  await fyn('download');
  const buffer = fs.readFileSync(await (await hent).path());
  if (process.env.GEM) fs.writeFileSync(process.env.GEM.replace('Felttog', navn), buffer);
  return buffer;
}
async function kampagne(b, w, h) {
  await aabn(b, w, h, w <= 1024);
  await klik('fynspil');
  await p.clock.fastForward(24);
  await foto('Danmark-' + w);
  for (const [by, tid, slag, slut] of [
    [7, 0, 36, 103],
    [8, 103, 135, 204],
    [9, 204, 236, 303],
  ]) {
    const start = await kort();
    await klik('landsby7');
    await valg(13);
    await vad('okse');
    await vad('okse');
    assert.equal((await laes()).lager[1], start.rige.lager[1] - 12);
    if (by === 7) {
      await klik('trussel6');
      const foer = await kort();
      await afgang(by);
      assert.match(await p.textContent('#signal'), /Vent på byggeri/);
      assert.deepEqual(await kort(), foer);
      await klik('landsby7');
      await foto('Landsby-' + w);
    }
    await gaa(tid + 20);
    await klik('trussel6');
    const klar = await kort();
    assert.equal(klar.v.haer.length, start.v.haer.length + 2);
    await afgang(by);
    if (by === 7) {
      await gaa(33);
      const skibe = await kort();
      assert.ok(skibe.rige.tur);
      await klik('menu');
      await fyn('gem');
      await gaa(34);
      await klik('menu');
      await fyn('hent');
      assert.deepEqual(await kort(), skibe);
      await klik('fortsaet');
    }
    assert.deepEqual(await gaa(slag), { fase: 'slag', tid: slag });
    await knap('Før hæren');
    const ankomst = await laes();
    assert.equal(ankomst.lager[1], klar.rige.lager[1] - 4);
    assert.equal(ankomst.lager[0], klar.rige.lager[0] - (by === 7 ? 10 : 0));
    assert.equal(ankomst.folk.filter((a) => a.proviant).length, 1);
    if (by === 9) await kopi('Nyborg');
    await vad('torv');
    assert.deepEqual((await laes()).lager, ankomst.lager);
    if (by === 7) {
      await gaa(50);
      const bro = await laes();
      await foto('Overfart-' + w);
      await vaelg('#ur6 [data-vad=pause]');
      await p.clock.fastForward(2000);
      assert.deepEqual(await laes(), bro);
      await vad('menu');
      await fyn('gem');
      const buffer = await kopi('Felttog');
      await klik('fort6');
      await gaa(55);
      const videre = await laes();
      await vad('menu');
      await fyn('hent');
      assert.deepEqual(await laes(), bro);
      if (buffer) {
        await vad('menu');
        await fil({
          name: 'forkert.json',
          mimeType: 'application/json',
          buffer: Buffer.from(buffer.toString().replace('M7-2', 'M7-0')),
        });
        await p.waitForSelector('#modal[open]');
        assert.match(await p.innerText('#modalnavn'), /Kunne ikke/);
        await klik('luk');
        assert.deepEqual(await laes(), bro);
        await klik('fort6');
        await gaa(55);
        assert.deepEqual(await laes(), videre);
        await vad('menu');
        await fil({ name: 'Fyn.json', mimeType: 'application/json', buffer });
        await p.waitForSelector('#fort6');
        assert.deepEqual(await laes(), bro);
      }
      await klik('fort6');
      await gaa(55);
      assert.deepEqual(await laes(), videre);
      await drej(w, h);
    }
    await gaa(slag + 24);
    await foto('Kamp-' + by + '-' + w);
    await gaa(slut - 1);
    assert.equal((await laes()).ur, 44);
    assert.equal((await kort()).rige.by[by].egen, false);
    await gaa(slut);
    const klarTilNæste = await kort(),
      { v, rige } = klarTilNæste;
    assert.equal(rige.sted, by);
    assert.equal(rige.by[by].egen, true);
    assert.equal(v.fyn, by - 6);
    assert.equal(v.rapport.ur, 45);
    await foto('Udfald-' + by + '-' + w);
    await p.clock.fastForward(2000);
    assert.deepEqual(await kort(), klarTilNæste);
    if (by === 7) {
      await fyn('gem');
      await klik('menu');
      await fyn('hent');
      assert.deepEqual(await kort(), klarTilNæste);
    }
    if (by !== 9) await fyn('fortsaet');
    else {
      assert.equal(v.slut, 'Fyn er dit');
      assert.equal(v.haer.length, 7);
      assert.deepEqual(rige.lager.slice(0, 3), [14, 0, 8]);
      assert.equal(rige.sult, true);
      assert.equal(rige.tab, 3);
      assert.equal(rige.sejr, true);
      await fyn('ud');
      assert.ok(await p.isVisible('#fynspil'));
    }
  }
  console.log(
    w,
    h,
    'afvist afgang, gemt under sejlads, i kamp og efter sejr, byer 103, 204, 303, 7 overlevende',
  );
  await p.close();
}
async function tilbage(b, w, h) {
  await aabn(b, w, h, w <= 1024);
  await klik('fynspil');
  await fyn('by9');
  await afgang(7);
  await gaa(6);
  await knap('Før hæren');
  const foer = await laes();
  assert.equal(foer.m7.maal, 'Middelfart');
  assert.deepEqual(foer.lager, [36, 44, 8]);
  await vad('torv');
  await gaa(31);
  const d = await laes();
  assert.ok(d.vaern !== null && d.vaern < 12);
  await vad('menu');
  await fyn('tilbagetog');
  await knap('Træk hjem');
  const { v, rige } = await kort();
  assert.ok(!rige.by[7].egen);
  assert.equal(rige.sted, 5);
  assert.equal(rige.by[5].baade, 3);
  assert.equal(rige.by[7].vaern, d.vaern);
  assert.deepEqual(rige.lager.slice(0, 3), d.lager);
  assert.equal(v.fyn, 0);
  assert.equal(v.rapport.vundet, false);
  await foto('Retur-' + w);
  await fyn('fortsaet');
  await afgang(7);
  await gaa(37);
  await knap('Før hæren');
  assert.equal((await laes()).lager[1], d.lager[1] - 4);
  await vad('gaa');
  await peg(3, 14);
  assert.equal((await laes()).folk.filter((a) => a.job === 'gaa').length, v.haer.length);
  const s = await gaa(640);
  const tab = await kort();
  assert.equal(tab.v.slut, 'Langhuset faldt');
  assert.equal(tab.v.fyn, 0);
  assert.equal(tab.rige.sejr, false);
  assert.ok(!tab.rige.by[7].egen);
  await foto('Tab-' + w);
  console.log(w, h, 'første fremmede by, tilbagetog, bevaret skade, nyt angreb, tab ved', s.tid);
  await p.close();
}
async function byggeri(b) {
  await aabn(b, 568, 320, true);
  await klik('fynspil');
  await foto('Danmark-568');
  await klik('landsby7');
  await valg(5);
  await byg('taarn', 13, 4);
  await klik('trussel6');
  await gaa(25);
  await klik('landsby7');
  const taarn = (await laes()).huse.find((h) => h.slags === 'taarn');
  assert.ok(taarn);
  assert.equal(taarn.rest, 0);
  await valg(taarn.id);
  await vad('bemand');
  await gaa(37);
  assert.ok((await laes()).folk.some((a) => a.job === 'vagt'));
  await foto('Taarn-568');
  await klik('trussel6');
  assert.equal((await kort()).v.haer.length, 3);
  console.log('568 320 byggeri på tværs af kort og landsby, tårnvagt udgår af felthæren');
  await p.close();
}
(async () => {
  const b = await browsere[motor].launch({ executablePath: process.env.BROWSER_BIN });
  try {
    console.log(motor, b.version());
    await byggeri(b);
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
    await foto('Fejl7');
    throw e;
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
