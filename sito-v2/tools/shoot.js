// Playwright snippet for browser_run_code_unsafe: shoots the page screen by screen at 1440 and 390
async (page) => {
  const dir = '/home/nicola/myProject/sarchiotta/sito-v2/shots';
  const out = [];
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    await page.setViewportSize({ width: w, height: h });
    await page.goto('http://127.0.0.1:8766/index.html', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1200);
    const H = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < H; y += h / 3) { await page.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), y); await page.waitForTimeout(120); }
    await page.waitForTimeout(1500);
    const n = Math.ceil(H / h);
    for (let i = 0; i < n; i++) {
      await page.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), i * h);
      await page.waitForTimeout(900);
      await page.screenshot({ path: `${dir}/${w}-${String(i + 1).padStart(2, '0')}.png` });
    }
    const errs = await page.evaluate(() => ({
      overflowX: document.documentElement.scrollWidth > innerWidth,
      broken: [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && !i.src.startsWith('data:')).map((i) => i.src),
    }));
    out.push({ w, H, n, ...errs });
  }
  return out;
}
