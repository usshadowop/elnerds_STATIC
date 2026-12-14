// node render.cjs <in.html> <out.png>  — renders a 1920x1080 stream frame
// with a transparent background, using the pre-installed Chromium.
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const [, , input, output] = process.argv;
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.resolve(input));
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => Promise.all([...document.images].map(i => i.decode())));
  await page.screenshot({ path: output, omitBackground: true });
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
