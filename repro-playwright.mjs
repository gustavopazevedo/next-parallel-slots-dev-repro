// Usage: pnpm add -D playwright && pnpm exec playwright install chromium && node repro-playwright.mjs 3000
import { chromium } from 'playwright';

const port = process.argv[2] ?? '3000';
const browser = await chromium.launch();

async function run(start, first, second) {
  const page = await browser.newPage();
  await page.goto(`http://localhost:${port}/tabs${start}`, { waitUntil: 'load' });
  await page.waitForTimeout(3000);
  await page.getByRole('link', { name: first }).click();
  await page.waitForTimeout(2000);
  const afterFirst = new URL(page.url()).pathname;
  await page.getByRole('link', { name: second }).click();
  await page.waitForTimeout(5000);
  const afterSecond = new URL(page.url()).pathname;
  console.log(`hard-load /tabs${start} -> click ${first}: ${afterFirst}; click ${second}: ${afterSecond}`);
  await page.close();
}

async function runSoft() {
  const page = await browser.newPage();
  await page.goto(`http://localhost:${port}/`, { waitUntil: 'load' });
  await page.waitForTimeout(3000);
  await page.getByRole('link', { name: 'Go to /tabs' }).click();
  await page.waitForURL('**/tabs');
  await page.waitForTimeout(2000);
  await page.getByRole('link', { name: 'B' }).click();
  await page.waitForTimeout(2000);
  const afterB = new URL(page.url()).pathname;
  await page.getByRole('link', { name: 'A' }).click();
  await page.waitForTimeout(5000);
  console.log(`soft-nav / -> /tabs -> click B: ${afterB}; click A: ${new URL(page.url()).pathname}`);
  await page.close();
}

await run('', 'B', 'A');
await run('/b', 'A', 'B');
await runSoft();
await browser.close();
