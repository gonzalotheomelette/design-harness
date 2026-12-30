// node render.cjs '{"w":900,"h":600,"s":60}' out.png
const fs = require('fs'), http = require('http'), path = require('path');
const puppeteer = require(process.env.PUPPETEER || 'puppeteer-core');
const config = JSON.parse(process.argv[2]), out = path.resolve(process.argv[3]);
const files = { '/scene.html': 'text/html', '/scene.js': 'text/javascript' };

const server = http.createServer((req, res) => {
  const type = files[req.url];
  if (!type) return res.writeHead(404).end();
  res.setHeader('content-type', type);
  res.end(fs.readFileSync(path.join(__dirname, req.url)));
}).listen(0, '127.0.0.1', async () => {
  let browser;
  const started = Date.now();
  try {
    browser = await puppeteer.launch({
      executablePath: process.env.CHROMIUM,
      args: ['--enable-gpu', '--ignore-gpu-blocklist', '--force-color-profile=srgb', ...(process.platform === 'darwin' ? ['--use-angle=metal'] : [])],
      protocolTimeout: 600000,
    });
    const page = await browser.newPage();
    page.on('pageerror', e => console.error(e.message));
    await page.evaluateOnNewDocument(c => { window.CFG = c; }, config);
    await page.goto(`http://127.0.0.1:${server.address().port}/scene.html`);
    await page.waitForFunction('window.DONE', { timeout: 560000, polling: 300 });
    const png = await page.evaluate(() => document.querySelector('canvas').toDataURL('image/png'));
    fs.writeFileSync(out, Buffer.from(png.split(',')[1], 'base64'));
    console.log(out, Math.round((Date.now() - started) / 1000) + 's');
  } catch (e) {
    console.error(String(e));
    process.exitCode = 1;
  } finally {
    if (browser) await browser.close();
    server.close();
  }
});
