// Spil M8.6 uden net. Indtast gennem brugerfladen og aflæs de samme data som panelet.
const assert = require('node:assert/strict');
const fs = require('node:fs'),
  path = require('node:path');
const { pathToFileURL } = require('node:url');
const browser = process.env.BROWSER || 'chromium';
const url = pathToFileURL(path.resolve(process.argv[2] || 'riget/dist/Danernes-Tidsalder.html')).href;
const fil = (n) => fs.readFileSync(path.join(__dirname, n + '.json'), 'utf8');
const minut = fil('M8-minut'),
  arbejde = fil('M85-Arbejde');
const slot = 'danernes-tidsalder.lillebaelt.1';
const fejl = [];
async function proeve(b, w, h) {
  const touch = w < 1200;
  const p = await b.newPage({
    viewport: { width: h, height: w },
    hasTouch: touch,
    offline: browser !== 'webkit',
  });
  p.on('pageerror', (e) => fejl.push(e.message));
  p.on('request', (req) => {
    if (/^https?:/.test(req.url())) fejl.push(req.url());
  });
  await p.route(/^https?:/, (a) => a.abort());
  p.setDefaultTimeout(7500);
  await p.addInitScript(() => {
    window.tale86 = [];
    if (!window.AudioBufferSourceNode) return;
    // Genkend fortælleren på selve filen. Forskellige indlæsninger varer forskelligt.
    const tale = new WeakSet();
    const decode = AudioContext.prototype.decodeAudioData;
    AudioContext.prototype.decodeAudioData = function (data, ...args) {
      const bytes = new Uint8Array(data);
      const stemme = typeof stemme86 === 'string' && !args.length ? atob(stemme86) : '';
      const erTale = bytes.length === stemme.length && bytes.every((v, i) => v === stemme.charCodeAt(i));
      const svar = decode.call(this, data, ...args);
      if (erTale) svar.then((buffer) => tale.add(buffer), () => {});
      return svar;
    };
    const proto = AudioBufferSourceNode.prototype,
      start = proto.start,
      stop = proto.stop;
    proto.start = function (...args) {
      if (tale.has(this.buffer)) window.tale86.push(['start', args[1]]);
      return start.apply(this, args);
    };
    proto.stop = function (...args) {
      if (tale.has(this.buffer)) window.tale86.push(['slut']);
      return stop.apply(this, args);
    };
  });
  const frem = async (n = 1, ms = 1000) => {
    for (let i = 0; i < n; i++) await p.clock.fastForward(ms);
  };
  const trin = () => frem(1, 28);
  const klik = async (s) => {
    const a = p.locator(s);
    if (touch) await a.tap();
    else await a.click();
  };
  const knap = (t) => klik('#indhold button:has-text("' + t + '")');
  const vad = (n) => klik('[data-vad="' + n + '"]');
  const foto = async (n) => {
    if (!process.env.BILLEDER) return;
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(process.env.BILLEDER, n + '-' + w + '.png') });
  };
  const iSyn = async (s) => {
    const v = await p.locator(s).boundingBox();
    assert.ok(
      v && v.x >= -1 && v.y >= -1 && v.x + v.width <= w + 1 && v.y + v.height <= h + 1,
      s + ' ' + JSON.stringify(v),
    );
  };
  const vend = async (bred = true) => {
    await p.setViewportSize(bred ? { width: w, height: h } : { width: h, height: w });
    await trin();
    assert.equal(await p.isVisible('#vend'), !bred);
  };
  const landsby = () => p.evaluate(() => vad6.data);
  const gemt = () => p.evaluate((k) => localStorage.getItem(k), slot);
  const stil = () => p.evaluate(() => fyn7.kopi());
  const tid = () => p.evaluate(() => r.tid);
  const modal = () => p.evaluate(() => (el('modal').open ? el('modalnavn').textContent : ''));
  const aabn = async (data) => {
    const valg = p.waitForEvent('filechooser');
    await klik('#fil86');
    await (
      await valg
    ).setFiles({ name: 'kamp.json', mimeType: 'application/json', buffer: Buffer.from(data) });
  };
  try {
    await p.clock.install({ time: new Date('2026-01-03T02:00:00Z') });
    await p.clock.pauseAt(new Date('2026-01-03T02:00:02Z'));
    await p.goto(url);
    await p.waitForSelector('#venter', { state: 'hidden' });
    const ikoner = await p.evaluate(async () => {
      const fane = new Image();
      fane.src = document.querySelector('link[rel="icon"]').href;
      const maerke = document.querySelector('#venter img');
      await Promise.all([fane.decode(), maerke.decode()]);
      return [fane.naturalWidth, fane.naturalHeight, maerke.naturalWidth, maerke.naturalHeight];
    });
    assert.deepEqual(ikoner, [32, 32, 180, 180]);
    assert.ok(await p.isVisible('#vend'));
    await vend();
    await vend(false);
    await frem(2);
    await vend();
    await p.waitForSelector('#port86[open]');
    await p.keyboard.press('Escape');
    await frem(1);
    assert.equal(await p.locator('#port86[open]').count(), 1, 'Titel efter Escape');
    assert.equal(await tid(), 0, 'Uret på titlen');
    assert.equal(await p.locator('#fortsaet8').count(), 0);
    for (const s of ['#rivalspil', '#laer86', '#indstil86', '#fil86', '#andre86', '#filmvalg86', '#sprog86'])
      await iSyn(s);
    await foto('Start');
    await klik('#andre86');
    await p.waitForSelector('#solo');
    await p.keyboard.press('Escape');
    await klik('#filmvalg86');
    // Lad den lokale dekoder aflevere talen inden uret springer ind i en replik.
    await p.waitForTimeout(250);
    await frem(1, 3480);
    assert.match(await p.innerText('#tekst86'), /^Der er ikke langt til Fyn\.$/);
    await foto('Lillebaelt');
    await klik('#stop86');
    const t = await p.locator('#forloeb86').evaluate((e) => e.value);
    await frem(3);
    assert.equal(await p.locator('#forloeb86').evaluate((e) => e.value), t);
    await klik('#stop86');
    await frem(1, 120);
    await vend(false);
    await frem(2);
    await vend();
    assert.equal(await p.innerText('#stop86'), 'Fortsæt');
    await klik('#stop86');
    await trin();
    await klik('#cc86');
    assert.equal(await p.innerText('#tekst86'), '');
    await klik('#cc86');
    await klik('#spring86');
    await trin();
    assert.equal(await tid(), 0);
    const stemmer = await p.evaluate(() => window.tale86);
    if (browser === 'chromium') assert.equal(stemmer.at(-1)?.[0], 'slut', 'Spring over standser tale');
    await klik('#slut86');
    await klik('#hjem86');
    await klik('#indstil86');
    await klik('[data-valg=ro]');
    await klik('[data-valg=til]');
    await klik('#luk');
    await klik('#filmvalg86');
    await frem(1, 3710);
    const ro = () => p.evaluate(() => el('rejse86').toDataURL('image/jpeg').slice(-40000));
    const billede = await ro();
    await frem(1, 3550);
    assert.match(await p.innerText('#tekst86'), /Men sejler hæren/);
    assert.equal(await ro(), billede);
    await frem(1, 3050);
    assert.match(await p.innerText('#tekst86'), /hvem vogter/);
    await frem(1, 4100);
    assert.match(await p.innerText('#tekst86'), /første ordre/);
    assert.deepEqual(await p.evaluate(() => window.tale86), stemmer);
    await frem(1, 3900);
    await trin();
    assert.equal(await tid(), 0);
    await foto('Fredericia');
    await iSyn('#landsby7');
    await klik('#landsby7');
    await trin();
    assert.equal((await landsby()).lager[0], 36);
    await vad('skov');
    await trin();
    await frem(3);
    await vad('stop');
    await vad('folk');
    await vad('find-6');
    await vad('skov');
    await frem(13);
    assert.ok((await landsby()).lager[0] > 36, 'Anden arbejder leverer');
    assert.equal(await modal(), '', 'En andens levering må ikke tælle');
    await klik('#forfra86');
    await trin();
    await klik('#landsby7');
    await trin();
    await iSyn('[data-vad=skov]');
    await foto('Bonde');
    await vad('skov');
    assert.match(await p.innerText('#raad86'), /henter træ/);
    assert.equal((await landsby()).lager[0], 36);
    await frem(4);
    await vend(false);
    const foer = await landsby();
    await frem(3);
    assert.deepEqual(await landsby(), foer);
    await vend();
    await frem(4);
    assert.equal((await landsby()).tid, 8);
    assert.equal((await landsby()).lager[0], 36, 'Ingen tidlig levering');
    assert.equal(await modal(), '');
    await frem();
    assert.equal((await landsby()).lager[0], 38, 'Levering af to træ');
    assert.equal(await modal(), 'Træet er i hus');
    await knap('Prøv igen');
    await trin();
    assert.equal(await tid(), 0);
    await klik('#slut86');
    await klik('#oev2');
    await trin();
    await klik('#hus87');
    await vad('okse');
    assert.deepEqual((await landsby()).lager, [34, 42, 8], 'Direkte betaling');
    await frem(9);
    assert.equal(await modal(), '');
    await frem();
    assert.equal(await modal(), 'En ny øksekriger');
    assert.equal((await landsby()).folk.filter((a) => a.slags === 'okse').length, 4);
    await knap('Prøv med pause');
    await trin();
    await vad('folk');
    await trin();
    await vad('find-13');
    await trin();
    await klik('#ur6 [data-vad=pause]');
    await vad('okse');
    await trin();
    assert.equal(await p.evaluate(() => plan85.antal), 1);
    assert.deepEqual((await landsby()).lager, [36, 48, 8]);
    await foto('Plan');
    await vad('menu');
    assert.equal(await p.locator('#indhold [data-fyn=gem]').count(), 0);
    await klik('[data-ryd85]');
    await trin();
    assert.equal(await p.evaluate(() => plan85.antal), 0);
    await klik('#fort6');
    await frem(12);
    assert.deepEqual((await landsby()).lager, [36, 48, 8]);
    assert.equal(await modal(), '');
    await klik('#ur6 [data-vad=pause]');
    await vad('okse');
    await klik('#fort6');
    assert.deepEqual((await landsby()).lager, [34, 42, 8], 'Præcis én betaling');
    await frem(9);
    assert.equal(await modal(), '');
    await frem();
    assert.equal(await modal(), 'En ny øksekriger');
    assert.equal((await landsby()).folk.filter((a) => a.slags === 'okse').length, 4);
    await knap('Næste øvelse');
    await frem(2);
    assert.equal(await tid(), 81);
    assert.equal(await modal(), 'Kolding er truet');
    await knap('Bliv på kortet');
    await frem(3);
    assert.equal(await tid(), 81);
    await klik('[data-fyn=by4]');
    await trin();
    await foto('Kolding');
    await klik('#angrib7');
    await knap('Fortryd');
    await frem(3);
    assert.equal(await tid(), 81);
    await klik('#angrib7');
    await knap('Marchér');
    await frem(18);
    assert.equal(await tid(), 117);
    assert.equal(await modal(), 'Forsvar Kolding');
    await knap('Før forsvaret');
    await trin();
    await iSyn('[data-vad=beskyt]');
    await foto('Torvet');
    await vad('beskyt');
    await frem(24);
    assert.equal(await modal(), '', 'Sejr kræver et kampresultat');
    await frem();
    assert.equal(await modal(), 'Kolding holder stand');
    assert.deepEqual(await p.evaluate(() => [r.sted, r.tid, r.by[4].egen, fyn7.data.rapport.vundet]), [
      4,
      142,
      true,
      true,
    ]);
    await foto('Holdt');
    await knap('Start felttog');
    await trin();
    assert.equal(await tid(), 0);
    assert.equal(await gemt(), null);
    await frem(5);
    await klik('#menu');
    await klik('[data-fyn=gem]');
    const slot5 = await gemt();
    assert.equal(JSON.parse(slot5).tid, 5);
    await frem(2);
    const fra = await stil();
    await klik('#menu');
    await klik('[data-fyn=oev]');
    await knap('1. Hent træ');
    await klik('#landsby7');
    await vad('skov');
    await frem(3);
    // Drej midt i øvelsen med både en ældre gemning og en nyere kamp i baggrunden.
    const underOevelse = await stil();
    await vend(false);
    await frem(3);
    await vend();
    assert.equal(await stil(), underOevelse, 'Øvelsen står stille i højformat');
    assert.equal(await gemt(), slot5, 'Ingen skrivning under træning eller drejning');
    await klik('#slut86');
    await frem(2);
    assert.equal(await stil(), fra, 'Uændret igangværende kamp');
    assert.equal(await p.evaluate(() => pause), true);
    assert.equal(await gemt(), slot5, 'Ingen skrivning under træning');
    await p.reload();
    await p.waitForSelector('#fortsaet8');
    await trin();
    assert.ok(await p.evaluate(() => !liv85.valg.til && liv85.ro));
    await iSyn('#fortsaet8');
    await iSyn('#fil86');
    await foto('Fortsaet');
    await aabn('{"version":"fremmed"}');
    await p.waitForSelector('#modal[open]');
    assert.match(await modal(), /Kunne ikke åbne/);
    await klik('#luk');
    assert.equal(await gemt(), slot5);
    await klik('#fortsaet8');
    await frem(3);
    assert.equal(await stil(), slot5);
    assert.equal(await p.evaluate(() => pause && !film86.aktiv), true);
    await p.reload();
    await p.waitForSelector('#fil86');
    await aabn(minut);
    await p.waitForSelector('#fortsaet');
    await frem(3);
    assert.equal(await tid(), 59);
    await p.reload();
    await p.waitForSelector('#fil86');
    await aabn(arbejde);
    await p.waitForSelector('#fort6');
    assert.equal((await landsby()).tid, 4);
    const kopi = await landsby();
    await vad('menu');
    await klik('[data-fyn=oev]');
    await knap('3. Forsvar Kolding');
    await trin();
    await klik('#slut86');
    await frem(2);
    assert.deepEqual(await landsby(), kopi);
    assert.equal(await gemt(), slot5);
    assert.deepEqual(fejl, []);
    console.log(
      w,
      h,
      'titel, film, stop, anden bonde, 36→38, plan, 34/42, Kolding 81/117/142, drejning før retur og M8/M8.5',
    );
  } catch (e) {
    await foto('Fejl');
    console.error(
      w,
      h,
      fejl,
      await p.evaluate(() => [
        el('raad86')?.textContent,
        el('modalnavn')?.textContent,
        el('svar6')?.innerText,
      ]),
    );
    throw e;
  } finally {
    await p.close();
  }
}
(async () => {
  const b = await require('playwright-core')[browser].launch({ executablePath: process.env.BROWSER_BIN });
  try {
    console.log(browser, b.version());
    for (const [w, h] of [
      [1440, 900],
      [1024, 768],
      [844, 390],
      [568, 320],
    ])
      if (!process.env.BREDDE || Number(process.env.BREDDE) === w) await proeve(b, w, h);
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
