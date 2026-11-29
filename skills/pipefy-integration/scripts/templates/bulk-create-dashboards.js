// Bulk create Pipefy dashboards from JSON specs.
//
// Reads one or more spec files (format: { _meta, charts: [{ name, vizState, layout }] })
// and creates:
//   1. A Dashboard via `CreateDashboard` mutation
//   2. Each chart via `CreateChart` + `UpdateChart` (layout)
// Against https://dashboards-cubestore.pipefy.com/graphql using the authenticated
// Playwright browser session (JWT + cookies already valid from _browser_profile).
//
// ARGS JSON: {
//   "pipe_id": "307117441",
//   "specs": ["squads/nxz-pipefy-setup/output/.../dashboards/00-qualificacao.json", ...],
//   "grid_scale": 0.6     // opcional, converter layouts spec (grid 50) → Pipefy (grid 30)
// }
//
// Output: /tmp/pipefy-dashboards-created.json

const { test } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const { launchPipefyContext, ensureLoggedIn } = require('../helpers/browser-context');

const ARGS = JSON.parse(process.env.PIPEFY_ARGS || '{}');
const OUT = '/tmp/pipefy-dashboards-created.json';
const GRAPHQL = 'https://dashboards-cubestore.pipefy.com/graphql';
const GRID_SCALE = typeof ARGS.grid_scale === 'number' ? ARGS.grid_scale : 0.6;
const GRID_MAX = 30;

test.setTimeout(30 * 60_000);

