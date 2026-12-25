// Fejlindsprøjtning foregår kun i midlertidige kopier. Kør spilstart.cjs først.
const fs = require('node:fs'),
  path = require('node:path'),
  os = require('node:os');
const { spawnSync } = require('node:child_process');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright-core');
const html = fs.readFileSync(process.argv[2] || 'riget/dist/Danernes-Tidsalder.html', 'utf8');
const mappe = fs.mkdtempSync(path.join(os.tmpdir(), 'm86-'));
const fil = path.join(mappe, 'proeve.html');
const url = pathToFileURL(fil).href;

function kopi(ud, forslag) {
  const match = html.match(ud);
  assert.ok(match, 'Fandt ikke udgangspunkt for fejl ' + ud);
  assert.equal(html.lastIndexOf(match[0]), match.index, 'Ikke entydig fejl');
  fs.writeFileSync(fil, html.replace(ud, forslag));
}
async function kanAabne(b, valg) {
  const p = await b.newPage({ offline: true });
  p.setDefaultTimeout(4800);
  await p.clock.install({ time: new Date('2026-01-03T02:00:00Z') });
  await p.clock.pauseAt(new Date('2026-01-03T02:00:02Z'));
  const fejl = [];
  p.on('pageerror', (e) => fejl.push(e.message));
  if (valg === 'grafik' || valg === 'motor') {
    if (valg === 'grafik')
      kopi(/id="kyst86" alt="" src="data:image\/webp;base64,[^"]+"/, 'id="kyst86" src="data:,"');
    else
      kopi(
        /wasm_bindgen\.initSync\(\{module:Uint8Array\.from\(atob\('[^']+'\)/,
        "wasm_bindgen.initSync({module:Uint8Array.from(atob('AA==')",
      );
    await p.goto(url);
    await p.waitForSelector('#igen86');
    assert.match(await p.innerText('#opstart86'), /kortet|WebAssembly/);
    assert.ok(!(await p.isVisible('#port86')));
    assert.ok(fejl.length > 0);
    fs.writeFileSync(fil, html);
    await p.click('#igen86');
    await p.waitForSelector('#laer86');
  } else {
    fs.writeFileSync(fil, html);
    if (valg === 'ingen lyd')
      await p.addInitScript(() => {
        window.AudioContext = undefined;
      });
    if (valg === 'uden bro og tale')
      kopi(/const kaj86 = '[^']+', stemme86 = '[^']+';/, "const kaj86 = '', stemme86 = '';");
    if (valg === 'beskadiget tale') kopi(/stemme86 = '[^']+';/, "stemme86 = 'AA==';");
    if (valg === 'uden lager')
      await p.addInitScript(() => {
        Object.defineProperty(window, 'localStorage', {
          get() {
            throw new Error('Afvist');
          },
        });
      });
    await p.goto(url);
    await p.waitForSelector('#laer86');
    if (valg === 'ødelagt slot') {
      await p.evaluate(() => localStorage.setItem('danernes-tidsalder.lillebaelt.1', '{'));
      await p.reload();
      await p.waitForSelector('#laer86');
      assert.equal(await p.locator('#fortsaet8').count(), 0);
    }
    await p.keyboard.press('Enter');
    await p.waitForSelector('#oev1');
    if (valg === 'start ved nul') {
      // Et gyldigt starttidspunkt kan være nul. Spring direkte til første replik.
      await p.evaluate(() => {
        const nu = performance.now;
        try {
          performance.now = () => 0;
          document.getElementById('filmvalg86').click();
        } finally {
          performance.now = nu;
        }
      });
    } else await p.locator('#filmvalg86').press('Enter');
    await p.clock.fastForward(3730);
    assert.match(await p.innerText('#tekst86'), /Fyn/);
    await p.clock.fastForward(15000);
    await p.waitForSelector('#guide86');
    await p.keyboard.press('Enter');
    await p.waitForSelector('[data-vad=skov]');
    await p.locator('[data-vad=skov]').press('Enter');
    assert.match(await p.innerText('#raad86'), /henter træ/);
    assert.equal(await p.evaluate(() => vad6.data.tid), 0);
    assert.deepEqual(fejl, []);
  }
  console.log('Genoprettet eller spilbar med', valg);
  await p.close();
}
function afvigelse(navn, foer, efter, forventet, test = 'spilstart.cjs') {
  kopi(foer, efter);
  const a = spawnSync(process.execPath, [path.join(__dirname, test), fil], {
    env: { ...process.env, BREDDE: '568', BROWSER: 'chromium', BILLEDER: '' },
    encoding: 'utf8',
    timeout: 85000,
  });
  if (a.status !== 1 || !a.stderr.includes('AssertionError') || !a.stderr.includes(forventet))
    throw new Error(navn + ' gav ikke den forventede afvigelse. ' + a.stdout + a.stderr);
  console.log('Afsløret i kopi ·', navn, '·', forventet);
}
(async () => {
  const b = await chromium.launch();
  try {
    for (const n of [
      'start ved nul',
      'grafik',
      'motor',
      'ingen lyd',
      'uden bro og tale',
      'beskadiget tale',
      'uden lager',
      'ødelagt slot',
    ])
      await kanAabne(b, n);
  } finally {
    await b.close();
  }
  afvigelse('Titel starter tiden', /start86\.tegn\(t\);/, 'start86.tegn(t);r.tid++;', 'Uret på titlen');
  afvigelse(
    'Forkert bonde',
    /a\?\.leveret_trae\s*>=\s*bonde\.foer\s*\+\s*2/,
    'd.lager[0]>=38',
    'En andens levering må ikke tælle',
  );
  afvigelse(
    'Dobbelt betaling under pause',
    /uddanner\s*=\s*d\.tid;/,
    'uddanner=d.tid;if(delB)d.lager[0]-=2;',
    'Præcis én betaling',
  );
  afvigelse(
    'Dobbelt betaling ved direkte ordre',
    /uddanner\s*=\s*d\.tid;/,
    'uddanner=d.tid;d.lager[0]-=2;',
    'Direkte betaling',
  );
  afvigelse(
    'Kyst i landsbyen',
    /vad6\.data\.m7\.maal \? null : 'gaard'/,
    "vad6.data.m7.maal ? null : 'kyst'",
    'Forkert miljø',
    'brug.cjs',
  );
  afvigelse(
    'Sejr på klik',
    /opstillet\s*=\s*true;/,
    '{opstillet=true;resultat("Kolding holder stand","Fejl");}',
    'Sejr kræver et kampresultat',
  );
  afvigelse(
    'Gemning slettes',
    /retur\s*=\s*wasm_bindgen\.Felttog\.hent\(fyn7\.kopi\(\)\);/,
    '$&localStorage.removeItem("danernes-tidsalder.lillebaelt.1");',
    'Ingen skrivning under træning',
  );
})()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => fs.rmSync(mappe, { recursive: true, force: true }));
