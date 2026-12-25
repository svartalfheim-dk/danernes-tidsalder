// Prøv det rigtige fuldskærmskald, afvisning og manglende API hver for sig.
// Chrome på pc kan ikke ændre vinduesstørrelse i fuldskærm. Drej den emulerede skærm via CDP.
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const url = process.argv[2] || pathToFileURL(path.resolve('riget/dist/Danernes-Tidsalder.html')).href;

async function proeve(browser, variant) {
  const p = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const fejl = [];
  p.setDefaultTimeout(11000);
  p.on('pageerror', (e) => fejl.push(e.message));
  p.on('request', (r) => {
    if (/(?:\.(?:mp4|webm|mov|m3u8)|bro\d+\.webp)(\?|$)/i.test(r.url())) fejl.push(r.url());
    if (url.startsWith('file:') && /^https?:/.test(r.url())) fejl.push(r.url());
  });
  const cdp = await p.context().newCDPSession(p);
  const drej = async (width, height) => {
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width,
      height,
      mobile: true,
      deviceScaleFactor: 1,
      screenOrientation:
        width > height ? { angle: 90, type: 'landscapePrimary' } : { angle: 0, type: 'portraitPrimary' },
    });
    await p.waitForSelector('#vend', { state: width > height ? 'hidden' : 'visible' });
  };
  const foto = async (navn) => {
    if (!process.env.BILLEDER) return;
    // Playwrights screenshot() ville her gendanne telefonens oprindelige højformat.
    const { data } = await cdp.send('Page.captureScreenshot');
    require('node:fs').writeFileSync(
      path.join(process.env.BILLEDER, navn + '.png'),
      Buffer.from(data, 'base64'),
    );
  };
  await p.addInitScript((variant) => {
    window.anmodninger = [];
    const original = Element.prototype.requestFullscreen;
    if (variant === 'hjemmeskærm') Object.defineProperty(navigator, 'standalone', { value: true });
    if (variant === 'uden API') {
      Element.prototype.requestFullscreen = Element.prototype.webkitRequestFullscreen = undefined;
      Object.defineProperty(navigator, 'userAgent', { value: 'iPhone Mobile Safari' });
      return;
    }
    Element.prototype.requestFullscreen = function (valg) {
      anmodninger.push([this.tagName, valg.navigationUI]);
      if (variant === 'afvist' || (variant === 'tryk' && anmodninger.length === 1)) {
        return Promise.reject(new TypeError('Kræver brugerhandling'));
      }
      return original.call(this, valg);
    };
  }, variant);
  await p.goto(url);
  await p.waitForSelector('#laer86', { state: 'attached' });
  await p.waitForSelector('#vend');
  if (variant === 'uden API') assert.ok(await p.isVisible('#apptip'));
  if (variant === 'knap') {
    await p.tap('#vend [data-skaerm]');
    await p.waitForFunction(
      () =>
        document.fullscreenElement &&
        document.querySelector('#vend button').textContent === 'Forlad fuldskærm',
    );
  }
  if (variant === 'drej') await p.tap('#vendtitel');
  await drej(844, 390);
  await p.waitForSelector('#laer86');
  const log = () => p.evaluate(() => anmodninger);
  const knap = '#forside86 [data-skaerm]';
  if (variant === 'hjemmeskærm') {
    await cdp.send('Emulation.setSafeAreaInsetsOverride', {
      insets: { left: 47, right: 47, top: 21, bottom: 21 },
    });
    const fri = async (...felter) => {
      for (const felt of felter) {
        const b = await p.locator(felt).boundingBox();
        assert.ok(
          b.x >= 47 && b.x + b.width <= 797 && b.y >= 21 && b.y + b.height <= 369,
          felt + ' er for tæt på telefonens kant ' + JSON.stringify(b),
        );
      }
    };
    await p.waitForFunction(
      () => getComputedStyle(document.documentElement).getPropertyValue('--top').trim() === '21px',
    );
    await fri('#indstil86', '#laer86', '#filmvalg86');
    await foto('sikker');
    assert.equal(await p.isVisible(knap), false);
    await p.tap('#laer86');
    await p.tap('#oev1');
    await p.waitForSelector('#landsby7');
    await fri('#slut86', '#menu', '#landsby7');
    await foto('sikker-kort');
    await p.tap('#landsby7');
    await p.waitForSelector('[data-vad=skov]');
    await fri('#greb6', '[data-vad=skov]');
    await foto('sikker-landsby');
    // Reelt ur på den lille skærm, også med sikkerhedsafstand og drejning.
    await p.tap('#slut86');
    await p.tap('#oev2');
    await p.waitForSelector('#hus87');
    await fri('#hus87', '#forfra86', '#slut86');
    await foto('sikker-vagt');
    await p.tap('#hus87');
    await fri('[data-vad=okse]');
    await p.tap('[data-vad=okse]');
    await p.locator('#indhold button:has-text("Prøv med pause")').tap({ timeout: 30000 });
    await p.tap('#hus87');
    await p.tap('#ur6 [data-vad=pause]');
    await p.tap('[data-vad=okse]');
    await fri('#slet87', '#fort6');
    await foto('sikker-plan');
    await drej(390, 844);
    await drej(844, 390);
    await p.waitForSelector('#fort6');
    assert.deepEqual(await p.evaluate(() => [plan85.antal, ...vad6.data.lager]), [1, 36, 48, 8]);
    await p.tap('#fort6');
    await p.waitForSelector('#modal[open]', { timeout: 30000 });
    assert.equal(await p.textContent('#modalnavn'), 'En ny øksekriger');
    assert.deepEqual(await p.evaluate(() => [plan85.antal, ...vad6.data.lager]), [0, 34, 42, 8]);
    assert.deepEqual(await log(), []);
  } else if (['afvist', 'uden API'].includes(variant)) {
    await p.tap(knap);
    await p.waitForSelector('#skaermraad[open]');
    await p.tap('#skaermraad button');
    await drej(568, 245);
    await foto(variant);
    await p.tap('#laer86');
    await p.tap('#oev1');
    await p.waitForSelector('#landsby7');
    assert.equal((await log()).length, variant === 'afvist' ? 2 : 0);
  } else {
    if (variant === 'tryk') {
      await p.waitForFunction(() => anmodninger.length === 1);
      await p.tap('#filmvalg86');
    }
    await p.waitForFunction(() => document.fullscreenElement === document.documentElement);
    await p.waitForFunction(
      () => document.querySelector('#forside86 [data-skaerm]').textContent === 'Forlad fuldskærm',
    );
    assert.deepEqual(await log(), Array(variant === 'tryk' ? 2 : 1).fill(['HTML', 'hide']));
    if (variant === 'tryk') {
      await p.waitForSelector('#film86:not([hidden])');
      await drej(390, 844);
      const tid = () => p.locator('#forloeb86').evaluate((e) => e.value);
      const frosset = await tid();
      await drej(844, 390);
      await p.waitForSelector('#stop86');
      assert.equal(await p.innerText('#stop86'), 'Fortsæt');
      assert.equal(await tid(), frosset);
      await p.tap('#spring86');
      await p.waitForSelector('#guide86');
      await p.tap('#menu');
      await p.tap('#indhold [data-skaerm]');
    } else {
      await foto('fuld-' + variant);
      await p.tap(knap);
    }
    await p.waitForFunction(() => !document.fullscreenElement);
    await drej(844, 300);
    await p.waitForTimeout(140);
    assert.equal((await log()).length, variant === 'tryk' ? 2 : 1, 'Ingen genåbning efter eget fravalg');
  }
  assert.deepEqual(fejl, []);
  console.log(variant, 'OK');
  await p.close();
}
(async () => {
  const b = await chromium.launch();
  try {
    for (const v of ['drej', 'knap', 'uden API', 'afvist', 'hjemmeskærm', 'tryk']) await proeve(b, v);
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