test('bulk-create-dashboards', async () => {
  if (!ARGS.pipe_id) throw new Error('ARGS.pipe_id required');
  if (!Array.isArray(ARGS.specs) || !ARGS.specs.length) throw new Error('ARGS.specs required (array)');

  const { ctx, page } = await launchPipefyContext();
  // Ensure session is warm
  await page.goto(`https://app.pipefy.com/pipes/${ARGS.pipe_id}/dashboards`, { waitUntil: 'domcontentloaded' });
  await ensureLoggedIn(page);
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.waitForTimeout(2500);

  // Extract Authorization JWT from a live request by piggy-backing the read query
  let authToken = null;
  let csrfToken = null;
  const waitAuth = new Promise((resolve) => {
    const done = () => { if (authToken) resolve(); };
    page.on('request', (req) => {
      if (authToken) return;
      if (!/dashboards-cubestore\.pipefy\.com\/graphql/.test(req.url())) return;
      req.allHeaders().then((h) => {
        if (h.authorization) {
          authToken = h.authorization;
          csrfToken = h['x-csrf-token'] || null;
          console.log(`  ✓ captured auth JWT (${authToken.length} chars)`);
          done();
        }
      });
    });
    setTimeout(resolve, 10000); // hard timeout 10s
  });
  // Trigger a dashboards read to capture auth
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForLoadState('networkidle').catch(() => {});
  await waitAuth;

  if (!authToken) {
    throw new Error('Failed to capture Authorization header from dashboards-cubestore request');
  }

  const results = { pipe_id: ARGS.pipe_id, dashboards: [] };
  const writeOut = () => fs.writeFileSync(OUT, JSON.stringify(results, null, 2));

  // Helper to run a GraphQL mutation via Playwright APIRequestContext (no CORS)
  const apiReq = page.context().request;
  const gql = async (operationName, query, variables) => {
    const headers = {
      'Content-Type': 'application/json',
      'Authorization': authToken,
      'Origin': 'https://app.pipefy.com',
      'Referer': 'https://app.pipefy.com/',
    };
    if (csrfToken) headers['X-CSRF-Token'] = csrfToken;
    try {
      const r = await apiReq.post(GRAPHQL, {
        headers,
        data: { operationName, query, variables },
      });
      const status = r.status();
      const body = await r.json().catch(async () => ({ _nonjson: true, _text: await r.text() }));
      if (status >= 400 || body?.errors) {
        console.log(`  ✘ ${operationName} failed (status ${status}):`, JSON.stringify(body).slice(0, 400));
      }
      return body;
    } catch (e) {
      console.log(`  ✘ ${operationName} threw:`, e.message);
      return { errors: [{ message: e.message }] };
    }
  };

  const Q_CREATE_DASH = `mutation CreateDashboard($name: String!) {
    createDashboard(input: {name: $name}) { id name __typename }
  }`;
  const Q_CREATE_CHART = `mutation CreateChart($dashboardId: Int!, $name: String!, $vizState: String!) {
    createChart(input: {dashboardId: $dashboardId, name: $name, vizState: $vizState}) {
      id layout name vizState __typename
    }
  }`;
  const Q_UPDATE_CHART = `mutation UpdateChart($id: Int!, $layout: String, $name: String, $vizState: String) {
    updateChart(id: $id, input: {layout: $layout, name: $name, vizState: $vizState}) {
      success __typename
    }
  }`;

  // Scale layout (from 50-col design grid → 30-col Pipefy grid) and clamp
  const scaleLayout = (layout) => {
    if (!layout) return null;
    const scaled = {
      x: Math.round((layout.x || 0) * GRID_SCALE),
      y: layout.y || 0, // keep y unchanged; vertical is unbounded
      w: Math.max(1, Math.round((layout.w || 10) * GRID_SCALE)),
      h: layout.h || 12,
    };
    // Clamp x+w to GRID_MAX
    if (scaled.x + scaled.w > GRID_MAX) {
      scaled.w = Math.max(1, GRID_MAX - scaled.x);
    }
    return scaled;
  };

  for (const specPath of ARGS.specs) {
    const projectRoot = process.env.PIPEFY_PROJECT_ROOT || process.cwd();
    const absPath = path.isAbsolute(specPath)
      ? specPath
      : path.join(projectRoot, specPath);
    console.log(`\n━━━ Processing spec: ${specPath} ━━━`);
    let spec;
    try {
      spec = JSON.parse(fs.readFileSync(absPath, 'utf8'));
    } catch (e) {
      console.log(`  ✘ cannot read spec: ${e.message}`);
      results.dashboards.push({ spec: specPath, error: e.message });
      writeOut();
      continue;
    }

    const dashName = spec?._meta?.dashboard_name || path.basename(specPath, '.json');
    console.log(`\n→ CreateDashboard "${dashName}"`);
    const dashResp = await gql('CreateDashboard', Q_CREATE_DASH, { name: dashName });
    const dashId = dashResp?.data?.createDashboard?.id;
    if (!dashId) {
      console.log(`  ✘ dashboard creation failed`);
      results.dashboards.push({ spec: specPath, name: dashName, error: dashResp?.errors || 'no id' });
      writeOut();
      continue;
    }
    console.log(`  ✓ dashboardId: ${dashId}`);

    const dashRecord = { spec: specPath, name: dashName, id: dashId, charts: [] };
    results.dashboards.push(dashRecord);
    writeOut();

    // Create each chart
    for (const [i, chart] of spec.charts.entries()) {
      const chartName = chart.name || `Chart ${i + 1}`;
      const vizState = JSON.stringify(chart.vizState);
      console.log(`  → [${i + 1}/${spec.charts.length}] CreateChart "${chartName}"`);
      const createResp = await gql('CreateChart', Q_CREATE_CHART, {
        dashboardId: dashId,
        name: chartName,
        vizState,
      });
      const chartId = createResp?.data?.createChart?.id;
      if (!chartId) {
        console.log(`    ✘ chart creation failed:`, JSON.stringify(createResp).slice(0, 300));
        dashRecord.charts.push({ name: chartName, error: createResp?.errors || 'no id' });
        writeOut();
        continue;
      }
      console.log(`    ✓ chartId: ${chartId}`);

      // Update layout
      const layout = scaleLayout(chart.layout);
      if (layout) {
        const updResp = await gql('UpdateChart', Q_UPDATE_CHART, {
          id: chartId,
          layout: JSON.stringify(layout),
        });
        const ok = updResp?.data?.updateChart?.success;
        if (!ok) {
          console.log(`    ✘ update layout failed:`, JSON.stringify(updResp).slice(0, 200));
        } else {
          console.log(`    ✓ layout set: ${JSON.stringify(layout)}`);
        }
      }

      dashRecord.charts.push({ name: chartName, id: chartId, layout });
      writeOut();
      // Small delay to avoid overwhelming the backend
      await page.waitForTimeout(400);
    }

    console.log(`✓ Dashboard "${dashName}" done — ${dashRecord.charts.filter(c => !c.error).length}/${spec.charts.length} charts`);
    await page.waitForTimeout(700);
  }

  console.log(`\n✅ All specs processed. Results: ${OUT}`);
  // Summary
  for (const d of results.dashboards) {
    const ok = (d.charts || []).filter(c => !c.error).length;
    const tot = (d.charts || []).length;
    console.log(`  • ${d.name}: ${ok}/${tot} charts ${d.error ? '(dashboard ERROR: ' + JSON.stringify(d.error).slice(0,120) + ')' : ''}`);
  }

  await ctx.close();
});
