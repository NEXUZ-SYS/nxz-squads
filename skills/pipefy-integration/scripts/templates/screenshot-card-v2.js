// Open card with fresh reload + longer wait + zoom into Fase atual area
const { test } = require('@playwright/test');
const { launchPipefyContext, ensureLoggedIn } = require('../helpers/browser-context');

const ARGS = JSON.parse(process.env.PIPEFY_ARGS || '{}');

test.setTimeout(5 * 60_000);

test('screenshot-card-v2', async () => {
  const { pipe_id, card_id, out_prefix = '/tmp/card-v2' } = ARGS;
  if (!pipe_id || !card_id) throw new Error('pipe_id and card_id required');

  const { ctx, page } = await launchPipefyContext();
  const url = `https://app.pipefy.com/pipes/${pipe_id}#cards/${card_id}`;
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  await ensureLoggedIn(page);
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.waitForTimeout(1000);

  // Hard reload to bust cache
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.waitForTimeout(5000);

  await page.screenshot({ path: `${out_prefix}-full.png`, fullPage: true });

  // Try to capture all text visible on page (for deeper debug)
  const allText = await page.evaluate(() => {
    const center = document.querySelector('[data-testid*="phase"]')
        || document.querySelector('[class*="current-phase"]')
        || document.querySelector('[class*="PhaseForm"]');
    if (center) return center.innerText?.slice(0, 2000);
    return 'no phase form container found';
  });
  console.log('\n--- Phase form container text ---');
  console.log(allText);

  // List DOM of central column
  const centerDom = await page.evaluate(() => {
    const nodes = document.querySelectorAll('main *, [role="main"] *');
    const headers = [];
    nodes.forEach(n => {
      if (['H1','H2','H3','H4','H5','LABEL','BUTTON'].includes(n.tagName)) {
        const t = n.innerText?.trim();
        if (t && t.length < 100) headers.push(`${n.tagName}: ${t}`);
      }
    });
    return headers.slice(0, 60);
  });
  console.log('\n--- Headings/labels/buttons in main ---');
  centerDom.forEach(l => console.log(`  ${l}`));

  await ctx.close();
});
