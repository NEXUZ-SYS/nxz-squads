// Open card, capture console errors + network errors + DOM of Fase atual area
const { test } = require('@playwright/test');
const fs = require('fs');
const { launchPipefyContext, ensureLoggedIn } = require('../helpers/browser-context');

const ARGS = JSON.parse(process.env.PIPEFY_ARGS || '{}');

test.setTimeout(5 * 60_000);

test('debug-card-render', async () => {
  const { pipe_id, card_id, out_prefix = '/tmp/card-debug' } = ARGS;
  const { ctx, page } = await launchPipefyContext();

  const consoleErrs = [];
  const netErrs = [];
  const graphqlResponses = [];

  page.on('console', msg => {
    if (msg.type() === 'error') {
      consoleErrs.push({ text: msg.text(), args: msg.args().length });
    }
  });
  page.on('pageerror', e => consoleErrs.push({ text: 'PAGEERROR: ' + e.message, stack: e.stack?.slice(0, 500) }));
  page.on('requestfailed', req => netErrs.push({ url: req.url(), failure: req.failure()?.errorText }));
  page.on('response', async resp => {
    const u = resp.url();
    if (!/\/graphql|\/queries|\/internal_api/.test(u)) return;
    if (/\.(png|js|css|woff)/.test(u)) return;
    try {
      const body = await resp.json().catch(() => null);
      if (body?.errors) {
        graphqlResponses.push({ url: u, status: resp.status(), errors: body.errors });
      }
    } catch {}
  });

  const url = `https://app.pipefy.com/pipes/${pipe_id}#cards/${card_id}`;
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  await ensureLoggedIn(page);
  await page.waitForTimeout(2000);
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.waitForTimeout(6000);

  await page.screenshot({ path: `${out_prefix}.png`, fullPage: true });

  const dump = {
    consoleErrs: consoleErrs.slice(0, 30),
    netErrs: netErrs.slice(0, 30),
    graphqlErrors: graphqlResponses.slice(0, 30),
  };

  // Get HTML of center column area
  const centerHtml = await page.evaluate(() => {
    const all = document.querySelectorAll('[class*="current-phase"], [class*="CurrentPhase"], [class*="phase-form"], [class*="PhaseForm"]');
    return Array.from(all).slice(0, 3).map(n => n.outerHTML.slice(0, 2000));
  }).catch(() => []);
  dump.centerContainers = centerHtml;

  fs.writeFileSync(`${out_prefix}.json`, JSON.stringify(dump, null, 2));
  console.log(`\n✓ saved ${out_prefix}.json — ${consoleErrs.length} console errs, ${graphqlResponses.length} graphql errs`);
  console.log('Console errors (first 5):');
  consoleErrs.slice(0, 5).forEach(e => console.log('  •', e.text.slice(0, 200)));
  console.log('\nGraphQL errors (first 5):');
  graphqlResponses.slice(0, 5).forEach(e => console.log('  •', e.url, JSON.stringify(e.errors).slice(0, 200)));

  await ctx.close();
});
