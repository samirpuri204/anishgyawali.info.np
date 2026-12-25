/**
 * Prerenders the built SPA into a static HTML snapshot inside #root in index.html,
 * so crawlers and AI answer engines that do not execute JavaScript still receive
 * the full page content. React replaces the snapshot on mount as usual.
 *
 * Usage: npm run build && node scripts/prerender.mjs && npm run build
 * (or: npm run build:static)
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const here = path.dirname(fileURLToPath(import.meta.url));
const appDir = path.resolve(here, '..');
const dist = path.join(appDir, 'dist');
const indexFile = path.join(appDir, 'index.html');

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
].filter(Boolean);

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
  '.md': 'text/markdown; charset=utf-8',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.webmanifest': 'application/manifest+json',
};

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
      let filePath = path.join(dist, urlPath);
      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, 'index.html');
      }
      if (!filePath.startsWith(dist) || !fs.existsSync(filePath)) {
        res.writeHead(404, { 'content-type': 'text/plain' });
        res.end('not found');
        return;
      }
      res.writeHead(200, { 'content-type': mime[path.extname(filePath)] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

const chrome = CHROME_CANDIDATES.find((p) => fs.existsSync(p));
if (!chrome) throw new Error('No Chrome binary found for prerendering');

const server = await startServer();
const { port } = server.address();
const browser = await puppeteer.launch({
  executablePath: chrome,
  headless: 'new',
  args: ['--hide-scrollbars', '--force-color-profile=srgb'],
});

try {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  // The animated favicon keeps requesting data URLs, so never wait for 'networkidle0'.
  await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'domcontentloaded', timeout: 45000 });
  await page.waitForFunction(() => document.querySelector('#root .hero-heading'), { timeout: 45000 });
  await page.evaluate(() => document.fonts.ready);
  await new Promise((r) => setTimeout(r, 1200));
  console.log('app mounted');

  // Scroll through the page so every reveal animation has fired, then return to the top.
  await page.evaluate(async () => {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const step = Math.round(window.innerHeight * 0.6);
    for (let y = 0; y <= document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await sleep(140);
    }
    await sleep(1100);
    window.scrollTo(0, 0);
    await sleep(600);
  });

  console.log('scrolled');
  const snapshot = await page.evaluate(() => document.getElementById('root').innerHTML);
  console.log(`snapshot: ${snapshot.length} chars, page errors: ${errors.length}`);
  if (errors.length) console.log(errors.slice(0, 5));
  if (snapshot.length < 5000) throw new Error('Snapshot looks empty; aborting');

  const html = fs.readFileSync(indexFile, 'utf8');
  const start = '<!-- prerender:start -->';
  const end = '<!-- prerender:end -->';
  const a = html.indexOf(start);
  const b = html.indexOf(end);
  if (a === -1 || b === -1 || b < a) throw new Error('index.html is missing the prerender markers');
  const next = html.slice(0, a + start.length) + snapshot + html.slice(b);
  fs.writeFileSync(indexFile, next, 'utf8');
  console.log(`index.html updated: ${html.length} -> ${next.length} chars`);
} finally {
  await browser.close();
  server.close();
}
