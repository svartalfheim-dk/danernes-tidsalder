// Genbrug kun terrænet. Den lille forside behøver ikke indlæse hele spillet.
const { chromium } = require('playwright-core');
const { writeFileSync } = require('node:fs');
const { pathToFileURL } = require('node:url');
const path = require('node:path');
(async () => {
  const b = await chromium.launch();
  try {
    const p = await b.newPage({ offline: true });
    const fil = path.join(__dirname, '../riget/dist/Danernes-Tidsalder.html');
    await p.goto(pathToFileURL(fil).href);
    await p.waitForSelector('#laer86');
    const data = await p.evaluate(() => bag.toDataURL('image/webp', 0.79).split(',')[1]);
    writeFileSync(path.join(__dirname, 'billeder/kort.webp'), Buffer.from(data, 'base64'));
  } finally {
    await b.close();
  }
})();
