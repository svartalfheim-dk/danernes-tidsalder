// Kør mod den udleverede fil. Optæl rigtige Web Audio-kilder og tegnede pile.
// Vi bruger kun klientens ur og offentlige udsnit til at drive kampene.
const assert = require('node:assert/strict'),
  fs = require('node:fs'),
  path = require('node:path');
const { pathToFileURL } = require('node:url');
const motor = process.env.BROWSER || 'chromium';
const url = pathToFileURL(path.resolve(process.argv[2] || 'riget/dist/Danernes-Tidsalder.html')).href;
const minut = fs.readFileSync(path.join(__dirname, 'M8-minut.json'), 'utf8');
const pil = fs.readFileSync(path.join(__dirname, 'M8-pil.json'), 'utf8');
const start = JSON.parse(pil);
start.tid = 162;
start.ordrer.pop();
const fejl = [];
async function proeve(b, w, h) {
  const touch = w < 1200;
  const p = await b.newPage({
    viewport: { width: w, height: h },
    hasTouch: touch,
    reducedMotion: 'no-preference',
  });
  p.on('pageerror', (e) => fejl.push(e.message));
  await p.route(/^https?:/, (o) => {
    fejl.push(o.request().url());
    o.abort();
  });
  p.setDefaultTimeout(7500);
  const klik = async (s) => (touch ? p.tap(s) : p.click(s));
  const vad = (n) => klik(`[data-vad="${n}"]`);
  const fyn = (n) => klik(`[data-fyn="${n}"]`);
  const foto = async (navn) => {
    if (!process.env.BILLEDER) return;
    fs.mkdirSync(process.env.BILLEDER, { recursive: true });
    await p.screenshot({ path: path.join(process.env.BILLEDER, navn + '-' + w + '.png') });
  };
  const tilstand = () => p.evaluate(() => vad6.data);
  const aabn = (fil) => p.evaluate((f) => aabnGem(f), fil);
  const lyd = () => p.evaluate(() => window.sporet);
  await p.clock.install({ time: new Date('2026-01-02T03:04:00Z') });
  await p.clock.pauseAt(new Date('2026-01-02T03:04:05Z'));
  await p.goto(url);
  await p.waitForSelector('#rivalspil');
  const maal = () =>
    p.evaluate(() => {
      window.sporet = [];
      window.pile = 0;
      const c = el('flade6').getContext('2d'),
        streg = c.stroke.bind(c);
      c.stroke = function (...args) {
        if (Math.abs(this.lineWidth - 2.3) < 0.001 && ['#ff8964', '#fff1c0'].includes(this.strokeStyle))
          window.pile++;
        return streg(...args);
      };
      const metode = AudioBufferSourceNode.prototype.start;
      AudioBufferSourceNode.prototype.start = function (...args) {
        window.sporet.push([this.loop, Number(this.buffer.duration.toFixed(2)), this.playbackRate.value]);
        return metode.apply(this, args);
      };
      window.kilder = 0;
      const stop = AudioBufferSourceNode.prototype.stop;
      AudioBufferSourceNode.prototype.stop = function (...args) {
        window.kilder++;
        return stop.apply(this, args);
      };
    });
  const afkod = async () => {
    for (let i = 0; i < 60 && (await p.evaluate(() => liv85.klar)) !== 13; i++) await p.waitForTimeout(100);
    assert.equal(await p.evaluate(() => liv85.klar), 13, 'Alle tretten indlejrede lydklip skal afkodes');
  };
  await maal();
  await klik('#rivalspil');
  await afkod();
  await p.clock.fastForward(30);
  assert.equal((await lyd()).filter((v) => v[0]).length, 1);
  if (w === 1440) {
    const vinkler = await p.evaluate(() => {
      const c = document.createElement('canvas'),
        g = c.getContext('2d');
      c.width = c.height = 160;
      return ['bonde', 'okse', 'bue'].map((slags) => {
        const billeder = new Set();
        for (let ret = 0; ret < 8; ret++) {
          g.clearRect(0, 0, 160, 160);
          figurer85.mal(
            g,
            { slags, job: 'skov' },
            80,
            138,
            100,
            slags === 'bonde' ? 'arbejde' : 'angreb',
            3,
            ret,
          );
          billeder.add(c.toDataURL());
        }
        return billeder.size;
      });
    });
    assert.deepEqual(vinkler, [8, 8, 8]);
  }
  await klik('#landsby7');
  await vad('folk');
  await vad('find-13');
  await klik('#ur6 [data-vad=pause]');
  const foer = await tilstand();
  assert.deepEqual(foer.lager, [36, 48, 8]);
  await vad('okse');
  await p.clock.fastForward(1100);
  assert.deepEqual(await tilstand(), foer);
  assert.equal(await p.evaluate(() => plan85.antal), 1);
  assert.ok(await p.evaluate(() => window.kilder > 0));
  await vad('menu');
  await fyn('gem');
  assert.equal(
    await p.evaluate(() => JSON.parse(fyn7.gemt(true)).ordrer.filter(([, a]) => a.Felt).length),
    0,
  );
  await vad('menu');
  await klik('[data-ryd85]');
  assert.equal(await p.evaluate(() => plan85.antal), 0);
  await vad('okse');
  await klik('#fort6');
  const nu = await tilstand();
  assert.deepEqual(nu.lager, [34, 42, 8]);
  assert.equal(nu.huse.find((a) => a.id === 13).ko[0].tid, 10);
  await klik('#ur6 [data-vad=pause]');
  for (let i = 0; i < 4; i++) await vad('okse');
  assert.deepEqual(await tilstand(), nu);
  await klik('#fort6');
  const fuld = await tilstand();
  assert.deepEqual(fuld.lager, [28, 24, 8]);
  assert.equal(fuld.huse.find((a) => a.id === 13).ko.length, 4);
  assert.match(await p.innerText('#svar6'), /fire pladser i køen er optaget/i);
  await aabn(minut);
  await fyn('by4');
  await p.evaluate(() => fyn7.ordre('rejse'));
  assert.equal(await p.evaluate(() => plan85.antal), 1);
  assert.equal(await p.evaluate(() => r.tur), null);
  await fyn('by7'); // Et andet byvalg må ikke ændre en lagt plan.
  await klik('#fortsaet');
  await p.evaluate(() => fyn7.ur(1));
  assert.deepEqual(await p.evaluate(() => [r.tid, r.lager[1], r.tur.ben.til]), [60, 45, 4]);
  await aabn(minut);
  await klik('#fortsaet');
  await p.evaluate(() => fyn7.ur(1));
  assert.deepEqual(await p.evaluate(() => [r.tid, r.lager[1], r.sted]), [60, 45, 5]);

  await p.evaluate(() => {
    window.sporet = [];
    for (let i = 0; i < 21; i++) fyn7.ur(1);
  });
  assert.match(await p.innerText('#indhold'), /Fjenden nærmer sig/);
  const varsel = await lyd();
  assert.equal(varsel.filter(([, t]) => Math.abs(t - 3.55) < 0.09).length, 1);
  assert.equal(varsel.filter(([, t]) => Math.abs(t - 1.32) < 0.09).length, 1);
  await p.evaluate(() => rival8.varsel(fyn7.data.m8.trussel, false));
  assert.deepEqual(await lyd(), varsel);
  await klik('#luk');
  await klik('#menu');
  await fyn('lyd');
  assert.equal(await p.locator('#lyd85 input').count(), 4);
  const samlet = await p.evaluate(() => el('modal').scrollHeight <= el('modal').clientHeight + 1);
  assert.ok(samlet, 'Alle lydvalg skal være synlige');
  await foto('Lyd');
  await p.locator('[data-lyd=varsel]').fill('0');
  await p.evaluate(() => {
    window.sporet = [];
    el('indhold').querySelector('.svar button').click();
  });
  assert.deepEqual(await lyd(), []);
  await p.locator('[data-lyd=varsel]').fill('72');
  await klik('#luk');
  // Må kun spille årer på det åbne vand. Start i værftet med seks soldater.
  await aabn(JSON.stringify({ ...start, tid: 21, ordrer: start.ordrer.slice(0, 5) }));
  await klik('#fortsaet');
  await p.evaluate(() => {
    window.sporet = [];
    liv85.ramme();
  });
  assert.ok(await p.evaluate(() => r.byggeri.length > 0));
  assert.equal((await lyd()).filter(([loop, t]) => loop && t < 4).length, 0);
  await p.evaluate(() => {
    for (let i = 0; i < 11; i++) {
      fyn7.ur(1);
      liv85.ramme();
    }
  });
  assert.ok(await p.evaluate(() => r.tur.ben.so));
  assert.equal((await lyd()).filter(([loop, t]) => loop && t < 4).length, 1);
  await p.evaluate(() => {
    window.kilder = 0;
    for (let i = 0; i < 4; i++) {
      fyn7.ur(1);
      liv85.ramme();
    }
  });
  assert.ok(await p.evaluate(() => window.kilder >= 2));
  await klik('#luk');
  await aabn(pil);
  assert.equal((await tilstand()).tid, 179);
  assert.ok((await tilstand()).traef.some((t) => t[2]));
  await p.evaluate(() => {
    window.sporet = [];
    window.pile = 0;
  });
  await p.clock.fastForward(1450);
  await klik('#fort6');
  await p.evaluate(() => {
    for (let i = 0; i < 7; i++) vad6.ur(0.1);
  });
  assert.equal(await p.evaluate(() => window.pile), 0);
  assert.equal((await lyd()).filter(([loop]) => !loop).length, 0);
  const udenPil = await tilstand();
  await aabn(pil);
  assert.deepEqual(await tilstand(), udenPil);
  await aabn(JSON.stringify({ ...JSON.parse(pil), tid: 178 }));
  await klik('#fort6');
  await p.evaluate(() => {
    window.sporet = [];
    window.pile = 0;
    vad6.ur(1);
    vad6.ur(0.32);
    for (let i = 0; i < 7; i++) vad6.ur(0);
  });
  assert.ok((await p.evaluate(() => window.pile)) > 0);
  assert.equal((await lyd()).filter(([, t]) => Math.abs(t - 0.47) < 0.045).length, 1);
  await foto('Pil');
  const logs = [];
  for (const trin of [4, 20, 50]) {
    await aabn(JSON.stringify(start));
    await vad('beskyt');
    if (trin === 50) {
      await vad('menu');
      await fyn('lyd');
      await klik('[data-valg=ro]');
      await klik('[data-valg=til]');
      await klik('#luk');
      assert.equal(await p.evaluate(() => liv85.ro), true);
    }
    await klik('#fort6');
    logs.push(
      await p.evaluate((n) => {
        const log = [];
        window.sporet = [];
        window.pile = 0;
        for (let sek = 0; sek < 25; sek++) {
          for (let i = 0; i < n && vad6.aaben; i++) vad6.ur(1 / n);
          log.push(vad6.aaben ? vad6.data : fyn7.data.rapport);
        }
        return log;
      }, trin),
    );
    assert.equal(logs.at(-1).at(-1).tid, 187);
    if (trin === 50) {
      assert.deepEqual(await lyd(), []);
      assert.equal(await p.evaluate(() => window.pile), 0);
    } else {
      assert.ok((await p.evaluate(() => window.pile)) > 0);
      assert.equal((await lyd()).filter(([, t]) => Math.abs(t - 3.92) < 0.09).length, 1);
    }
  }
  assert.deepEqual(logs[0], logs[1]);
  assert.deepEqual(logs[0], logs[2]);
  await p.reload();
  await maal();
  await klik('#rivalspil');
  assert.equal(await p.evaluate(() => liv85.ro), true);
  await klik('#menu');
  await fyn('lyd');
  assert.equal(await p.getAttribute('[data-valg=til]', 'aria-pressed'), 'false');
  await klik('[data-valg=til]');
  await klik('[data-valg=ro]');
  await klik('#luk');
  await afkod();
  await klik('#landsby7');
  await vad('skov');
  await p.evaluate(() => {
    window.sporet = [];
    for (let i = 0; i < 8; i++) vad6.ur(1);
    vad6.ur(0.65);
  });
  const arbejde = await tilstand();
  assert.ok(arbejde.folk.some((a) => a.job === 'skov' && !a.vej.length));
  assert.ok((await lyd()).some(([, t]) => t > 0.33 && t < 0.49));
  await foto('Hug');
  await vad('stop');
  await p.evaluate(() => {
    window.sporet = [];
    for (let i = 0; i < 10; i++) vad6.ur(1);
  });
  assert.equal((await tilstand()).lager[0], arbejde.lager[0]);
  assert.equal((await lyd()).length, 0);
  await p.close();
  assert.deepEqual(fejl, []);
  console.log(
    w,
    h,
    '13 lydklip, pause og rækkefølge, mad, varsel, gammel og ny pil, afbrudt hug, indstillinger, 3 ens logforløb til 187',
  );
}
(async () => {
  const b = await require('playwright-core')[motor].launch({ executablePath: process.env.BROWSER_BIN });
  try {
    console.log(motor, b.version());
    for (const [w, h] of [
      [1440, 900],
      [1024, 768],
      [844, 390],
      [568, 320],
    ])
      await proeve(b, w, h);
  } catch (e) {
    console.log(fejl);
    const p = b.contexts().at(-1)?.pages().at(-1);
    if (p)
      console.log(
        await p.evaluate(() => [window.sporet, document.querySelector('#indhold')?.innerText.slice(0, 160)]),
      );
    throw e;
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
