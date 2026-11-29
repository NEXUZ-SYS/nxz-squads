// Sniff Pipefy dashboard configuration from sample/reference dashboards.
//
// Goal: open dashboard URLs, capture all GraphQL/internal_api traffic
// related to dashboard/widget config, take a screenshot, and dump the JSON.
//
// ARGS JSON: { "urls": ["https://app.pipefy.com/pipes/.../dashboards/samples/..."] }
// OUTPUT: /tmp/pipefy-dashboard-sniff.json + /tmp/pipefy-dashboard-<n>.png

const { test } = require('@playwright/test');
const fs = require('fs');
const { launchPipefyContext, ensureLoggedIn } = require('../helpers/browser-context');

const ARGS = JSON.parse(process.env.PIPEFY_ARGS || '{}');
const OUT = '/tmp/pipefy-dashboard-sniff.json';

test.setTimeout(15 * 60_000);

test('sniff-dashboard-config', async () => {
  const urls = ARGS.urls || [];
  if (!urls.length) throw new Error('ARGS.urls required (array of dashboard URLs)');

  const captured = [];
  const { ctx, page } = await launchPipefyContext();

  const writeOut = () => {
    fs.writeFileSync(OUT, JSON.stringify({
      _captured_at: new Date().toISOString(),
      urls,
      captured,
    }, null, 2));
  };

  // Hook ALL network — filter by relevance
  page.on('request', async (req) => {
    const method = req.method();
    const u = req.url();
    if (/\.(png|jpg|jpeg|svg|css|js|woff2?|ico)(\?|$)/i.test(u)) return;
    if (/google-analytics|segment\.com|mixpanel|sentry\.io|hotjar|facebook\.com|doubleclick|amplitude|datadog/i.test(u)) return;

    // We care about anything that might carry dashboard/widget config
    const isDashboardRelated = /dashboard|widget|chart|report|metric|kpi|report_configuration/i.test(u);
    const isGraphql = /\/graphql/.test(u);
    if (!isDashboardRelated && !isGraphql) return;

    let body = null;
    let rawBody = null;
    try {
      rawBody = req.postData();
      body = req.postDataJSON();
    } catch {}

    let op = '(non-gql)';
    let vars = {};
    let query = '';
    if (isGraphql && body) {
      op = body.operationName || '(anonymous)';
      vars = body.variables || {};
      query = (body.query || '').trim();
    }

    // Log GraphQL queries too (dashboards fetch widget configs via queries)
    const interesting =
      isDashboardRelated ||
      (isGraphql && /dashboard|widget|chart|report|metric|kpi/i.test(query));

    if (!interesting) return;

    console.log(`\n═══ ${method} ${op} ═══  ${u.slice(0, 120)}`);
    if (isGraphql) {
      console.log('  variables:', JSON.stringify(vars).slice(0, 600));
      console.log('  query:', query.slice(0, 400));
    }

    const headers = await req.allHeaders().catch(() => ({}));
    const entry = {
      _captured_at: new Date().toISOString(),
      method,
      url: u,
      isGraphql,
      operationName: op,
      variables: vars,
      query,
      rawBody: isGraphql ? null : rawBody,
      requestHeaders: headers,
      response: null,
    };
    captured.push(entry);
    writeOut();

    try {
      const resp = await req.response();
      if (resp) {
        const respBody = await resp.json().catch(() => null);
        entry.response = respBody;
        writeOut();
      }
    } catch {}
  });

  // Also hook plain GET responses (dashboards often fetch config via GET)
  page.on('response', async (resp) => {
    const u = resp.url();
    if (resp.request().method() !== 'GET') return;
    if (!/dashboard|widget|chart|report|kpi|report_configuration/i.test(u)) return;
    try {
      const ct = resp.headers()['content-type'] || '';
      if (!/json/.test(ct)) return;
      const b = await resp.json().catch(() => null);
      if (!b) return;
      console.log(`\n↓ GET ${u.slice(0, 120)}`);
      captured.push({
        _captured_at: new Date().toISOString(),
        method: 'GET',
        url: u,
        response: b,
      });
      writeOut();
    } catch {}
  });

  // Visit each URL
  for (let i = 0; i < urls.length; i++) {
    const url = urls[i];
    console.log(`\n→ (${i + 1}/${urls.length}) goto ${url}`);
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await ensureLoggedIn(page);
    await page.waitForLoadState('networkidle').catch(() => {});
    // Let async widget queries settle
    await page.waitForTimeout(6000);
    // Try to scroll to trigger lazy-loading
    await page.evaluate(() => window.scrollBy(0, 600)).catch(() => {});
    await page.waitForTimeout(2000);
    await page.evaluate(() => window.scrollTo(0, 0)).catch(() => {});
    await page.waitForTimeout(1000);

    const shot = `/tmp/pipefy-dashboard-${i + 1}.png`;
    await page.screenshot({ path: shot, fullPage: true }).catch(() => {});
    console.log(`  ✓ screenshot: ${shot}`);

    // Dump visible text for a human-readable layout map
    const widgetsText = await page.evaluate(() => {
      const root = document.body;
      const getTexts = (sel) =>
        Array.from(root.querySelectorAll(sel))
          .map((el) => el.innerText?.trim())
          .filter((t) => t && t.length > 0 && t.length < 200);
      return {
        headings: getTexts('h1, h2, h3, h4, [class*=title], [class*=Title]'),
        widgetLike: getTexts('[class*=widget], [class*=Widget], [class*=chart], [class*=Chart], [class*=card], [class*=Card]'),
      };
    }).catch(() => null);
    captured.push({
      _captured_at: new Date().toISOString(),
      _kind: 'layout-snapshot',
      url,
      widgetsText,
    });
    writeOut();
  }

  console.log(`\n✓ ${captured.length} items captured to ${OUT}`);
  console.log('  Close the browser when ready.');

  // Keep alive so user can inspect if needed
  await new Promise((resolve) => {
    const t = setTimeout(resolve, 30_000); // auto-close after 30s
    page.on('close', () => { clearTimeout(t); resolve(); });
    ctx.on('close', () => { clearTimeout(t); resolve(); });
  });
});
