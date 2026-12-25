// Kontrollér den pakkede udgave med de stemmer, spilleren faktisk hører.
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const ark = require('../lyd/klip.json');
const fil = process.argv[2] || path.join(__dirname, '../dist/Danernes-Tidsalder.html');
const motor = process.env.BROWSER || 'chromium';

async function proeve(b) {
  const p = await b.newPage({ viewport: { width: 844, height: 390 }, hasTouch: true });
  const fejl = [];
  p.on('pageerror', (e) => fejl.push(e.message));
  const url = /^https?:/.test(fil) ? fil : pathToFileURL(path.resolve(fil)).href;
  // Firefox og WebKit kan hente webappens ikon og manifest på egen hånd.
  const webapp = ['manifest.webmanifest?v=m8.7.1', '180.png', '192.png', '512.png']
    .map((sti) => new URL(sti, url).href);
  await p.route(/^https?:/, (r) => {
    const kald = r.request();
    if ((kald.isNavigationRequest() && kald.url() === url) || webapp.includes(kald.url())) return r.continue();
    fejl.push(kald.url());
    return r.abort();
  });
  await p.goto(url);
  await p.waitForSelector('#port86[open]');
  assert.match(await p.textContent('.udgave86'), /M8[.]7[.]1/);
  assert.deepEqual(await p.evaluate(() => baelt86.spor.slice(2)), ark.intro);
  const filer = await p.evaluate(() => ({ ...lydklip, fortaeller: stemme86 }));
  assert.deepEqual(Object.keys(filer).sort(), Object.keys(ark.klip).sort());
  for (const [navn, data] of Object.entries(filer)) {
    const sum = createHash('sha256').update(data, 'base64').digest('hex');
    assert.equal(sum, ark.klip[navn].sha256, navn);
  }
  await p.evaluate(() => {
    const klip = Object.entries({ ...lydklip, fortaeller: stemme86 }).map(([n, d]) => [n, atob(d)]);
    const navne = new WeakMap();
    window.afspillet = [];
    const decode = AudioContext.prototype.decodeAudioData;
    AudioContext.prototype.decodeAudioData = function (data, ...args) {
      const bytes = new Uint8Array(data);
      const [navn] = klip.find(([, s]) =>
        bytes.length === s.length && bytes.every((v, i) => v === s.charCodeAt(i)));
      const svar = decode.call(this, data, ...args);
      svar.then((buf) => navne.set(buf, navn));
      return svar;
    };
    const start = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function (tid, fra, varighed) {
      window.afspillet.push([navne.get(this.buffer), fra, varighed, this.buffer.duration]);
      return start.apply(this, arguments);
    };
  });

  await p.tap('#filmvalg86');
  await p.waitForFunction(() => window.afspillet.filter(([n]) => n === 'fortaeller').length === 4);
  const { lyd, tekst } = await p.evaluate(() => ({ lyd: window.afspillet, tekst: baelt86.linjer }));
  assert.deepEqual(lyd.map(([n]) => n), ['kyst', 'aarer', ...Array(4).fill('fortaeller')]);
  // Pausen mellem Middelfart og spørgsmålet er tidsstemplet i begyndelsen af
  // det tredje klip. På skærmen står den i slutningen af den anden linje.
  const manus = ark.klip.fortaeller.ord.map(([s]) => s).join(' ').replace('...', '…');
  assert.equal(tekst.map(([, , s]) => s).join(' '), manus);
  for (const [i, [, start, varighed, laengde]] of lyd.slice(2).entries()) {
    const [fra, til, , offset] = ark.intro[i];
    assert.ok(Math.abs(start + varighed - (offset + til - fra)) < 0.001);
    assert.ok(start + varighed <= laengde + 0.002);
    const ord = ark.klip.fortaeller.ord.filter(([s, a, b]) =>
      s !== '...' && a >= offset && b <= offset + til - fra + 0.001);
    assert.ok(start <= ord[0][1], 'Første ord skal kunne høres');
    assert.equal(ord.map(([s]) => s).join(' '), tekst[i][2].replace(' …', ''));
  }
  await p.tap('#spring86');
  await p.waitForFunction(() => liv85.klar === 13);
  const svar = await p.evaluate(() => {
    const tag = () => window.afspillet.splice(0).map(([id]) => id);
    liv85.begynd({});
    tag();
    liv85.varsel({ nr: 1 });
    const varsel = tag();
    liv85.varsel({ nr: 1 });
    const gammel = tag();
    liv85.udfald({ vundet: true }, true);
    const sejr = tag();
    liv85.udfald({ vundet: false }, true);
    const tab = tag();
    liv85.udfald({ vundet: false }, false);
    const angreb = tag();
    liv85.slut();
    return { varsel, gammel, sejr, tab, angreb };
  });
  assert.deepEqual(svar, {
    varsel: ['horn', 'raad'], gammel: [], sejr: ['horn', 'ja', 'holdt'],
    tab: ['horn', 'tabt'], angreb: ['horn'],
  });
  assert.deepEqual(fejl, []);
  console.log(motor, b.version(), '14 identiske filer, fire replikker, varsel, gentagelse, sejr, tab og angreb');
}

(async () => {
  const b = await require('playwright-core')[motor].launch({ executablePath: process.env.BROWSER_BIN });
  try {
    await proeve(b);
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
