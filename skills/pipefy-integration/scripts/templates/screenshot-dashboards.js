// Take full-page screenshots of created dashboards for review.
//
// ARGS JSON: { "pipe_id": "307117441", "dashboard_ids": [190625, 190626, 190627, 190628], "names": ["meu-dia", "qualificacao", "meu-funil", "minha-evolucao"] }

const { test } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const { launchPipefyContext, ensureLoggedIn } = require('../helpers/browser-context');

const ARGS = JSON.parse(process.env.PIPEFY_ARGS || '{}');

test.setTimeout(10 * 60_000);

test('screenshot-dashboards', async () => {
  const ids = ARGS.dashboard_ids || [];
  const names = ARGS.names || ids.map(String);
  if (!ids.length) throw new Error('dashboard_ids required');
  const outDir = ARGS.out_dir || '/tmp';
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

  const { ctx, page } = await launchPipefyContext();
  for (let i = 0; i < ids.length; i++) {
    const id = ids[i];
    const name = names[i] || String(id);
    const url = `https://app.pipefy.com/pipes/${ARGS.pipe_id}/dashboards/${id}`;
    console.log(`\n→ (${i + 1}/${ids.length}) goto ${url}`);
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await ensureLoggedIn(page);
    await page.waitForLoadState('networkidle').catch(() => {});
    await page.waitForTimeout(5000); // let charts render
    const shotPath = path.join(outDir, `dashboard-${name}.png`);
    await page.screenshot({ path: shotPath, fullPage: true }).catch((e) => console.log(`screenshot error: ${e.message}`));
    console.log(`  ✓ ${shotPath}`);
  }
  await ctx.close();
});
