// Sniff Pipefy internal mutations fired when toggling a phase field's
// "Exibir no card" / "Show on card" setting.
//
// Why: UpdatePhaseFieldInput accepts `sync_with_card: Boolean` but the public
// API silently ignores it (returns synced_with_card=false even after mutation).
// The UI toggles this via an internal endpoint (likely
// PUT /internal_api/settings/fields/{internal_id} or a /graphql/core mutation)
// that we must capture and replay.
//
// Flow:
//   1. Opens pipe settings at /pipes/<pipe_id>/settings (phase editor).
//   2. Hooks ALL POST/PUT/PATCH (except assets/telemetry).
//   3. User manually: opens a phase, clicks a field → edit → toggles
//      "Exibir no card" → Save.
//   4. Each save fires a mutation captured at /tmp/pipefy-phase-visibility-sniff.json.
//
// ARGS JSON: { "pipe_id": "307117441" }
//
// Next step: inspect /tmp/pipefy-phase-visibility-sniff.json → parameterize
// → replay for all phase fields via bulk-apply-phase-visibility.js.

const { test } = require('@playwright/test');
const fs = require('fs');
const { launchPipefyContext, ensureLoggedIn } = require('../helpers/browser-context');

const ARGS = JSON.parse(process.env.PIPEFY_ARGS || '{}');
const OUT = '/tmp/pipefy-phase-visibility-sniff.json';

test.setTimeout(30 * 60_000);

test('sniff-phase-field-visibility', async () => {
  if (!ARGS.pipe_id) throw new Error('ARGS.pipe_id required');

  const captured = [];
  const { ctx, page } = await launchPipefyContext();

  if (fs.existsSync(OUT)) {
    try {
      const prior = JSON.parse(fs.readFileSync(OUT, 'utf8'));
      if (prior.captured?.length) captured.push(...prior.captured);
      console.log(`loaded ${captured.length} prior captures`);
    } catch {}
  }

  const writeOut = () => fs.writeFileSync(OUT, JSON.stringify({
    _captured_at: new Date().toISOString(),
    pipe_id: ARGS.pipe_id,
    captured,
  }, null, 2));

  page.on('request', async (req) => {
    const method = req.method();
    if (!['POST', 'PUT', 'PATCH'].includes(method)) return;
    const u = req.url();
    if (/\.(png|jpg|jpeg|svg|css|js|woff2?)(\?|$)/i.test(u)) return;
    if (/google-analytics|segment\.com|mixpanel|sentry\.io|hotjar|facebook\.com|doubleclick/i.test(u)) return;

    let body = null, rawBody = null;
    try { rawBody = req.postData(); body = req.postDataJSON(); } catch {}

    const isGraphql = /\/graphql/.test(u);
    let op = '(non-gql)', vars = {}, query = '';
    if (isGraphql && body) {
      op = body.operationName || '(anonymous)';
      vars = body.variables || {};
      query = (body.query || '').trim();
      if (/^\s*query\b/i.test(query)) return;
    }

    console.log(`\n═ ${method} ${op}  ${u}`);
    if (isGraphql) {
      console.log('  vars:', JSON.stringify(vars, null, 2).slice(0, 1200));
      console.log('  query:', query.slice(0, 400));
    } else {
      console.log('  body:', (rawBody || '').slice(0, 800));
    }

    const headers = await req.allHeaders().catch(() => ({}));
    const entry = {
      _at: new Date().toISOString(), method, url: u, isGraphql,
      operationName: op, variables: vars, query,
      rawBody: isGraphql ? null : rawBody,
      requestHeaders: headers, response: null,
    };
    captured.push(entry); writeOut();

    try {
      const resp = await req.response();
      if (resp) {
        const respBody = await resp.json().catch(() => null);
        entry.response = respBody; writeOut();
        if (respBody?.errors) console.log(`  ✘`, JSON.stringify(respBody.errors).slice(0, 300));
        else if (respBody?.data) console.log(`  ✓ keys: ${Object.keys(respBody.data).join(', ')}`);
      }
    } catch {}
  });

  const url = `https://app.pipefy.com/pipes/${ARGS.pipe_id}/settings`;
  console.log(`→ goto ${url}`);
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  await ensureLoggedIn(page);
  await page.waitForLoadState('networkidle').catch(() => {});

  console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('  SNIFF MODE — phase field "Exibir no card"');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('  1. No painel esquerdo, clique em uma phase visível (ex. Novo Lead)');
  console.log('  2. Clique em um field qualquer para abrir o editor');
  console.log('  3. Procure o toggle "Exibir no card" / "Mostrar no card" / "Visible on card"');
  console.log('  4. Ative o toggle e Salve');
  console.log('  5. A mutation capturada fica em:', OUT);
  console.log('  6. Feche o browser quando terminar\n');

  await new Promise((resolve) => {
    page.on('close', resolve);
    ctx.on('close', resolve);
  });

  console.log(`\n✓ ${captured.length} requests captured → ${OUT}`);
});
