// Opgaveprøve i den pakkede klient. Brug kun spillerens knapper, kort og
// tastatur til handlinger. Uret er styret, så ventetid kan afprøves præcist.
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const motor = process.env.BROWSER || 'chromium';
const fil = pathToFileURL(path.resolve(process.argv[2] || 'riget/dist/Danernes-Tidsalder.html')).href;
const maal = process.env.EKSTRA
  ? [
      [568, 245],
      [740, 320],
      [915, 412],
    ]
  : [
      [568, 320],
      [640, 300],
      [800, 360],
      [844, 390],
      [1024, 768],
      [1440, 900],
    ];

async function spil(b, w, h) {
  const tast = w === 1440;
  const stille = w === 640 || w === 1024;
  const fejl = [],
    vej = [],
    flader = [];
  const p = await b.newPage({
    viewport: { width: w, height: h },
    hasTouch: !tast,
    reducedMotion: stille ? 'reduce' : 'no-preference',
    isMobile: motor !== 'firefox' && !tast,
    deviceScaleFactor: w === 844 ? 2 : 1,
  });
  p.setDefaultTimeout(7500);
  p.on('pageerror', (e) => fejl.push(e.message));
  await p.route(/^https?:/, (req) => {
    fejl.push(req.request().url());
    req.abort();
  });
  await p.addInitScript(() => {
    window.miljoe = new Map();
    window.klip = [];
    // Begræns prøven til skærmarealet i tabellen. Den rigtige
    // fuldskærmsanmodning og afvisning afprøves særskilt i mobil.cjs.
    Object.defineProperty(document, 'fullscreenEnabled', { value: false });
    const proto = AudioBufferSourceNode.prototype,
      start = proto.start,
      stop = proto.stop;
    proto.start = function (...args) {
      const t = Math.round(this.buffer.duration);
      if (this.loop) miljoe.set(this, t);
      klip.push([this.loop, t]);
      return start.apply(this, args);
    };
    proto.stop = function (...args) {
      miljoe.delete(this);
      return stop.apply(this, args);
    };
  });
  const frem = async (n = 1, ms = 1000) => {
    for (let i = 0; i < n; i++) await p.clock.fastForward(ms);
  };
  const ramme = () => frem(1, 35);
  const foto = async (n) => {
    if (process.env.BILLEDER)
      await p.screenshot({
        path: path.join(process.env.BILLEDER, motor + '-' + w + '-' + n + '.png'),
        scale: 'css',
      });
  };
  // Mål før Playwright kan rulle et skjult mål ind på skærmen.
  async function fri(sel) {
    const resultat = await p.locator(sel).evaluate((e) => {
      const { x, y, width, height } = e.getBoundingClientRect();
      const punkter = [
        [width / 2, height / 2],
        [5, 5],
        [width - 5, 5],
        [5, height - 5],
        [width - 5, height - 5],
      ];
      const fri = punkter.every(([u, v]) => e.contains(document.elementFromPoint(x + u, y + v)));
      return {
        x,
        y,
        width,
        height,
        synlig: fri,
        navn: e.innerText || e.getAttribute('aria-label'),
        inde: x >= -0.1 && y >= -0.1 && x + width <= innerWidth + 0.1 && y + height <= innerHeight + 0.1,
        klar: !e.disabled && !e.closest('[inert]'),
      };
    });
    const { width, height, synlig, inde, klar } = resultat;
    assert.ok(
      inde && synlig && klar && width >= 43.99 && height >= 43.99,
      sel + ' ' + JSON.stringify(resultat),
    );
    flader.push(Math.min(width, height));
    return resultat;
  }
  async function tryk(sel, tekst) {
    const a = await fri(sel);
    if (tekst) assert.match(a.navn, tekst);
    vej.push(sel);
    if (tast) {
      const valgt = () => p.locator(sel).evaluate((e) => e === document.activeElement);
      // Gå også baglæns til fx Fortryd, som står før Fortsæt og betal.
      const baglaens = await p
        .locator(sel)
        .evaluate((e) =>
          Boolean(document.activeElement.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_PRECEDING),
        );
      for (let i = 0; i < 30 && !(await valgt()); i++) await p.keyboard.press(baglaens ? 'Shift+Tab' : 'Tab');
      assert.ok(await valgt(), 'Tastatur kan ikke nå ' + sel);
      await p.keyboard.press('Enter');
    } else await p.tap(sel);
    await ramme();
    return a;
  }
  const klik = (t) => tryk('#indhold button:has-text("' + t + '")');
  const vad = (navn, tekst) => tryk('[data-vad="' + navn + '"]', tekst);
  const lager = async (trae, mad, antal, plan = 0) => {
    const nu = await p.evaluate(() => [
      ...vad6.data.lager.slice(0, 2),
      vad6.data.folk.filter((a) => a.slags === 'okse').length,
      plan85.antal,
    ]);
    assert.deepEqual(nu, [trae, mad, antal, plan]);
    assert.equal(await p.textContent('#vare60'), String(trae));
    assert.equal(await p.textContent('#vare61'), String(mad));
  };
  const lyd = async (t) => {
    const spillet = () => p.evaluate(() => [...miljoe.values()]);
    if (!stille && t) {
      for (let i = 0; i < 65 && !(await spillet()).includes(t); i++) {
        await p.waitForTimeout(70);
        await ramme();
      }
    }
    assert.deepEqual(await spillet(), stille || !t ? [] : [t], 'Forkert miljø, forventet ' + t);
  };
  const navn = () => p.evaluate(() => (el('modal').open ? el('modalnavn').textContent : ''));
  const pause = () => tryk('#ur6 [data-vad=pause]');
  const hus = async () => {
    const punkt = await p.evaluate(() => {
      const { x, y } = el('flade6').getBoundingClientRect();
      const [u, v] = vad6.punkt(vad6.data.huse.find((a) => a.slags === 'vagtstue').p);
      return [x + u, y + v - 12];
    });
    await p.touchscreen.tap(...punkt);
    await ramme();
    assert.ok(await p.evaluate(() => vad6.vagt), 'Tryk på selve vagtstuen');
  };
  const drej = async () => {
    const foer = await p.evaluate(() => [fyn7.kopi(), plan85.antal]);
    await p.setViewportSize({ width: h, height: w });
    await ramme();
    assert.ok(await p.isVisible('#vend'));
    await frem(4);
    await lyd(0);
    await p.setViewportSize({ width: w, height: h });
    await ramme();
    assert.deepEqual(await p.evaluate(() => [fyn7.kopi(), plan85.antal]), foer);
  };
  try {
    await p.clock.install({ time: new Date('2026-01-03T02:00:00Z') });
    await p.clock.pauseAt(new Date('2026-01-03T02:00:02Z'));
    await p.goto(fil);
    await p.waitForSelector('#laer86');
    await p.evaluate(() => document.fonts.ready);
    assert.deepEqual(await p.evaluate(() => [innerWidth, innerHeight]), [w, h]);
    if (stille) {
      await tryk('#indstil86');
      await tryk('[data-valg=til]');
      await klik('Tilbage');
      await p.reload();
      await p.waitForSelector('#laer86');
      assert.deepEqual(await p.evaluate(() => [liv85.valg.til, liv85.ro]), [false, true]);
    }
    await tryk('#laer86', /Lær at spille/);
    await foto('valg');
    assert.match(await p.innerText('#oev2'), /med pause/);
    await tryk('#oev1', /Hent træ/);
    await lyd(15);
    await tryk('#landsby7', /Fredericia/);
    assert.match(await p.getAttribute('#vad6', 'aria-label'), /Fredericia/);
    await lyd(25);
    await foto('bonde');
    await vad('skov', /Hug træ/);
    await frem(4);
    await drej();
    await frem(4);
    assert.equal(await p.innerText('#vare60'), '36');
    await frem();
    assert.equal(await navn(), 'Træet er i hus');
    assert.equal(await p.innerText('#vare60'), '38');

    await klik('Næste øvelse');
    await foto('vagt');
    await lager(36, 48, 3);
    await fri('#hus87');
    if (!tast) {
      await p.touchscreen.tap(w * 0.83, h * 0.52); // fejltryk på andet terræn
      await ramme();
      assert.equal(await p.isVisible('[data-vad=okse]'), false);
      await lager(36, 48, 3);
      await foto('fejltryk');
    }
    await tryk('#hus87', /Vagtstue/);
    await foto('pris');
    const ordre = await vad('okse', /Hverv nu[\s\S]*2 træ \+ 6 mad · 10 s/);
    if (!tast) await p.touchscreen.tap(ordre.x + ordre.width / 2, ordre.y + ordre.height / 2);
    await lager(34, 42, 3);
    assert.equal(await p.evaluate(() => vad6.data.huse.find((a) => a.slags === 'vagtstue').ko.length), 1);
    await frem(9);
    assert.equal(await navn(), '');
    await lager(34, 42, 3);
    await frem();
    assert.equal(await navn(), 'En ny øksekriger');
    await lager(34, 42, 4);

    await klik('Prøv med pause');
    await lager(36, 48, 3);
    if (tast) await tryk('#hus87');
    else await hus();
    await pause();
    await lyd(0);
    await vad('okse', /Planlæg/);
    await frem(12);
    await lager(36, 48, 3, 1);
    await drej();
    await foto('plan');
    await tryk('#slet87', /Fortryd/);
    await lager(36, 48, 3);
    await vad('okse', /Planlæg/);
    await tryk('#fort6', /Fortsæt og betal/);
    await lager(34, 42, 3);
    await lyd(25);
    await frem(9);
    await foto('traening');
    assert.match(await p.innerText('#raad86'), /Klar om 1 s/);
    await lager(34, 42, 3);
    await frem();
    await lager(34, 42, 4);
    assert.equal(await navn(), 'En ny øksekriger');

    await klik('Næste øvelse');
    await frem(2);
    assert.equal(await navn(), 'Kolding er truet');
    await foto('varsel');
    await klik('Vis Kolding');
    await foto('rute');
    await tryk('#angrib7', /Flyt til Kolding/);
    await klik('Marchér');
    await frem(18);
    assert.equal(await navn(), 'Forsvar Kolding');
    await klik('Før forsvaret');
    assert.match(await p.getAttribute('#vad6', 'aria-label'), /Kolding/);
    await lyd(0);
    await vad('beskyt', /Forsvar torvet/);
    await frem(18);
    await foto('slag');
    await frem(7);
    assert.equal(await navn(), 'Kolding holder stand');
    await klik('Start felttog');

    // Overførsel til det rigtige spil. Ingen tip eller øvelsesregler.
    assert.equal(await p.isVisible('#guide86'), false);
    assert.ok(await p.isVisible('#raad7'));
    await fri('#angrib7');
    await foto('kort');
    await tryk('#landsby7', /Fredericia/);
    assert.match(await p.getAttribute('#vad6', 'aria-label'), /Fredericia/);
    await foto('landsby');
    assert.match(await p.innerText('[data-vad=vagtstue]'), /Byg vagtstue/);
    await tryk('#valg6 [data-vad=hus]', /Vagtstue/);
    await foto('fri');
    await vad('okse', /Hverv nu/);
    await lager(34, 42, 3);
    await frem(10);
    await lager(34, 42, 4);
    await pause();
    await vad('okse', /Planlæg/);
    await lager(34, 42, 4, 1);
    await foto('friplan');
    assert.match(await p.innerText('#felt6'), /1 planlagt · Intet betalt/);
    assert.doesNotMatch(await p.innerText('#felt6'), /Ledig/);
    await tryk('#slet87');
    await lager(34, 42, 4);
    await vad('okse', /Planlæg/);
    await tryk('#fort6', /Fortsæt og betal/);
    await lager(32, 36, 4);
    await frem(10);
    await lager(32, 36, 5);
    await tryk('#maal6 [data-fyn=kort]');
    await lyd(15);
    assert.equal(await p.evaluate(() => fyn7.data.haer.length), 6);
    if (stille) assert.deepEqual(await p.evaluate(() => klip), []);
    assert.deepEqual(fejl, []);
    console.log(
      w,
      h,
      tast ? 'tastatur' : 'berøring',
      stille ? 'lydløs + ro' : 'lyd og bevægelse',
      vej.length,
      'betjeninger,',
      flader.length,
      'mål, minimum',
      Math.min(...flader),
      'px, 38 træ, 2 × 34/42, Kolding, fri armé 4 → 6',
    );
  } catch (e) {
    console.error(
      w,
      h,
      vej.slice(-4),
      fejl,
      await p.evaluate(() => [el('raad86')?.textContent, el('modalnavn')?.textContent]),
    );
    await foto('afvigelse');
    throw e;
  } finally {
    await p.close();
  }
}

(async () => {
  const b = await require('playwright-core')[motor].launch({ executablePath: process.env.BROWSER_BIN });
  try {
    console.log(motor, b.version());
    for (const [w, h] of maal)
      if (!process.env.BREDDE || w === Number(process.env.BREDDE)) await spil(b, w, h);
  } finally {
    await b.close();
  }
})().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
