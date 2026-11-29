// Sniff Pipefy dashboard CREATE/UPDATE mutations on `dashboards-cubestore.pipefy.com/graphql`.
//
// Flow:
//   1. Open pipe dashboards URL (pipe must allow "Criar painel")
//   2. Wait for user to manually: click "Criar painel" → name it → add 1 chart → Save
//   3. Capture all POST to /graphql on dashboards-cubestore.pipefy.com
//   4. Dump to /tmp/pipefy-dashboard-create-sniff.json
//
// ARGS JSON: { "pipe_id": "307117441" }

const { test } = require('@playwright/test');
const fs = require('fs');
const { launchPipefyContext, ensureLoggedIn } = require('../helpers/browser-context');

const ARGS = JSON.parse(process.env.PIPEFY_ARGS || '{}');
const OUT = '/tmp/pipefy-dashboard-create-sniff.json';

test.setTimeout(20 * 60_000);

test('sniff-dashboard-mutation', async () => {
  if (!ARGS.pipe_id) throw new Error('ARGS.pipe_id required');

  const captured = [];
  const { ctx, page } = await launchPipefyContext();

  const writeOut = () =>
    fs.writeFileSync(OUT, JSON.stringify({
      _captured_at: new Date().toISOString(),
      pipe_id: ARGS.pipe_id,
      captured,
    }, null, 2));

  // Hook ALL POST on dashboards-cubestore + any /dashboard endpoint
  page.on('request', async (req) => {
    const method = req.method();
    if (!['POST', 'PUT', 'PATCH', 'DELETE'].includes(method)) return;
    const u = req.url();
    if (!/dashboards-cubestore\.pipefy\.com|app\.pipefy\.com.*(dashboard|chart|widget)/i.test(u)) return;

    let body = null;
    try { body = req.postDataJSON(); } catch {}
    const isGql = /\/graphql/.test(u);
    const op = body?.operationName || '(anon)';
    const vars = body?.variables || {};
    const query = (body?.query || '').trim();

    // Skip the already-known read query
    if (op === 'Dashboards' && /^\s*query\b/i.test(query)) return;

    console.log(`\n═══ ${method} ${op} ═══  ${u.slice(0, 120)}`);
    if (isGql) {
      console.log('  variables:', JSON.stringify(vars, null, 2).slice(0, 1500));
      console.log('  query:', query.slice(0, 800));
    }

    const headers = await req.allHeaders().catch(() => ({}));
    const entry = {
      _captured_at: new Date().toISOString(),
      method, url: u, operationName: op, variables: vars, query,
      requestHeaders: headers, response: null,
    };
    captured.push(entry);
    writeOut();

    try {
      const resp = await req.response();
      if (resp) {
        const respBody = await resp.json().catch(() => null);
        entry.response = respBody;
        writeOut();
        if (respBody?.errors) {
          console.log('  ✘ errors:', JSON.stringify(respBody.errors).slice(0, 400));
        } else if (respBody?.data) {
          console.log('  ✓ data keys:', Object.keys(respBody.data).join(', '));
        }
      }
    } catch {}
  });

  const url = `https://app.pipefy.com/pipes/${ARGS.pipe_id}/dashboards`;
  console.log(`→ goto ${url}`);
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  await ensureLoggedIn(page);
  await page.waitForLoadState('networkidle').catch(() => {});

  console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('  SNIFF ATIVO — capture mutation de CRIAR painel/chart');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('  1. Clique em "Criar painel"');
  console.log('  2. Dê um nome qualquer ("teste")');
  console.log('  3. Adicione UM chart (qualquer medida rápida)');
  console.log('  4. Salve');
  console.log('  5. Feche a aba quando a mutation for capturada\n');

  await new Promise((resolve) => {
    page.on('close', resolve);
    ctx.on('close', resolve);
  });

  console.log(`\n✓ ${captured.length} mutations captured → ${OUT}`);
});
