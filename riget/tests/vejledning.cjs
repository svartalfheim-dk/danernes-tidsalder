// Afprøv betjening og rigtige lydkilder i den pakkede klient uden net.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const motor = process.env.BROWSER || 'chromium';
const url = pathToFileURL(path.resolve(process.argv[2] || 'riget/dist/Danernes-Tidsalder.html')).href;
const ark = require('../vejledning/klip.json');
const lyd = Object.fromEntries([...Object.keys(ark.klip), 'raad', 'horn'].map((id) => {
  const mappe = id in ark.klip ? 'vejledning' : 'lyd';
  return [id, fs.readFileSync(path.join(__dirname, '..', mappe, 'klip', id + '.mp3'), 'base64')];
}));

async function proeve(b) {
  const viewport = { width: Number(process.env.BREDDE || 568), height: Number(process.env.HOEJDE || 320) };
  const p = await b.newPage({ viewport, hasTouch: true });
  const fejl = [];
  p.on('pageerror', (e) => fejl.push(e.message));
  await p.route(/^https?:/, (r) => { fejl.push(r.request().url()); return r.abort(); });
  await p.clock.install({ time: new Date('2026-01-03T02:00:00Z') });
  await p.clock.pauseAt(new Date('2026-01-03T02:00:02Z'));
  await p.addInitScript((data) => {
    window.log = [];
    const lyd = Object.entries(data).map(([id, fil]) => [id, atob(fil)]);
    const navne = new WeakMap(), aktive = new Set();
    const decode = AudioContext.prototype.decodeAudioData;
    AudioContext.prototype.decodeAudioData = function (data, ...args) {
      const bytes = new Uint8Array(data);
      const id = lyd.find(([, s]) => s.length === bytes.length && bytes.every((v, i) => v === s.charCodeAt(i)))?.[0];
      if (id && id === window.beskadiget) return Promise.reject(new Error('Beskadiget replik'));
      const resultat = decode.call(this, data, ...args);
      if (id) resultat.then((b) => navne.set(b, id));
      if (id && id === window.sen)
        return new Promise((ok) => { window.frigiv = () => ok(resultat); });
      return resultat;
    };
    const proto = AudioBufferSourceNode.prototype, start = proto.start, stop = proto.stop;
    proto.start = function (...args) {
      const id = navne.get(this.buffer);
      if (id) {
        if (id !== 'horn' && aktive.size) throw new Error('To beskeder på samme tid · ' + id);
        if (id !== 'horn') aktive.add(this);
        this.addEventListener('ended', () => aktive.delete(this));
        log.push(id);
      }
      return start.apply(this, args);
    };
    proto.stop = function (...args) {
      aktive.delete(this);
      return stop.apply(this, args);
    };
    window.taler = () => aktive.size;
  }, lyd);
  await p.goto(url);
  await p.waitForSelector('#laer86');
  const ramme = () => p.clock.fastForward(30);
  const frem = async (n) => { for (let i = 0; i < n; i++) await p.clock.fastForward(1000); };
  const log = () => p.evaluate(() => window.log.slice());
  let forventet = [];
  const hoer = async (...ids) => {
    forventet.push(...ids);
    for (let i = 0; i < 160 && (await log()).length < forventet.length; i++) {
      await p.waitForTimeout(45);
      await ramme();
    }
    assert.deepEqual(await log(), forventet);
    const knap = await p.locator('#gentag').boundingBox();
    assert.ok(knap && knap.width >= 44 && knap.height >= 44, 'Hør igen skal være synlig');
    assert.ok(await p.locator('#gentag').evaluate((b) => {
      const { x, y, width, height } = b.getBoundingClientRect();
      return b.contains(document.elementFromPoint(x + width / 2, y + height / 2));
    }), 'En anden knap må ikke dække Hør igen');
  };
  const tryk = async (s, id) => {
    await p.tap(s, { timeout: 5000 });
    await ramme();
    if (id) await hoer(id);
  };
  const svar = (t, id) => tryk('#indhold button:has-text("' + t + '")', id);
  const omvej = process.env.OMVEJ === '1';
  const billede = async (navn) => {
    if (process.env.BILLEDER) await p.screenshot({path: path.join(process.env.BILLEDER, motor + '-tale-' + navn + '.png')});
  };
  const stille = async () => {
    await ramme();
    assert.deepEqual(await log(), forventet);
    assert.equal(await p.evaluate(() => taler()), 0);
  };
  await tryk('#laer86');
  await billede('valg');
  await tryk('#taltHjaelp');
  await tryk('#oev1');
  await frem(1);
  await stille();
  assert.match(await p.innerText('#raad86'), /Åbn landsby/);
  await tryk('#slut86');
  assert.equal(await p.getAttribute('#taltHjaelp','aria-pressed'),'false');
  await tryk('#taltHjaelp');
  await tryk('#indstil86');
  await p.locator('[data-lyd=tale]').fill('0');
  await svar('Tilbage');
  await tryk('#oev1');
  await stille();
  assert.ok(await p.isHidden('#gentag'));
  await tryk('#slut86');
  await tryk('#indstil86');
  await p.locator('[data-lyd=tale]').fill('80');
  await svar('Tilbage');
  // En forkert eller sen afkodning må hverken afbryde handlingen eller
  // overtage næste trin. Genstart må bruge den færdige replik.
  await p.evaluate(() => { window.sen = 'landsby'; window.beskadiget = 'hug'; });
  await tryk('#oev1');
  assert.equal(await p.evaluate(() => typeof window.frigiv), 'function');
  await tryk('#landsby7');
  await p.evaluate(() => window.frigiv());
  await frem(1);
  await stille();
  assert.ok(await p.isHidden('#gentag'));
  assert.match(await p.innerText('#raad86'), /Hug træ/);
  await tryk('[data-vad=skov]', 'henter');
  await tryk('#slut86');
  await stille();
  await tryk('#oev1', 'landsby');
  await tryk('#slut86');
  await stille();
  await p.reload();
  await p.waitForSelector('#laer86');
  forventet = [];
  await tryk('#laer86');
  assert.equal(await p.getAttribute('#taltHjaelp', 'aria-pressed'), 'true');
  await tryk('#oev1','landsby');
  await tryk('#gentag','landsby');
  await tryk('#landsby7','hug');
  if (omvej) {
    await tryk('[data-vad=folk]');
    await tryk('#indhold button:has-text("Langhus")', 'ledig');
    await tryk('[data-vad=ledig]', 'hug');
    await tryk('[data-vad=skov]', 'henter');
    await tryk('[data-vad=stop]', 'igen');
    await tryk('[data-vad=folk]', 'find');
    await tryk('[data-vad=find-6]', 'folk');
    await tryk('[data-vad=folk]', 'find');
    await tryk('#indhold button.tip86', 'igen');
  }
  await tryk('[data-vad=skov]','henter');
  await frem(8);
  assert.deepEqual(await log(), forventet);
  await frem(1);
  await hoer('leveret');
  await billede('trae');
  await svar('Næste øvelse','vagt');
  await billede('vagt');
  await tryk('#hus87','hverv');
  await billede('hverv');
  await tryk('[data-vad=okse]','traener');
  await frem(10);
  await hoer('nyplan');
  await billede('halvvejs');
  await svar('Prøv med pause','vagtplan');
  if (omvej) {
    await tryk('#ur6 [data-vad=pause]', 'vagtfoer');
    await tryk('#fort6', 'vagtplan');
  }
  await tryk('#hus87','pause');
  await billede('pause');
  await tryk('#ur6 [data-vad=pause]','plan');
  await tryk('[data-vad=okse]','betal');
  await frem(3);
  assert.deepEqual(await log(), forventet);
  await tryk('#slet87','omvalg');
  await tryk('[data-vad=okse]','betal');
  await tryk('#fort6','traener');
  await frem(10);
  await hoer('klar');
  await svar('Næste øvelse');
  await frem(2);
  await hoer('horn','raad');
  assert.match(await p.innerText('#raad86'), /Vis Kolding/);
  await hoer('vis');
  await billede('varsel');
  if (omvej) {
    await svar('Bliv på kortet', 'by');
    await tryk('[data-fyn=by4]', 'flyt');
  } else await svar('Vis Kolding','flyt');
  await tryk('#angrib7','march');
  await svar('Fortryd','flyt');
  await tryk('#angrib7','march');
  await svar('Marchér','vej');
  let rejse = 0;
  while (rejse < 18 && !(await p.innerText('#raad86')).includes('fremme')) {
    await frem(1);
    rejse++;
  }
  assert.ok(rejse < 18, 'Hæren skal være i Kolding før fjenden');
  await hoer('fremme');
  await frem(18 - rejse);
  await hoer('forsvar');
  await billede('forsvar');
  await svar('Før forsvaret','torv');
  if (omvej) {
    const hus = await p.evaluate(() => {
      const { x, y } = el('flade6').getBoundingClientRect();
      const [u, v] = vad6.punkt(vad6.data.huse.find((a) => a.slags === 'langhus').p);
      return [x + u, y + v - 12];
    });
    await p.touchscreen.tap(...hus);
    await ramme();
    await hoer('haer');
    await tryk('[data-vad=haer]', 'torv');
  }
  await tryk('[data-vad=beskyt]','hold');
  if (omvej) assert.deepEqual(new Set(forventet), new Set(Object.keys(lyd)));
  await tryk('#slut86');
  await stille();
  await tryk('#hjem86');
  await tryk('#rivalspil');
  await frem(2);
  await stille();
  assert.deepEqual(fejl, []);
  console.log(motor, b.version(), 'Stemmer i rækkefølge, gentagelse, fortrydelse, talt hjælp fra og frit spil', forventet.join(' '));
}
(async () => {
  const b = await require('playwright-core')[motor].launch({ executablePath: process.env.BROWSER_BIN });
  try { await proeve(b); } finally { await b.close(); }
})().catch((e) => { console.error(e); process.exitCode = 1; });
